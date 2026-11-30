# Version migration

## 0.5 to 0.6

- Add `"schema": "griddiagnose.input.v1"` to unified diagnostic input.
- Replace sustained phase-readings assumptions with `voltage_series`.
- Update expected output to include `griddiagnose.diagnosis.v1`.

## 0.6 to 0.7

- CLI consumers should use `--error-json` for structured failures.
- Use `--out` for new-file delivery; existing targets are rejected.
- Normalize AMI exports with `scripts/ami_csv_to_griddiagnose.py`.

## 0.7 to 0.8

- Replace string comparisons on SDK finding classes with `Severity`,
  `FindingKind`, and `CausalClass`.
- Add `.to_string()` only at JSON/display boundaries.
- Multi-fault callers may select `--multi-fault-strategy set-cover`.

## 0.8 to 0.9

- Prefer `DiagnosticInput::new` for typed construction.
- `infer_faults` accepts `max_candidates` and bounds explanation output.
- Reports include profile, input, configuration, and trace provenance.

## 0.9 to 0.10

- Reports add canonical input/config/profile/weight hashes and trace IDs.
- Large-network consumers may inspect the candidate truncation warning.
- Custom threshold profiles and arbitration class scales are available through
  the SDK and CLI.

## JSON compatibility

JSON field names and enum strings remain stable unless a new schema version is
introduced. Runtime-internal enum renaming does not change serialized output.
