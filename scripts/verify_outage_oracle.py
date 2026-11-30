#!/usr/bin/env python3
"""Cross-check outage truth and affected sets with an independent graph oracle."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from collections import defaultdict, deque
from pathlib import Path

from generate_case import generate


ROOT = Path(__file__).resolve().parents[1]


class OracleError(AssertionError):
    pass


def orient(network: dict) -> tuple[dict[str, str], dict[str, list[str]]]:
    adjacency: dict[str, list[tuple[str, str]]] = defaultdict(list)
    for edge in network["edges"]:
        adjacency[edge["from"]].append((edge["to"], edge["id"]))
        adjacency[edge["to"]].append((edge["from"], edge["id"]))

    parent: dict[str, str] = {network["root"]: network["root"]}
    parent_edge: dict[str, str] = {}
    children: dict[str, list[str]] = defaultdict(list)
    queue = deque([network["root"]])
    while queue:
        current = queue.popleft()
        for neighbor, edge_id in adjacency[current]:
            if neighbor in parent:
                continue
            parent[neighbor] = current
            parent_edge[neighbor] = edge_id
            children[current].append(neighbor)
            queue.append(neighbor)
    return parent_edge, children


def descendants(node_id: str, children: dict[str, list[str]]) -> set[str]:
    result: set[str] = set()
    queue = deque([node_id])
    while queue:
        current = queue.popleft()
        if current in result:
            raise OracleError(f"cycle encountered below {node_id} at {current}")
        result.add(current)
        queue.extend(children[current])
    return result


def affected_meters(
    network: dict,
    children: dict[str, list[str]],
    fault_node: str,
) -> list[str]:
    nodes = {node["id"]: node for node in network["nodes"]}
    return sorted(
        node_id
        for node_id in descendants(fault_node, children)
        if nodes[node_id]["kind"] == "meter"
    )


def fault_nodes_by_edge(network: dict) -> dict[str, str]:
    parent_edge, _ = orient(network)
    return {edge_id: node_id for node_id, edge_id in parent_edge.items()}


def run_cli(node: str, cli: Path, case_path: Path) -> dict:
    completed = subprocess.run(
        [node, str(cli), "analyze", str(case_path), "--json"],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    if completed.returncode != 0:
        raise OracleError(
            f"CLI failed for {case_path.name}: {completed.stderr.strip()}"
        )
    return json.loads(completed.stdout)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--cases", type=int, default=36)
    args = parser.parse_args()

    difficulties = ("clean", "mixed", "severe")
    failures: list[str] = []
    graph_checks = 0
    candidate_checks = 0

    with tempfile.TemporaryDirectory(prefix="griddiagnose-oracle-") as temp:
        temp_root = Path(temp)
        for index in range(args.cases):
            generated = generate(
                seed=2000 + index,
                difficulty=difficulties[index % len(difficulties)],
            )
            case = generated["case"]
            truth = generated["truth"]
            network = case["network"]
            parent_edge, children = orient(network)
            edge_to_node = {edge_id: node for node, edge_id in parent_edge.items()}

            expected = affected_meters(
                network,
                children,
                truth["fault_node_id"],
            )
            graph_checks += 1
            if expected != truth["affected_meter_ids"]:
                failures.append(
                    f"case {index}: generator truth disagrees with graph oracle"
                )

            case_path = temp_root / f"case-{index}.json"
            case_path.write_text(
                json.dumps(case, ensure_ascii=False),
                encoding="utf-8",
            )
            output = run_cli(args.node, args.bin.resolve(), case_path)
            analysis = output["analysis"]
            candidates = analysis["candidates"]
            if not candidates:
                failures.append(f"case {index}: no outage candidates")
                continue

            probability_sum = sum(item["confidence"] for item in candidates)
            if abs(probability_sum - 1.0) > 1.0e-6:
                failures.append(
                    f"case {index}: candidate confidence sum is {probability_sum}"
                )

            for candidate in candidates:
                fault_node = edge_to_node.get(candidate["edge_id"])
                if fault_node is None:
                    if candidate["edge_id"] != "SOURCE":
                        failures.append(
                            f"case {index}: unknown candidate edge "
                            f"{candidate['edge_id']}"
                        )
                    continue
                oracle_affected = affected_meters(network, children, fault_node)
                candidate_checks += 1
                if sorted(candidate["affected_meter_ids"]) != oracle_affected:
                    failures.append(
                        f"case {index}: candidate {candidate['edge_id']} affected "
                        "set disagrees with graph oracle"
                    )

    summary = {
        "cases": args.cases,
        "graph_checks": graph_checks,
        "candidate_checks": candidate_checks,
        "failures": failures,
    }
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    if failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
