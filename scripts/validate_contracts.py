#!/usr/bin/env python3
"""Validate committed GridDiagnose examples against input and output schemas."""

from __future__ import annotations

import json
from pathlib import Path

from jsonschema import Draft202012Validator


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    input_schema = json.loads(
        (ROOT / "schema" / "griddiagnose-input.schema.json").read_text(
            encoding="utf-8"
        )
    )
    output_schema = json.loads(
        (ROOT / "schema" / "griddiagnose-output.schema.json").read_text(
            encoding="utf-8"
        )
    )
    input_validator = Draft202012Validator(input_schema)
    output_validator = Draft202012Validator(output_schema)

    failures: list[str] = []
    input_count = 0
    output_count = 0

    input_paths = [
        ROOT / "examples" / "griddiagnose_multimodel.json",
        ROOT / "examples" / "ami_snapshot.json",
        *sorted((ROOT / "examples" / "contrasts").glob("*.json")),
    ]
    for path in input_paths:
        if path.stem.endswith("_output"):
            continue
        document = json.loads(path.read_text(encoding="utf-8"))
        input_count += 1
        for error in input_validator.iter_errors(document):
            location = ".".join(str(part) for part in error.absolute_path)
            failures.append(f"{path.relative_to(ROOT)}:{location}: {error.message}")

    output_paths = [
        ROOT / "examples" / "griddiagnose_multimodel_output.json",
        ROOT / "examples" / "ami_snapshot_output.json",
        *sorted((ROOT / "examples" / "contrasts").glob("*_output.json")),
    ]
    for path in output_paths:
        document = json.loads(path.read_text(encoding="utf-8"))
        output_count += 1
        for error in output_validator.iter_errors(document):
            location = ".".join(str(part) for part in error.absolute_path)
            failures.append(f"{path.relative_to(ROOT)}:{location}: {error.message}")

    print(
        f"validated {input_count} input examples and {output_count} output examples"
    )
    if failures:
        for failure in failures:
            print(f"ERROR {failure}")
        raise SystemExit(1)


if __name__ == "__main__":
    main()
