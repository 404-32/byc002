# Roadmap

The current focus is correctness, contract stability, and reusable integration.
New diagnostic labels are lower priority than strengthening the evidence that
existing labels are reliable.

## Completed in 0.6.0

- Explicit `griddiagnose.input.v1` schema validation.
- Duplicate-key and unknown-field rejection.
- Input and collection limits.
- Latest-per-node phase snapshots.
- Independent graph oracle for outage truth and affected sets.
- Full quality gates in CI.
- Windows and Linux CI coverage.
- Public SDK example and API documentation.

## Next: contract and integration

1. Replace string finding classes and severities with MoonBit enums while
   preserving the JSON strings through explicit codecs.
2. Add CLI `--out NEW_FILE`, structured JSON errors, stable error codes, and
   input-size reporting.
3. Add AMI CSV ingestion and an OpenDSS/IEEE test-feeder adapter.
4. Deploy the static demo through GitHub Pages.
5. Split the root package into public model, analysis, IO, and host packages
   once the 0.6 API contract is stable.

## Next: diagnostic depth

1. Replace greedy multi-fault decomposition with a weighted set-cover or beam
   search baseline and compare both on the same 36 cases.
2. Add configurable standards profiles for voltage thresholds and unbalance
   definitions.
3. Run sensitivity analysis on arbitration weights and report configuration
   stability.
4. Add a held-out synthetic suite with unseen topology shapes and noise
   distributions.
5. Add one publicly documented field-oriented case with calibration notes.

## Next: robustness

1. Add property-based graph and time-series tests.
2. Add malformed/truncated JSON and resource-boundary tests.
3. Add coverage budgets and performance regression thresholds.
4. Add a larger synthetic scale test for gateway deployment.
5. Add structured incident provenance to reports, including contract,
   configuration, algorithm, and input identities.

## Explicit non-goals

GridDiagnose is not a protection relay, SCADA controller, power-flow solver, or
automatic switching system. It should not issue field commands without operator
review and site-specific validation.
