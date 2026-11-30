# GridDiagnose

Current release: `0.15.0`

Minimum toolchain: `moonc 1.0.0-rc1`

GridDiagnose is a MoonBit-native diagnostic engine for low-voltage distribution
networks. One shared evidence and topology layer supports four different
operational problems:

- fault-section localization and multi-fault decomposition;
- phase loss, three-phase unbalance, and snapshot undervoltage/overvoltage;
- sustained voltage-sag and voltage-swell event detection;
- stale, frozen, out-of-order, and topologically inconsistent telemetry.

The project started as the narrower GridLatch outage locator. Version `0.2.0`
retains GridLatch as a compatible diagnostic module while broadening the
project into a reusable distribution-grid diagnostic engine.

Version `0.15.0` adds entropy-based action ranking, item-level cancellation,
`diagnosis.v2`, formal auxiliary contracts, process-kill tests, browser
engineering exports, real DXF parsing, recursive OpenDSS Redirects, asset
reconciliation, calibration examples, and host benchmark tooling.
It retains the immutable result snapshot, prioritized evidence
acquisition, atomic JavaScript output, batch replay, HTML/CSV exports, a live
MoonBit browser engine, a bounded CIM/RDF adapter, and OpenDSS fault-simulation
validation.

The latest loop also supports browser-local AMI upload, candidate repair and
automatic recomputation, work cost/benefit ordering, GeoJSON, and eight-file
ZIP bundles with SVG and schematic DXF.

Additional reproducible examples cover
[asset reconciliation](docs/ASSET_RECONCILIATION.md),
[calibration replay](docs/CALIBRATION.md), and
[host benchmarking](docs/HOST_BENCHMARKING.md). All wire contracts are indexed
in [docs/CONTRACTS.md](docs/CONTRACTS.md), and every declared feature is mapped
to code and verification evidence in
[docs/PROMISE_MATRIX.md](docs/PROMISE_MATRIX.md).

![GridDiagnose multi-model demo](docs/demo-preview.png)

## Why GridDiagnose

Distribution operators do not receive one clean signal when equipment fails.
They receive a mixture of last-gasp messages, stale samples, phase voltages,
power-quality traces, and inaccurate topology records. Treating each alert as
an independent dashboard event creates noise; treating every incident as a
single outage model misses phase, quality, and measurement problems.

GridDiagnose provides a common diagnostic contract:

1. Normalize observations, timestamps, and confidence.
2. Represent devices and physical sections as a graph.
3. Evaluate different scenario models against that graph.
4. Return typed findings, severity, confidence, affected objects, and evidence.

The result is useful for utility dispatch, campus and park power systems,
industrial auxiliary supplies, building electrical operations, microgrids, and
commissioning teams. It is not limited to one fixed fault workflow.

The repository includes a criterion-by-criterion competition compliance record
with reproducible evidence:
[`docs/REQUIREMENT_CHECKLIST.md`](docs/REQUIREMENT_CHECKLIST.md).

## Diagnostic models

### Outage and fault-section diagnosis

The legacy GridLatch model compares proposed open edges with observed meter
states. It handles missing communication evidence, confidence decay, source
outage candidates, and restoration checks.

Version `0.2.0` added greedy multi-fault decomposition: each accepted hypothesis
must explain at least one currently unexplained outage, then its affected
subtree is masked before the next hypothesis is evaluated.

### Phase diagnosis

`phase_readings` provide A/B/C voltages at one or more nodes. The engine detects:

- loss of one or two phase voltages;
- voltage unbalance above warning and critical thresholds;
- phase-snapshot undervoltage;
- phase-snapshot overvoltage.

If several readings for one node are supplied, the latest timestamp is used as
the phase snapshot. This avoids duplicate findings. Sustained undervoltage and
overvoltage are calculated from timestamped `voltage_series`, not inferred from
a single phase reading.

### Power-quality diagnosis

`voltage_series` provide timestamped voltages. The engine uses interval-aware
grouping to identify voltage-sag and voltage-swell events, duration, extreme
voltage, and relative deviation from nominal.

### Telemetry integrity diagnosis

`telemetry_series` and `topology_links` expose operational data problems that a
pure fault locator cannot explain:

- stale latest samples;
- frozen values over a configurable window;
- duplicate or decreasing timestamps;
- missing series;
- declared parent differing from an observed parent.

