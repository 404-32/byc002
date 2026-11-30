#!/usr/bin/env python3
"""Generate and diagnose a large bounded CIM/RDF-style feeder."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

from cim_xml_to_griddiagnose import parse_cim


ROOT = Path(__file__).resolve().parents[1]


def build_cim(nodes: int) -> str:
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" '
        'xmlns:cim="http://iec.ch/TC57/2013/CIM-schema-cim16#">',
        '<cim:EquivalentInjection rdf:ID="SOURCE"><cim:IdentifiedObject.name>'
        'SOURCE_ASSET</cim:IdentifiedObject.name></cim:EquivalentInjection>',
        '<cim:Terminal><cim:ConductingEquipment rdf:resource="#SOURCE"/>'
        '<cim:ConnectivityNode rdf:resource="#B0"/></cim:Terminal>',
    ]
    for index in range(1, nodes):
        lines.extend(
            [
                f'<cim:ACLineSegment rdf:ID="L{index}">'
                f'<cim:IdentifiedObject.name>CABLE-{index}</cim:IdentifiedObject.name>'
                "</cim:ACLineSegment>",
                "<cim:Terminal>"
                f'<cim:ConductingEquipment rdf:resource="#L{index}"/>'
                f'<cim:ConnectivityNode rdf:resource="#B{index - 1}"/>'
                "</cim:Terminal>",
                "<cim:Terminal>"
                f'<cim:ConductingEquipment rdf:resource="#L{index}"/>'
                f'<cim:ConnectivityNode rdf:resource="#B{index}"/>'
                "</cim:Terminal>",
                f'<cim:EnergyConsumer rdf:ID="M{index}">'
                f'<cim:IdentifiedObject.name>METER-{index}</cim:IdentifiedObject.name>'
                "</cim:EnergyConsumer>",
                "<cim:Terminal>"
                f'<cim:ConductingEquipment rdf:resource="#M{index}"/>'
                f'<cim:ConnectivityNode rdf:resource="#B{index}"/>'
                "</cim:Terminal>",
            ]
        )
    lines.append("</rdf:RDF>")
    return "".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--nodes", type=int, default=1000)
    args = parser.parse_args()
    if args.nodes < 100:
        raise SystemExit("large CIM verification requires at least 100 nodes")
    network = parse_cim(build_cim(args.nodes))
    if len(network["nodes"]) != args.nodes or len(network["edges"]) != args.nodes - 1:
        raise SystemExit("large CIM adapter lost topology objects")
    if network["edges"][0]["cable_id"] != "CABLE-1":
        raise SystemExit("large CIM adapter lost cable assets")

    fault_index = args.nodes * 2 // 3
    observations = [
        {
            "node_id": f"B{index}",
            "state": "outage" if index >= fault_index else "energized",
            "confidence": 1.0,
            "observed_at": 100.0,
        }
        for index in range(1, args.nodes)
    ]
    document = {
        "schema": "griddiagnose.input.v1",
        "analysis_time": 100.0,
        "network": network,
        "observations": observations,
    }
    with tempfile.TemporaryDirectory(prefix="griddiagnose-cim-large-") as temp:
        path = Path(temp) / "cim-large.json"
        path.write_text(json.dumps(document, separators=(",", ":")), encoding="utf-8")
        completed = subprocess.run(
            [
                args.node,
                str(args.bin.resolve()),
                "diagnose",
                str(path),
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
        if completed.returncode != 0:
            raise SystemExit(completed.stderr)
        report = json.loads(completed.stdout)
        expected = f"E.L{fault_index}"
        actual = report["outage"]["faults"][0]["candidate"]["edge_id"]
        if actual != expected:
            raise SystemExit(f"large CIM localized {actual}, expected {expected}")
        candidate = report["outage"]["faults"][0]["candidate"]
        if candidate["cable_id"] != f"CABLE-{fault_index}":
            raise SystemExit("large CIM candidate lost the cable asset")
        print(
            json.dumps(
                {
                    "nodes": args.nodes,
                    "edges": args.nodes - 1,
                    "fault": actual,
                    "cable_id": candidate["cable_id"],
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
