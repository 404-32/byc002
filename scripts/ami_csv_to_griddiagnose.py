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
    "a_current",
    "b_current",
    "c_current",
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
) -> dict:
    network = read_network(network_path)
    network_nodes = {node["id"] for node in network["nodes"]}
    rows: list[dict] = []
    latest_by_node: dict[str, dict] = {}

    with csv_path.open("r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        if reader.fieldnames is None or set(reader.fieldnames) != REQUIRED_COLUMNS:
            raise AdapterError(
                "CSV columns must exactly match: "
                + ",".join(sorted(REQUIRED_COLUMNS))
            )
        for line, source in enumerate(reader, start=2):
            node_id = source["node_id"].strip()
            if not node_id:
                raise AdapterError(f"line {line}: node_id is empty")
            if node_id not in network_nodes:
                raise AdapterError(
                    f"line {line}: node {node_id!r} is absent from the network"
                )
            state = source["state"].strip().lower() or "unknown"
            if state not in VALID_STATES:
                raise AdapterError(f"line {line}: unsupported state {state!r}")
            timestamp = parse_number(source, "timestamp", line)
            row = {
                "node_id": node_id,
                "timestamp": timestamp,
                "state": state,
                "a_voltage": parse_non_negative(source, "a_voltage", line),
                "b_voltage": parse_non_negative(source, "b_voltage", line),
                "c_voltage": parse_non_negative(source, "c_voltage", line),
                "a_current": parse_non_negative(source, "a_current", line),
                "b_current": parse_non_negative(source, "b_current", line),
                "c_current": parse_non_negative(source, "c_current", line),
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

    return {
        "schema": "griddiagnose.input.v1",
        "analysis_time": resolved_analysis_time,
        "network": network,
        "observations": observations,
        "phase_readings": phase_readings,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("csv", type=Path)
    parser.add_argument("--network", type=Path, required=True)
    parser.add_argument("--analysis-time", type=float)
    parser.add_argument("--stale-after", type=float, default=300.0)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    if args.stale_after <= 0.0:
        raise SystemExit("AMI adapter: --stale-after must be positive")

    try:
        document = convert(
            args.csv,
            args.network,
            args.analysis_time,
            args.stale_after,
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
