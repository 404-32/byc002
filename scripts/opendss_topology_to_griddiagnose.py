#!/usr/bin/env python3
"""Convert a documented subset of OpenDSS topology commands to GridDiagnose."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path


OBJECT_RE = re.compile(
    r'^\s*New\s+"?([A-Za-z]+)\.([^\s"]+)"?\s+(.*)$',
    re.IGNORECASE,
)
PROPERTY_RE = re.compile(
    r'([A-Za-z][A-Za-z0-9_]*)\s*=\s*("([^"]*)"|\'([^\']*)\'|\[[^\]]*\]|\S+)'
)
REDIRECT_RE = re.compile(
    r'^\s*(?:Redirect|Compile)\s+(?:file=)?(?:"([^"]+)"|\'([^\']+)\'|(\S+))',
    re.IGNORECASE,
)
MAX_REDIRECT_DEPTH = 16
MAX_REDIRECT_BYTES = 2_097_152


class AdapterError(ValueError):
    pass


def expand_source(
    source: str,
    base_dir: Path | None,
    *,
    stack: tuple[Path, ...] = (),
    depth: int = 0,
    budget: list[int] | None = None,
) -> str:
    if budget is None:
        budget = [MAX_REDIRECT_BYTES]
    budget[0] -= len(source.encode("utf-8"))
    if budget[0] < 0:
        raise AdapterError("OpenDSS redirect expansion exceeds 2 MiB")
    if depth > MAX_REDIRECT_DEPTH:
        raise AdapterError("OpenDSS redirect depth exceeds its limit")
    output: list[str] = []
    for raw in source.splitlines():
        match = REDIRECT_RE.match(raw)
        if match is None:
            output.append(raw)
            continue
        if base_dir is None:
            raise AdapterError("Redirect requires an originating file path")
        raw_target = next(group for group in match.groups() if group)
        path = (base_dir / raw_target).resolve()
        try:
            path.relative_to(base_dir.resolve())
        except ValueError as error:
            raise AdapterError(
                f"Redirect escapes its base directory: {raw_target}"
            ) from error
        if path in stack:
            raise AdapterError(f"Redirect cycle detected at {path.name}")
        if path.suffix.lower() not in {".dss", ".txt"}:
            raise AdapterError(f"Redirect target has unsupported suffix: {path.name}")
        try:
            included = path.read_text(encoding="utf-8-sig")
        except OSError as error:
            raise AdapterError(f"cannot read Redirect target {path.name}") from error
        output.append(
            expand_source(
                included,
                path.parent,
                stack=(*stack, path),
                depth=depth + 1,
                budget=budget,
            )
        )
    return "\n".join(output)


def logical_lines(source: str) -> list[str]:
    result: list[str] = []
    pending = ""
    continuation = False
    for raw in source.splitlines():
        line = re.split(r"!|//", raw, maxsplit=1)[0].strip()
        if not line:
            continue
        if continuation:
            pending += " " + line.lstrip("~").strip()
            continuation = False
        elif line.startswith("~"):
            pending += " " + line[1:].strip()
        else:
            if pending:
                result.append(pending)
            pending = line
        if pending.endswith("~"):
            pending = pending[:-1].strip()
            continuation = True
        if not continuation:
            result.append(pending)
            pending = ""
    if pending and (not result or result[-1] != pending):
        result.append(pending)
    return result


def properties(text: str) -> dict[str, str]:
    result: dict[str, str] = {}
    for match in PROPERTY_RE.finditer(text):
        key = match.group(1).lower()
        raw = match.group(2)
        if raw.startswith("["):
            value = raw[1:-1].strip()
        else:
            value = raw.strip("\"'")
        result[key] = value
    return result


def logical_bus(value: str) -> str:
    bus = value.strip()
    if not bus:
        raise AdapterError("empty bus name")
    return bus.split(".", 1)[0]


def parse_network(
    source: str,
    source_dir: Path | None = None,
    *,
    expand_redirects: bool = True,
) -> tuple[dict, dict]:
    if expand_redirects:
        source = expand_source(source, source_dir)
    root = None
    nodes: dict[str, dict] = {}
    meter_buses: set[str] = set()
    edges: list[dict] = []
    counts = {
        "line": 0,
        "transformer": 0,
        "reactor": 0,
        "switch": 0,
        "load": 0,
        "meter": 0,
        "device": 0,
        "state_change": 0,
        "ignored": 0,
    }

    def require_bus(value: str | None, context: str) -> str:
        if not value:
            raise AdapterError(f"{context} requires bus1 or bus")
        return logical_bus(value)

    for line in logical_lines(source):
        match = OBJECT_RE.match(line)
        if match is None:
            lowered = line.lower()
            if lowered.startswith(("open ", "close ")):
                counts["state_change"] += 1
                continue
            if lowered.startswith(
                (
                    "set ",
                    "redirect ",
                    "compile ",
                    "solve",
                    "show ",
                    "plot ",
                    "export ",
                    "calcvoltagebases",
                    "edit ",
                    "clear",
                )
            ):
                counts["ignored"] += 1
                continue
            raise AdapterError(f"unsupported statement: {line}")
        kind = match.group(1).lower()
        name = match.group(2)
        values = properties(match.group(3))

        if kind == "circuit":
            root = require_bus(values.get("bus1") or values.get("bus"), "Circuit")
            nodes.setdefault(root, {"id": root})
        elif kind == "line":
            first = require_bus(values.get("bus1"), f"Line.{name}")
            second = require_bus(values.get("bus2"), f"Line.{name}")
            nodes.setdefault(first, {"id": first})
            nodes.setdefault(second, {"id": second})
            edges.append(
                {
                    "id": f"E.{name}",
                    "from": first,
                    "to": second,
                    "section": name,
                    "asset_id": values.get("asset") or values.get("name") or name,
                    "cable_id": values.get("cable") or name,
                    "cabinet_id": values.get("cabinet") or "",
                }
            )
            if values.get("switch", "").strip().lower() in {
                "yes",
                "true",
                "1",
            }:
                counts["switch"] += 1
            else:
                counts["line"] += 1
        elif kind == "reactor":
            first = require_bus(values.get("bus1"), f"{kind.title()}.{name}")
            second = require_bus(values.get("bus2"), f"{kind.title()}.{name}")
            nodes.setdefault(first, {"id": first})
            nodes.setdefault(second, {"id": second})
            edges.append(
                {
                    "id": f"E.{name}",
                    "from": first,
                    "to": second,
                    "section": name,
                    "asset_id": values.get("asset") or name,
                    "cabinet_id": values.get("cabinet") or "",
                }
            )
            counts["reactor"] += 1
        elif kind == "transformer":
            raw_buses = values.get("buses") or values.get("bus")
            buses = [logical_bus(item) for item in re.split(r"[\s,]+", raw_buses or "") if item]
            if len(buses) < 2:
                raise AdapterError(f"Transformer.{name} needs at least two buses")
            for bus in buses:
                nodes.setdefault(bus, {"id": bus})
            for index in range(len(buses) - 1):
                edges.append(
                    {
                        "id": f"E.{name}.{index + 1}",
                        "from": buses[index],
                        "to": buses[index + 1],
                        "section": name,
                        "asset_id": values.get("asset") or name,
                        "cabinet_id": values.get("cabinet") or "",
                    }
                )
            counts["transformer"] += 1
        elif kind == "load":
            bus = require_bus(values.get("bus1") or values.get("bus"), f"Load.{name}")
            nodes.setdefault(bus, {"id": bus})
            meter_buses.add(bus)
            counts["load"] += 1
        elif kind == "energymeter":
            bus_value = values.get("bus1") or values.get("bus")
            if bus_value:
                bus = logical_bus(bus_value)
                nodes.setdefault(bus, {"id": bus})
                meter_buses.add(bus)
            counts["meter"] += 1
        elif kind in {
            "linecode",
            "linegeometry",
            "loadshape",
            "tshape",
            "xycurve",
            "capacitor",
            "fault",
            "fuse",
            "recloser",
            "regcontrol",
            "monitor",
            "generator",
        }:
            counts["device"] += 1
        else:
            counts["ignored"] += 1

    if root is None:
        raise AdapterError("a New Circuit statement with bus1 is required")
    if root not in nodes:
        raise AdapterError("circuit source bus is absent from the topology")
    if not edges:
        raise AdapterError("no supported line or transformer edges were found")

    ordered_ids = [root, *sorted(node_id for node_id in nodes if node_id != root)]
    network_nodes = [
        {
            "id": node_id,
            "label": node_id,
            "kind": "source"
            if node_id == root
            else "meter"
            if node_id in meter_buses
            else "junction",
        }
        for node_id in ordered_ids
    ]
    return {
        "root": root,
        "nodes": network_nodes,
        "edges": edges,
    }, counts


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("dss", type=Path)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    try:
        network, counts = parse_network(
            args.dss.read_text(encoding="utf-8-sig"),
            args.dss.resolve().parent,
        )
    except (OSError, AdapterError) as error:
        raise SystemExit(f"OpenDSS adapter: {error}") from error

    payload = json.dumps(network, ensure_ascii=False, indent=2) + "\n"
    if args.out is None:
        print(payload, end="")
    else:
        if args.out.exists():
            raise SystemExit(f"OpenDSS adapter: refusing to overwrite {args.out}")
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(payload, encoding="utf-8")
    print(
        "OpenDSS adapter: "
        f"{len(network['nodes'])} nodes, {len(network['edges'])} edges; "
        f"lines={counts['line']}, transformers={counts['transformer']}, "
        f"reactors={counts['reactor']}, switches={counts['switch']}, "
        f"loads={counts['load']}, meters={counts['meter']}, "
        f"devices={counts['device']}, state_changes={counts['state_change']}",
        file=__import__("sys").stderr,
    )


if __name__ == "__main__":
    main()
