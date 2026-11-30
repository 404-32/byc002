#!/usr/bin/env python3
"""Export a deterministic schematic topology DXF from a GridDiagnose network."""

from __future__ import annotations

import argparse
import json
from collections import defaultdict, deque
from pathlib import Path


def tree_positions(network: dict) -> tuple[dict[str, tuple[float, float]], list[tuple[str, str]]]:
    adjacency: dict[str, list[str]] = defaultdict(list)
    for edge in network["edges"]:
        adjacency[edge["from"]].append(edge["to"])
        adjacency[edge["to"]].append(edge["from"])
    depth = {network["root"]: 0}
    parent: dict[str, str] = {}
    queue = deque([network["root"]])
    while queue:
        current = queue.popleft()
        for neighbor in adjacency[current]:
            if neighbor not in depth:
                depth[neighbor] = depth[current] + 1
                parent[neighbor] = current
                queue.append(neighbor)
    by_depth: dict[int, list[str]] = defaultdict(list)
    for node in network["nodes"]:
        by_depth[depth.get(node["id"], 0)].append(node["id"])
    positions = {}
    for level, nodes in by_depth.items():
        for index, node in enumerate(sorted(nodes)):
            positions[node] = (100.0 + index * 100.0, 100.0 + level * 100.0)
    edges = [
        (edge["from"], edge["to"])
        for edge in network["edges"]
        if edge["from"] in positions and edge["to"] in positions
    ]
    return positions, edges


def network_to_dxf(network: dict) -> str:
    positions, edges = tree_positions(network)
    output = ["0", "SECTION", "2", "ENTITIES"]
    for source, target in edges:
        x1, y1 = positions[source]
        x2, y2 = positions[target]
        output.extend(
            [
                "0",
                "LINE",
                "8",
                "GRID_SECTION",
                "10",
                str(x1),
                "20",
                str(y1),
                "11",
                str(x2),
                "21",
                str(y2),
            ]
        )
    for node in network["nodes"]:
        x, y = positions[node["id"]]
        output.extend(
            [
                "0",
                "CIRCLE",
                "8",
                f"GRID_{node['kind'].upper()}",
                "10",
                str(x),
                "20",
                str(y),
                "40",
                "8" if node["kind"] == "meter" else "12",
            ]
        )
        output.extend(
            [
                "0",
                "TEXT",
                "8",
                "GRID_LABEL",
                "10",
                str(x + 12),
                "20",
                str(y + 12),
                "40",
                "8",
                "1",
                node["id"],
            ]
        )
    output.extend(["0", "ENDSEC", "0", "EOF"])
    return "\n".join(output) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("network", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    document = json.loads(args.network.read_text(encoding="utf-8"))
    network = document.get("network", document)
    if args.out.exists():
        raise SystemExit(f"DXF export: refusing to overwrite {args.out}")
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(network_to_dxf(network), encoding="utf-8")


if __name__ == "__main__":
    main()
