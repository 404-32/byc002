# Changelog

## 0.15.0 - 2026-11-30

- Replaced constant action-plan weights with normalized candidate/cause
  entropy reduction and added explicit phase/current/sensor channel targets.
- Added item-level progress and cancellation for phase, voltage-series,
  telemetry, and multi-fault iterations.
- Upgraded the combined report to `griddiagnose.diagnosis.v2`.
- Added formal schemas for batch results, progress, timing, AMI mappings,
  bundle manifests, asset registries, reconciliation reports, calibration
  datasets, and host benchmarks.
- Added real process-kill tests before and after atomic publication on JS and
  Native backends.
- Added browser HTML/CSV/SVG/GeoJSON/DXF/ZIP exports and multi-vendor AMI
  mapping uploads.
- Added independent DXF parsing with `ezdxf`, bounded recursive OpenDSS
  Redirect expansion, irregular long-series property tests, labeled calibration
  replay, GIS-style asset reconciliation, and a local/SSH host benchmark
  framework.

## 0.14.0 - 2026-11-30

- Replaced Native direct final-path writes with same-directory staging,
  file/directory synchronization, and operating-system no-overwrite publish.
  Added Native stage recovery and Windows/Linux atomic-publication tests.
- Added monotonic `DiagnosticProgress` snapshots with node, observation, sample,
  model, current-object, completed-step, and remaining-step accounting.
  `--progress-json` exposes them without mixing with report output.
- Added the MoonBit-native `batch` command with 64-job bounds, per-job failure
  isolation, global cancellation, manifest hashing, and per-job input/config/
  engine provenance.
- Added object-level evidence scopes for measurement source, channel, time
  interval, asset, and topology assumption across phase, quality, and telemetry
  findings.
- Added cable/cabinet/asset mapping and candidate evidence intersection,
  difference, and shared-topology-assumption relationships.
- Added multi-vendor AMI column/state mappings and strict PhaseReading/
  TelemetrySeries source and asset metadata.
- Expanded OpenDSS handling for standard continuation syntax, device/state/edit
  commands, and asset identifiers.
- Added 768-node/6,136-row AMI, 1,000-node CIM, 1,500-bus OpenDSS, 64-case
  multi-fault, and 501-variant external interoperability gates.

## 0.13.2 - 2026-11-30

- Added browser-local AMI CSV import and automatic Worker execution.
- Added action work-cost, affected-customer, information-gain and benefit/cost
  fields plus restoration check ordering.
- Added GIS-oriented GeoJSON export and included it in the reproducible ZIP
  bundle.
- Added OpenDSS voltage/current joint evidence and a 600-bus fault replay.

## 0.13.1 - 2026-11-30

- Added candidate-repair application that creates a counterfactual repaired
  input and immediately reruns all models.
- Added a browser candidate-apply and recompute workflow.
- Added schematic SVG export and complete ZIP bundles containing input, JSON,
  HTML, CSV, SVG, schematic DXF, and SHA-256 manifest entries.

## 0.13.0 - 2026-11-30

- Added prioritized evidence-acquisition actions to every diagnostic report.
- Added immutable serialized diagnostic snapshots, digest access, and bounded
  output serialization.
- Added atomic no-overwrite JavaScript publication with staged-file recovery,
  HTML/CSV exports, and output-size enforcement.
- Replaced the static browser scenario viewer with an editable, Worker-backed
  MoonBit engine while retaining scenario examples.
- Added bounded batch execution with per-job failure isolation.
- Added CIM/RDF topology ingestion and OpenDSS fault-simulation validation.
- Added cross-platform deterministic report-manifest comparison, exact
  toolchain recording, and semantic Git releases.
- Added graph/time translation and unrelated-branch regression tests.

## 0.12.0 - 2026-11-30

- Split the implementation into `model`, `analysis`, `io`, and `host`
  packages while retaining the root facade import.
- Added cooperative cancellation with stage checkpoints, CLI
  `--cancel-file`, and distinct exit code 5.
- Added concurrent output locking, interrupted-lock recovery, directory-target,
  write-failure, and stale-lock regression tests.
- Expanded the deterministic multi-fault corpus to 30 cases covering two to
  five independent faults.
- Added threshold/profile and arbitration-weight provenance mutation checks.
- Added byte-limit and 10,001-node resource-boundary rejection to the stress
  gate.
- Expanded AMI CSV ingestion with optional current columns, source, phase, and
  nominal-voltage metadata.
- Added OpenDSS `Reactor` and `Switch` topology edges.
- Regenerated examples and documentation for the 0.12 package layout.

## 0.11.0 - 2026-11-30

- Added the versioned `DiagnosticProfile` threshold configuration and CLI
  overrides for phase, power-quality, and telemetry limits.
- Added configurable arbitration class weights with provenance hashes and a
  perturbation regression test.
- Added compatibility, migration, and performance-baseline documentation.
- Added concurrent output conflict and write-failure verification.

## 0.10.0 - 2026-11-30

- Added canonical input and configuration SHA-256 fingerprints plus deterministic
  incident trace IDs to report provenance.
- Replaced quadratic all-candidate evidence expansion with postorder tree
  aggregation and bounded Top-N materialization.
- Added a 3,000-node/5,000-sample stress gate; local runtime dropped to about
  0.6 seconds.

## 0.9.0 - 2026-11-30

- Added OpenDSSDirect engine interoperability for normalized buses, lines,
  loads, and source-bus selection.
- Added a first-class `DiagnosticInput::new` constructor for fully typed SDK
  requests without JSON.
