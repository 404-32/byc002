#!/usr/bin/env python3
"""Run MoonBit coverage analysis and enforce a total-line threshold."""

from __future__ import annotations

import argparse
import re
import subprocess
import sys


TOTAL_RE = re.compile(r"^Total:\s+(\d+)/(\d+)\s*$", re.MULTILINE)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--minimum", type=float, default=75.0)
    args = parser.parse_args()

    completed = subprocess.run(
        ["moon", "coverage", "analyze", "--", "-f", "summary"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    output = "\n".join(
        part.strip() for part in (completed.stdout, completed.stderr) if part.strip()
    )
    print(output)
    if completed.returncode != 0:
        raise SystemExit(f"coverage analysis failed with exit {completed.returncode}")

    match = TOTAL_RE.search(output)
    if match is None:
        raise SystemExit("coverage report did not contain a Total line")
    covered = int(match.group(1))
    total = int(match.group(2))
    if total <= 0:
        raise SystemExit("coverage report contained no analyzable lines")
    percent = 100.0 * covered / total
    print(f"Total coverage: {percent:.2f}% (minimum {args.minimum:.2f}%)")
    if percent + 1.0e-9 < args.minimum:
        raise SystemExit(1)


if __name__ == "__main__":
    sys.exit(main())
