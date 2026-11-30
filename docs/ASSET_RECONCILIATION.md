# Asset registry reconciliation

`scripts/reconcile_assets.py` compares a GridDiagnose network with an external
asset registry using the `griddiagnose.asset-registry.v1` contract.

It reports:

- network node or section assets absent from the registry;
- registry assets in use but marked retired;
- registry entries that point to absent edges;
- edge/asset ownership mismatches;
- cable and cabinet identity mismatches.

The matching and deliberately mismatched examples are tested by:

```bash
python scripts/verify_asset_reconciliation.py
```

`examples/asset_registry.json` is a generic local example. A production adapter
must map the utility's GIS, maintenance, and outage-system identifiers into the
same contract before field conclusions are possible.
