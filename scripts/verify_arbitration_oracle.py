#!/usr/bin/env python3
"""Classify committed contrast inputs independently and compare the CLI."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def latest_phase(readings: list[dict]) -> list[dict]:
    latest: dict[str, dict] = {}
    for reading in readings:
        current = latest.get(reading["node_id"])
        if current is None or reading["timestamp"] >= current["timestamp"]:
            latest[reading["node_id"]] = reading
    return list(latest.values())


def independently_classify(case: dict) -> str:
    network = case.get("network")
    if any(
        link["declared_parent"] != link["observed_parent"]
        for link in case.get("topology_links", [])
    ):
        return "topology_issue"
    if network is not None:
        adjacency: dict[str, set[str]] = {
            node["id"]: set() for node in network["nodes"]
        }
        for edge in network["edges"]:
            adjacency[edge["from"]].add(edge["to"])
            adjacency[edge["to"]].add(edge["from"])
        seen: set[str] = set()
        components = 0
        for node in adjacency:
            if node in seen:
                continue
            components += 1
            stack = [node]
            while stack:
                current = stack.pop()
                if current in seen:
                    continue
                seen.add(current)
                stack.extend(adjacency[current])
        cycle_rank = len(network["edges"]) - len(network["nodes"]) + components
        if cycle_rank > 0:
            return "model_inapplicable"

    readings = latest_phase(case.get("phase_readings", []))
    phase_loss = [
        reading
        for reading in readings
        if sum(
            reading[key] >= 0.15 * 230.0
            for key in ("a_voltage", "b_voltage", "c_voltage")
        )
        < 3
    ]
    if phase_loss:
        current_support = False
        current_conflict = False
        for reading in phase_loss:
            for phase, voltage_key, current_key in (
                ("A", "a_voltage", "a_current"),
                ("B", "b_voltage", "b_current"),
                ("C", "c_voltage", "c_current"),
            ):
                if reading.get(voltage_key, 0.0) >= 0.15 * 230.0:
                    continue
                active_currents = [
                    reading[key]
                    for key in ("a_current", "b_current", "c_current")
                    if key != current_key and key in reading
                ]
                missing_current = reading.get(current_key)
                if missing_current is None or not active_currents:
                    continue
                active_mean = sum(active_currents) / len(active_currents)
                if missing_current > 0.15 * active_mean:
                    current_conflict = True
                else:
                    current_support = True
        if current_conflict:
            return "measurement_issue"
        if current_support or len(phase_loss) >= 2:
            return "supply_fault"
        return "undetermined"

    series = case.get("voltage_series", [])
    if series:
        low_sources = []
        normal_sources = []
        for item in series:
            if not item["samples"]:
                continue
            latest = max(item["samples"], key=lambda point: point["timestamp"])
            if latest["voltage"] < 0.9 * item.get("nominal_voltage", 230.0):
                low_sources.append((item["node_id"], item.get("source_id")))
            else:
                normal_sources.append((item["node_id"], item.get("source_id")))
        low_nodes = {node for node, _ in low_sources}
        if low_sources:
            if any(
                any(
                    normal_node == low_node and normal_source != low_source
                    for normal_node, normal_source in normal_sources
                )
                for low_node, low_source in low_sources
            ):
                return "measurement_issue"
            if len(low_sources) >= 2:
                return "supply_fault"
            if len(low_nodes) == 1:
                return "undetermined"

    return "no_incident"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    cli = args.bin.resolve()
    failures = []
    checks = 0

    paths = sorted(
        path
        for path in (ROOT / "examples" / "contrasts").glob("*.json")
        if not path.stem.endswith("_output")
    )
    with tempfile.TemporaryDirectory(prefix="griddiagnose-arbitration-") as temp:
        temp_root = Path(temp)
        for index, path in enumerate(paths):
            case = json.loads(path.read_text(encoding="utf-8"))
            expected = independently_classify(case)
            case["schema"] = "griddiagnose.input.v1"
            case_path = temp_root / f"case-{index}.json"
            case_path.write_text(json.dumps(case), encoding="utf-8")
            completed = subprocess.run(
                [args.node, str(cli), "diagnose", str(case_path), "--json"],
                cwd=ROOT,
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=False,
            )
            checks += 1
            if completed.returncode != 0:
                failures.append(f"{path.name}: CLI failed: {completed.stderr.strip()}")
                continue
            actual = json.loads(completed.stdout)["arbitration"]["primary_class"]
            if actual != expected:
                failures.append(
                    f"{path.name}: oracle expected {expected}, CLI returned {actual}"
                )

    print(
        json.dumps(
            {
                "cases": checks,
                "failures": failures,
            },
            indent=2,
        )
    )
    if failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
