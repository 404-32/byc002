#!/usr/bin/env python3
"""Check concurrent output conflicts and write-failure behavior."""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import subprocess
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def invoke(
    command_prefix: list[str],
    output: Path,
    *extra: str,
) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [
            *command_prefix,
            "diagnose",
            "examples/griddiagnose_multimodel.json",
            "--json",
            "--out",
            str(output),
            "--error-json",
            *extra,
        ],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )


def verify_suite(prefix: list[str], label: str) -> None:
    with tempfile.TemporaryDirectory(prefix=f"griddiagnose-{label}-") as temp:
        root = Path(temp)
        target = root / "shared.json"
        with concurrent.futures.ThreadPoolExecutor(max_workers=3) as executor:
            results = list(executor.map(lambda _: invoke(prefix, target), range(3)))
        successes = [result for result in results if result.returncode == 0]
        conflicts = [result for result in results if result.returncode == 4]
        if len(successes) != 1 or len(conflicts) != 2:
            raise SystemExit(
                f"{label}: expected one success and two conflicts, got "
                f"{[result.returncode for result in results]}"
            )
        for result in conflicts:
            payload = json.loads(result.stderr)
            if payload["category"] != "output":
                raise SystemExit(f"{label}: concurrent conflict used wrong category")

        report = json.loads(target.read_text(encoding="utf-8"))
        if report["schema"] != "griddiagnose.diagnosis.v1":
            raise SystemExit(f"{label}: concurrent winner wrote an invalid report")
        if Path(str(target) + ".griddiagnose.lock").exists():
            raise SystemExit(f"{label}: successful writer leaked its output lock")
        if Path(str(target) + ".griddiagnose-stage").exists():
            raise SystemExit(f"{label}: successful writer leaked its staging file")

        existing_target = root / "existing.json"
        existing_target.write_text('{"kept":true}\n', encoding="utf-8")
        overwrite = invoke(prefix, existing_target)
        if overwrite.returncode != 4:
            raise SystemExit(f"{label}: existing target was not protected")
        if json.loads(existing_target.read_text(encoding="utf-8")) != {"kept": True}:
            raise SystemExit(f"{label}: existing target content was modified")

        missing_parent = root / "missing" / "report.json"
        failed = invoke(prefix, missing_parent)
        if failed.returncode != 4:
            raise SystemExit(f"{label}: missing parent did not return exit 4")
        if json.loads(failed.stderr)["category"] != "output":
            raise SystemExit(f"{label}: missing parent used wrong category")

        directory_target = root / "directory-target"
        directory_target.mkdir()
        directory_failure = invoke(prefix, directory_target)
        if directory_failure.returncode != 4:
            raise SystemExit(f"{label}: directory target did not return exit 4")

        stale_target = root / "stale.json"
        stale_lock = Path(str(stale_target) + ".griddiagnose.lock")
        stale_lock.mkdir()
        (stale_lock / "owner.txt").write_text(
            "interrupted process",
            encoding="utf-8",
        )
        abandoned_stage = None
        if label == "js":
            abandoned_stage = Path(
                str(stale_target) + ".griddiagnose-stage-interrupted"
            )
            abandoned_stage.write_text("partial", encoding="utf-8")
        else:
            abandoned_stage = Path(str(stale_target) + ".griddiagnose-stage")
            abandoned_stage.write_text("partial", encoding="utf-8")
        locked = invoke(prefix, stale_target)
        if locked.returncode != 4:
            raise SystemExit(f"{label}: stale lock was not protected")
        recovered = invoke(prefix, stale_target, "--recover-stale-lock")
        if recovered.returncode != 0 or not stale_target.is_file():
            raise SystemExit(f"{label}: stale-lock recovery did not complete")
        if abandoned_stage is not None and abandoned_stage.exists():
            raise SystemExit(f"{label}: abandoned staging file was not removed")

        cancel_target = root / "cancelled.json"
        cancel_marker = root / "cancel.flag"
        cancel_marker.write_text("stop", encoding="utf-8")
        cancelled = invoke(
            prefix,
            cancel_target,
            "--cancel-file",
            str(cancel_marker),
        )
        if cancelled.returncode != 5:
            raise SystemExit(f"{label}: cancellation did not return exit 5")
        if json.loads(cancelled.stderr)["category"] != "cancelled":
            raise SystemExit(f"{label}: cancellation used the wrong category")
        if cancel_target.exists():
            raise SystemExit(f"{label}: cancellation wrote an output file")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path)
    parser.add_argument("--native-bin", type=Path)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    if args.bin is None and args.native_bin is None:
        parser.error("provide --bin and/or --native-bin")
    if args.bin is not None and not args.bin.is_file():
        parser.error(f"JavaScript CLI does not exist: {args.bin}")
    if args.native_bin is not None and not args.native_bin.is_file():
        parser.error(f"Native CLI does not exist: {args.native_bin}")

    if args.bin is not None:
        verify_suite([args.node, str(args.bin.resolve())], "js")
    if args.native_bin is not None:
        verify_suite([str(args.native_bin.resolve())], "native")

    print(
        "concurrent, interruption, cancellation, and stale-lock contracts "
        "verified"
    )


if __name__ == "__main__":
    main()
