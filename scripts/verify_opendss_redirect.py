#!/usr/bin/env python3
"""Verify bounded recursive OpenDSS Redirect and Compile expansion."""

from __future__ import annotations

import tempfile
from pathlib import Path

from opendss_topology_to_griddiagnose import AdapterError, parse_network


def expect_error(source: str, root: Path, expected: str) -> None:
    try:
        parse_network(source, root)
    except AdapterError as error:
        if expected not in str(error):
            raise SystemExit(f"unexpected redirect error: {error}") from error
    else:
        raise SystemExit(f"redirect error was accepted: {expected}")


def main() -> None:
    with tempfile.TemporaryDirectory(prefix="griddiagnose-redirect-") as temp:
        root = Path(temp)
        (root / "nested").mkdir()
        (root / "nested" / "devices.dss").write_text(
            "New Reactor.R1 bus1=B2 bus2=B3\n"
            "New XYCurve.curve1 npts=2 xarray=[0 1] yarray=[0 1]\n",
            encoding="utf-8",
        )
        (root / "topology.dss").write_text(
            "New Line.L1 phases=3 bus1=B1 bus2=B2 cable=CABLE-1\n"
            "Redirect nested/devices.dss\n",
            encoding="utf-8",
        )
        source = (
            "New Circuit.demo basekv=0.4 bus1=B0\n"
            "Redirect topology.dss\n"
            "New Load.load1 bus1=B3 kW=1\n"
        )
        network, counts = parse_network(source, root)
        expected_nodes = {"B0", "B1", "B2", "B3"}
        expected_edges = {"E.L1", "E.R1"}
        if {node["id"] for node in network["nodes"]} != expected_nodes:
            raise SystemExit("recursive Redirect lost topology nodes")
        if {edge["id"] for edge in network["edges"]} != expected_edges:
            raise SystemExit("recursive Redirect lost topology edges")
        if counts["reactor"] != 1 or counts["device"] != 1:
            raise SystemExit("recursive Redirect lost object counters")

        (root / "cycle-a.dss").write_text(
            "Redirect cycle-b.dss\n", encoding="utf-8"
        )
        (root / "cycle-b.dss").write_text(
            "Redirect cycle-a.dss\n", encoding="utf-8"
        )
        expect_error(
            "New Circuit.c bus1=B0\nRedirect cycle-a.dss\n",
            root,
            "cycle",
        )
        expect_error(
            "New Circuit.c bus1=B0\nRedirect ../escape.dss\n",
            root,
            "escapes",
        )
        (root / "too-deep.dss").write_text(
            "Redirect too-deep.dss\n", encoding="utf-8"
        )
        expect_error(
            "New Circuit.c bus1=B0\nRedirect too-deep.dss\n",
            root,
            "cycle",
        )
        print("recursive OpenDSS Redirect expansion verified")


if __name__ == "__main__":
    main()
