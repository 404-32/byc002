#!/usr/bin/env python3
"""Replay a bounded labeled calibration dataset through the real CLI."""

from __future__ import annotations

import argparse
import json
import subprocess
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument(
        "--dataset",
        type=Path,
        default=ROOT / "examples" / "calibration_cases.json",
    )
    args = parser.parse_args()
    dataset = json.loads(args.dataset.read_text(encoding="utf-8"))
    if dataset.get("schema") != "griddiagnose.calibration.v1":
        raise SystemExit("calibration dataset schema mismatch")
    results = []
    failures = []
    for case in dataset["cases"]:
        input_path = (args.dataset.parent / case["input"]).resolve()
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
            failures.append(f"{case['id']}: {completed.stderr.strip()}")
            continue
        report = json.loads(completed.stdout)
        actual = report["arbitration"]["primary_class"]
        passed = actual == case["expected_primary_class"]
        results.append(
            {
                "id": case["id"],
                "expected": case["expected_primary_class"],
                "actual": actual,
                "passed": passed,
                "trace_id": report["provenance"]["trace_id"],
            }
        )
        if not passed:
            failures.append(
                f"{case['id']}: expected {case['expected_primary_class']}, got {actual}"
            )
    print(
        json.dumps(
            {
                "dataset_id": dataset["dataset_id"],
                "cases": len(dataset["cases"]),
                "passed": len(results) - len(failures),
                "failures": failures,
                "results": results,
            },
            indent=2,
        )
    )
    if failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
