# Competition requirement checklist

This document maps every stated submission requirement to committed project
evidence and a reproducible verification command.

## 1. MoonBit-first implementation with `moonc >= 1.0.0-rc1`

**Status: met.**

- The core engine, CLI, tests, and input/output models are implemented in
  MoonBit. Python scripts are limited to benchmark generation, reporting, and
  CI metadata checks.
- `moon.mod` declares `wasm-gc`, `js`, and `native` targets.
- CI runs `scripts/check_toolchain.py --minimum 1.0.0-rc1` before compilation.

Verify:

```bash
moon version --all
python scripts/check_toolchain.py --minimum 1.0.0-rc1
```

## 2. Public, clearly committed GitHub repository

**Status: met.**

- Repository: <https://github.com/404-32/byc002>
- Development is committed incrementally on `main` with focused commit
  messages.
- The repository contains no generated build directory or private credentials.

## 3. Clear source structure implementing the claimed core functionality

**Status: met.**

- `model/`: domain types, errors, and threshold profiles.
- `analysis/`: graph reconstruction, outage and multi-fault inference, phase,
  power-quality, telemetry, arbitration, orchestration, provenance, and
  cooperative cancellation.
- `io/`: strict parsing and stable JSON report serialization.
- `host/`: cancel-marker, output lock, staged atomic publication, and
  interrupted-stage recovery.
- `bridge/browser/`: MoonBit engine exported to the live browser Worker.
- `gridlatch.mbt`: stable facade for the root package import path.
- `cmd/griddiagnose/`: command-line entry point.
- `schema/`: machine-readable input contract.

## 4. Reproducible README with purpose, installation, usage, and examples

**Status: met.**

- `README.md` states the minimum toolchain, quick-start commands, supported
  backends, input structure, CLI usage, examples, tests, and benchmark commands.
- `examples/` contains committed inputs and outputs plus a filesystem-free
  MoonBit SDK example; `demo/` contains a reproducible browser demonstration
  generated from the actual CLI.

## 5. Continuous integration covering checks, builds, and tests

**Status: met.**

`.github/workflows/ci.yml` performs:

- toolchain version validation;
- release metadata consistency checks;
- JSON Schema validation for all committed input and output examples;
- formatting checks;
- explicit `wasm-gc` and `js` builds on Windows and Linux;
- `wasm-gc` and `js` checks and tests with warnings denied;
- Native build and tests on both Ubuntu and Windows, including atomic output
  publication and recovery;
- JavaScript release build and both complete benchmark suites;
- an independent Python graph oracle and minimum Top-1/Top-3 quality gates.
- Playwright browser acceptance for the interactive demo.
- real process-kill publication checks for JS and Native;
- recursive OpenDSS, long-series, DXF, asset, calibration, and host benchmark
  gates.

## 6. At least one runnable example or minimal usage sample

**Status: met.**

```bash
moon run cmd/griddiagnose --target js -- diagnose examples/griddiagnose_multimodel.json
moon run cmd/griddiagnose --target js -- batch examples/batch_jobs.json --json
moon run cmd/griddiagnose --target js -- analyze examples/branch_fault.json
moon run examples/sdk --target wasm-gc --release --deny-warn
```

The committed expected result is
`examples/griddiagnose_multimodel_output.json`.

## 7. Complete tests covering core paths

**Status: met.**

The core package contains 51 tests, including `gridlatch_test.mbt`, generated
network property tests, cancellation, and resource-boundary tests.
`cmd/griddiagnose/cli_wbtest.mbt` contains 7 CLI
contract tests. Core tests run on `wasm-gc` and `js`; CLI tests run on `js`, and
the Native module builds and tests on Windows and Linux. The core tests cover:

- radial topology validation and rejection;
- source, branch, and service fault localization;
- confidence and time-decay behavior;
- multi-fault decomposition and restoration checks;
- phase loss, unbalance, undervoltage, power quality, and telemetry integrity;
- strict schema rejection and latest-per-node phase snapshot selection;
- supply, measurement, topology, mixed, undetermined, and model-inapplicable
  arbitration outcomes.
- cooperative cancellation at stage boundaries and oversized-input rejection.
- monotonic progress counts, object-level evidence scopes, and candidate
  evidence relationships.
- bounded batch configuration parsing and duplicate/unknown-field rejection.
- entropy-based action scores and item-level cancellation.

The 51 core tests pass on both `wasm-gc` and `js`; all 7 CLI tests pass on
JavaScript, for 58 JavaScript tests in total.

## 8. Published to mooncakes.io

**Status: met for the current final package version.**

- Package: `404-32/griddiagnose`
- Registry page: <https://mooncakes.io/docs/404-32/griddiagnose>
- A new release is published only after CI succeeds for the exact commit.

## 9. OSI-approved license and source compliance

**Status: met.**

- The project uses the Apache License 2.0 (`LICENSE`).
- `PROVENANCE.md` records original implementation scope, conceptual references,
  dependencies, synthetic data, and AI assistance.
- Dependencies are limited to the official MoonBit standard library and
  `moonbitlang/x`; no source was copied from an incompatible project.

## Final local gate

Run:

```bash
python scripts/check_toolchain.py --minimum 1.0.0-rc1
python scripts/check_release.py
python -m pip install -r requirements-test.txt
python scripts/validate_contracts.py
moon fmt --check
moon build --target wasm-gc --deny-warn
moon check --target wasm-gc --deny-warn
moon test --target wasm-gc --deny-warn
moon build --target js --deny-warn
moon check --target js --deny-warn
moon test --target js --deny-warn
moon run examples/sdk --target wasm-gc --release --deny-warn
moon run examples/sdk --target js --release --deny-warn
moon build cmd/griddiagnose --target js --release
python scripts/verify_cli.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/evaluate.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js --cases 36 --min-top1 0.90 --min-top3 0.93 --max-median-ms 250
python scripts/evaluate_multimodel.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js --cases-per-model 12
python scripts/verify_outage_oracle.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js --cases 36
python scripts/verify_phase_oracle.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_arbitration_oracle.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/evaluate_arbitration_calibration.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js --min-accuracy 0.90
python scripts/verify_ami_adapter.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_opendss_adapter.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_opendss_diagnostic_simulation.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_ami_large_scale.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js --nodes 768 --samples 8
python scripts/verify_opendss_large_scale.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js --nodes 1500
python scripts/verify_cli_concurrency.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_cim_adapter.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_cim_large_scale.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js --nodes 1000
python scripts/verify_interop_matrix.py
python scripts/verify_opendss_redirect.py
python scripts/verify_long_series_properties.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_asset_reconciliation.py
python scripts/verify_calibration_dataset.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_host_benchmark.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_process_kill.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_batch_run.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/verify_bundle.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python -m pip install -r requirements-interop.txt
python scripts/verify_opendssdirect_interop.py
python scripts/verify_multifault_strategies.py --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js --cases 64
python scripts/check_coverage.py --minimum 75
```
