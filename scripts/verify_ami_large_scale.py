#!/usr/bin/env python3
"""Verify multi-vendor AMI mapping and a large bounded AMI replay."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

from ami_csv_to_griddiagnose import AdapterError, convert


ROOT = Path(__file__).resolve().parents[1]


def chain_network(nodes: int) -> dict:
    return {
        "root": "B0",
        "nodes": [
            {
                "id": f"B{index}",
                "kind": "source" if index == 0 else "meter",
                "asset_id": f"SERVICE-{index}",
            }
            for index in range(nodes)
        ],
        "edges": [
            {
                "id": f"E.{index}",
                "from": f"B{index - 1}",
                "to": f"B{index}",
                "section": f"LINE-{index}",
                "asset_id": f"CABLE-{index}",
                "cable_id": f"CABLE-{index}",
            }
            for index in range(1, nodes)
        ],
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--nodes", type=int, default=768)
    parser.add_argument("--samples", type=int, default=8)
    args = parser.parse_args()
    if args.nodes < 100 or args.samples < 4:
        raise SystemExit("large AMI test requires >=100 nodes and >=4 samples")

    with tempfile.TemporaryDirectory(prefix="griddiagnose-ami-large-") as temp:
        root = Path(temp)
        network = chain_network(args.nodes)
        network_path = root / "network.json"
        network_path.write_text(json.dumps(network), encoding="utf-8")

        vendor = convert(
            ROOT / "examples/ami_vendor_itron.csv",
            ROOT / "examples/ami_network.json",
            None,
            300.0,
            mapping_path=ROOT / "examples/ami_vendor_mapping.json",
        )
        if vendor["observations"][0]["state"] not in {"energized", "outage"}:
            raise SystemExit("vendor state mapping did not normalize")
        if vendor["phase_readings"][0]["asset_id"] != "METER-ASSET-1":
            raise SystemExit("vendor asset mapping was not preserved")
        if vendor["phase_readings"][0]["source_id"] != "HE-01":
            raise SystemExit("vendor source mapping was not preserved")

        csv_path = root / "large-ami.csv"
        with csv_path.open("w", encoding="utf-8", newline="") as handle:
            handle.write(
                "node_id,timestamp,state,a_voltage,b_voltage,c_voltage,"
                "a_current,b_current,c_current,source_id,phase,asset_id\n"
            )
            for sample in range(args.samples):
                timestamp = 1000 + sample * 15
                for index in range(1, args.nodes):
                    state = "outage" if index >= args.nodes * 2 // 3 else "energized"
                    c_voltage = 0 if index == 1 else 230
                    handle.write(
                        f"B{index},{timestamp},{state},230,230,{c_voltage},2.0,2.0,2.0,"
                        f"AMI-HEADEND,A,SERVICE-{index}\n"
                    )

        document = convert(
            csv_path,
            network_path,
            None,
            300.0,
        )
        payload = json.dumps(document, separators=(",", ":"))
        if len(payload.encode("utf-8")) > 2_097_152:
            raise SystemExit("large AMI generated input exceeds the documented limit")
        input_path = root / "large-ami.json"
        input_path.write_text(payload, encoding="utf-8")
        completed = subprocess.run(
            [
                args.node,
                str(args.bin.resolve()),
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
        if completed.returncode != 0:
            raise SystemExit(completed.stderr)
        report = json.loads(completed.stdout)
        faults = report.get("outage", {}).get("faults", [])
        if not faults:
            raise SystemExit("large AMI replay produced no outage hypothesis")
        expected = f"E.{args.nodes * 2 // 3}"
        if faults[0]["candidate"]["edge_id"] != expected:
            raise SystemExit(
                f"large AMI localized {faults[0]['candidate']['edge_id']}, "
                f"expected {expected}"
            )
        phase_scope = report["phase"]["findings"][0]["evidence_scope"]
        if not phase_scope["channel_ids"] or not phase_scope["affected_asset_ids"]:
            raise SystemExit("large AMI findings lost object-level evidence")
        print(
            json.dumps(
                {
                    "ami_rows": (args.nodes - 1) * args.samples,
                    "input_bytes": len(payload.encode("utf-8")),
                    "nodes": args.nodes,
                    "fault": faults[0]["candidate"]["edge_id"],
                    "vendor_mapping": True,
                    "object_scope": True,
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
