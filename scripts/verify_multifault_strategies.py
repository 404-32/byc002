#!/usr/bin/env python3
"""Compare greedy and marginal set-cover over deterministic multi-fault cases."""

from __future__ import annotations

import argparse
import json
import random
import subprocess
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
METERS = ["M1", "M2", "M3", "M4", "M5", "M6"]
LEFT_FAULTS = [("E1", "M1"), ("E3", "M2"), ("E4", "M3")]
RIGHT_FAULTS = [("E6", "M4"), ("E7", "M5"), ("E8", "M6")]


def base_network() -> dict:
    return {
        "root": "T",
        "nodes": [
            {"id": "T", "kind": "source"},
            {"id": "J1", "kind": "junction"},
            {"id": "M1", "kind": "meter"},
            {"id": "J2", "kind": "junction"},
            {"id": "M2", "kind": "meter"},
            {"id": "M3", "kind": "meter"},
            {"id": "J3", "kind": "junction"},
            {"id": "M4", "kind": "meter"},
            {"id": "M5", "kind": "meter"},
            {"id": "M6", "kind": "meter"},
        ],
        "edges": [
            {"id": "E0", "from": "T", "to": "J1"},
            {"id": "E1", "from": "J1", "to": "M1"},
            {"id": "E2", "from": "J1", "to": "J2"},
            {"id": "E3", "from": "J2", "to": "M2"},
            {"id": "E4", "from": "J2", "to": "M3"},
            {"id": "E5", "from": "J2", "to": "J3"},
            {"id": "E6", "from": "J3", "to": "M4"},
            {"id": "E7", "from": "J3", "to": "M5"},
            {"id": "E8", "from": "J3", "to": "M6"},
        ],
    }


def generated_case(index: int) -> tuple[dict, set[str], set[str]]:
    rng = random.Random(9000 + index)
    left_edge, left_meter = LEFT_FAULTS[index % len(LEFT_FAULTS)]
    right_edge, right_meter = RIGHT_FAULTS[
        (index // len(LEFT_FAULTS)) % len(RIGHT_FAULTS)
    ]
    affected = {left_meter, right_meter}
    truth_edges = {left_edge, right_edge}
    if index < 8:
        third_edge, third_meter = LEFT_FAULTS[
            (index % len(LEFT_FAULTS) + 1) % len(LEFT_FAULTS)
        ]
        if third_meter not in affected:
            affected.add(third_meter)
            truth_edges.add(third_edge)
    elif index >= 24:
        third_edge, third_meter = LEFT_FAULTS[
            (index % len(LEFT_FAULTS) + 1) % len(LEFT_FAULTS)
        ]
        fourth_edge, fourth_meter = RIGHT_FAULTS[
            (index // len(LEFT_FAULTS) + 1) % len(RIGHT_FAULTS)
        ]
        affected.update((third_meter, fourth_meter))
        truth_edges.update((third_edge, fourth_edge))
        if index >= 28:
            fifth_edge, fifth_meter = LEFT_FAULTS[
                (index % len(LEFT_FAULTS) + 2) % len(LEFT_FAULTS)
            ]
            affected.add(fifth_meter)
            truth_edges.add(fifth_edge)
    observations = []
    for meter in METERS:
        if meter in affected:
            state = "unknown" if rng.random() < 0.08 else "outage"
        elif rng.random() < 0.03:
            state = "outage"
        elif rng.random() < 0.05:
            state = "unknown"
        else:
            state = "energized"
        observations.append(
            {
                "node_id": meter,
                "state": state,
                "confidence": round(0.75 + rng.random() * 0.24, 3),
                "observed_at": 100 - rng.randint(0, 5),
            }
        )
    document = {
        "schema": "griddiagnose.input.v1",
        "analysis_time": 100.0,
        "network": base_network(),
        "observations": observations,
    }
    return document, affected, truth_edges


def run(node: str, cli: Path, path: Path, strategy: str) -> dict:
    completed = subprocess.run(
        [
            node,
            str(cli),
            "diagnose",
            str(path),
            "--json",
            "--multi-fault-strategy",
            strategy,
        ],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    if completed.returncode != 0:
        raise SystemExit(completed.stderr)
    return json.loads(completed.stdout)["outage"]


def score(report: dict, affected: set[str], truth_edges: set[str]) -> dict:
    covered = {
        meter_id
        for fault in report["faults"]
        for meter_id in fault["newly_explained_meter_ids"]
    }
    predicted_edges = {fault["candidate"]["edge_id"] for fault in report["faults"]}
    relationship_count = len(report.get("candidate_relationships", []))
    return {
        "coverage": len(covered & affected) / len(affected),
        "exact_components": predicted_edges == truth_edges,
        "fault_count": len(report["faults"]),
        "predicted_edges": sorted(predicted_edges),
        "relationship_count": relationship_count,
        "relationships_blocked": len(report["faults"]) > 1
        and relationship_count == 0,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--cases", type=int, default=30)
    args = parser.parse_args()
    cli = args.bin.resolve()
    failures = []
    scores = {"greedy": [], "set-cover": []}

    with tempfile.TemporaryDirectory(prefix="griddiagnose-multifault-") as temp:
        temp_root = Path(temp)
        for index in range(args.cases):
            case, affected, truth_edges = generated_case(index)
            path = temp_root / f"case-{index}.json"
            path.write_text(json.dumps(case), encoding="utf-8")
            for strategy in ("greedy", "set-cover"):
                result = score(
                    run(args.node, cli, path, strategy),
                    affected,
                    truth_edges,
                )
                scores[strategy].append(result)

    summary = {}
    for strategy, results in scores.items():
        summary[strategy] = {
            "mean_component_coverage": sum(
                item["coverage"] for item in results
            )
            / len(results),
            "exact_component_rate": sum(
                item["exact_components"] for item in results
            )
            / len(results),
            "mean_fault_count": sum(item["fault_count"] for item in results)
            / len(results),
            "mean_candidate_relationships": sum(
                item["relationship_count"] for item in results
            )
            / len(results),
            "multi_fault_without_relationships": sum(
                item["relationships_blocked"] for item in results
            ),
        }

    print(
        json.dumps(
            {
                "cases": args.cases,
                "fault_complexity": {
                    "two": sum(1 for index in range(args.cases) if 8 <= index < 24),
                    "three": sum(1 for index in range(args.cases) if index < 8),
                    "four": sum(1 for index in range(args.cases) if 24 <= index < 28),
                    "five": sum(1 for index in range(args.cases) if index >= 28),
                },
                "strategies": summary,
                "failures": failures,
            },
            indent=2,
        )
    )
    if any(
        result["mean_component_coverage"] < 0.75
        for result in summary.values()
    ):
        raise SystemExit(1)
    if any(
        result["multi_fault_without_relationships"] != 0
        for result in summary.values()
    ):
        raise SystemExit("multi-fault evidence relationships were missing")


if __name__ == "__main__":
    main()
