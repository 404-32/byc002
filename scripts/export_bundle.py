#!/usr/bin/env python3
"""Create a reproducible JSON/HTML/CSV/SVG/DXF diagnostic ZIP bundle."""

from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
import tempfile
import zipfile
from pathlib import Path

from network_to_dxf import network_to_dxf


def run(node: str, cli: Path, source: Path, format_name: str, output: Path) -> None:
    completed = subprocess.run(
        [
            node,
            str(cli),
            "diagnose",
            str(source),
            "--format",
            format_name,
            "--out",
            str(output),
        ],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    if completed.returncode != 0:
        raise RuntimeError(completed.stderr.strip() or completed.stdout.strip())


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    if args.out.exists():
        raise SystemExit(f"bundle: refusing to overwrite {args.out}")
    source = args.input.resolve()
    cli = args.bin.resolve()
    with tempfile.TemporaryDirectory(prefix="griddiagnose-bundle-") as temp:
        root = Path(temp)
        outputs = {
            "report.json": ("json", root / "report.json"),
            "report.html": ("html", root / "report.html"),
            "findings.csv": ("csv", root / "findings.csv"),
            "topology.svg": ("svg", root / "topology.svg"),
            "topology.geojson": ("geojson", root / "topology.geojson"),
        }
        for _, (format_name, output) in outputs.items():
            run(args.node, cli, source, format_name, output)
        document = json.loads(source.read_text(encoding="utf-8"))
        network = document["network"]
        (root / "topology.dxf").write_text(network_to_dxf(network), encoding="utf-8")
        report = json.loads((root / "report.json").read_text(encoding="utf-8"))
        files = {
            "input.json": source.read_bytes(),
            **{
                name: output.read_bytes()
                for name, (_, output) in outputs.items()
            },
            "topology.dxf": (root / "topology.dxf").read_bytes(),
        }
        manifest = {
            "schema": "griddiagnose.bundle.v1",
            "trace_id": report["provenance"]["trace_id"],
            "input_sha256": report["provenance"]["input_sha256"],
            "files": {
                name: {
                    "bytes": len(content),
                    "sha256": hashlib.sha256(content).hexdigest(),
                }
                for name, content in sorted(files.items())
            },
        }
        args.out.parent.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(args.out, "x", compression=zipfile.ZIP_DEFLATED) as archive:
            for name, content in files.items():
                archive.writestr(name, content)
            archive.writestr(
                "manifest.json",
                json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
            )
    print(f"bundle written with {len(files) + 1} entries")


if __name__ == "__main__":
    main()
