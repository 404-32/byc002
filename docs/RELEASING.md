# Releasing

GridDiagnose publishes immutable Mooncakes versions from `main`.

The exact validated compiler is recorded in `.moonbit-version`; CI compares
the active compiler against that file in addition to enforcing the minimum.

## Version synchronization

Update the same version in:

- `moon.mod`;
- `gridlatch.mbt`;
- `README.md`;
- `CHANGELOG.md`;
- version assertions in `gridlatch_test.mbt`.

Run:

```bash
python scripts/check_release.py
```

## Pre-release verification

```bash
python scripts/check_toolchain.py --minimum 1.0.0-rc1
python -m pip install -r requirements-test.txt
python scripts/validate_contracts.py
moon fmt --check
moon info
git diff --exit-code -- '*.mbti'
moon test --target wasm-gc --deny-warn
moon test --target js --deny-warn
moon run examples/sdk --target wasm-gc --release --deny-warn
moon run examples/sdk --target js --release --deny-warn
moon build cmd/griddiagnose --target js --release
python scripts/verify_cli.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
python scripts/evaluate.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --cases 36 --min-top1 0.90 --min-top3 0.93 --max-median-ms 250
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
```

Regenerate committed examples and demo data after behavior or version changes:

```bash
python scripts/build_demo_data.py
```

## Publish

Push the exact commit and wait for GitHub Actions to succeed. Then:

```bash
moon publish --dry-run
moon publish
moon view 404-32/griddiagnose@VERSION --json
python scripts/verify_registry_consumer.py --version VERSION
```

Verify that the release is Latest, `yanked=false`, and has build status
`success`. Install it in an empty consumer module before announcing it.
Create and push the matching `vVERSION` Git tag only after this registry
consumer check succeeds.

Mooncakes versions are immutable. Fix a published package with a new patch
version; never rewrite or force-push the commit used for a published release.
