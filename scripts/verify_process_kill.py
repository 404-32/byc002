#!/usr/bin/env python3
"""Kill a real CLI process at both sides of the atomic publish boundary."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
import time
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def wait_for_marker(path: Path, process: subprocess.Popen[str], timeout: float = 15.0) -> None:
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        if path.exists():
            return
        if process.poll() is not None:
            stdout, stderr = process.communicate()
            raise SystemExit(
                f"probe exited before marker: {stderr or stdout or process.returncode}"
            )
        time.sleep(0.01)
    process.kill()
    process.wait(timeout=5)
    raise SystemExit(f"probe did not reach marker {path}")


def terminate_at(prefix: list[str], target: Path, marker: Path, option: str) -> None:
    process = subprocess.Popen(
        [
            *prefix,
            "diagnose",
            "examples/griddiagnose_multimodel.json",
            "--json",
            "--out",
            str(target),
            option,
            str(marker),
        ],
        cwd=ROOT,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        encoding="utf-8",
    )
    wait_for_marker(marker, process)
    process.kill()
    process.communicate(timeout=5)


def verify_suite(prefix: list[str], label: str) -> None:
    with tempfile.TemporaryDirectory(prefix=f"griddiagnose-kill-{label}-") as temp:
        root = Path(temp)
        before_target = root / "before.json"
        before_marker = root / "before.ready"
        terminate_at(
            prefix,
            before_target,
            before_marker,
            "--test-pause-before-publish",
        )
        if before_target.exists():
            raise SystemExit(f"{label}: pre-publish kill exposed a final file")
        if not Path(str(before_target) + ".griddiagnose-stage").exists() and label != "js":
            raise SystemExit(f"{label}: pre-publish kill did not leave the stage")
        if not Path(str(before_target) + ".griddiagnose.lock").exists():
            raise SystemExit(f"{label}: pre-publish kill did not preserve the lock")
        recovered = subprocess.run(
            [
                *prefix,
                "diagnose",
                "examples/griddiagnose_multimodel.json",
                "--json",
                "--out",
                str(before_target),
                "--recover-stale-lock",
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if recovered.returncode != 0:
            raise SystemExit(recovered.stderr)
        if json.loads(before_target.read_text(encoding="utf-8"))["schema"] != (
            "griddiagnose.diagnosis.v2"
        ):
            raise SystemExit(f"{label}: recovered output is incomplete")

        after_target = root / "after.json"
        after_marker = root / "after.ready"
        terminate_at(
            prefix,
            after_target,
            after_marker,
            "--test-pause-after-publish",
        )
        if not after_target.exists():
            raise SystemExit(f"{label}: post-publish kill lost the final file")
        report = json.loads(after_target.read_text(encoding="utf-8"))
        if report["schema"] != "griddiagnose.diagnosis.v2":
            raise SystemExit(f"{label}: post-publish file is incomplete")
        recovered_after = subprocess.run(
            [
                *prefix,
                "diagnose",
                "examples/griddiagnose_multimodel.json",
                "--json",
                "--out",
                str(after_target),
                "--recover-stale-lock",
                "--error-json",
            ],
            cwd=ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if recovered_after.returncode != 4:
            raise SystemExit(f"{label}: complete target was not protected")
        if Path(str(after_target) + ".griddiagnose.lock").exists():
            raise SystemExit(f"{label}: post-publish recovery leaked the lock")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path)
    parser.add_argument("--native-bin", type=Path)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    if args.bin is None and args.native_bin is None:
        parser.error("provide --bin and/or --native-bin")
    if args.bin is not None:
        verify_suite([args.node, str(args.bin.resolve())], "js")
    if args.native_bin is not None:
        verify_suite([str(args.native_bin.resolve())], "native")
    print("real process-kill publication boundaries verified")


if __name__ == "__main__":
    main()
