# CIM/RDF topology adapter

`scripts/cim_xml_to_griddiagnose.py` accepts a deliberately bounded IEC
CIM/RDF topology subset.

## Supported objects

- `cim:ACLineSegment`;
- `cim:EquivalentInjection` as the source bus;
- `cim:EnergyConsumer` as meter buses;
- `cim:Terminal`;
- `cim:ConnectivityNode` or `cim:TopologicalNode`.

Each line must have exactly two terminals. The adapter requires exactly one
equivalent-injection source bus and at least one line segment.

## Limits

- CIM XML: 2 MiB;
- nodes: 10,000;
- edges: 20,000;
- local XML only; no remote schema or model repository;
- no CIM profiles, measurements, equipment ratings, switches, or state
  variables;
- namespace-independent tag matching for this documented subset only.

This is a topology ingestion adapter, not a complete CIM model-exchange
implementation.

## Verification

```bash
python scripts/verify_cim_adapter.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

The check imports `examples/cim_lv_subset.xml`, runs the real CLI, and verifies
that the M2 outage localizes to the corresponding CIM line segment.
