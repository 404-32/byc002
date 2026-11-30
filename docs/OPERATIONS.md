# Operations workflow

GridDiagnose `0.15.0` closes the loop from an immutable diagnostic snapshot to
an operator action, batch replay, and auditable export.

## Trusted result path

Use `prepare_diagnostic_snapshot` when a caller needs a stable report:

```moonbit
let snapshot = @griddiagnose.prepare_diagnostic_snapshot(input)
let digest = snapshot.digest()
let report = snapshot.json_text()
```

The snapshot owns serialized bytes immediately after computation. Later
mutation of the source network, observation arrays, or returned report cannot
change the snapshot. `json_text_limit` and
`diagnostic_json_string_bounded` enforce the 16 MiB output ceiling.

## Actionable inspection plan

Every combined report includes a bounded `action_plan`. Actions rank the next
evidence to acquire, for example:

- collect missing phase currents to distinguish real phase loss from a stuck
  voltage sensor;
- restore blind telemetry inside a fault subtree;
- verify one to three ranked fault sections;
- reconcile declared and observed topology;
- collect independent evidence when the result is `undetermined`.

`expected_information_gain` is a deterministic triage score, not a statistical
guarantee. It orders human work; it does not authorize switching.

Each action also carries `estimated_minutes` and a
`decision_value = expected_information_gain / estimated_minutes`. Candidate
section actions remain separate so operators can compare affected-customer
scope, travel/work cost, and evidence gain. A
`verify_restoration_sequence` action places blind meters first, followed by the
remaining affected meters in candidate order.

## Exports

The `diagnose` command supports:

```bash
griddiagnose diagnose input.json --format json
griddiagnose diagnose input.json --format text
griddiagnose diagnose input.json --format html --out report.html
griddiagnose diagnose input.json --format csv --out findings.csv
griddiagnose diagnose input.json --format svg --out topology.svg
griddiagnose diagnose input.json --format geojson --out topology.geojson
```

HTML is a self-contained operator report. CSV contains normalized finding and
action rows for spreadsheet or SIEM ingestion. SVG is a deterministic
schematic topology, not a geographic layout. GeoJSON uses paired node
`longitude`/`latitude` fields and reports omitted unlocated nodes in top-level
metadata.

## Candidate apply and recompute

The browser report exposes every outage candidate as an apply button. Applying
a candidate creates a new diagnostic input in which the candidate's affected
meters have a simulated energized observation, then immediately reruns all
models in the MoonBit Worker. The same operation is available to SDK callers:

```moonbit
let repaired = @griddiagnose.apply_candidate_repair(input, "E2")
let after = @griddiagnose.run_diagnostic(repaired)
```

This is a counterfactual repair simulation, not a claim that field restoration
has occurred.

## Complete bundle

```bash
python scripts/export_bundle.py input.json \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --out diagnosis.zip
```

The ZIP contains the original input, JSON, HTML, CSV, SVG, GeoJSON, schematic
DXF and a manifest binding every file's byte count and SHA-256. The DXF uses
deterministic schematic coordinates and is not a geographic or as-built CAD
model.

## Atomic delivery

JavaScript and Native targets stage a complete UTF-8 file in the target
directory, synchronize it, and publish it with an OS no-overwrite operation. A
crash before publication leaves no final target. Windows uses
`MoveFileExW`/`WRITE_THROUGH`; Unix uses a synchronized hard link followed by a
parent-directory `fsync`.

`--recover-stale-lock` removes an explicitly abandoned lock and the target's
owned staging residue. Windows and Linux Native CI execute the same conflict,
interruption, recovery, and cancellation contract.

## Batch replay

```bash
griddiagnose batch jobs.json --json --out batch-result.json
```

Manifest schema:

```json
{
  "schema": "griddiagnose.batch.v1",
  "jobs": [
    {
      "id": "incident-1",
      "input": "incident-1.json",
      "config": {
        "multi_fault_strategy": "set-cover",
        "profile_version": "site-a",
        "undervoltage_ratio": 0.88
      }
    },
    {
      "id": "incident-2",
      "input": "incident-2.json",
      "config": {"profile_version": "site-b"}
    }
  ]
}
```

Each job is isolated and may bind its own strategy, threshold profile, and
arbitration weights. A malformed incident does not stop later jobs. The
summary binds the manifest SHA-256 and records pass/fail plus each trace ID,
input/config hashes, engine, profile, and strategy.

## External topology

The bounded CIM/RDF adapter imports `ACLineSegment`, `EquivalentInjection`, and
`EnergyConsumer` terminal topology:

```bash
python scripts/cim_xml_to_griddiagnose.py feeder.xml --out network.json
```

The OpenDSS validation opens a physical service line in OpenDSSDirect, solves
the network, converts the simulated bus voltages into a diagnostic input, and
confirms that GridDiagnose localizes the opened section.

## Real-time browser engine

`bridge/browser` exports the real MoonBit diagnostic engine to JavaScript.
`node scripts/build_browser_engine.mjs` creates `demo/engine.js`; the browser
Worker accepts edited unified JSON and returns a full report. The static
scenario bundle remains as a fast demonstration, but it is no longer the only
browser calculation path.

An AMI CSV can be parsed and normalized in the browser and submitted directly
to the same Worker. Uploaded telemetry is not sent to a server.
