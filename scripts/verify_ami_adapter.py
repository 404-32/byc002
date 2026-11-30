#!/usr/bin/env python3
"""Run the AMI adapter and GridDiagnose CLI end to end."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

from ami_csv_to_griddiagnose import AdapterError, convert


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()

    document = convert(
        ROOT / "examples" / "ami_timeseries.csv",
        ROOT / "examples" / "ami_network.json",
        None,
        300.0,
    )
    if document["schema"] != "griddiagnose.input.v1":
        raise SystemExit("AMI adapter emitted the wrong schema")
    if len(document["observations"]) != 2:
        raise SystemExit("AMI adapter did not keep one latest observation per node")
    if len(document["phase_readings"]) != 10:
        raise SystemExit("AMI adapter lost phase samples")
    if len(document["voltage_series"]) != 2:
        raise SystemExit("AMI adapter did not create node source/phase series")

    with tempfile.TemporaryDirectory(prefix="griddiagnose-ami-") as temp:
        temp_root = Path(temp)
        input_path = temp_root / "ami.json"
        input_path.write_text(
            json.dumps(document, ensure_ascii=False),
            encoding="utf-8",
        )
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
        if report["arbitration"]["primary_class"] != "supply_fault":
            raise SystemExit(
                "AMI sample expected supply_fault, got "
                + report["arbitration"]["primary_class"]
            )
        if not any(
            item["kind"] == "phase_loss"
            for item in report["phase"]["findings"]
        ):
            raise SystemExit("AMI sample did not detect phase loss")
        invalid = temp_root / "invalid.csv"
        invalid.write_text(
            "node_id,timestamp,state,a_voltage,b_voltage,c_voltage,"
            "a_current,b_current,c_current\n"
            "UNKNOWN,520,energized,230,230,230,1,1,1\n",
            encoding="utf-8",
        )
        try:
            convert(
                invalid,
                ROOT / "examples" / "ami_network.json",
                None,
                300.0,
            )
        except AdapterError:
            pass
        else:
            raise SystemExit("AMI adapter accepted an unknown node")
        extended = temp_root / "extended.csv"
        extended.write_text(
            "node_id,timestamp,state,a_voltage,b_voltage,c_voltage,"
            "source_id,phase,nominal_voltage\n"
            "M1,520,energized,230,231,0,feeder-meter,B,120\n",
            encoding="utf-8",
        )
        optional = convert(
            extended,
            ROOT / "examples" / "ami_network.json",
            None,
            300.0,
        )
        if optional["voltage_series"][0]["source_id"] != "feeder-meter":
            raise SystemExit("AMI adapter ignored source_id")
        if optional["voltage_series"][0]["phase"] != "B":
            raise SystemExit("AMI adapter ignored phase")
        if optional["voltage_series"][0]["nominal_voltage"] != 120.0:
            raise SystemExit("AMI adapter ignored nominal_voltage")
        if optional["phase_readings"][0]["a_current"] != -1.0:
            raise SystemExit("missing AMI current did not use unavailable sentinel")
        print(
            json.dumps(
                {
                    "rows": len(document["phase_readings"]),
                    "nodes": len(document["observations"]),
                    "voltage_series": len(document["voltage_series"]),
                    "primary_class": report["arbitration"]["primary_class"],
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
