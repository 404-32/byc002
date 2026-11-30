#!/usr/bin/env python3
"""Convert normalized AMI phase telemetry CSV into the GridDiagnose contract."""

from __future__ import annotations

import argparse
import csv
import json
from pathlib import Path


REQUIRED_COLUMNS = {
    "node_id",
    "timestamp",
    "state",
    "a_voltage",
    "b_voltage",
    "c_voltage",
}
OPTIONAL_COLUMNS = {
    "a_current",
    "b_current",
    "c_current",
    "source_id",
    "phase",
    "nominal_voltage",
    "asset_id",
}
VALID_STATES = {
    "energized",
    "powered",
    "on",
    "outage",
    "off",
    "lost",
    "unknown",
    "blind",
}


class AdapterError(ValueError):
    pass


COLUMN_ALIASES = {
    "node_id": {"node_id", "MeterID", "MeterId", "DeviceId", "ServicePoint"},
    "timestamp": {"timestamp", "ReadTime", "ReadingTime", "TimeStamp", "Timestamp"},
    "state": {"state", "ServicePointStatus", "Status", "PowerState"},
    "a_voltage": {"a_voltage", "VoltageA", "V1", "VAN"},
    "b_voltage": {"b_voltage", "VoltageB", "V2", "VBN"},
    "c_voltage": {"c_voltage", "VoltageC", "V3", "VCN"},
    "a_current": {"a_current", "CurrentA", "I1", "IAN"},
    "b_current": {"b_current", "CurrentB", "I2", "IBN"},
    "c_current": {"c_current", "CurrentC", "I3", "ICN"},
    "source_id": {"source_id", "SourceId", "CollectorId", "HeadEndSource"},
    "phase": {"phase", "PhaseCode", "Phase"},
    "nominal_voltage": {"nominal_voltage", "NominalVoltage", "VoltageBase"},
    "asset_id": {"asset_id", "AssetId", "ServicePointAssetId"},
}


def load_mapping(path: Path | None) -> tuple[dict[str, str], dict[str, str]]:
    if path is None:
        return {}, {}
    try:
        document = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise AdapterError(f"cannot read mapping: {error}") from error
    if document.get("schema") != "griddiagnose.ami-mapping.v1":
        raise AdapterError("mapping schema must be griddiagnose.ami-mapping.v1")
    columns = document.get("columns", {})
    states = document.get("states", {})
    if not isinstance(columns, dict) or not isinstance(states, dict):
        raise AdapterError("mapping columns and states must be objects")
    canonical = REQUIRED_COLUMNS | OPTIONAL_COLUMNS
    for key, value in columns.items():
        if key not in canonical or not isinstance(value, str) or not value:
            raise AdapterError(f"invalid AMI column mapping for {key!r}")
    if not isinstance(states, dict) or not all(
        isinstance(key, str) and isinstance(value, str)
        for key, value in states.items()
    ):
        raise AdapterError("AMI state aliases must map strings to strings")
    return columns, states


def mapped_headers(
    headers: set[str],
    configured: dict[str, str],
) -> dict[str, str | None]:
    result: dict[str, str | None] = {}
    for canonical in REQUIRED_COLUMNS | OPTIONAL_COLUMNS:
        explicit = configured.get(canonical)
        if explicit is not None:
            if explicit not in headers:
                raise AdapterError(
                    f"mapped column {explicit!r} for {canonical} is absent"
                )
            result[canonical] = explicit
            continue
        aliases = COLUMN_ALIASES.get(canonical, {canonical})
        matches = sorted(headers & aliases)
        if len(matches) > 1:
            raise AdapterError(
                f"ambiguous columns for {canonical}: {', '.join(matches)}"
            )
        result[canonical] = matches[0] if matches else None
    return result


