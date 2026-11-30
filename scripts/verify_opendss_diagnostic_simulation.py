#!/usr/bin/env python3
"""Validate diagnostics using an actual OpenDSS fault simulation."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

from opendssdirect import dss

from opendss_topology_to_griddiagnose import logical_bus, parse_network


ROOT = Path(__file__).resolve().parents[1]


def bus_voltage(bus: str) -> float:
    dss.Circuit.SetActiveBus(bus)
    values = dss.Bus.VMagAngle()
    magnitudes = [float(value) for value in values[0::2]]
    return max(magnitudes) if magnitudes else 0.0


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    cli = args.bin.resolve()
    dss_path = ROOT / "examples/lv_feeder.dss"
    network, _ = parse_network(dss_path.read_text(encoding="utf-8"))

    dss.Text.Command("Clear")
    dss.Text.Command(f'Compile "{dss_path}"')
    dss.Solution.Solve()
    nominal = 1.0
    normal = {bus: bus_voltage(bus) for bus in ("M1", "M2", "M3")}
    dss.Text.Command("Open Line.service_m2")
    dss.Solution.Solve()
    faulted = {bus: bus_voltage(bus) for bus in ("M1", "M2", "M3")}
    if faulted["M2"] > nominal * 0.01:
        raise SystemExit(f"OpenDSS did not de-energize M2: {faulted}")
    if min(faulted["M1"], faulted["M3"]) < nominal * 0.5:
        raise SystemExit(f"OpenDSS unexpectedly de-energized healthy buses: {faulted}")

    observations = []
    phase_readings = []
    for bus in ("M1", "M2", "M3"):
        observed = faulted[bus]
        observations.append(
            {
                "node_id": bus,
                "state": "outage" if observed <= nominal * 0.01 else "energized",
                "confidence": 1.0,
                "observed_at": 100.0,
            }
        )
        phase_readings.append(
            {
                "node_id": bus,
                "timestamp": 100.0,
                "a_voltage": observed if observed else 230.0 if bus != "M2" else 0.0,
                "b_voltage": observed if observed else 230.0 if bus != "M2" else 0.0,
                "c_voltage": observed if observed else 230.0 if bus != "M2" else 0.0,
            }
        )
    document = {
        "schema": "griddiagnose.input.v1",
        "analysis_time": 100.0,
        "network": network,
        "observations": observations,
        "phase_readings": phase_readings,
    }
    with tempfile.TemporaryDirectory(prefix="griddiagnose-opendss-flow-") as temp:
        path = Path(temp) / "simulated.json"
        path.write_text(json.dumps(document), encoding="utf-8")
        completed = subprocess.run(
            [
                args.node,
                str(cli),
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
        if completed.returncode != 0:
            raise SystemExit(completed.stderr)
        report = json.loads(completed.stdout)
        faults = report["outage"]["faults"]
        if not faults or faults[0]["candidate"]["edge_id"] != "E.service_m2":
            raise SystemExit(f"OpenDSS simulation localized to {faults}")
        if report["arbitration"]["primary_class"] != "supply_fault":
            raise SystemExit("OpenDSS simulation did not produce supply_fault")
        print(
            json.dumps(
                {
                    "engine": "OpenDSSDirect",
                    "normal_voltage": normal,
                    "fault_voltage": faulted,
                    "localized_edge": faults[0]["candidate"]["edge_id"],
                    "primary_class": report["arbitration"]["primary_class"],
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
