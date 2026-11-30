# Contract registry

Machine-readable contracts committed under `schema/`:

| Contract | Schema |
|---|---|
| Unified input | `griddiagnose-input.schema.json` |
| Combined diagnosis v2 | `griddiagnose-output.schema.json` |
| Batch manifest | `griddiagnose-batch.schema.json` |
| Batch result | `griddiagnose-batch-result.schema.json` |
| Progress event | `griddiagnose-progress.schema.json` |
| Timing event | `griddiagnose-timing.schema.json` |
| AMI mapping | `griddiagnose-ami-mapping.schema.json` |
| Bundle manifest | `griddiagnose-bundle.schema.json` |
| Asset registry | `griddiagnose-asset-registry.schema.json` |
| Asset reconciliation | `griddiagnose-asset-reconciliation.schema.json` |
| Calibration dataset | `griddiagnose-calibration.schema.json` |
| Host benchmark plan | `griddiagnose-host-benchmark-plan.schema.json` |
| Host benchmark result | `griddiagnose-host-benchmark.schema.json` |

`scripts/validate_contracts.py` loads every schema and validates committed
examples before build or test. Runtime tests additionally validate emitted batch,
progress, timing, bundle, and reconciliation payloads.