- Expanded multi-fault strategy comparison to 24 deterministic mixed incidents,
  including eight three-fault cases.
- Added arbitration accuracy, Brier score, and confidence-bin calibration
  reporting.

## 0.8.0 - 2026-11-30

- Added a bounded OpenDSS topology adapter with a checked low-voltage feeder
  sample and explicit unsupported-syntax boundaries.
- Added typed `Severity`, `FindingKind`, and `CausalClass` enums while
  preserving the existing JSON strings.
- Added a marginal-precision set-cover multi-fault strategy alongside the
  compatible greedy baseline, with deterministic strategy comparison.
- Added deterministic generated-network property tests and a 75% core coverage
  gate.
- Added a manual GitHub Pages deployment workflow for the browser-tested demo.

## 0.7.0 - 2026-11-30

- Added CLI `--out NEW_FILE` delivery that refuses to overwrite existing
  files.
- Added `--error-json` structured stderr errors with stable usage, input,
  topology, and output categories.
- Added dedicated MoonBit CLI parser and exit-code tests.
- Added normalized AMI CSV ingestion with latest-observation selection and
  stale-data handling.
- Added an end-to-end AMI adapter verification against the real CLI.
- Added an independent phase and voltage-event oracle.
- Added a physical-evidence oracle for all committed arbitration contrast
  cases.
- Added a 250 ms median CLI latency regression gate.
- Expanded Windows/Linux CLI smoke coverage and Native output-contract checks.
- Added Playwright browser acceptance for scenario switching, diagnosis display,
  and JSON download.

## 0.6.0 - 2026-11-30

- Require an explicit `griddiagnose.input.v1` schema and reject unknown,
  duplicate, mistyped, oversized, and non-finite input fields.
- Added bounded JSON input limits for topology objects, observations, series,
  and samples.
- Added a versioned `griddiagnose.diagnosis.v1` output contract and JSON Schema
  validation for committed examples.
- Made phase diagnosis use one latest snapshot per node, removing duplicate
  findings when multiple readings for a node are supplied.
- Clarified that phase snapshot undervoltage/overvoltage is distinct from
  sustained voltage events calculated from `voltage_series`.
- Fixed sustained-voltage ambiguity so independent phase-current evidence can
  support a supply-fault diagnosis.
- Added a self-contained MoonBit SDK example that runs on `wasm-gc` and `js`.
- Added an independent Python graph oracle for outage truth and affected-meter
  sets.
- Added minimum Top-1 and Top-3 quality gates and made CI run the full 36-case
  and 72-case suites on Windows and Linux.
- Added public API, verification, roadmap, contribution, and release docs.

## 0.5.1 - 2026-11-29

- Require MoonBit compiler `moonc` 1.0.0-rc1 or newer.
- Add a CI toolchain-version gate so an older compiler cannot pass silently.
- Add explicit per-backend builds to the CI check, build, and test matrix.
- Add a criterion-by-criterion submission checklist with reproducible evidence.
- Rebuild committed examples and demo data with the required compiler.

## 0.5.0 - 2026-11-18

- Added phase-current consistency as independent evidence for real phase loss.
- Added multi-sensor phase-loss corroboration.
- Added an explicit `undetermined` result when a zero-voltage reading and
  frozen telemetry are observationally equivalent.
- Added real-phase-loss, stuck-sensor, and ambiguous contrast fixtures with
  committed input/output pairs.
- Added arbitration evidence-source and undetermined-boundary fields to JSON.
- Added redundant voltage-source identifiers and source-level power-quality
  events to support independent sensor comparison.
- Changed constant-series observations into non-decisive data-quality alerts;
  they cannot establish a sensor fault without an independent contradiction.
- Added sustained-undervoltage contrast cases for real supply variation,
  redundant-source conflict, and insufficient evidence.
- Added `model_inapplicable` to separate unsupported physical models from wrong
  topology registrations.

## 0.4.0 - 2026-11-17

- Replaced direct class confidence assignment with a signed cross-model
  evidence matrix and stable softmax normalization.
- Added decision margin, per-feature contribution traces, and explicit
  contradiction weights.
- Added spatial-support and suspect-telemetry penalties to improve separation of
  supply, measurement, and topology causes.

## 0.3.0 - 2026-11-17

- Added cross-model causal arbitration for supply, measurement, topology, and
  mixed incidents.
- Added object-overlap conflict detection between supply findings and suspect
  telemetry series.
- Added primary-cause confidence, supporting models, evidence, conflicts, and
  recommended actions to the combined report.
- Added 12 arbitration regression cases.

## 0.2.0 - 2026-11-16

- Broadened the project into GridDiagnose, a multi-model distribution-grid
  diagnostic engine.
- Added topology classification for radial, weakly meshed, partial, and
  disconnected networks.
- Added greedy multi-fault decomposition.
- Added phase-loss, unbalance, undervoltage, and overvoltage diagnosis.
- Added voltage-sag and voltage-swell event detection.
- Added telemetry staleness, clock anomaly, frozen-signal, and topology-mismatch
  diagnostics.
- Added a unified diagnostic JSON contract and combined report.

## 0.1.0 - 2026-11-11

- Added radial low-voltage topology validation.
- Added confidence-aware and time-decayed outage evidence scoring.
- Added source, branch, and service-section fault candidates.
- Added JSON input/output and an explainable CLI report.
- Added restoration verification with unknown, partial, and out-of-scope states.
- Added hand-checkable examples and an interactive topology dashboard.
- Added deterministic 36-case benchmark and reproducible metrics.
