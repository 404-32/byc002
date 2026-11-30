# Verification

GridDiagnose combines deterministic unit tests, CLI benchmarks, an independent
graph oracle, and cross-platform CI.

## Local gate

```bash
moon version --all
python scripts/check_toolchain.py --minimum 1.0.0-rc1
python scripts/check_release.py
python -m pip install -r requirements-test.txt
python scripts/validate_contracts.py
moon fmt --check
moon info
git diff --exit-code -- '*.mbti'
moon build --target wasm-gc --deny-warn
moon check --target wasm-gc --deny-warn
moon test --target wasm-gc --deny-warn
moon build --target js --deny-warn
moon check --target js --deny-warn
moon test --target js --deny-warn
moon run examples/sdk --target wasm-gc --release --deny-warn
moon run examples/sdk --target js --release --deny-warn
moon build cmd/griddiagnose --target js --release
python scripts/verify_cli.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_cli_concurrency.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_cim_adapter.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_cim_large_scale.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js --nodes 1000
python scripts/verify_ami_large_scale.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --nodes 768 --samples 8
python scripts/verify_interop_matrix.py
python scripts/verify_opendss_redirect.py
python scripts/verify_long_series_properties.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_asset_reconciliation.py
python scripts/verify_calibration_dataset.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_host_benchmark.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_process_kill.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_batch_run.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_bundle.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

## MoonBit tests

`gridlatch_test.mbt` covers:

- radial topology validation and rejection;
- source, branch, and service outage candidates;
- confidence normalization and time decay;
- multi-fault decomposition;
- restoration outcomes;
- strict JSON parsing and schema rejection;
- phase-loss, unbalance, and per-node snapshot selection;
- power-quality grouping;
- telemetry freshness, clock, and constant-series checks;
- supply, measurement, topology, mixed, undetermined, and model-inapplicable
  arbitration.

The tests run on both `wasm-gc` and `js`.

The `0.15.0` suite also verifies:

- immutable snapshots after caller-array mutation;
- bounded output serialization;
- concrete inspection actions for ambiguous phase evidence;
- graph node/edge reordering and timestamp translation invariance;
- unrelated topology branches leaving the fault candidate unchanged.
- candidate repair followed by immediate recomputation.
- monotonic progress counts over all ten analysis stages;
- channel/time/asset/topology evidence scopes on findings;
- candidate affected-meter intersections/differences and shared assumptions.
- entropy-derived action scores and phase/current channel targets;
- item-level cancellation inside active model loops.

## Outage benchmark

```bash
python scripts/evaluate.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --cases 36 \
  --min-top1 0.90 \
  --min-top3 0.93 \
  --max-median-ms 250
```

The suite uses deterministic seeds, synthetic dropout, false reports,
confidence variation, and stale observations. CI fails if either quality gate
is missed.

## Independent graph oracle

```bash
python scripts/verify_outage_oracle.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --cases 36
```

The oracle independently:

1. rebuilds a parent tree from the undirected edge list;
2. recomputes the true downstream meter set;
3. checks every returned candidate's affected-meter set;
4. checks that candidate confidence values normalize to one.

This validation does not reuse the MoonBit topology or ranking code.

## Independent phase and voltage-event oracle

```bash
python scripts/verify_phase_oracle.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

The oracle independently recomputes phase presence, unbalance, snapshot
undervoltage/overvoltage, event intervals, duration, and latest-snapshot
selection.

## Independent arbitration oracle

```bash
python scripts/verify_arbitration_oracle.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

The oracle derives supply, measurement, topology, model-inapplicable, and
undetermined outcomes directly from current/voltage/topology evidence in the
committed contrast inputs.

## AMI adapter

```bash
python scripts/verify_ami_adapter.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

The adapter check covers the committed CSV, network selection, one latest
observation per node, phase-loss detection, and the resulting `supply_fault`
classification.

The large AMI gate imports 6,136 rows across 768 nodes, verifies multi-vendor
column/state mapping, checks source/channel/asset retention, and replays the
result through the real CLI.

The browser acceptance suite uploads the same vendor mapping and verifies
online HTML, CSV, SVG, GeoJSON, DXF, and stored ZIP exports.

## OpenDSS topology adapter

```bash
python scripts/verify_opendss_adapter.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

The check parses the committed `.dss` subset, verifies source and load-bus
mapping, checks node and edge counts, and localizes an outage through the real
CLI.

`scripts/verify_opendss_redirect.py` verifies nested Redirects, cycle rejection,
path-escape rejection, expanded topology, and object counters.

`scripts/verify_opendss_diagnostic_simulation.py` goes further: OpenDSSDirect
opens `Line.service_m2`, solves the feeder, reads the resulting bus voltages,
constructs a diagnostic input, and requires GridDiagnose to return
`E.service_m2` and `supply_fault`.

The same check records phase currents and requires the faulted service current
to collapse while current remains live on healthy services.
`scripts/verify_opendss_large_scale.py --nodes 1500` opens line 1000 in a
generated 1,500-bus feeder and verifies downstream voltage collapse,
localization to `E.L1000`, and cable-asset retention.

## CIM and batch adapters

```bash
python scripts/verify_cim_adapter.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_batch_run.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

