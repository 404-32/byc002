#!/usr/bin/env python3
"""Measure arbitration accuracy and confidence calibration on committed cases."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

from evaluate_multimodel import arbitration_case, contrast_case


ROOT = Path(__file__).resolve().parents[1]
ARBITRATION_EXPECTED = (
    "supply_fault",
    "measurement_issue",
    "topology_issue",
    "mixed",
    "supply_fault",
    "measurement_issue",
    "undetermined",
)
CONTRAST_EXPECTED = (
    "supply_fault",
    "measurement_issue",
    "undetermined",
    "supply_fault",
    "measurement_issue",
    "undetermined",
    "topology_issue",
    "model_inapplicable",
)


def run(node: str, cli: Path, path: Path) -> dict:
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
    return json.loads(completed.stdout)["arbitration"]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--min-accuracy", type=float, default=0.9)
    args = parser.parse_args()
    cli = args.bin.resolve()
    records = []

    with tempfile.TemporaryDirectory(prefix="griddiagnose-calibration-") as temp:
        temp_root = Path(temp)
        for index, expected in enumerate(ARBITRATION_EXPECTED):
            case, _ = arbitration_case(index)
            case["schema"] = "griddiagnose.input.v1"
            path = temp_root / f"arbitration-{index}.json"
            path.write_text(json.dumps(case), encoding="utf-8")
            records.append((expected, run(args.node, cli, path)))
        for index, expected in enumerate(CONTRAST_EXPECTED):
            case, _ = contrast_case(index)
            case["schema"] = "griddiagnose.input.v1"
            path = temp_root / f"contrast-{index}.json"
            path.write_text(json.dumps(case), encoding="utf-8")
            records.append((expected, run(args.node, cli, path)))

    correct = 0
    brier = 0.0
    bins = {
        f"{lower:.1f}-{lower + 0.2:.1f}": []
        for lower in (0.0, 0.2, 0.4, 0.6, 0.8)
    }
    labels = list(bins)
    for expected, result in records:
        actual = result["primary_class"]
        confidence = max(0.0, min(1.0, result["overall_confidence"]))
        hit = actual == expected
        correct += hit
        brier += (confidence - (1.0 if hit else 0.0)) ** 2
        bins[labels[min(4, int(confidence * 5))]].append(
            (confidence, 1.0 if hit else 0.0)
        )

    calibration = []
    for label, values in bins.items():
        if not values:
            continue
        mean_confidence = sum(value for value, _ in values) / len(values)
        mean_accuracy = sum(outcome for _, outcome in values) / len(values)
        calibration.append(
            {
                "bin": label,
                "count": len(values),
                "mean_confidence": mean_confidence,
                "accuracy": mean_accuracy,
                "gap": abs(mean_confidence - mean_accuracy),
            }
        )

    summary = {
        "cases": len(records),
        "accuracy": correct / len(records),
        "brier_score": brier / len(records),
        "calibration_bins": calibration,
    }
    print(json.dumps(summary, indent=2))
    if summary["accuracy"] + 1.0e-9 < args.min_accuracy:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
