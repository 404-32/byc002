#!/usr/bin/env python3
"""Generate and solve a large OpenDSS feeder, then replay its fault evidence."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
import time
from pathlib import Path

from opendssdirect import dss


ROOT = Path(__file__).resolve().parents[1]


def bus_voltage(bus: str) -> float:
    dss.Circuit.SetActiveBus(bus)
    values = dss.Bus.VMagAngle()
    magnitudes = [float(value) for value in values[0::2]]
    return max(magnitudes) if magnitudes else 0.0


def build_feeder(nodes: int) -> str:
    open_index = nodes * 2 // 3
    lines = ["New Circuit.large basekv=0.4 pu=1 phases=3 bus1=B0"]
    for index in range(1, nodes):
        lines.append(
            f"New Line.L{index} phases=3 bus1=B{index - 1} bus2=B{index}"
        )
        lines.append(f"New Load.load{index} phases=3 bus1=B{index} kw=0.05")
    lines.append(f"Open Line.L{open_index}")
    return "\n".join(lines) + "\n", open_index


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--nodes", type=int, default=600)
    parser.add_argument("--max-seconds", type=float, default=30.0)
    args = parser.parse_args()
    if args.nodes < 100:
        raise SystemExit("large OpenDSS verification requires at least 100 nodes")
    cli = args.bin.resolve()
    with tempfile.TemporaryDirectory(
        prefix="griddiagnose-opendss-large-",
        ignore_cleanup_errors=True,
    ) as temp:
        root = Path(temp)
        dss_path = root / "large.dss"
        source, open_index = build_feeder(args.nodes)
        dss_path.write_text(source, encoding="utf-8")
        dss.Text.Command("Clear")
        dss.Text.Command(f'Compile "{dss_path}"')
        dss.Solution.Solve()
        upstream = bus_voltage(f"B{open_index - 1}")
        downstream = bus_voltage(f"B{args.nodes - 1}")
        if upstream < 0.5 or downstream > 0.01:
            raise SystemExit(
                f"large OpenDSS fault boundary is invalid: "
                f"upstream={upstream}, downstream={downstream}"
            )
        network = {
            "root": "B0",
            "nodes": [
                {"id": f"B{index}", "kind": "source" if index == 0 else "meter"}
                for index in range(args.nodes)
            ],
            "edges": [
                {
                    "id": f"E.L{index}",
                    "from": f"B{index - 1}",
                    "to": f"B{index}",
                    "section": f"L{index}",
                    "asset_id": f"ASSET-L{index}",
                    "cable_id": f"CABLE-L{index}",
                }
                for index in range(1, args.nodes)
            ],
        }
        observations = []
        for index in range(1, args.nodes):
            voltage = bus_voltage(f"B{index}")
            observations.append(
                {
                    "node_id": f"B{index}",
                    "state": "outage" if voltage <= 0.01 else "energized",
                    "confidence": 1.0,
                    "observed_at": 100.0,
                }
            )
        document = {
            "schema": "griddiagnose.input.v1",
            "analysis_time": 100.0,
            "network": network,
            "observations": observations,
        }
        input_path = root / "large.json"
        input_path.write_text(json.dumps(document, separators=(",", ":")), encoding="utf-8")
        started = time.perf_counter()
        completed = subprocess.run(
            [
                args.node,
                str(cli),
                "diagnose",
                str(input_path),
                "--json",
                "--multi-fault-strategy",
                "set-cover",
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        elapsed = time.perf_counter() - started
        if completed.returncode != 0:
            raise SystemExit(completed.stderr)
        report = json.loads(completed.stdout)
        faults = report["outage"]["faults"]
        localized = faults[0]["candidate"]["edge_id"] if faults else None
        if localized != f"E.L{open_index}":
            raise SystemExit(
                f"large OpenDSS fault localized to {localized}, "
                f"expected E.L{open_index}"
            )
        candidate_data = faults[0]["candidate"]
        if candidate_data["cable_id"] != f"CABLE-L{open_index}":
            raise SystemExit("large OpenDSS candidate lost the cable asset")
        if elapsed > args.max_seconds:
            raise SystemExit(
                f"large OpenDSS diagnostic took {elapsed:.2f}s, "
                f"limit {args.max_seconds:.2f}s"
            )
        dss.Text.Command("Clear")
        print(
            json.dumps(
                {
                    "nodes": args.nodes,
                    "open_line": f"L{open_index}",
                    "upstream_voltage": upstream,
                    "downstream_voltage": downstream,
                    "localized_edge": localized,
                    "cable_id": candidate_data["cable_id"],
                    "elapsed_sec": elapsed,
                    "faults": len(faults),
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
