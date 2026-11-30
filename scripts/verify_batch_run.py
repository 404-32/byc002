#!/usr/bin/env python3
"""Verify batch failure isolation and bounded output."""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="griddiagnose-batch-") as temp:
        root = Path(temp)
        invalid = root / "invalid.json"
        invalid.write_text('{"schema":"wrong"}', encoding="utf-8")
        manifest = root / "jobs.json"
        manifest.write_text(
            json.dumps(
                {
                    "schema": "griddiagnose.batch.v1",
                    "jobs": [
                        {
                            "id": "combined",
                            "input": str(
                                (ROOT / "examples/griddiagnose_multimodel.json").resolve()
                            ),
                        },
                        {"id": "invalid", "input": str(invalid)},
                        {
                            "id": "ami",
                            "input": str((ROOT / "examples/ami_snapshot.json").resolve()),
                        },
                    ],
                }
            ),
            encoding="utf-8",
        )
        output = root / "summary.json"
        completed = subprocess.run(
            [
                sys.executable,
                "scripts/batch_diagnose.py",
                str(manifest),
                "--bin",
                str(args.bin.resolve()),
                "--node",
                args.node,
                "--out",
                str(output),
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if completed.returncode != 2:
            raise SystemExit(completed.stderr or "batch failure exit was not 2")
        summary = json.loads(output.read_text(encoding="utf-8"))
        if summary["passed"] != 2 or summary["failed"] != 1:
            raise SystemExit(f"batch failure isolation mismatch: {summary}")
        if summary["all_passed"]:
            raise SystemExit("batch summary incorrectly reported all_passed")
        if len(summary["manifest_sha256"]) != 64:
            raise SystemExit("batch manifest hash is invalid")
        print(json.dumps({"passed": 2, "failed": 1, "isolated": True}, indent=2))


if __name__ == "__main__":
    main()
