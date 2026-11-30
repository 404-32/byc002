#!/usr/bin/env python3
"""Generate irregular long voltage traces and compare with the interval oracle."""

from __future__ import annotations

import argparse
import json
import random
import subprocess
import tempfile
import time
from pathlib import Path

from verify_phase_oracle import interval_expectations


ROOT = Path(__file__).resolve().parents[1]
NOMINAL = 230.0


def generated_series(index: int, samples: int) -> tuple[dict, list[dict]]:
    rng = random.Random(15000 + index)
    timestamp = float(index * 10)
    points: list[dict] = []
    event_start = samples // 4 + index % 17
    event_end = event_start + 3 + index % 6
    swell_event = index % 2 == 1
    for sample_index in range(samples):
        step = 1.0 + rng.uniform(-0.18, 0.18)
        if sample_index % 23 == 0:
            step += 0.4
        timestamp += step
        if event_start <= sample_index <= event_end:
            voltage = 260.0 if swell_event else 178.0
        else:
            voltage = NOMINAL + rng.uniform(-3.0, 3.0)
        points.append(
            {
                "timestamp": round(timestamp, 6),
                "voltage": round(voltage, 6),
            }
        )
    series = {
        "node_id": f"M{index}",
        "source_id": f"AMI-{index:03d}",
        "phase": "ABC"[index % 3],
        "nominal_voltage": NOMINAL,
        "samples": points,
    }
    return series, interval_expectations(points)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--series", type=int, default=64)
    parser.add_argument("--samples", type=int, default=192)
    parser.add_argument("--max-seconds", type=float, default=20.0)
    args = parser.parse_args()
    if args.series < 8 or args.samples < 32:
        raise SystemExit("long-series verification requires >=8 series and >=32 samples")

    voltage_series = []
    expected = {}
    for index in range(args.series):
        series, events = generated_series(index, args.samples)
        voltage_series.append(series)
        expected[series["node_id"]] = [
            {
                "kind": event["kind"],
                "start_time": event["start_time"],
                "end_time": event["end_time"],
                "duration_sec": event["duration_sec"],
            }
            for event in events
        ]
    voltage_series.extend(
        [
            {
                "node_id": "EMPTY",
                "nominal_voltage": NOMINAL,
                "samples": [],
            },
            {
                "node_id": "ONE",
                "nominal_voltage": NOMINAL,
                "samples": [{"timestamp": 1.0, "voltage": 178.0}],
            },
        ]
    )
    document = {
        "schema": "griddiagnose.input.v1",
        "analysis_time": 100_000.0,
        "voltage_series": voltage_series,
    }
    with tempfile.TemporaryDirectory(prefix="griddiagnose-long-series-") as temp:
        root = Path(temp)
        input_path = root / "long-series.json"
        payload = json.dumps(document, separators=(",", ":"))
        if len(payload.encode("utf-8")) > 2_097_152:
            raise SystemExit("generated long-series input exceeds the contract limit")
        input_path.write_text(payload, encoding="utf-8")
        started = time.perf_counter()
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
        elapsed = time.perf_counter() - started
        if completed.returncode != 0:
            raise SystemExit(completed.stderr)
        report = json.loads(completed.stdout)

    actual: dict[str, list[dict]] = {}
    for event in report["power_quality"]["events"]:
        actual.setdefault(event["node_id"], []).append(
            {
                "kind": event["kind"],
                "start_time": event["start_time"],
                "end_time": event["end_time"],
                "duration_sec": event["duration_sec"],
            }
        )
    failures = []
    for node_id, events in expected.items():
        if actual.get(node_id, []) != events:
            failures.append(f"{node_id}: expected {events}, got {actual.get(node_id, [])}")
    if failures:
        raise SystemExit("\n".join(failures[:10]))
    if elapsed > args.max_seconds:
        raise SystemExit(
            f"long-series runtime {elapsed:.2f}s exceeds {args.max_seconds:.2f}s"
        )
    print(
        json.dumps(
            {
                "series": args.series,
                "series_samples": args.series * args.samples,
                "event_series": len(expected),
                "edge_series": 2,
                "input_bytes": len(payload.encode("utf-8")),
                "elapsed_sec": elapsed,
                "failures": [],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
