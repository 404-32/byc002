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

## 0.13 to 0.14

- Fault candidates now require `asset_id`, `cable_id`, `cabinet_id`, and
  `topology_assumption_ids` in the combined output schema.
- Phase, power-quality, and telemetry findings now require `evidence_scope`
  with source, channel, asset, time, and topology-assumption fields.
- Multi-fault outage reports now include `candidate_relationships`.
- Native `--out` uses staged atomic publication. A failed process may leave
  `<target>.griddiagnose-stage`; recover it explicitly with
  `--recover-stale-lock` after confirming the process is gone.
- Prefer the native `batch` command for new integrations. The Python
  `scripts/batch_diagnose.py` remains a compatibility adapter.
- `--progress-json` writes NDJSON to stderr. Progress `completed_steps` is
  monotonic and reaches 10 before serialization and publication.
- AMI imports may add `source_id`, `asset_id`, and `channel_id`; their absence
  keeps deterministic node-based defaults.

## 0.14 to 0.15

- Combined reports now use `griddiagnose.diagnosis.v2`; update closed-schema
  consumers and stored golden files.
- Action records add required `target_channel_ids`. The
  `expected_information_gain` value is now normalized entropy reduction rather
  than a fixed per-action heuristic.
- Progress can contain multiple object-level events for each model phase.
  Consumers must treat `completed_steps` as non-decreasing rather than assuming
  exactly ten events.
- Add Schema validation for batch results, progress/timing events, AMI mappings,
  bundles, asset reconciliation, calibration sets, and host benchmarks.
- Browser exports now use the same report contract and can produce JSON, HTML,
  CSV, SVG, GeoJSON, DXF, and ZIP artifacts.

## JSON compatibility

JSON field names and enum strings remain stable unless a new schema version is
introduced. Runtime-internal enum renaming does not change serialized output.
