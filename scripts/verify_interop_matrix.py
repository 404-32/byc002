#!/usr/bin/env python3
"""Exercise a broad deterministic AMI, CIM, and OpenDSS interop matrix."""

from __future__ import annotations

import json
import tempfile
from pathlib import Path

from ami_csv_to_griddiagnose import convert
from cim_xml_to_griddiagnose import parse_cim
from opendss_topology_to_griddiagnose import parse_network


ROOT = Path(__file__).resolve().parents[1]


def ami_network(size: int) -> dict:
    return {
        "root": "T",
        "nodes": [
            {"id": "T", "kind": "source"},
            {"id": "J", "kind": "junction"},
            *[
                {
                    "id": f"M{index}",
                    "kind": "meter",
                    "asset_id": f"METER-{index}",
                }
                for index in range(1, size + 1)
            ],
        ],
        "edges": [
            {"id": "E0", "from": "T", "to": "J"},
            *[
                {
                    "id": f"E{index}",
                    "from": "J",
                    "to": f"M{index}",
                    "asset_id": f"CABLE-{index}",
                }
                for index in range(1, size + 1)
            ],
        ],
    }


def write_vendor_mapping(path: Path) -> None:
    path.write_text(
        json.dumps(
            {
                "schema": "griddiagnose.ami-mapping.v1",
                "columns": {
                    "node_id": "MeterID",
                    "timestamp": "ReadTime",
                    "state": "ServicePointStatus",
                    "a_voltage": "VoltageA",
                    "b_voltage": "VoltageB",
                    "c_voltage": "VoltageC",
                    "source_id": "CollectorId",
                    "phase": "PhaseCode",
                    "asset_id": "AssetId",
                },
                "states": {"ON": "energized", "OFF": "outage"},
            }
        ),
        encoding="utf-8",
    )


def run_ami_matrix(root: Path) -> tuple[int, list[str]]:
    mapping = root / "itron-mapping.json"
    write_vendor_mapping(mapping)
    failures: list[str] = []
    total = 0
    network = ami_network(6)
    network_path = root / "ami-network.json"
    network_path.write_text(json.dumps(network), encoding="utf-8")
    for vendor in ("canonical", "itron", "landis"):
        for size in (2, 4, 6):
            for phase in ("A", "B", "C"):
                for state_variant in ("normal", "blind", "late"):
                    total += 1
                    path = root / f"ami-{vendor}-{size}-{phase}-{state_variant}.csv"
                    if vendor == "canonical":
                        headers = [
                            "node_id", "timestamp", "state", "a_voltage",
                            "b_voltage", "c_voltage", "source_id", "phase", "asset_id",
                        ]
                    elif vendor == "itron":
                        headers = [
                            "MeterID", "ReadTime", "ServicePointStatus", "VoltageA",
                            "VoltageB", "VoltageC", "CollectorId", "PhaseCode", "AssetId",
                        ]
                    else:
                        headers = [
                            "DeviceId", "ReadingTime", "Status", "V1",
                            "V2", "V3", "HeadEndSource", "Phase", "ServicePointAssetId",
                        ]
                    rows = [",".join(headers)]
                    for index in range(1, size + 1):
                        state = "outage" if index == size and size > 2 else "energized"
                        if vendor == "itron":
                            state = "OFF" if state == "outage" else "ON"
                        if state_variant == "blind" and index == 1:
                            state = "unknown" if vendor != "itron" else "OFF"
                        timestamp = 100 if state_variant != "late" else 1000
                        values = [
                            f"M{index}", str(timestamp), state, "230", "230", "230",
                            f"HE-{vendor}", phase, f"METER-{index}",
                        ]
                        rows.append(",".join(values))
                    path.write_text("\n".join(rows) + "\n", encoding="utf-8")
                    try:
                        document = convert(
                            path,
                            network_path,
                            None,
                            300.0,
                            mapping_path=mapping if vendor == "itron" else None,
                        )
                    except Exception as error:  # noqa: BLE001 - matrix reports adapter errors
                        failures.append(f"{path.name}: {error}")
                        continue
                    if len(document["observations"]) != size:
                        failures.append(f"{path.name}: observation count")
                    if len(document["phase_readings"]) != size:
                        failures.append(f"{path.name}: phase count")
                    if any(
                        not item["source_id"] or not item["asset_id"]
                        for item in document["phase_readings"]
                    ):
                        failures.append(f"{path.name}: object-level AMI fields")
    return total, failures


