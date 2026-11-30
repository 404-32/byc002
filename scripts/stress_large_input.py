#!/usr/bin/env python3
"""Exercise a near-limit radial network and long voltage series."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
import time
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def build_case(nodes: int, samples: int) -> dict:
    network_nodes = [{"id": "N0", "kind": "source"}]
    edges = []
    meters = []
    for index in range(1, nodes):
        node_id = f"N{index}"
        kind = "meter" if index % 2 == 0 else "junction"
        network_nodes.append({"id": node_id, "kind": kind})
        parent = (index - 1) // 3
        edges.append(
            {
                "id": f"E{index}",
                "from": f"N{parent}",
                "to": node_id,
                "section": f"section-{index}",
            }
        )
        if kind == "meter":
            meters.append(node_id)

    observations = [
        {
            "node_id": meter,
            "state": "energized",
            "confidence": 0.95,
            "observed_at": 999.0,
        }
        for meter in meters
    ]
    series_nodes = meters[: min(8, len(meters))]
    per_series = max(2, samples // max(1, len(series_nodes)))
    voltage_series = [
        {
            "node_id": node,
            "source_id": f"{node}-sensor",
            "phase": "A",
            "nominal_voltage": 230.0,
            "samples": [
                {"timestamp": index * 0.01, "voltage": 230.0}
                for index in range(per_series)
            ],
        }
        for node in series_nodes
    ]
    return {
        "schema": "griddiagnose.input.v1",
        "analysis_time": 1000.0,
        "network": {
            "root": "N0",
            "nodes": network_nodes,
            "edges": edges,
        },
        "observations": observations,
        "voltage_series": voltage_series,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--nodes", type=int, default=3000)
    parser.add_argument("--samples", type=int, default=5000)
    parser.add_argument("--max-seconds", type=float, default=15.0)
    args = parser.parse_args()
    case = build_case(args.nodes, args.samples)
    payload = json.dumps(case, separators=(",", ":"))
    byte_count = len(payload.encode("utf-8"))
    if byte_count > 2_097_152:
        raise SystemExit(f"stress input exceeds contract limit: {byte_count}")

    with tempfile.TemporaryDirectory(prefix="griddiagnose-stress-") as temp:
        path = Path(temp) / "large.json"
        path.write_text(payload, encoding="utf-8")
        started = time.perf_counter()
        completed = subprocess.run(
            [
                args.node,
                str(args.bin.resolve()),
                "diagnose",
                str(path),
                "--json",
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

        boundary_case = build_case(10_001, 2)
        boundary_payload = json.dumps(boundary_case, separators=(",", ":"))
        if len(boundary_payload.encode("utf-8")) > 2_097_152:
            raise SystemExit("node-limit boundary case unexpectedly hit byte limit")
        boundary_path = Path(temp) / "too-many-nodes.json"
        boundary_path.write_text(boundary_payload, encoding="utf-8")
        boundary = subprocess.run(
            [
                args.node,
                str(args.bin.resolve()),
                "diagnose",
                str(boundary_path),
                "--error-json",
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if boundary.returncode != 2:
            raise SystemExit("node-limit boundary did not return exit 2")
        if "nodes" not in json.loads(boundary.stderr)["message"]:
            raise SystemExit("node-limit boundary used the wrong diagnostic")

        oversized_path = Path(temp) / "oversized.json"
        oversized_path.write_text(" " * 2_097_153, encoding="utf-8")
        oversized = subprocess.run(
            [
                args.node,
                str(args.bin.resolve()),
                "diagnose",
                str(oversized_path),
                "--error-json",
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if oversized.returncode != 2:
            raise SystemExit("byte-limit boundary did not return exit 2")
        if "byte limit" not in json.loads(oversized.stderr)["message"]:
            raise SystemExit("byte-limit boundary used the wrong diagnostic")

    summary = {
        "nodes": args.nodes,
        "requested_samples": args.samples,
        "input_bytes": byte_count,
        "elapsed_sec": elapsed,
        "topology_status": report["topology"]["status"],
        "node_limit_rejected": True,
        "byte_limit_rejected": True,
    }
    print(json.dumps(summary, indent=2))
    if report["topology"]["node_count"] != args.nodes:
        raise SystemExit("large input lost topology nodes")
    if elapsed > args.max_seconds:
        raise SystemExit(
            f"large input took {elapsed:.2f}s, limit {args.max_seconds:.2f}s"
        )


if __name__ == "__main__":
    main()
