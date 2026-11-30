#!/usr/bin/env python3
"""Verify the documented OpenDSS topology subset and GridDiagnose CLI flow."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

from opendss_topology_to_griddiagnose import parse_network


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    source = (ROOT / "examples" / "lv_feeder.dss").read_text(encoding="utf-8")
    network, counts = parse_network(source)
    if network["root"] != "T1":
        raise SystemExit("OpenDSS adapter selected the wrong source bus")
    if len(network["nodes"]) != 9 or len(network["edges"]) != 8:
        raise SystemExit("OpenDSS adapter topology counts are incorrect")
    kinds = {node["id"]: node["kind"] for node in network["nodes"]}
    if any(kinds[bus] != "meter" for bus in ("M1", "M2", "M3")):
        raise SystemExit("OpenDSS load buses were not mapped to meter nodes")
    if counts["line"] != 6 or counts["load"] != 3:
        raise SystemExit("OpenDSS adapter did not count supported objects")
    if counts["reactor"] != 1 or counts["switch"] != 1:
        raise SystemExit("OpenDSS adapter did not count reactor/switch edges")

    document = {
        "schema": "griddiagnose.input.v1",
        "analysis_time": 300.0,
        "network": network,
        "observations": [
            {"node_id": "M1", "state": "energized", "confidence": 1.0},
            {"node_id": "M2", "state": "outage", "confidence": 1.0},
            {"node_id": "M3", "state": "energized", "confidence": 1.0},
        ],
    }
    with tempfile.TemporaryDirectory(prefix="griddiagnose-opendss-") as temp:
        input_path = Path(temp) / "feeder.json"
        input_path.write_text(json.dumps(document), encoding="utf-8")
        completed = subprocess.run(
            [
                args.node,
                str(args.bin.resolve()),
                "diagnose",
                str(input_path),
                "--json",
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if completed.returncode != 0:
            raise SystemExit(completed.stderr)
        report = json.loads(completed.stdout)
        if report["topology"]["status"] != "radial":
            raise SystemExit("OpenDSS sample network is not radial")
        faults = report.get("outage", {}).get("faults", [])
        if not faults or faults[0]["candidate"]["edge_id"] != "E.service_m2":
            raise SystemExit("OpenDSS sample outage was not localized to service_m2")
        print(
            json.dumps(
                {
                    "nodes": len(network["nodes"]),
                    "edges": len(network["edges"]),
                    "line_objects": counts["line"],
                    "load_objects": counts["load"],
                    "fault": faults[0]["candidate"]["edge_id"],
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
