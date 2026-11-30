#!/usr/bin/env python3
"""Run the deterministic CLI case on local or SSH benchmark hosts."""

from __future__ import annotations

import argparse
import json
import platform
import statistics
import subprocess
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def host_prefix(host: dict, case: Path) -> list[str]:
    transport = host.get("transport")
    node = host["node"]
    binary = host["bin"]
    if transport == "local":
        binary_path = Path(binary)
        if not binary_path.is_absolute():
            binary_path = ROOT / binary_path
        return [node, str(binary_path), "diagnose", str(case), "--json", "--timing-json"]
    if transport == "ssh":
        target = host.get("ssh_target")
        if not target:
            raise ValueError(f"host {host['id']} requires ssh_target")
        return [
            "ssh",
            target,
            node,
            binary,
            "diagnose",
            str(case),
            "--json",
            "--timing-json",
        ]
    raise ValueError(f"unsupported transport for {host['id']}")


def run_host(host: dict, runs: int, case: Path) -> dict:
    timings = []
    output_bytes = 0
    message = ""
    for _ in range(runs):
        completed = subprocess.run(
            host_prefix(host, case),
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if completed.returncode != 0:
            message = completed.stderr.strip() or f"exit {completed.returncode}"
            break
        event = json.loads(completed.stderr)
        timings.append(float(event["elapsed_seconds"]))
        output_bytes = int(event["output_bytes"])
    if len(timings) != runs:
        return {
            "id": host["id"],
            "transport": host["transport"],
            "passed": False,
            "median_seconds": 0.0,
            "p95_seconds": 0.0,
            "output_bytes": output_bytes,
            "platform": platform.platform(),
            "message": message,
        }
    ordered = sorted(timings)
    p95_index = min(len(ordered) - 1, max(0, int(len(ordered) * 0.95) - 1))
    return {
        "id": host["id"],
        "transport": host["transport"],
        "passed": True,
        "median_seconds": statistics.median(ordered),
        "p95_seconds": ordered[p95_index],
        "output_bytes": output_bytes,
        "platform": platform.platform(),
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--plan", type=Path, required=True)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    plan = json.loads(args.plan.read_text(encoding="utf-8"))
    if plan.get("schema") != "griddiagnose.host-benchmark-plan.v1":
        raise SystemExit("host benchmark plan schema mismatch")
    runs = int(plan["runs"])
    case = (ROOT / "examples" / "griddiagnose_multimodel.json").resolve()
    results = [run_host(host, runs, case) for host in plan["hosts"]]
    payload = {
        "schema": "griddiagnose.host-benchmark.v1",
        "runs": runs,
        "results": results,
    }
    text = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    if args.out is None:
        print(text, end="")
    else:
        if args.out.exists():
            raise SystemExit(f"host benchmark: refusing to overwrite {args.out}")
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(text, encoding="utf-8")
    if not all(result["passed"] for result in results):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