def parse_number(row: dict[str, str], column: str, line: int) -> float:
    raw = row[column].strip()
    try:
        value = float(raw)
    except ValueError as error:
        raise AdapterError(f"line {line}: {column} is not numeric") from error
    if not value == value or value in (float("inf"), float("-inf")):
        raise AdapterError(f"line {line}: {column} must be finite")
    return value


def parse_non_negative(
    row: dict[str, str],
    column: str,
    line: int,
) -> float:
    value = parse_number(row, column, line)
    if value < 0.0:
        raise AdapterError(f"line {line}: {column} must be non-negative")
    return value


def read_network(path: Path) -> dict:
    document = json.loads(path.read_text(encoding="utf-8"))
    network = document.get("network", document)
    if not isinstance(network, dict):
        raise AdapterError("network file must contain a network object")
    return network


def convert(
    csv_path: Path,
    network_path: Path,
    analysis_time: float | None,
    stale_after_sec: float,
    default_nominal_voltage: float = 230.0,
    mapping_path: Path | None = None,
) -> dict:
    column_mapping, state_aliases = load_mapping(mapping_path)
    network = read_network(network_path)
    network_nodes = {node["id"] for node in network["nodes"]}
    rows: list[dict] = []
    latest_by_node: dict[str, dict] = {}

    with csv_path.open("r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        headers = set(reader.fieldnames or [])
        mapped = mapped_headers(headers, column_mapping)
        missing = {key for key, value in mapped.items() if value is None and key in REQUIRED_COLUMNS}
        if missing:
            raise AdapterError("CSV columns missing=" + ",".join(sorted(missing)))
        def field(source: dict[str, str], canonical: str) -> str:
            column = mapped.get(canonical)
            return source.get(column, "") if column else ""
        for line, source in enumerate(reader, start=2):
            node_id = field(source, "node_id").strip()
            if not node_id:
                raise AdapterError(f"line {line}: node_id is empty")
            if node_id not in network_nodes:
                raise AdapterError(
                    f"line {line}: node {node_id!r} is absent from the network"
                )
            raw_state = field(source, "state").strip()
            state = state_aliases.get(raw_state, raw_state).strip().lower() or "unknown"
            if state not in VALID_STATES:
                raise AdapterError(f"line {line}: unsupported state {state!r}")
            timestamp_column = mapped["timestamp"]
            timestamp = parse_number(
                {timestamp_column: field(source, "timestamp")},
                timestamp_column,
                line,
            )
            phase = field(source, "phase").strip().upper() or "A"
            if phase not in {"A", "B", "C"}:
                raise AdapterError(f"line {line}: phase must be A, B, or C")
            source_id = field(source, "source_id").strip() or f"{node_id}:ami"
            asset_id = field(source, "asset_id").strip() or node_id
            nominal_raw = field(source, "nominal_voltage").strip()
            nominal_voltage = (
                parse_non_negative(
                    {mapped["nominal_voltage"]: nominal_raw},
                    mapped["nominal_voltage"],
                    line,
                )
                if nominal_raw
                else default_nominal_voltage
            )
            if nominal_voltage <= 0.0:
                raise AdapterError(
                    f"line {line}: nominal_voltage must be positive"
                )
            def optional_current(column: str) -> float:
                mapped_column = mapped.get(column)
                raw = field(source, column).strip()
                return (
                    parse_non_negative(
                        {mapped_column: raw},
                        mapped_column,
                        line,
                    )
                    if raw
                    else -1.0
                )

            def required_voltage(column: str) -> float:
                mapped_column = mapped[column]
                return parse_non_negative(
                    {mapped_column: field(source, column)},
                    mapped_column,
                    line,
                )

            row = {
                "node_id": node_id,
                "timestamp": timestamp,
                "state": state,
                "a_voltage": required_voltage("a_voltage"),
                "b_voltage": required_voltage("b_voltage"),
                "c_voltage": required_voltage("c_voltage"),
                "a_current": optional_current("a_current"),
                "b_current": optional_current("b_current"),
                "c_current": optional_current("c_current"),
                "source_id": source_id,
                "asset_id": asset_id,
                "phase": phase,
                "nominal_voltage": nominal_voltage,
            }
            rows.append(row)
            previous = latest_by_node.get(node_id)
            if previous is None or timestamp >= previous["timestamp"]:
                latest_by_node[node_id] = row

    if not rows:
        raise AdapterError("CSV contains no telemetry rows")

    observed_end = max(row["timestamp"] for row in rows)
    resolved_analysis_time = (
        observed_end if analysis_time is None else analysis_time
    )
    observations = [
        {
            "node_id": row["node_id"],
            "state": row["state"],
            "confidence": 1.0,
            "observed_at": row["timestamp"],
        }
        for row in sorted(latest_by_node.values(), key=lambda item: item["node_id"])
    ]
    phase_readings = [
        {
            key: row[key]
            for key in (
                "node_id",
                "timestamp",
                "a_voltage",
                "b_voltage",
                "c_voltage",
                "a_current",
                "b_current",
                "c_current",
                "source_id",
                "asset_id",
            )
        }
        for row in sorted(rows, key=lambda item: (item["node_id"], item["timestamp"]))
    ]
    stale_nodes = [
        row["node_id"]
        for row in latest_by_node.values()
        if resolved_analysis_time - row["timestamp"] > stale_after_sec
    ]
    if stale_nodes:
        state = "unknown"
        for observation in observations:
            if observation["node_id"] in stale_nodes:
                observation["state"] = state

    voltage_rows: dict[tuple[str, str, str], list[tuple[float, float]]] = {}
    for row in rows:
        phase_key = row["phase"].lower()
        phase_voltage = row[f"{phase_key}_voltage"]
        key = (row["node_id"], row["source_id"], row["phase"])
        voltage_rows.setdefault(key, []).append(
            (row["timestamp"], phase_voltage)
        )
    voltage_series = [
        {
            "node_id": node_id,
            "source_id": source_id,
            "phase": phase,
            "nominal_voltage": next(
                row["nominal_voltage"]
                for row in rows
                if (
                    row["node_id"],
                    row["source_id"],
                    row["phase"],
                )
                == (node_id, source_id, phase)
            ),
            "samples": [
                {"timestamp": timestamp, "voltage": voltage}
                for timestamp, voltage in sorted(samples)
            ],
        }
        for (node_id, source_id, phase), samples in sorted(
            voltage_rows.items()
        )
    ]

    return {
        "schema": "griddiagnose.input.v1",
        "analysis_time": resolved_analysis_time,
        "network": network,
        "observations": observations,
        "phase_readings": phase_readings,
        "voltage_series": voltage_series,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("csv", type=Path)
    parser.add_argument("--network", type=Path, required=True)
    parser.add_argument("--analysis-time", type=float)
    parser.add_argument("--stale-after", type=float, default=300.0)
    parser.add_argument("--default-nominal-voltage", type=float, default=230.0)
    parser.add_argument("--mapping", type=Path)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    if args.stale_after <= 0.0:
        raise SystemExit("AMI adapter: --stale-after must be positive")
    if args.default_nominal_voltage <= 0.0:
        raise SystemExit("AMI adapter: --default-nominal-voltage must be positive")

    try:
        document = convert(
            args.csv,
            args.network,
            args.analysis_time,
            args.stale_after,
            args.default_nominal_voltage,
            args.mapping,
        )
    except (OSError, json.JSONDecodeError, AdapterError) as error:
        raise SystemExit(f"AMI adapter: {error}") from error

    payload = json.dumps(document, ensure_ascii=False, indent=2) + "\n"
    if args.out is None:
        print(payload, end="")
        return
    if args.out.exists():
        raise SystemExit(f"AMI adapter: refusing to overwrite {args.out}")
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(payload, encoding="utf-8")


if __name__ == "__main__":
    main()
