#!/usr/bin/env python3
"""Verify the complete diagnostic export bundle and CAD-compatible DXF."""

from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="griddiagnose-bundle-check-") as temp:
        bundle = Path(temp) / "diagnosis.zip"
        completed = subprocess.run(
            [
                sys.executable,
                "scripts/export_bundle.py",
                "examples/griddiagnose_multimodel.json",
                "--bin",
                str(args.bin.resolve()),
                "--node",
                args.node,
                "--out",
                str(bundle),
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if completed.returncode != 0:
            raise SystemExit(completed.stderr or completed.stdout)
        with zipfile.ZipFile(bundle) as archive:
            expected = {
                "input.json",
                "report.json",
                "report.html",
                "findings.csv",
                "topology.svg",
                "topology.geojson",
                "topology.dxf",
                "manifest.json",
            }
            if set(archive.namelist()) != expected:
                raise SystemExit(f"bundle entries mismatch: {archive.namelist()}")
            manifest = json.loads(archive.read("manifest.json"))
            for name, record in manifest["files"].items():
                digest = hashlib.sha256(archive.read(name)).hexdigest()
                if digest != record["sha256"]:
                    raise SystemExit(f"bundle hash mismatch: {name}")
            if b"ENTITIES" not in archive.read("topology.dxf"):
                raise SystemExit("DXF bundle entry is invalid")
            if b"<svg" not in archive.read("topology.svg"):
                raise SystemExit("SVG bundle entry is invalid")
            if b"FeatureCollection" not in archive.read("topology.geojson"):
                raise SystemExit("GeoJSON bundle entry is invalid")
        print(json.dumps({"entries": 8, "trace_id": manifest["trace_id"]}, indent=2))


if __name__ == "__main__":
    main()