## Topology coverage

`assess_topology` classifies:

- **radial**: one connected component and no cycle;
- **weakly meshed**: one connected component with independent cycles;
- **partial**: unregistered relationships or isolated meter nodes;
- **disconnected**: multiple connected components;
- **empty**: no nodes.

Outage fault localization still requires a rooted tree. If the topology is not
radial, the combined report keeps the topology and other diagnostic findings and
records that outage localization was skipped rather than silently making an
unsafe approximation.

## Quick start

Install a MoonBit toolchain whose `moonc` version is at least `1.0.0-rc1`, then
run:

```bash
git clone https://github.com/404-32/byc002.git
cd byc002
moon update
moon build --target wasm-gc --deny-warn
moon check --target wasm-gc --deny-warn
moon test --target wasm-gc --deny-warn
moon build --target js --deny-warn
moon check --target js --deny-warn
moon test --target js --deny-warn

# Portable JavaScript backend:
moon run cmd/griddiagnose --target js -- diagnose examples/griddiagnose_multimodel.json

# Machine-readable report:
moon run cmd/griddiagnose --target js -- diagnose examples/griddiagnose_multimodel.json --json

# Safe new-file delivery:
moon run cmd/griddiagnose --target js -- diagnose examples/griddiagnose_multimodel.json --json --out diagnosis.json

# Monotonic NDJSON progress on stderr:
moon run cmd/griddiagnose --target js -- diagnose examples/griddiagnose_multimodel.json --json --progress-json

# Native MoonBit batch replay with per-job isolation:
moon run cmd/griddiagnose --target js -- batch examples/batch_jobs.json --json

# Legacy outage commands remain available:
moon run cmd/griddiagnose --target js -- analyze examples/branch_fault.json
moon run cmd/griddiagnose --target js -- verify examples/restore_case.json
```

A Native build can be used when a C/MSVC toolchain is available:

```bash
moon run cmd/griddiagnose --target native -- diagnose examples/griddiagnose_multimodel.json
```

Native `--out` publishes through synchronized same-directory staging and an
OS no-overwrite operation. Windows and Linux Native publication are both tested
in CI.

## Use as a MoonBit package

Install the released package from Mooncakes:

```bash
moon add 404-32/griddiagnose@0.15.0
```

Import the package in `moon.pkg`:

```moonbit
import {
  "404-32/griddiagnose" @griddiagnose,
}
```

The complete, filesystem-free SDK example is
[`examples/sdk/main.mbt`](examples/sdk/main.mbt):

```moonbit
let input = @griddiagnose.parse_diagnostic_input(source) catch {
  error => abort(error.describe())
}
let report = @griddiagnose.run_diagnostic(input)
println(@griddiagnose.diagnostic_json_string(report))
```

Run it on both portable backends:

```bash
moon run examples/sdk --target wasm-gc --release --deny-warn
moon run examples/sdk --target js --release --deny-warn
```

## Combined input

The unified input is defined by
[`schema/griddiagnose-input.schema.json`](schema/griddiagnose-input.schema.json).
`schema` and `analysis_time` are mandatory; each diagnostic section may be
supplied independently. The parser rejects unknown fields, duplicate keys,
missing required arrays, non-finite numbers, and bounded-resource violations.

```json
{
  "schema": "griddiagnose.input.v1",
  "analysis_time": 500,
  "network": {
    "root": "T1",
    "nodes": [
      {"id": "T1", "kind": "source"},
      {"id": "J1", "kind": "junction"},
      {"id": "M1", "kind": "meter"}
    ],
    "edges": [
      {"id": "E0", "from": "T1", "to": "J1", "section": "feeder"},
      {"id": "E1", "from": "J1", "to": "M1", "section": "service M1"}
    ]
  },
  "unknown_topology_edge_ids": ["X-NEW"],
  "observations": [
    {"node_id": "M1", "state": "outage", "confidence": 0.97}
  ],
  "phase_readings": [
    {
      "node_id": "M1",
      "timestamp": 499,
      "a_voltage": 230,
      "b_voltage": 230,
      "c_voltage": 0
    }
  ],
  "voltage_series": [
    {
      "node_id": "M1",
      "nominal_voltage": 230,
      "samples": [
        {"timestamp": 490.00, "voltage": 230},
        {"timestamp": 490.01, "voltage": 178},
        {"timestamp": 490.02, "voltage": 230}
      ]
    }
  ]
}
```

