#!/usr/bin/env python3
"""Verify the host benchmark manifest and local runner path."""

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
    with tempfile.TemporaryDirectory(prefix="griddiagnose-host-bench-") as temp:
        root = Path(temp)
        plan = root / "plan.json"
        plan.write_text(
            json.dumps(
                {
                    "schema": "griddiagnose.host-benchmark-plan.v1",
                    "runs": 2,
                    "hosts": [
                        {
                            "id": "sample-a",
                            "transport": "local",
                            "node": args.node,
                            "bin": str(args.bin.resolve()),
                        },
                        {
                            "id": "sample-b",
                            "transport": "local",
                            "node": args.node,
                            "bin": str(args.bin.resolve()),
                        },
                    ],
                }
            ),
            encoding="utf-8",
        )
        output = root / "result.json"
        completed = subprocess.run(
            [
                sys.executable,
                "scripts/benchmark_hosts.py",
                "--plan",
                str(plan),
                "--out",
                str(output),
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if completed.returncode != 0:
            raise SystemExit(completed.stderr or completed.stdout)
        result = json.loads(output.read_text(encoding="utf-8"))
    if result["schema"] != "griddiagnose.host-benchmark.v1":
        raise SystemExit("host benchmark result schema mismatch")
    if len(result["results"]) != 2 or not all(
        item["passed"] and item["output_bytes"] > 0 for item in result["results"]
    ):
        raise SystemExit("host benchmark did not execute both hosts")
    print(json.dumps({"hosts": 2, "runs": 2, "passed": True}, indent=2))


if __name__ == "__main__":
    main()
