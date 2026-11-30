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

import ezdxf
from jsonschema import Draft202012Validator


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
            manifest_schema = json.loads(
                (ROOT / "schema/griddiagnose-bundle.schema.json").read_text(
                    encoding="utf-8"
                )
            )
            errors = list(
                Draft202012Validator(manifest_schema).iter_errors(manifest)
            )
            if errors:
                raise SystemExit(f"bundle manifest schema mismatch: {errors[0].message}")
            for name, record in manifest["files"].items():
                digest = hashlib.sha256(archive.read(name)).hexdigest()
                if digest != record["sha256"]:
                    raise SystemExit(f"bundle hash mismatch: {name}")
            if b"ENTITIES" not in archive.read("topology.dxf"):
                raise SystemExit("DXF bundle entry is invalid")
            dxf_path = Path(temp) / "verified.dxf"
            dxf_path.write_bytes(archive.read("topology.dxf"))
            try:
                cad = ezdxf.readfile(dxf_path)
            except Exception as error:  # noqa: BLE001 - report parser failure
                raise SystemExit(f"DXF parser rejected bundle: {error}") from error
            entity_types = {entity.dxftype() for entity in cad.modelspace()}
            if not {"LINE", "CIRCLE", "TEXT"}.issubset(entity_types):
                raise SystemExit(f"DXF entity types are incomplete: {entity_types}")
            entity_layers = {
                entity.dxf.layer for entity in cad.modelspace()
            }
            if not {"GRID_SECTION", "GRID_LABEL"}.issubset(entity_layers):
                raise SystemExit(
                    f"DXF entity layers are incomplete: {entity_layers}"
                )
            if b"<svg" not in archive.read("topology.svg"):
                raise SystemExit("SVG bundle entry is invalid")
            if b"FeatureCollection" not in archive.read("topology.geojson"):
                raise SystemExit("GeoJSON bundle entry is invalid")
        print(
            json.dumps(
                {
                    "entries": 8,
                    "trace_id": manifest["trace_id"],
                    "dxf_parser": "ezdxf",
                    "dxf_entity_types": sorted(entity_types),
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