The CIM check imports the documented terminal subset. The large CIM gate imports
1,000 nodes and 999 cable edges. The batch check executes the MoonBit-native
runner directly: two valid jobs pass while a malformed third job fails
independently, provenance is bound per job, existing summaries are protected,
and cancellation leaves no partial summary.
The bundle check requires JSON, HTML, CSV, SVG, schematic DXF, the original
input, and a hash-bound manifest in one reproducible ZIP. `ezdxf` parses the
DXF and checks entity types, layers, the manifest schema, and every SHA-256.

## Multi-fault strategy comparison

```bash
python scripts/verify_multifault_strategies.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

CI generates 64 deterministic incidents across nine left/right fault
combinations: 16 two-fault, 8 three-fault, 4 four-fault, and 36 five-fault
cases. All cases include dropout, unknown states, low confidence, and
occasional false reports. It reports mean component coverage, exact component
recovery, fault count, and candidate-evidence relationship coverage.

## External interoperability matrix

```bash
python scripts/verify_interop_matrix.py
```

The matrix executes 501 deterministic variants:

- 81 AMI conversions across canonical, Itron-style, and Landis+Gyr-style
  headers;
- 324 CIM topology variants across 4/16/64-base-node shapes and branch offsets;
- 96 OpenDSS variants covering continuation lines, switches, reactors,
  transformers, loads, meters, edit/state commands, and ignored commands.

Larger end-to-end AMI, CIM, and OpenDSS cases remain separate so adapter-unit
coverage cannot substitute for replay through the real MoonBit CLI.

## Long time-series properties

`verify_long_series_properties.py` generates 64 irregular traces with 12,288
samples plus empty and one-sample boundaries. Event kind, start, end, and
duration are compared with the independent interval oracle.

## Asset, calibration, and host examples

`verify_asset_reconciliation.py` matches a complete 11-asset registry and injects
retired, cabinet-mismatch, and orphan records into a second case.

`verify_calibration_dataset.py` replays a versioned labeled dataset through the
real CLI. It is a reproducible template, not a utility field dataset.

`verify_host_benchmark.py` executes the host plan/result contracts on two local
entries. `benchmark_hosts.py` additionally supports SSH targets for actual
hardware and multi-gateway measurements.

## Arbitration calibration

```bash
python scripts/evaluate_arbitration_calibration.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --min-accuracy 0.90
```

The report covers committed arbitration and contrast cases and records accuracy,
Brier score, and confidence-bin calibration gaps. The current 15-case committed
set has 100% class accuracy and a Brier score of 0.0510; the low-confidence
`undetermined` outputs intentionally expose a calibration gap rather than being
presented as high-confidence decisions.

## Generated-network property tests

`gridlatch_property_test.mbt` uses a fixed pseudo-random generator to build 32
radial networks with varying sizes, parent edges, meter states, confidence, and
timestamps. It checks topology construction, candidate normalization, and
determinism with empty evidence.

## Coverage gate

```bash
python scripts/check_coverage.py --minimum 75
```

CI fails when core line coverage falls below 75%.

## Near-limit input stress test

```bash
python scripts/stress_large_input.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --nodes 3000 --samples 5000 --max-seconds 15
```

The case builds a 3,000-node radial tree, 1,500 meter observations, and eight
voltage series below the 2 MiB contract limit. Current local processing time is
approximately 0.6 seconds. The same check creates a 10,001-node document and a
2,097,153-byte document and requires both to fail at their declared resource
boundary with exit code 2.

## Browser acceptance

```bash
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm test:browser
```

The six-test browser suite verifies the combined diagnosis, scenario and
candidate switching, partial-restoration rendering, JSON download, a
Worker-backed live MoonBit calculation after input editing, vendor AMI mapping,
all engineering export buttons, stored ZIP structure, and absence of browser
console errors.

## Concurrent output and write failure

```bash
python scripts/verify_cli_concurrency.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

Three concurrent producers target the same output. Exactly one may succeed;
the others must return structured output conflicts. The check also covers
missing parents, directory targets, an interrupted lock containing an owner
file, explicit stale-lock recovery, and a cancellation marker. Cancellation
must return exit code 5 and must not create a partial report.

JavaScript and Native publication is staged and no-overwrite. Native checks run
on Windows and Linux, synchronize staged bytes, publish without a replacement,
and recover only the target's owned stage name. CLI verification also checks
HTML and CSV exports and asserts that writes do not leave staging residue.

## Multi-model regression

```bash
python scripts/evaluate_multimodel.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --cases-per-model 12
```

The suite runs 72 deterministic scenarios through the real CLI and checks:

- multi-fault outage decomposition;
- phase snapshots;
- voltage sag and swell events;
- telemetry integrity;
- causal arbitration;
- committed contrast cases.

## CI matrix

GitHub Actions checks `wasm-gc` and `js` on Ubuntu and Windows, validates the
generated `.mbti`, runs the public SDK example, and builds/tests Native on both
Ubuntu and Windows. It verifies CLI output contracts, real process-kill
publication boundaries, resource recovery, the external interop matrix, the
complete benchmark/oracle suite, large AMI/CIM/OpenDSS replays, long-series
properties, asset reconciliation, calibration replay, host benchmark tooling,
and Playwright browser acceptance.

## Limitations

The benchmarks are synthetic. They prevent regression and document boundaries,
but they do not establish accuracy for a specific utility network. Field
deployment requires site-specific calibration and operator review.
