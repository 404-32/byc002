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

## 0.11 to 0.12

- The implementation is split into `model`, `analysis`, `io`, and `host`
  packages. The root import remains the stable facade.
- Enum constructors in client code are package-qualified, for example
  `NodeKind::Source`, `PowerState::Outage`, and `FindingKind::PhaseLoss`.
- `run_diagnostic_with_control` adds cooperative cancellation at input,
  topology, outage, phase, power-quality, telemetry, and arbitration stages.
- The CLI adds `--cancel-file` (exit code 5) and explicit
  `--recover-stale-lock` handling for an interrupted output lock directory.
- AMI CSV current columns are optional. `source_id`, `phase`, and
  `nominal_voltage` are optional metadata used to build voltage series.
- OpenDSS topology ingestion adds two-terminal `Reactor` and `Switch` edges.
- Input provenance hashing now uses the 0.12 length-delimited canonical text
  contract. Regenerate and archive reports rather than comparing their hashes
  byte-for-byte with 0.11 reports.

## 0.12 to 0.13

- Reports add `action_plan`; consumers with a closed output schema must add the
  new required member.
- Prefer `prepare_diagnostic_snapshot` for immutable persisted results and
  `diagnostic_json_string_bounded` for an explicit output ceiling.
- `--format html` and `--format csv` are available for combined diagnosis.
- JavaScript `--out` now publishes through a staged no-overwrite hard link.
- Batch replay uses `griddiagnose.batch.v1`; CIM topology ingestion supports
  the documented `ACLineSegment`/`Terminal` subset.

## JSON compatibility

JSON field names and enum strings remain stable unless a new schema version is
introduced. Runtime-internal enum renaming does not change serialized output.
