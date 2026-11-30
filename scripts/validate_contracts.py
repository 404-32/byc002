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
    batch_schema = json.loads(
        (ROOT / "schema" / "griddiagnose-batch.schema.json").read_text(
            encoding="utf-8"
        )
    )
    contract_schemas = {
        "batch-result": json.loads(
            (ROOT / "schema" / "griddiagnose-batch-result.schema.json").read_text(
                encoding="utf-8"
            )
        ),
        "progress": json.loads(
            (ROOT / "schema" / "griddiagnose-progress.schema.json").read_text(
                encoding="utf-8"
            )
        ),
        "ami-mapping": json.loads(
            (ROOT / "schema" / "griddiagnose-ami-mapping.schema.json").read_text(
                encoding="utf-8"
            )
        ),
        "bundle": json.loads(
            (ROOT / "schema" / "griddiagnose-bundle.schema.json").read_text(
                encoding="utf-8"
            )
        ),
        "asset-registry": json.loads(
            (ROOT / "schema" / "griddiagnose-asset-registry.schema.json").read_text(
                encoding="utf-8"
            )
        ),
        "calibration": json.loads(
            (ROOT / "schema" / "griddiagnose-calibration.schema.json").read_text(
                encoding="utf-8"
            )
        ),
        "timing": json.loads(
            (ROOT / "schema" / "griddiagnose-timing.schema.json").read_text(
                encoding="utf-8"
            )
        ),
        "asset-reconciliation": json.loads(
            (
                ROOT
                / "schema"
                / "griddiagnose-asset-reconciliation.schema.json"
            ).read_text(encoding="utf-8")
        ),
        "host-benchmark-plan": json.loads(
            (
                ROOT
                / "schema"
                / "griddiagnose-host-benchmark-plan.schema.json"
            ).read_text(encoding="utf-8")
        ),
        "host-benchmark": json.loads(
            (
                ROOT
                / "schema"
                / "griddiagnose-host-benchmark.schema.json"
            ).read_text(encoding="utf-8")
        ),
    }
    input_validator = Draft202012Validator(input_schema)
    output_validator = Draft202012Validator(output_schema)
    batch_validator = Draft202012Validator(batch_schema)
    contract_validators = {
        key: Draft202012Validator(schema)
        for key, schema in contract_schemas.items()
    }

    failures: list[str] = []
    input_count = 0
    output_count = 0
    batch_count = 0
    auxiliary_count = 0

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

    batch_path = ROOT / "examples" / "batch_jobs.json"
    batch_document = json.loads(batch_path.read_text(encoding="utf-8"))
    batch_count += 1
    for error in batch_validator.iter_errors(batch_document):
        location = ".".join(str(part) for part in error.absolute_path)
        failures.append(f"{batch_path.relative_to(ROOT)}:{location}: {error.message}")

    auxiliary_examples = {
        "batch-result": ROOT / "examples" / "batch_result.json",
        "progress": ROOT / "examples" / "progress_event.json",
        "ami-mapping": ROOT / "examples" / "ami_vendor_mapping.json",
        "bundle": ROOT / "examples" / "bundle_manifest.json",
        "asset-registry": ROOT / "examples" / "asset_registry.json",
        "calibration": ROOT / "examples" / "calibration_cases.json",
        "timing": ROOT / "examples" / "timing_event.json",
        "asset-reconciliation": ROOT
        / "examples"
        / "asset_reconciliation.json",
        "host-benchmark-plan": ROOT / "examples" / "host_benchmark_plan.json",
        "host-benchmark": ROOT / "examples" / "host_benchmark_result.json",
    }
    for contract, path in auxiliary_examples.items():
        document = json.loads(path.read_text(encoding="utf-8"))
        auxiliary_count += 1
        for error in contract_validators[contract].iter_errors(document):
            location = ".".join(str(part) for part in error.absolute_path)
            failures.append(
                f"{path.relative_to(ROOT)}:{location}: {error.message}"
            )

    print(
        f"validated {input_count} input examples, {output_count} output examples, "
        f"{batch_count} batch manifest, and {auxiliary_count} auxiliary contracts"
    )
    if failures:
        for failure in failures:
            print(f"ERROR {failure}")
        raise SystemExit(1)


if __name__ == "__main__":
    main()
