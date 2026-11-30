# Compatibility matrix

## MoonBit and runtimes

| Component | Supported |
|---|---|
| MoonBit compiler | `moonc >= 1.0.0-rc1` |
| Preferred package backend | `wasm-gc` |
| Library backends | `wasm-gc`, `js`, `native` |
| CLI backends | `js`, `native` |
| Browser demo | Chromium via Playwright |
| CI OS | Ubuntu and Windows for portable and Native backends |

## Package layout

| Package | Role | Targets |
|---|---|---|
| `404-32/griddiagnose` | Stable facade and version | all library targets |
| `404-32/griddiagnose/model` | Domain and profile types | all library targets |
| `404-32/griddiagnose/analysis` | Diagnostic algorithms and cancellation | all library targets |
| `404-32/griddiagnose/io` | JSON parsing and serialization | all library targets |
| `404-32/griddiagnose/host` | Marker-file cancellation and output locks | `js`, `native` |

## Data contracts

| Contract | Version | Compatibility |
|---|---|---|
| Unified input | `griddiagnose.input.v1` | Required since 0.6.0 |
| Combined output | `griddiagnose.diagnosis.v2` | Current |
| Legacy outage input | `schema/gridlatch-input.schema.json` | Retained |
| AMI adapter | normalized/multi-vendor CSV with column/state mapping and object metadata | Host-side converter |
| AMI mapping | `griddiagnose.ami-mapping.v1` | Host-side converter |
| OpenDSS adapter | bounded recursive Redirects, lines, transformers, reactors, switches, loads, meters, continuation/edit/state commands | Host-side converter |
| CIM adapter | `ACLineSegment`/`Terminal` topology subset with cable assets | Host-side converter |
| Batch manifest | `griddiagnose.batch.v1` | Native MoonBit runner with optional per-job config |
| Batch result | `griddiagnose.batch-result.v1` | Native MoonBit runner |
| Progress event | `griddiagnose.progress.v1` | NDJSON on stderr |
| Timing event | `griddiagnose.timing.v1` | NDJSON on stderr |
| Asset registry | `griddiagnose.asset-registry.v1` | Host-side reconciliation |
| Asset reconciliation | `griddiagnose.asset-reconciliation.v1` | Host-side report |
| Calibration set | `griddiagnose.calibration.v1` | Labeled replay |
| Host benchmark plan/result | `griddiagnose.host-benchmark*.v1` | Local or SSH execution |
| Diagnostic snapshot | immutable serialized JSON and SHA-256 | `wasm-gc`, `js`, `native` |

## Strategy and profile identifiers

| Feature | Stable values |
|---|---|
| Outage strategy | `greedy`, `set-cover` |
| Default profile | `default-2026.11` |
| Finding kinds | phase loss, unbalance, snapshot voltage, sag/swell, telemetry kinds |
| Causal classes | supply, measurement, topology, model, mixed, undetermined |

## Unsupported scope

- full OpenDSS language or load-flow execution;
- arbitrary vendor-specific AMI/SCADA exports beyond the documented mapping
  contract;
- meshed-network outage localization;
- protection, switching, or automatic dispatch;
- field-specific threshold calibration.
