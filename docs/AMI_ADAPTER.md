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
`phase`, and `nominal_voltage`. Missing current values become the engine's
"unavailable" sentinel, so phase/current corroboration is not invented.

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
- `phase` is `A`, `B`, or `C` and defaults to `A`;
- `nominal_voltage` overrides `--default-nominal-voltage` (default `230`);
- rows are grouped by node, source, and phase into voltage series, preserving
  all timestamped samples.

The network file can be either a bare `{root,nodes,edges}` object or a
GridDiagnose input document containing a `network` member.

## Command

```bash
python scripts/ami_csv_to_griddiagnose.py \
  examples/ami_timeseries.csv \
  --network examples/ami_network.json \
  --analysis-time 520 \
  --stale-after 300 \
  --default-nominal-voltage 230 \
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
detection, and the `supply_fault` result for the committed sample.

## Scope

This adapter expects already normalized, rectangular AMI phase columns. It does
not parse vendor-specific exports, tariff records, clock metadata, or nested
SCADA formats. Those mappings belong in separate host adapters so the core
contract stays stable.
