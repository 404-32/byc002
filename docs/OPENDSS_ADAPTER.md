# OpenDSS topology adapter

`scripts/opendss_topology_to_griddiagnose.py` converts a deliberately bounded,
documented subset of OpenDSS topology commands into a GridDiagnose network.

## Supported commands

- `New Circuit.<name> ... bus1=<source-bus>`
- `New Line.<name> ... bus1=<bus> bus2=<bus>`
- `New Line.<name> ... switch=yes ...`; counted as a switch edge
- `New Transformer.<name> ... buses=[<bus1> <bus2> ...]`
- `New Reactor.<name> ... bus1=<bus> bus2=<bus>` as a two-terminal series edge
- `New Load.<name> ... bus1=<bus>`; load buses become meter nodes
- `New EnergyMeter.<name> ... bus1=<bus>`; optional meter-node annotation
- `Set`, `Solve`, and `Show` are counted but ignored
- `Redirect` and `Compile` recursively include relative `.dss`/`.txt` files,
  with a 16-level depth limit, 2 MiB expansion limit, cycle detection, and
  path-escape rejection
- trailing/leading `~` continuation syntax and `!` / `//` comments are accepted
- `Open`, `Close`, and `Edit` commands are recognized as state/edit operations
- common non-topology objects such as LineCode, XYCurve, Capacitor, Fault,
  Fuse, Recloser, RegControl, Monitor, and Generator are counted and skipped
- line `asset`, `cable`, and `cabinet` properties are retained for findings

Phase suffixes such as `M2.1.2.3` are reduced to the physical bus name `M2`.

## Explicit limits

This is a topology adapter, not an OpenDSS simulator or a complete parser.

- It does not solve load flow, execute control logic, or interpret faults.
- It does not infer meters from every OpenDSS object.
- It ignores unsupported object types and reports only supported-object counts.
- It imports Redirect contents but does not implement line-code geometry.
- Transformer support is limited to an ordered multi-bus chain.

Claims and tests in this repository apply only to this documented subset.

## Command

```bash
python scripts/opendss_topology_to_griddiagnose.py \
  examples/lv_feeder.dss \
  --out lv-network.json
```

The output is a bare `{root,nodes,edges}` network for combination with
measurements. `--out` refuses to overwrite an existing file.

## Verification

```bash
python scripts/verify_opendss_adapter.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

The committed sample checks source selection, phase-suffix normalization,
line/reactor/switch edge mapping, load-to-meter mapping, object counts,
topology assessment, and outage localization through the real CLI.

`scripts/verify_opendss_redirect.py` covers nested files and all bounded failure
modes.

`scripts/verify_opendss_diagnostic_simulation.py` additionally uses the actual
OpenDSS solver. It takes baseline bus voltages, opens `Line.service_m2`, solves
again, converts the simulated meter voltages into the GridDiagnose contract,
and verifies both the fault section and `supply_fault` classification.

The simulation includes voltage and load current. At the opened service, M2
voltage and all phase currents collapse while M1/M3 evidence remains live.
`scripts/verify_opendss_large_scale.py` repeats the method on a generated
1,500-bus feeder, opening line 1000 and requiring downstream voltage collapse,
upstream voltage retention, localization to `E.L1000`, and cable retention.

## Third-party engine interoperability

CI installs `opendssdirect.py==0.9.4`, compiles and solves the sample with the
actual OpenDSS engine, then compares normalized buses, line edges, load buses,
and the source bus with the adapter output:

```bash
python -m pip install -r requirements-interop.txt
python scripts/verify_opendssdirect_interop.py
```

This is a topology interoperability check. It does not claim that GridDiagnose
performs OpenDSS load flow or supports every OpenDSS object.