## AMI CSV adapter

The host adapter converts normalized AMI phase telemetry into the strict input
contract. The diagnostic calculations remain in MoonBit.

```bash
python scripts/ami_csv_to_griddiagnose.py \
  examples/ami_timeseries.csv \
  --network examples/ami_network.json \
  --out ami-snapshot.json

moon run cmd/griddiagnose --target js -- diagnose ami-snapshot.json --json
```

The CSV contract and stale-data rules are documented in
[`docs/AMI_ADAPTER.md`](docs/AMI_ADAPTER.md).

## OpenDSS topology adapter

The documented OpenDSS subset imports Circuit, Line, Transformer, Load, and
EnergyMeter topology commands without pretending to execute OpenDSS load flow.

```bash
python scripts/opendss_topology_to_griddiagnose.py \
  examples/lv_feeder.dss \
  --out lv-network.json
```

Supported syntax, normalization, and explicit limitations are documented in
[`docs/OPENDSS_ADAPTER.md`](docs/OPENDSS_ADAPTER.md).

## CIM/RDF and batch integration

The bounded CIM adapter imports terminal-based line, source, and consumer
topology:

```bash
python scripts/cim_xml_to_griddiagnose.py \
  examples/cim_lv_subset.xml \
  --out cim-network.json
```

Batch incident replay isolates individual input failures and binds the manifest
digest into one summary:

```bash
python scripts/batch_diagnose.py jobs.json \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --out batch-result.json
```

See [`docs/OPERATIONS.md`](docs/OPERATIONS.md) and
[`docs/CIM_ADAPTER.md`](docs/CIM_ADAPTER.md).

## CLI delivery

`--out NEW_FILE` writes the complete result only after a successful command and
refuses to overwrite an existing file. On JavaScript targets, publication uses a
complete staged file plus no-overwrite hard link. `--error-json` emits a
structured stderr error with stable category and exit code.

```bash
griddiagnose diagnose input.json --json --out diagnosis.json --error-json
griddiagnose diagnose input.json --format html --out report.html
griddiagnose diagnose input.json --format svg --out topology.svg
```

See [`docs/CLI.md`](docs/CLI.md) for command, output, and exit-code contracts.

Multi-fault decomposition supports both the compatible greedy baseline and a
marginal-coverage set-cover strategy:

```bash
griddiagnose diagnose input.json --json --multi-fault-strategy set-cover
```

See [`docs/MULTIFAULT.md`](docs/MULTIFAULT.md) for the algorithm boundary and
comparison test.

The older outage-only contract remains available at
[`schema/gridlatch-input.schema.json`](schema/gridlatch-input.schema.json).

## Cross-model causal arbitration

The `diagnose` command does not stop at concatenating independent reports. It
cross-checks object IDs across models and classifies the incident into:

- `supply_fault`;
- `measurement_issue`;
- `topology_issue`;
- `model_inapplicable`;
- `mixed`;
- `undetermined`;
- `no_incident`.

The arbitration uses relationships that single-threshold checks cannot express:

- supply findings supported by outage, phase, or voltage evidence are grouped
  into one electrical-supply hypothesis;
- a supply finding co-located with a frozen, stale, or clock-invalid series is
  downgraded to a measurement hypothesis when no independent outage confirms
  it;
- declared-vs-observed parent mismatch and unregistered topology objects create
  a topology hypothesis;
- a structurally unsupported model, such as a weakly meshed graph passed to the
  radial outage locator, creates `model_inapplicable` rather than incorrectly
  claiming a topology-registration error;
- outage results produced on a partial topology retain an explicit topology
  caveat;
- when distinct physical, measurement, and registration problems coexist, the
  primary class is `mixed` and each cause remains separately actionable.
- when real phase loss and a stuck zero reading are observationally equivalent,
  the engine emits `undetermined` and names the missing discriminator.

The report includes cause confidence, subject IDs, supporting models, evidence,
conflicts, and a recommended action. This is the project's core independent
contribution: it turns multiple detectors into an explainable root-cause
decision.

Scores are sums of signed feature contributions normalized with a stable
softmax. The JSON report includes the complete feature-weight trace and the
margin between the top two causes, allowing the decision to be audited rather
than trusted as an opaque label.

