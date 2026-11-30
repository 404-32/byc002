#!/usr/bin/env python3
"""Compare deterministic diagnostic digests across operating systems."""

from __future__ import annotations

import argparse
import json
from pathlib import Path


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    manifests = [
        json.loads(path.read_text(encoding="utf-8"))
        for path in sorted(args.directory.rglob("consistency-*.json"))
    ]
    if len(manifests) < 2:
        raise SystemExit("expected at least two platform manifests")
    platforms = {item["platform"] for item in manifests}
    if not {"windows", "linux"}.issubset(platforms):
        raise SystemExit(f"missing Windows/Linux manifests: {sorted(platforms)}")
    expected = manifests[0]["cases"]
    for manifest in manifests[1:]:
        if manifest["cases"] != expected:
            raise SystemExit(
                f"cross-platform diagnostic mismatch on {manifest['platform']}"
            )
    print(
        json.dumps(
            {
                "platforms": sorted(platforms),
                "cases": sorted(expected),
                "consistent": True,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
