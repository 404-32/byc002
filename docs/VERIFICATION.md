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

## Browser acceptance

```bash
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm test:browser
```

The browser suite verifies the combined diagnosis, scenario and candidate
switching, partial-restoration rendering, JSON download, and absence of browser
console errors.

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
generated `.mbti`, runs the public SDK example, builds and smoke-tests Native on
Ubuntu, verifies CLI output contracts, and executes the complete benchmark,
graph oracle, phase oracle, arbitration oracle, AMI adapter, and Playwright
browser suites.

## Limitations

The benchmarks are synthetic. They prevent regression and document boundaries,
but they do not establish accuracy for a specific utility network. Field
deployment requires site-specific calibration and operator review.
