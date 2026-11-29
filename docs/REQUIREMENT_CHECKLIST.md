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

- `model.mbt`, `topology.mbt`, `inference.mbt`: outage domain and radial graph.
- `phase.mbt`, `power_quality.mbt`, `telemetry.mbt`: physical and data-quality
  diagnostics.
- `arbitration.mbt`: cross-model causal arbitration.
- `diagnostic.mbt`, `diagnostic_io.mbt`, `json_io.mbt`: orchestration and stable
  report contract.
- `cmd/griddiagnose/`: command-line entry point.
- `schema/`: machine-readable input contract.

## 4. Reproducible README with purpose, installation, usage, and examples

**Status: met.**

- `README.md` states the minimum toolchain, quick-start commands, supported
  backends, input structure, CLI usage, examples, tests, and benchmark commands.
- `examples/` contains committed inputs and outputs; `demo/` contains a
  reproducible browser demonstration generated from the actual CLI.

## 5. Continuous integration covering checks, builds, and tests

**Status: met.**

`.github/workflows/ci.yml` performs:

- toolchain version validation;
- release metadata consistency checks;
- formatting checks;
- explicit `wasm-gc` and `js` builds;
- `wasm-gc` and `js` checks and tests with warnings denied;
- a Native build and smoke test;
- JavaScript release build and both deterministic benchmark suites.

## 6. At least one runnable example or minimal usage sample

**Status: met.**

```bash
moon run cmd/griddiagnose --target js -- diagnose examples/griddiagnose_multimodel.json
moon run cmd/griddiagnose --target js -- analyze examples/branch_fault.json
```

The committed expected result is
`examples/griddiagnose_multimodel_output.json`.

## 7. Complete tests covering core paths

**Status: met.**

`gridlatch_test.mbt` contains 26 tests covering:

- radial topology validation and rejection;
- source, branch, and service fault localization;
- confidence and time-decay behavior;
- multi-fault decomposition and restoration checks;
- phase loss, unbalance, undervoltage, power quality, and telemetry integrity;
- supply, measurement, topology, mixed, undetermined, and model-inapplicable
  arbitration outcomes.

The same tests pass on both `wasm-gc` and `js`.

## 8. Published to mooncakes.io

**Status: met for the current final package version.**

- Package: `404-32/griddiagnose`
- Registry page: <https://mooncakes.io/docs/404-32/griddiagnose>
- A new patch release is published only after CI succeeds for the exact commit.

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
moon fmt --check
moon build --target wasm-gc --deny-warn
moon check --target wasm-gc --deny-warn
moon test --target wasm-gc --deny-warn
moon build --target js --deny-warn
moon check --target js --deny-warn
moon test --target js --deny-warn
moon build cmd/griddiagnose --target js --release
```
