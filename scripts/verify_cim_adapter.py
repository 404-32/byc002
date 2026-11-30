#!/usr/bin/env python3
"""Verify the bounded CIM/RDF adapter through the real CLI."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

from cim_xml_to_griddiagnose import parse_cim


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    network = parse_cim(
        (ROOT / "examples/cim_lv_subset.xml").read_text(encoding="utf-8")
    )
    if len(network["nodes"]) != 4 or len(network["edges"]) != 3:
        raise SystemExit("CIM adapter topology counts are incorrect")
    if network["root"] != "T1":
        raise SystemExit("CIM adapter selected the wrong source")
    document = {
        "schema": "griddiagnose.input.v1",
        "analysis_time": 100,
        "network": network,
        "observations": [
            {"node_id": "M1", "state": "energized", "confidence": 1.0},
            {"node_id": "M2", "state": "outage", "confidence": 1.0},
        ],
    }
    with tempfile.TemporaryDirectory(prefix="griddiagnose-cim-") as temp:
        path = Path(temp) / "cim.json"
        path.write_text(json.dumps(document), encoding="utf-8")
        result = subprocess.run(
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
        if result.returncode != 0:
            raise SystemExit(result.stderr)
        report = json.loads(result.stdout)
        edge = report["outage"]["faults"][0]["candidate"]["edge_id"]
        if edge != "E.L3":
            raise SystemExit(f"CIM outage localized to {edge}, expected E.L3")
        print(json.dumps({"nodes": 4, "edges": 3, "fault": edge}, indent=2))


if __name__ == "__main__":
    main()
