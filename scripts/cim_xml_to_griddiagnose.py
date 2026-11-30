#!/usr/bin/env python3
"""Convert a bounded IEC CIM/RDF topology subset to GridDiagnose."""

from __future__ import annotations

import argparse
import json
import xml.etree.ElementTree as ET
from pathlib import Path


class AdapterError(ValueError):
    pass


def local(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def resource_id(element: ET.Element | None) -> str | None:
    if element is None:
        return None
    value = element.attrib.get("{http://www.w3.org/1999/02/22-rdf-syntax-ns#}resource")
    return value.lstrip("#") if value else None


def child_resource(element: ET.Element, name: str) -> str | None:
    for child in element:
        if local(child.tag) == name:
            return resource_id(child)
    return None


def parse_cim(source: str) -> dict:
    if len(source.encode("utf-8")) > 2_097_152:
        raise AdapterError("CIM XML exceeds 2 MiB")
    try:
        root = ET.fromstring(source)
    except ET.ParseError as error:
        raise AdapterError(f"invalid XML: {error}") from error

    names: dict[str, str] = {}
    equipment_kind: dict[str, str] = {}
    terminals: list[tuple[str, str]] = []
    for element in root.iter():
        kind = local(element.tag)
        object_id = element.attrib.get(
            "{http://www.w3.org/1999/02/22-rdf-syntax-ns#}ID"
        )
        if kind in {"ACLineSegment", "EquivalentInjection", "EnergyConsumer"}:
            if not object_id:
                raise AdapterError(f"{kind} has no rdf:ID")
            equipment_kind[object_id] = kind
            for child in element:
                if local(child.tag) == "IdentifiedObject.name":
                    if child.text:
                        names[object_id] = child.text.strip()
        elif kind == "Terminal":
            equipment = child_resource(element, "ConductingEquipment")
            node = child_resource(element, "ConnectivityNode") or child_resource(
                element, "TopologicalNode"
            )
            if not equipment or not node:
                raise AdapterError("Terminal requires ConductingEquipment and ConnectivityNode")
            terminals.append((equipment, node))

    by_equipment: dict[str, list[str]] = {}
    for equipment, node in terminals:
        by_equipment.setdefault(equipment, []).append(node)

    source_nodes = [
        node
        for equipment, kind in equipment_kind.items()
        if kind == "EquivalentInjection"
        for node in by_equipment.get(equipment, [])
    ]
    if len(set(source_nodes)) != 1:
        raise AdapterError("exactly one EquivalentInjection source bus is required")
    root_id = source_nodes[0]
    meter_nodes = {
        node
        for equipment, kind in equipment_kind.items()
        if kind == "EnergyConsumer"
        for node in by_equipment.get(equipment, [])
    }
    node_assets: dict[str, str] = {}
    for equipment, kind in equipment_kind.items():
        for node in by_equipment.get(equipment, []):
            node_assets.setdefault(node, names.get(equipment, equipment))
    node_ids = {node for nodes in by_equipment.values() for node in nodes}
    if not node_ids:
        raise AdapterError("CIM file contains no connectivity nodes")
    if len(node_ids) > 10_000:
        raise AdapterError("CIM topology exceeds 10,000 nodes")

    edges = []
    for equipment, kind in equipment_kind.items():
        if kind != "ACLineSegment":
            continue
        endpoints = by_equipment.get(equipment, [])
        if len(endpoints) != 2:
            raise AdapterError(f"ACLineSegment.{equipment} requires exactly two terminals")
        if endpoints[0] == endpoints[1]:
            raise AdapterError(f"ACLineSegment.{equipment} is a self-loop")
        edges.append(
            {
                "id": f"E.{equipment}",
                "from": endpoints[0],
                "to": endpoints[1],
                "section": names.get(equipment, equipment),
                "asset_id": names.get(equipment, equipment),
                "cable_id": names.get(equipment, equipment),
            }
        )
    if not edges:
        raise AdapterError("CIM file contains no ACLineSegment edges")
    if len(edges) > 20_000:
        raise AdapterError("CIM topology exceeds 20,000 edges")

    ordered = [root_id, *sorted(node_ids - {root_id})]
    return {
        "root": root_id,
        "nodes": [
            {
                "id": node,
                "label": names.get(node, node),
                "kind": "source"
                if node == root_id
                else "meter"
                if node in meter_nodes
                else "junction",
                "asset_id": node_assets.get(node, node),
            }
            for node in ordered
        ],
        "edges": edges,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("xml", type=Path)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    try:
        network = parse_cim(args.xml.read_text(encoding="utf-8-sig"))
    except (OSError, AdapterError) as error:
        raise SystemExit(f"CIM adapter: {error}") from error
    payload = json.dumps(network, ensure_ascii=False, indent=2) + "\n"
    if args.out is None:
        print(payload, end="")
    else:
        if args.out.exists():
            raise SystemExit(f"CIM adapter: refusing to overwrite {args.out}")
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(payload, encoding="utf-8")


if __name__ == "__main__":
    main()