## Combined report

The `diagnose` command returns separate sections rather than combining
unrelated failure models into one opaque score:

```text
GridDiagnose combined diagnostic report
Analysis time: 500 s
Critical findings: 6
Warnings: 3

Primary diagnosis: supply_fault (89.8%)
Decision margin: 81.5%
  [supply_fault] 89.8% -> J3, M31, M32, M33, M21
  [topology_issue] 8.3% -> M22, network, X-NEW-DEVICE
  [measurement_issue] 1.9% -> M22
  conflict: outage candidates rely on a topology with registration uncertainty

Topology: partial
  nodes=9 edges=8 components=1 cycles=0

Outage hypotheses: 2
  1. E2 [J1-J3 cable] stage confidence 49.85%
     affected: M31, M32, M33
  2. E3 [M21 service] stage confidence 80.16%
     affected: M21

Phase findings: 2
  [critical] M21 phase_loss
  [critical] M31 voltage_unbalance

Power-quality events: 2
  [critical] M33 voltage_sag
  [warning] M33 voltage_swell

Telemetry findings: 3
  [warning] M22 clock_anomaly
  [warning] M22 constant_series
  [critical] M22 topology_mismatch
```

A committed machine-readable result is available in
[`examples/griddiagnose_multimodel_output.json`](examples/griddiagnose_multimodel_output.json).

The key confusion case is covered by three contrast inputs:

- real phase loss with two sensors and zero phase current;
- stuck-sensor reading with live phase current and frozen telemetry;
- one zero-voltage report with no independent current or second sensor.

They produce `supply_fault`, `measurement_issue`, and `undetermined`
respectively. See
[`docs/CONTRAST_CASES.md`](docs/CONTRAST_CASES.md).

Two further contrast groups cover sustained undervoltage and topology:

- corroborated sustained undervoltage -> `supply_fault`;
- flat undervoltage plus an independent normal reference -> `measurement_issue`;
- single flat undervoltage with no independent evidence -> `undetermined`;
- radial network with a wrong parent relation -> `topology_issue`;
- weakly meshed network with no registration mismatch -> `model_inapplicable`.

## Evaluation

The legacy outage benchmark contains 36 reproducible scenarios:

| Metric | Result |
|---|---:|
| Overall Top-1 accuracy | 91.7% |
| Top-3 recall | 94.4% |
| Mean affected-meter Jaccard | 92.6% |
| Clean-scenario Top-1 | 100% |
| Mixed-scenario Top-1 | 91.7% |
| Severe-scenario Top-1 | 83.3% |

The multi-model benchmark contains 72 deterministic cases, 12 per model:

| Model | Passed | Accuracy |
|---|---:|---:|
| Multi-fault outage | 12/12 | 100% |
| Phase diagnosis | 12/12 | 100% |
| Power quality | 12/12 | 100% |
| Telemetry integrity | 12/12 | 100% |
| Causal arbitration | 12/12 | 100% |
| Contrast cases | 12/12 | 100% |

These are synthetic benchmark suites with controlled ground truth. They
demonstrate behavior and regression safety, not field accuracy on a specific
utility network.

CI runs both complete suites on Windows and Linux. The outage benchmark has
minimum quality gates of 90% Top-1, 93% Top-3, and 250 ms median process-level
latency. A separate Python graph oracle recomputes outage truth and every
candidate's downstream meter set without using the MoonBit implementation.

Reproduce both:

```bash
moon build cmd/griddiagnose --target js --release

python scripts/evaluate.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --cases 36 \
  --min-top1 0.90 \
  --min-top3 0.93 \
  --max-median-ms 250

python scripts/evaluate_multimodel.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --cases-per-model 12

python scripts/verify_outage_oracle.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --cases 36

python scripts/verify_phase_oracle.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js

python scripts/verify_arbitration_oracle.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js

python scripts/verify_ami_adapter.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js

python scripts/verify_opendss_adapter.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js

python scripts/verify_multifault_strategies.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js

python scripts/evaluate_arbitration_calibration.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --min-accuracy 0.90
```

## Interactive demo

```bash
moon build cmd/griddiagnose --target js --release
python scripts/build_demo_data.py
```

