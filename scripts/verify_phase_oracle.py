#!/usr/bin/env python3
"""Cross-check phase and voltage-event results with independent Python math."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
NOMINAL = 230.0


def phase_expectations(values: list[float]) -> set[str]:
    active = [value for value in values if value >= 0.15 * NOMINAL]
    if len(active) < 3:
        return {"phase_loss"}
    findings: set[str] = set()
    mean = sum(active) / len(active)
    unbalance = 100.0 * (max(active) - min(active)) / mean if mean > 0 else 0.0
    if unbalance > 5.0:
        findings.add("voltage_unbalance")
    if min(active) < 0.9 * NOMINAL:
        findings.add("undervoltage")
    if max(active) > 1.1 * NOMINAL:
        findings.add("overvoltage")
    return findings


def interval_expectations(
    samples: list[dict],
    minimum_duration: float = 0.02,
) -> list[dict]:
    ordered = sorted(samples, key=lambda item: item["timestamp"])
    intervals = [
        ordered[index]["timestamp"] - ordered[index - 1]["timestamp"]
        for index in range(1, len(ordered))
    ]
    intervals.sort()
    period = intervals[len(intervals) // 2]
    events: list[dict] = []
    index = 0
    while index < len(ordered):
        value = ordered[index]["voltage"]
        kind = (
            "voltage_sag"
            if value < 0.9 * NOMINAL
            else "voltage_swell"
            if value > 1.1 * NOMINAL
            else None
        )
        if kind is None:
            index += 1
            continue
        end_index = index
        while end_index + 1 < len(ordered):
            current = ordered[end_index + 1]
            same = (
                current["voltage"] < 0.9 * NOMINAL
                if kind == "voltage_sag"
                else current["voltage"] > 1.1 * NOMINAL
            )
            if not same or (
                current["timestamp"] - ordered[end_index]["timestamp"]
                > 2.5 * period
            ):
                break
            end_index += 1
        duration = ordered[end_index]["timestamp"] - ordered[index]["timestamp"] + period
        if duration + 1.0e-9 >= minimum_duration:
            events.append(
                {
                    "kind": kind,
                    "start_time": ordered[index]["timestamp"],
                    "end_time": ordered[end_index]["timestamp"],
                    "duration_sec": duration,
                }
            )
        index = end_index + 1
    return events


def run_case(
    node: str,
    cli: Path,
    temp_root: Path,
    index: int,
    document: dict,
) -> dict:
    path = temp_root / f"case-{index}.json"
    path.write_text(json.dumps(document), encoding="utf-8")
    completed = subprocess.run(
        [node, str(cli), "diagnose", str(path), "--json"],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    if completed.returncode != 0:
        raise SystemExit(completed.stderr)
    return json.loads(completed.stdout)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    cli = args.bin.resolve()
    failures: list[str] = []
    phase_cases = [
        [230.0, 230.0, 230.0],
        [230.0, 230.0, 0.0],
        [245.0, 205.0, 230.0],
        [185.0, 188.0, 182.0],
        [263.0, 260.0, 262.0],
        [230.0, 230.0, 180.0],
    ]
    power_cases = [
        [230.0] * 8,
        [230.0, 230.0, 178.0, 171.0, 230.0, 230.0, 230.0, 230.0],
        [230.0, 230.0, 230.0, 230.0, 230.0, 261.0, 266.0, 230.0],
        [230.0, 178.0, 171.0, 230.0, 230.0, 261.0, 266.0, 230.0],
    ]
    checks = 0

    with tempfile.TemporaryDirectory(prefix="griddiagnose-phase-") as temp:
        temp_root = Path(temp)
        for index, values in enumerate(phase_cases):
            document = {
                "schema": "griddiagnose.input.v1",
                "analysis_time": 500.0,
                "phase_readings": [
                    {
                        "node_id": "M1",
                        "timestamp": 500.0,
                        "a_voltage": values[0],
                        "b_voltage": values[1],
                        "c_voltage": values[2],
                    }
                ],
            }
            report = run_case(args.node, cli, temp_root, index, document)
            actual = {item["kind"] for item in report["phase"]["findings"]}
            expected = phase_expectations(values)
            checks += 1
            if actual != expected:
                failures.append(
                    f"phase case {index}: expected {sorted(expected)}, "
                    f"got {sorted(actual)}"
                )

        latest_document = {
            "schema": "griddiagnose.input.v1",
            "analysis_time": 500.0,
            "phase_readings": [
                {
                    "node_id": "M1",
                    "timestamp": 490.0,
                    "a_voltage": 180.0,
                    "b_voltage": 180.0,
                    "c_voltage": 180.0,
                },
                {
                    "node_id": "M1",
                    "timestamp": 500.0,
                    "a_voltage": 230.0,
                    "b_voltage": 230.0,
                    "c_voltage": 230.0,
                },
            ],
        }
        latest = run_case(args.node, cli, temp_root, 20, latest_document)
        checks += 1
        if latest["phase"]["findings"]:
            failures.append("latest phase snapshot did not suppress an old finding")

        for index, values in enumerate(power_cases):
            samples = [
                {"timestamp": sample_index * 0.01, "voltage": value}
                for sample_index, value in enumerate(values)
            ]
            document = {
                "schema": "griddiagnose.input.v1",
                "analysis_time": 500.0,
                "voltage_series": [
                    {
                        "node_id": "M1",
                        "nominal_voltage": NOMINAL,
                        "samples": samples,
                    }
                ],
            }
            report = run_case(args.node, cli, temp_root, 30 + index, document)
            actual = report["power_quality"]["events"]
            expected = interval_expectations(samples)
            checks += 1
            actual_shape = [
                {
                    "kind": event["kind"],
                    "start_time": event["start_time"],
                    "end_time": event["end_time"],
                    "duration_sec": event["duration_sec"],
                }
                for event in actual
            ]
            if actual_shape != expected:
                failures.append(
                    f"power-quality case {index}: events disagree with oracle"
                )

    print(
        json.dumps(
            {
                "checks": checks,
                "phase_cases": len(phase_cases) + 1,
                "power_quality_cases": len(power_cases),
                "failures": failures,
            },
            indent=2,
        )
    )
    if failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