def cim_document(nodes: int, fault_branch: int) -> str:
    lines = [
        '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" '
        'xmlns:cim="http://iec.ch/TC57/2013/CIM-schema-cim16#">',
        '<cim:EquivalentInjection rdf:ID="SRC"><cim:IdentifiedObject.name>'
        "SOURCE</cim:IdentifiedObject.name></cim:EquivalentInjection>",
        '<cim:Terminal><cim:ConductingEquipment rdf:resource="#SRC"/>'
        '<cim:ConnectivityNode rdf:resource="#B0"/></cim:Terminal>',
    ]
    for index in range(1, nodes):
        lines.extend(
            [
                f'<cim:ACLineSegment rdf:ID="L{index}">'
                f"<cim:IdentifiedObject.name>CABLE-{index}</cim:IdentifiedObject.name>"
                "</cim:ACLineSegment>",
                "<cim:Terminal>"
                f'<cim:ConductingEquipment rdf:resource="#L{index}"/>'
                f'<cim:ConnectivityNode rdf:resource="#B{index - 1}"/></cim:Terminal>',
                "<cim:Terminal>"
                f'<cim:ConductingEquipment rdf:resource="#L{index}"/>'
                f'<cim:ConnectivityNode rdf:resource="#B{index}"/></cim:Terminal>',
                f'<cim:EnergyConsumer rdf:ID="M{index}">'
                f"<cim:IdentifiedObject.name>METER-{index}</cim:IdentifiedObject.name>"
                "</cim:EnergyConsumer>",
            ]
        )
    lines.append("</rdf:RDF>")
    return "".join(lines)


def run_cim_matrix() -> tuple[int, list[str]]:
    failures: list[str] = []
    total = 0
    for nodes in (4, 16, 64):
        for fault_branch in range(nodes - 1):
            for variant in range(4):
                total += 1
                source = cim_document(nodes + variant, fault_branch)
                try:
                    network = parse_cim(source)
                except Exception as error:  # noqa: BLE001 - matrix reports adapter errors
                    failures.append(f"cim-{nodes}-{fault_branch}-{variant}: {error}")
                    continue
                if len(network["nodes"]) != nodes + variant:
                    failures.append(
                        f"cim-{nodes}-{fault_branch}-{variant}: node count"
                    )
                if any(not edge["cable_id"] for edge in network["edges"]):
                    failures.append(
                        f"cim-{nodes}-{fault_branch}-{variant}: cable mapping"
                    )
    return total, failures


def opendss_source(variant: int) -> str:
    switch = variant % 2 == 0
    continuation = variant % 3 == 0
    transformer = variant % 4 == 0
    lines = [
        "Clear",
        "New Circuit.demo basekv=0.4 pu=1 phases=3 bus1=B0",
        "New Transformer.TX phases=3 buses=[B0 B1]",
        (
            "New Line.L1 phases=3 bus1=B1 bus2=B2 ~\n"
            " cable=CABLE-1 cabinet=CAB-1"
            if continuation
            else "New Line.L1 phases=3 bus1=B1 bus2=B2 cable=CABLE-1 cabinet=CAB-1"
        ),
        "New Line.SW phases=3 bus1=B2 bus2=B3 switch=yes",
        "New Reactor.R1 bus1=B3 bus2=B4",
        "New Load.load1 bus1=B4 kW=1",
        "New EnergyMeter.m1 bus1=B4",
        "New LineCode.code1 nphases=3",
        "New XYCurve.curve1 npts=2 xarray=[0 1] yarray=[0 1]",
        "Set voltagebases=[0.4]",
        "CalcVoltageBases",
        "Solve",
        "Open Line.SW",
        "Show Voltage",
    ]
    if switch:
        lines.append("New Line.SW2 phases=3 bus1=B4 bus2=B5 switch=yes")
    if transformer:
        lines.append("New Transformer.TX2 phases=3 buses=[B5 B6]")
    lines.extend(f"Edit Load.load{index} kW=0.5" for index in range(2, 8))
    return "\n".join(lines) + "\n"


def run_dss_matrix() -> tuple[int, list[str]]:
    failures: list[str] = []
    total = 0
    for variant in range(96):
        total += 1
        try:
            network, counts = parse_network(opendss_source(variant))
        except Exception as error:  # noqa: BLE001 - matrix reports adapter errors
            failures.append(f"dss-{variant}: {error}")
            continue
        if not network["edges"] or not network["nodes"]:
            failures.append(f"dss-{variant}: empty topology")
        if counts["device"] == 0 or counts["state_change"] == 0:
            failures.append(f"dss-{variant}: expanded command counters")
        if any(
            edge["id"].startswith("E.L") and not edge["cable_id"]
            for edge in network["edges"]
        ):
            failures.append(f"dss-{variant}: line cable mapping")
    return total, failures


def main() -> None:
    with tempfile.TemporaryDirectory(prefix="griddiagnose-interop-matrix-") as temp:
        ami_total, ami_failures = run_ami_matrix(Path(temp))
    cim_total, cim_failures = run_cim_matrix()
    dss_total, dss_failures = run_dss_matrix()
    failures = ami_failures + cim_failures + dss_failures
    total = ami_total + cim_total + dss_total
    print(
        json.dumps(
            {
                "ami_variants": ami_total,
                "cim_variants": cim_total,
                "opendss_variants": dss_total,
                "total_variants": total,
                "failures": failures[:20],
            },
            indent=2,
        )
    )
    if failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
