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


def bus_voltage_phases(bus: str) -> list[float]:
    dss.Circuit.SetActiveBus(bus)
    values = dss.Bus.VMagAngle()
    phases = [float(value) for value in values[0::2]]
    if len(phases) < 3:
        phases.extend([0.0] * (3 - len(phases)))
    return phases[:3]


def load_current(name: str) -> list[float]:
    dss.Circuit.SetActiveElement(f"Load.{name}")
    values = dss.CktElement.CurrentsMagAng()
    phases = [float(value) for value in values[0::2]]
    if len(phases) < 3:
        phases.extend([0.0] * (3 - len(phases)))
    return phases[:3]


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
    normal_current = {
        load: load_current(load) for load in ("m1", "m2", "m3")
    }
    dss.Text.Command("Open Line.service_m2")
    dss.Solution.Solve()
    faulted = {bus: bus_voltage(bus) for bus in ("M1", "M2", "M3")}
    faulted_current = {
        load: load_current(load) for load in ("m1", "m2", "m3")
    }
    if faulted["M2"] > nominal * 0.01:
        raise SystemExit(f"OpenDSS did not de-energize M2: {faulted}")
    if min(faulted["M1"], faulted["M3"]) < nominal * 0.5:
        raise SystemExit(f"OpenDSS unexpectedly de-energized healthy buses: {faulted}")
    if max(faulted_current["m2"]) > 1.0e-6:
        raise SystemExit(f"OpenDSS still reports load current at M2: {faulted_current}")
    if min(max(faulted_current["m1"]), max(faulted_current["m3"])) <= 0.0:
        raise SystemExit(f"OpenDSS healthy load current is missing: {faulted_current}")

    observations = []
    phase_readings = []
    for bus in ("M1", "M2", "M3"):
        observed = faulted[bus]
        voltages = bus_voltage_phases(bus)
        currents = faulted_current[bus.lower()]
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
                "a_voltage": voltages[0],
                "b_voltage": voltages[1],
                "c_voltage": voltages[2],
                "a_current": currents[0],
                "b_current": currents[1],
                "c_current": currents[2],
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
                    "normal_current": normal_current,
                    "fault_current": faulted_current,
                    "measurement_mode": "voltage_and_current",
                    "localized_edge": faults[0]["candidate"]["edge_id"],
                    "primary_class": report["arbitration"]["primary_class"],
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
