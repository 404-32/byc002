# Roadmap

The current focus is correctness, contract stability, and reusable integration.
New diagnostic labels are lower priority than strengthening the evidence that
existing labels are reliable.

## Completed in 0.12.0

- Physical `model`, `analysis`, `io`, and `host` package split.
- Cooperative stage cancellation and CLI cancel-marker support.
- Concurrent output locks, explicit interrupted-lock recovery, and write
  interruption tests.
- Two-to-five-fault regression corpus, threshold/weight mutation checks, and
  resource-boundary stress checks.
- Expanded AMI metadata and OpenDSS reactor/switch ingestion.

## Completed in 0.13.0

- Added immutable diagnostic snapshots and explicit output byte budgets.
- Added prioritized evidence-acquisition plans to combined reports.
- Added atomic JavaScript delivery, abandoned-stage recovery, HTML/CSV exports,
  and output-size enforcement.
- Added a Worker-backed editable MoonBit browser engine.
- Added CIM/RDF topology ingestion, OpenDSS fault-simulation validation, batch
  failure isolation, and cross-platform consistency checks.
- Added exact-toolchain recording and graph/time invariance regression tests.

## Completed in 0.14.0

- Replaced Native direct final-path writes with staged, synchronized,
  no-overwrite publication and Windows/Linux publication tests.
- Added monotonic progress work accounting and `--progress-json`.
- Moved batch replay into the MoonBit CLI with global cancellation and
  per-job provenance.
- Added measurement-channel, time, asset, and topology-assumption evidence
  scopes; added candidate evidence intersections and differences.
- Added multi-vendor AMI mappings, large AMI/CIM/OpenDSS replays, and a
  501-variant external interoperability matrix.

## Completed in 0.15.0

- Added entropy-based inspection-action scoring and explicit phase/current/
  sensor channel targets.
- Added item-level progress and cancellation inside model loops.
- Introduced `diagnosis.v2` and formal schemas for auxiliary contracts.
- Added real process-kill tests on both sides of publish.
- Added full browser engineering exports and AMI mapping uploads.
- Added independent DXF parsing, recursive OpenDSS Redirects, long-series
  properties, asset reconciliation, calibration replay, and host benchmark
  tooling.

## Completed in 0.11.0

- Explicit `griddiagnose.input.v1` schema validation.
- Duplicate-key and unknown-field rejection.
- Input and collection limits.
- Latest-per-node phase snapshots.
- Independent graph oracle for outage truth and affected sets.
- Independent phase and voltage-event oracle.
- Full quality gates in CI.
- Windows and Linux CI coverage.
- Public SDK example and API documentation.
- CLI new-file delivery, structured errors, and stable exit codes.
- Normalized AMI CSV ingestion and end-to-end verification.
- Documented OpenDSS topology subset and end-to-end feeder check.
- Playwright browser acceptance and a downloadable static-demo CI artifact.
- Typed severity, finding-kind, and causal-class enums.
- Greedy and marginal-precision set-cover multi-fault strategies.
- Generated-network property tests and a 75% coverage floor.
- Report provenance for contract, schema, engine, strategy, and input limit.
- Manual GitHub Pages deployment workflow for the tested demo.
- Fully typed `DiagnosticInput::new` SDK construction.
- OpenDSSDirect third-party engine interoperability.
- 24-case multi-fault strategy comparison (expanded to 30 in 0.12).
- Arbitration accuracy and confidence calibration reporting.
- Canonical input/configuration hashes and deterministic trace IDs.
- Near-linear Top-N outage ranking and a 3,000-node stress gate.
- Versioned diagnostic threshold profiles and CLI overrides.
- Configurable arbitration weights with perturbation testing.
- Compatibility, migration, and performance baseline documents.

## Next: contract and integration

1. Validate AMI mappings against additional anonymized utility exports.
2. Connect the asset reconciliation contract to a utility-specific GIS and
   maintenance-system export.
3. Add a production pilot acceptance record with field outcomes.

## Next: diagnostic depth

1. Compare greedy and set-cover strategies across a larger generated
   multi-fault benchmark.
2. Add configurable standards profiles for voltage thresholds and unbalance
   definitions.
3. Run sensitivity analysis on arbitration weights and report configuration
   stability.
4. Add a held-out synthetic suite with unseen topology shapes and noise
   distributions.
5. Add one publicly documented field-oriented case with calibration notes.

## Next: robustness

1. Execute the host benchmark framework on actual gateway hardware.
2. Add randomized process-kill coverage for concurrent filesystem failures.
3. Add high-frequency telemetry clock-drift simulation.

## Explicit non-goals

GridDiagnose is not a protection relay, SCADA controller, power-flow solver, or
automatic switching system. It should not issue field commands without operator
review and site-specific validation.
