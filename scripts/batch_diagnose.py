#!/usr/bin/env python3
"""Run bounded incident batches through the GridDiagnose CLI."""

from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
from pathlib import Path


MAX_MANIFEST_BYTES = 1_048_576
MAX_JOBS = 64


def load_manifest(path: Path) -> tuple[dict, str]:
    data = path.read_bytes()
    if len(data) > MAX_MANIFEST_BYTES:
        raise ValueError("batch manifest exceeds 1 MiB")
    document = json.loads(data)
    if document.get("schema") != "griddiagnose.batch.v1":
        raise ValueError("batch schema must be griddiagnose.batch.v1")
    jobs = document.get("jobs")
    if not isinstance(jobs, list) or not jobs or len(jobs) > MAX_JOBS:
        raise ValueError(f"batch jobs must contain 1..{MAX_JOBS} entries")
    seen = set()
    for index, job in enumerate(jobs):
        if not isinstance(job, dict):
            raise ValueError(f"jobs[{index}] must be an object")
        job_id = job.get("id")
        input_path = job.get("input")
        if not isinstance(job_id, str) or not job_id or job_id in seen:
            raise ValueError(f"jobs[{index}].id must be unique and non-empty")
        if not isinstance(input_path, str) or not input_path:
            raise ValueError(f"jobs[{index}].input must be a path")
        seen.add(job_id)
    return document, hashlib.sha256(data).hexdigest()


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("manifest", type=Path)
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    parser.add_argument("--out", type=Path)
    parser.add_argument("--cancel-file", type=Path)
    args = parser.parse_args()

    try:
        document, manifest_sha256 = load_manifest(args.manifest)
    except (OSError, ValueError, json.JSONDecodeError) as error:
        raise SystemExit(f"batch adapter: {error}") from error

    results = []
    any_failure = False
    for job in document["jobs"]:
        input_path = (args.manifest.parent / job["input"]).resolve()
        command = [
            args.node,
            str(args.bin.resolve()),
            "diagnose",
            str(input_path),
            "--json",
            "--error-json",
        ]
        if args.cancel_file is not None:
            command.extend(["--cancel-file", str(args.cancel_file.resolve())])
        completed = subprocess.run(
            command,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if completed.returncode == 0:
            report = json.loads(completed.stdout)
            results.append(
                {
                    "id": job["id"],
                    "status": "pass",
                    "trace_id": report["provenance"]["trace_id"],
                    "primary_class": report["arbitration"]["primary_class"],
                    "critical_count": report["critical_count"],
                }
            )
        else:
            any_failure = True
            try:
                error = json.loads(completed.stderr)
            except json.JSONDecodeError:
                error = {
                    "category": "host",
                    "message": completed.stderr.strip() or "CLI failure",
                }
            results.append(
                {
                    "id": job["id"],
                    "status": "fail",
                    "exit_code": completed.returncode,
                    "category": error.get("category", "host"),
                    "message": error.get("message", ""),
                }
            )

    summary = {
        "schema": "griddiagnose.batch-result.v1",
        "manifest_sha256": manifest_sha256,
        "total": len(results),
        "passed": sum(item["status"] == "pass" for item in results),
        "failed": sum(item["status"] == "fail" for item in results),
        "all_passed": not any_failure,
        "results": results,
    }
    payload = json.dumps(summary, ensure_ascii=False, indent=2) + "\n"
    if args.out is None:
        print(payload, end="")
    else:
        if args.out.exists():
            raise SystemExit(f"batch adapter: refusing to overwrite {args.out}")
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(payload, encoding="utf-8")
    raise SystemExit(2 if any_failure else 0)


if __name__ == "__main__":
    main()
