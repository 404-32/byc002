#!/usr/bin/env python3
"""Cross-check adapter topology against the actual OpenDSS engine."""

from __future__ import annotations

import json
from pathlib import Path

from opendssdirect import dss

from opendss_topology_to_griddiagnose import logical_bus, parse_network


ROOT = Path(__file__).resolve().parents[1]


def engine_topology(path: Path) -> tuple[set[str], set[tuple[str, str]], set[str]]:
    dss.Text.Command("Clear")
    dss.Text.Command(f'Compile "{path}"')
    dss.Solution.Solve()

    buses = set(dss.Circuit.AllBusNames())
    edges: set[tuple[str, str]] = set()
    for element_name in dss.Circuit.AllElementNames():
        object_name = element_name.split(".", 1)[0].lower()
        if object_name not in {"line", "reactor", "switch"}:
            continue
        dss.Circuit.SetActiveElement(element_name)
        endpoints = [logical_bus(bus) for bus in dss.CktElement.BusNames()]
        if len(endpoints) != 2:
            raise SystemExit(f"OpenDSS {element_name} did not expose two buses")
        edges.add(tuple(sorted(endpoints)))

    load_buses = set()
    for name in dss.Loads.AllNames():
        dss.Circuit.SetActiveElement(f"Load.{name}")
        endpoints = [logical_bus(bus) for bus in dss.CktElement.BusNames()]
        if not endpoints:
            raise SystemExit(f"OpenDSS Load.{name} did not expose a bus")
        load_buses.add(endpoints[0])
    return buses, edges, load_buses


def main() -> None:
    dss_path = ROOT / "examples" / "lv_feeder.dss"
    adapter, counts = parse_network(dss_path.read_text(encoding="utf-8"))
    engine_buses, engine_edges, engine_load_buses = engine_topology(dss_path)

    adapter_buses = {node["id"].lower() for node in adapter["nodes"]}
    adapter_edges = {
        tuple(sorted((edge["from"].lower(), edge["to"].lower())))
        for edge in adapter["edges"]
    }
    adapter_meters = {
        node["id"].lower()
        for node in adapter["nodes"]
        if node["kind"] == "meter"
    }
    failures = []
    if adapter_buses != engine_buses:
        failures.append(
            {
                "kind": "buses",
                "adapter_only": sorted(adapter_buses - engine_buses),
                "engine_only": sorted(engine_buses - adapter_buses),
            }
        )
    if adapter_edges != engine_edges:
        failures.append(
            {
                "kind": "edges",
                "adapter_only": sorted(adapter_edges - engine_edges),
                "engine_only": sorted(engine_edges - adapter_edges),
            }
        )
    if adapter_meters != engine_load_buses:
        failures.append(
            {
                "kind": "load_buses",
                "adapter_only": sorted(adapter_meters - engine_load_buses),
                "engine_only": sorted(engine_load_buses - adapter_meters),
            }
        )

    source_name = dss.Vsources.AllNames()[0]
    dss.Circuit.SetActiveElement(f"Vsource.{source_name}")
    source_buses = [logical_bus(bus) for bus in dss.CktElement.BusNames()]
    if not source_buses or adapter["root"].lower() != source_buses[0].lower():
        failures.append(
            {
                "kind": "source_bus",
                "adapter_root": adapter["root"],
                "engine_source_buses": source_buses,
            }
        )

    print(
        json.dumps(
            {
                "engine": "OpenDSSDirect",
                "buses": len(engine_buses),
                "line_edges": len(engine_edges),
                "load_buses": len(engine_load_buses),
                "adapter_lines": counts["line"],
                "adapter_reactors": counts["reactor"],
                "adapter_switches": counts["switch"],
                "failures": failures,
            },
            indent=2,
        )
    )
    if failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