Open [`demo/index.html`](demo/index.html). The first scenario is a combined
diagnosis containing two independent fault sections, a missing phase, three-
phase unbalance, voltage sag and swell, a frozen/stale telemetry series, a clock
anomaly, partially unknown topology, and a confirmed topology mismatch.

The live MoonBit panel accepts edited unified JSON. Each ranked outage
candidate also has an apply control: the browser simulates repair of that
section, rebuilds the input, and reruns all models in the Worker.

The same panel accepts AMI CSV files and normalizes them locally before
submission. No uploaded telemetry is sent to a server.

Browser acceptance:

```bash
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm test:browser
```

The `Demo Pages` workflow builds the MoonBit browser engine, copies it into the
demo, and deploys the browser-tested bundle. Pushes touching the demo or Pages
workflow redeploy it automatically.

## Relationship to existing MoonBit projects

- `MoonElec` computes electrical formulas.
- `moon-power-flow` and `GridFlow` solve steady-state power flow.
- `MoonSignalKit` provides general streaming statistics and CUSUM utilities.
- `moon-stream-quality` provides generic stream-quality rules.
- GridDiagnose applies physical distribution-network context to combine
  topology, outage, phase, power-quality, and telemetry evidence.

The project does not duplicate a power-flow solver, a generic statistics
library, or a generic data-quality rule engine.

## Scope and safety

GridDiagnose is decision support, not a protection relay or SCADA controller.
The current release does not perform full unbalanced power flow, protection
coordination, switching commands, or automatic dispatch.

- Outage localization supports a rooted radial topology.
- Weakly meshed and partial networks are classified, but unknown physical
  relationships are not guessed.
- Multi-fault decomposition is greedy and should be treated as ranked
  guidance.
- Phase and power-quality thresholds are configurable defaults, not universal
  standards.
- Operator review is required before field work or switching.

See [`docs/DESIGN.md`](docs/DESIGN.md),
[`docs/ALGORITHM.md`](docs/ALGORITHM.md),
[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md), and
[`docs/EVALUATION.md`](docs/EVALUATION.md) for the detailed contracts.

## Repository map

- `model/`: domain types, errors, and versioned diagnostic profiles.
- `analysis/`: topology, outage, phase, power-quality, telemetry, arbitration,
  unified orchestration, provenance, and cooperative cancellation.
- `io/`: strict JSON parsing and report serialization.
- `host/`: marker-file cancellation and cross-process output-lock adapters for
  JavaScript and Native hosts.
- `gridlatch.mbt`: stable facade retaining the root package import path.
- `schema/`: versioned input and output JSON Schemas.
- `cmd/griddiagnose`: CLI.
- `examples/`: hand-checkable legacy and combined scenarios.
- `examples/sdk`: self-contained public-API example for `wasm-gc` and `js`.
- `examples/ami_timeseries.csv`: normalized AMI adapter sample.
- `examples/lv_feeder.dss`: OpenDSS topology-subset sample.
- `demo/`: interactive multi-model dashboard.
- `bridge/browser`: JavaScript exports of the real MoonBit engine for the live
  browser Worker.
- `tests/browser/`: Playwright acceptance tests for the dashboard.
- `gridlatch_property_test.mbt`: generated radial-network invariants.
- `robustness_test.mbt`: cancellation and resource-boundary tests.
- `engineering_test.mbt`: graph/time invariance and unrelated-branch tests.
- `scripts/`: adapters, generators, benchmarks, independent oracles, release
  checks, coverage gates, and the demo builder.

See [`docs/API.md`](docs/API.md), [`docs/VERIFICATION.md`](docs/VERIFICATION.md),
[`docs/MULTIFAULT.md`](docs/MULTIFAULT.md),
[`docs/OPENDSS_ADAPTER.md`](docs/OPENDSS_ADAPTER.md),
[`docs/ROADMAP.md`](docs/ROADMAP.md), and
[`docs/RELEASING.md`](docs/RELEASING.md) for integration, validation, roadmap,
and release details.

Compatibility, migration, and benchmark baselines are documented in
[`docs/COMPATIBILITY.md`](docs/COMPATIBILITY.md),
[`docs/MIGRATION.md`](docs/MIGRATION.md), and
[`docs/PERFORMANCE.md`](docs/PERFORMANCE.md).

## License

Apache-2.0. See [LICENSE](LICENSE).
