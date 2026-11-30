#!/usr/bin/env python3
"""Compare greedy and marginal set-cover multi-fault strategies."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def base_case() -> dict:
    return {
        "schema": "griddiagnose.input.v1",
        "analysis_time": 100.0,
        "network": {
            "root": "T",
            "nodes": [
                {"id": "T", "kind": "source"},
                {"id": "J1", "kind": "junction"},
                {"id": "M1", "kind": "meter"},
                {"id": "J2", "kind": "junction"},
                {"id": "M2", "kind": "meter"},
                {"id": "M3", "kind": "meter"},
                {"id": "J3", "kind": "junction"},
                {"id": "M4", "kind": "meter"},
                {"id": "M5", "kind": "meter"},
                {"id": "M6", "kind": "meter"},
            ],
            "edges": [
                {"id": "E0", "from": "T", "to": "J1"},
                {"id": "E1", "from": "J1", "to": "M1"},
                {"id": "E2", "from": "J1", "to": "J2"},
                {"id": "E3", "from": "J2", "to": "M2"},
                {"id": "E4", "from": "J2", "to": "M3"},
                {"id": "E5", "from": "J2", "to": "J3"},
                {"id": "E6", "from": "J3", "to": "M4"},
                {"id": "E7", "from": "J3", "to": "M5"},
                {"id": "E8", "from": "J3", "to": "M6"},
            ],
        },
        "observations": [
            {"node_id": "M1", "state": "outage", "confidence": 1.0},
            {"node_id": "M2", "state": "energized", "confidence": 1.0},
            {"node_id": "M3", "state": "energized", "confidence": 1.0},
            {"node_id": "M4", "state": "outage", "confidence": 1.0},
            {"node_id": "M5", "state": "outage", "confidence": 1.0},
            {"node_id": "M6", "state": "outage", "confidence": 1.0},
        ],
    }


def run(node: str, cli: Path, path: Path, strategy: str) -> dict:
    completed = subprocess.run(
        [
            node,
            str(cli),
            "diagnose",
            str(path),
            "--json",
            "--multi-fault-strategy",
            strategy,
        ],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    if completed.returncode != 0:
        raise SystemExit(completed.stderr)
    return json.loads(completed.stdout)["outage"]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    cli = args.bin.resolve()
    target = {"M1", "M4", "M5", "M6"}

    with tempfile.TemporaryDirectory(prefix="griddiagnose-multifault-") as temp:
        path = Path(temp) / "two-fault.json"
        path.write_text(json.dumps(base_case()), encoding="utf-8")
        greedy = run(args.node, cli, path, "greedy")
        set_cover = run(args.node, cli, path, "set-cover")

    for name, report in (("greedy", greedy), ("set-cover", set_cover)):
        covered = {
            meter_id
            for fault in report["faults"]
            for meter_id in fault["newly_explained_meter_ids"]
        }
        if covered != target:
            raise SystemExit(f"{name} did not cover both independent components")
        if report["residual_outage_meter_ids"]:
            raise SystemExit(f"{name} left residual outage meters")

    print(
        json.dumps(
            {
                "target_meters": sorted(target),
                "greedy_edges": [
                    item["candidate"]["edge_id"] for item in greedy["faults"]
                ],
                "set_cover_edges": [
                    item["candidate"]["edge_id"] for item in set_cover["faults"]
                ],
                "greedy_iterations": greedy["iterations"],
                "set_cover_iterations": set_cover["iterations"],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
