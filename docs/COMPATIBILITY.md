# Compatibility matrix

## MoonBit and runtimes

| Component | Supported |
|---|---|
| MoonBit compiler | `moonc >= 1.0.0-rc1` |
| Preferred package backend | `wasm-gc` |
| Library backends | `wasm-gc`, `js`, `native` |
| CLI backends | `js`, `native` |
| Browser demo | Chromium via Playwright |
| CI OS | Ubuntu and Windows for portable backends; Ubuntu for Native |

## Data contracts

| Contract | Version | Compatibility |
|---|---|---|
| Unified input | `griddiagnose.input.v1` | Required since 0.6.0 |
| Combined output | `griddiagnose.diagnosis.v1` | Current |
| Legacy outage input | `schema/gridlatch-input.schema.json` | Retained |
| AMI adapter | normalized CSV | Host-side converter |
| OpenDSS adapter | documented topology subset | Host-side converter |

## Strategy and profile identifiers

| Feature | Stable values |
|---|---|
| Outage strategy | `greedy`, `set-cover` |
| Default profile | `default-2026.11` |
| Finding kinds | phase loss, unbalance, snapshot voltage, sag/swell, telemetry kinds |
| Causal classes | supply, measurement, topology, model, mixed, undetermined |

## Unsupported scope

- full OpenDSS language or load-flow execution;
- vendor-specific AMI/SCADA exports;
- meshed-network outage localization;
- protection, switching, or automatic dispatch;
- field-specific threshold calibration.
