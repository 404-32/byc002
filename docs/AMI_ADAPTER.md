# AMI CSV adapter

`scripts/ami_csv_to_griddiagnose.py` is a host-side ingestion adapter. It
normalizes AMI phase telemetry into `griddiagnose.input.v1`; all diagnostic
logic remains in the MoonBit engine.

## CSV schema

Required columns:

```text
node_id,timestamp,state,a_voltage,b_voltage,c_voltage
```

Optional columns are `a_current`, `b_current`, `c_current`, `source_id`,
`phase`, `nominal_voltage`, and `asset_id`. Missing current values become the
engine's "unavailable" sentinel, so phase/current corroboration is not invented.

Rules:

- `timestamp` is numeric and uses one consistent unit;
- voltage and current columns are finite numeric values;
- voltage and current values must be non-negative;
- every CSV `node_id` must exist in the selected network;
- `state` accepts `energized`, `powered`, `on`, `outage`, `off`, `lost`,
  `unknown`, or `blind`;
- one node may have multiple timestamped rows;
- the latest row per node becomes the outage/energized observation;
- all rows become phase readings, where the engine uses the latest per-node
  snapshot;
- a node whose latest sample is older than `--stale-after` is downgraded to
  `unknown`.
- `source_id` identifies the meter/feed point and defaults to `<node>:ami`;
- `asset_id` identifies the metering/service asset and defaults to the node ID;
- `phase` is `A`, `B`, or `C` and defaults to `A`;
- `nominal_voltage` overrides `--default-nominal-voltage` (default `230`);
- rows are grouped by node, source, and phase into voltage series, preserving
  all timestamped samples.

The network file can be either a bare `{root,nodes,edges}` object or a
GridDiagnose input document containing a `network` member.

## Multi-vendor mappings

Common Itron and Landis+Gyr aliases are auto-detected, including `MeterID`,
`DeviceId`, `ReadTime`, `Status`, `VoltageA`, `V1`, and similar names. For an
explicit, auditable mapping, pass a `griddiagnose.ami-mapping.v1` JSON file:

```json
{
  "schema": "griddiagnose.ami-mapping.v1",
  "columns": {
    "node_id": "MeterID",
    "timestamp": "ReadTime",
    "state": "ServicePointStatus",
    "a_voltage": "VoltageA",
    "b_voltage": "VoltageB",
    "c_voltage": "VoltageC",
    "source_id": "CollectorId",
    "asset_id": "AssetId"
  },
  "states": {
    "ON": "energized",
    "OFF": "outage",
    "LOST": "outage"
  }
}
```

Ambiguous aliases and missing explicitly mapped columns fail closed.

The browser upload panel accepts the same mapping document beside the CSV.
The Playwright acceptance suite verifies vendor source/asset fields and mapped
states through the Worker-backed MoonBit engine.

## Command

```bash
python scripts/ami_csv_to_griddiagnose.py \
  examples/ami_timeseries.csv \
  --network examples/ami_network.json \
  --analysis-time 520 \
  --stale-after 300 \
  --default-nominal-voltage 230 \
  --mapping examples/ami_vendor_mapping.json \
  --out ami-snapshot.json
```

If `--analysis-time` is omitted, the latest CSV timestamp is used. `--out`
creates a new contract-compliant JSON file and refuses to overwrite an existing
file. Without `--out`, the JSON is written to stdout.

## Verification

```bash
python scripts/verify_ami_adapter.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

The check verifies row preservation, one latest observation per node, phase-loss
detection, object-level metadata, and the `supply_fault` result for the
committed sample.

`scripts/verify_ami_large_scale.py --nodes 768 --samples 8` additionally
imports and diagnoses 6,136 rows and verifies Itron-style mapping, source,
channel, asset, and time scope.

## Scope

This adapter supports rectangular CSV exports and an explicit column/state map.
It does not parse tariff histories, nested SCADA/XML formats, or undocumented
vendor binary formats. Additional formats remain separate host adapters so the
core contract stays stable.
