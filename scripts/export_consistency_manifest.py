#!/usr/bin/env python3
"""Export deterministic CLI result digests for cross-platform comparison."""

from __future__ import annotations

import argparse
import hashlib
import json
import platform
import subprocess
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    cases = {}
    for name, relative in (
        ("combined", "examples/griddiagnose_multimodel.json"),
        ("ami", "examples/ami_snapshot.json"),
    ):
        completed = subprocess.run(
            [args.node, str(args.bin.resolve()), "diagnose", relative, "--json"],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if completed.returncode != 0:
            raise SystemExit(completed.stderr)
        parsed = json.loads(completed.stdout)
        canonical = json.dumps(parsed, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
        cases[name] = {
            "sha256": hashlib.sha256(canonical.encode("utf-8")).hexdigest(),
            "trace_id": parsed["provenance"]["trace_id"],
            "primary_class": parsed["arbitration"]["primary_class"],
        }
    manifest = {
        "schema": "griddiagnose.consistency.v1",
        "platform": platform.system().lower(),
        "machine": platform.machine().lower(),
        "cases": cases,
    }
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()
