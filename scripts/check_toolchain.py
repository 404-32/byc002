#!/usr/bin/env python3
"""Fail unless the active MoonBit compiler meets the required minimum."""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path


ANSI_ESCAPE = re.compile(r"\x1b\[[0-9;]*m")
MOONC_VERSION = re.compile(
    r"\bmoonc\s+v?(\d+)\.(\d+)\.(\d+)(?:-rc\.?(\d+))?(?:\+\S+)?"
)


@dataclass(frozen=True)
class Version:
    major: int
    minor: int
    patch: int
    rc: int | None = None

    def sort_key(self) -> tuple[int, int, int, int, int]:
        # A final release is newer than any release candidate for that version.
        return (
            self.major,
            self.minor,
            self.patch,
            1 if self.rc is None else 0,
            self.rc or 0,
        )

    def __str__(self) -> str:
        suffix = "" if self.rc is None else f"-rc{self.rc}"
        return f"{self.major}.{self.minor}.{self.patch}{suffix}"

    @classmethod
    def parse(cls, value: str) -> "Version":
        match = re.fullmatch(
            r"v?(\d+)\.(\d+)\.(\d+)(?:-rc\.?(\d+))?", value.strip()
        )
        if match is None:
            raise ValueError(f"invalid MoonBit version: {value!r}")
        major, minor, patch, rc = match.groups()
        return cls(
            major=int(major),
            minor=int(minor),
            patch=int(patch),
            rc=int(rc) if rc is not None else None,
        )


def find_moonc_version(output: str) -> Version:
    match = MOONC_VERSION.search(ANSI_ESCAPE.sub("", output))
    if match is None:
        preview = output.strip() or "<empty output>"
        raise ValueError(
            "could not find a moonc version in `moon version --all`:\n" + preview
        )
    major, minor, patch, rc = match.groups()
    return Version(
        major=int(major),
        minor=int(minor),
        patch=int(patch),
        rc=int(rc) if rc is not None else None,
    )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--minimum", default="1.0.0-rc1")
    parser.add_argument("--moon", default="moon")
    parser.add_argument("--exact-file", type=Path)
    args = parser.parse_args()

    try:
        minimum = Version.parse(args.minimum)
    except ValueError as error:
        raise SystemExit(str(error)) from error

    try:
        completed = subprocess.run(
            [args.moon, "version", "--all"],
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
    except OSError as error:
        raise SystemExit(f"cannot execute {args.moon!r}: {error}") from error

    output = "\n".join(
        part.strip() for part in (completed.stdout, completed.stderr) if part.strip()
    )
    if completed.returncode != 0:
        raise SystemExit(
            f"`{args.moon} version --all` failed with exit code "
            f"{completed.returncode}:\n{output}"
        )

    try:
        actual = find_moonc_version(output)
    except ValueError as error:
        raise SystemExit(str(error)) from error

    if actual.sort_key() < minimum.sort_key():
        raise SystemExit(
            f"MoonBit compiler too old: found moonc {actual}; "
            f"minimum required is moonc {minimum}"
        )
    if args.exact_file is not None:
        expected_text = args.exact_file.read_text(encoding="utf-8").strip()
        expected = Version.parse(expected_text.split("+", 1)[0])
        if actual != expected:
            raise SystemExit(
                f"MoonBit compiler mismatch: expected {expected_text}, "
                f"found {actual}"
            )
    print(f"MoonBit compiler OK: moonc {actual} (minimum {minimum})")


if __name__ == "__main__":
    sys.exit(main())
