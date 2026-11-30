#!/usr/bin/env python3
"""Verify the MoonBit-native batch runner, isolation, and bounded output."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

from jsonschema import Draft202012Validator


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
                            "config": {
                                "multi_fault_strategy": "set-cover",
                                "profile_version": "batch-combined-test",
                            },
                        },
                        {"id": "invalid", "input": str(invalid)},
                        {
                            "id": "ami",
                            "input": str((ROOT / "examples/ami_snapshot.json").resolve()),
                            "config": {
                                "multi_fault_strategy": "greedy",
                                "profile_version": "batch-ami-test",
                                "undervoltage_ratio": 0.88,
                            },
                        },
                    ],
                }
            ),
            encoding="utf-8",
        )
        output = root / "summary.json"
        completed = subprocess.run(
            [
                args.node,
                str(args.bin.resolve()),
                "batch",
                str(manifest),
                "--json",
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
        schema = json.loads(
            (ROOT / "schema/griddiagnose-batch-result.schema.json").read_text(
                encoding="utf-8"
            )
        )
        errors = list(Draft202012Validator(schema).iter_errors(summary))
        if errors:
            raise SystemExit(f"batch result schema mismatch: {errors[0].message}")
        if summary["passed"] != 2 or summary["failed"] != 1:
            raise SystemExit(f"batch failure isolation mismatch: {summary}")
        if summary["all_passed"]:
            raise SystemExit("batch summary incorrectly reported all_passed")
        if len(summary["manifest_sha256"]) != 64:
            raise SystemExit("batch manifest hash is invalid")
        result_ids = {item["id"] for item in summary["results"]}
        if result_ids != {"combined", "invalid", "ami"}:
            raise SystemExit("native batch did not preserve all job results")
        passing = [item for item in summary["results"] if item["status"] == "pass"]
        if any(
            len(item["input_sha256"]) != 64
            or len(item["config_sha256"]) != 64
            or item["engine_version"] == ""
            for item in passing
        ):
            raise SystemExit("native batch did not bind provenance per job")
        config_hashes = {item["config_sha256"] for item in passing}
        if len(config_hashes) != len(passing):
            raise SystemExit("native batch did not bind per-job configuration")
        repeated = subprocess.run(
            [
                args.node,
                str(args.bin.resolve()),
                "batch",
                str(manifest),
                "--json",
                "--out",
                str(output),
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if repeated.returncode != 4:
            raise SystemExit("native batch overwrote an existing summary")
        cancelled_output = root / "cancelled.json"
        marker = root / "cancel.flag"
        marker.write_text("stop", encoding="utf-8")
        cancelled = subprocess.run(
            [
                args.node,
                str(args.bin.resolve()),
                "batch",
                str(manifest),
                "--json",
                "--cancel-file",
                str(marker),
                "--out",
                str(cancelled_output),
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if cancelled.returncode != 5:
            raise SystemExit("native batch cancellation did not return exit 5")
        if cancelled_output.exists():
            raise SystemExit("native batch cancellation wrote a partial summary")
        print(
            json.dumps(
                {
                    "passed": 2,
                    "failed": 1,
                    "isolated": True,
                    "native": True,
                    "cancel": True,
                },
                indent=2,
            )
        )


if __name__ == "__main__":
    main()
