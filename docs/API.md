# Public API

GridDiagnose is published as `404-32/griddiagnose`. The public package exposes
the domain model, JSON contract, diagnostic functions, and combined report
without requiring a filesystem or host adapter.

## Install

```bash
moon add 404-32/griddiagnose@0.15.0
```

Consumer `moon.pkg`:

```moonbit
import {
  "404-32/griddiagnose" @griddiagnose,
}
```

The minimum compiler requirement is `moonc 1.0.0-rc1`.

## Combined diagnostic flow

```moonbit
let input = @griddiagnose.parse_diagnostic_input(source) catch {
  error => abort(error.describe())
}
let report = @griddiagnose.run_diagnostic(input)
let json = @griddiagnose.diagnostic_json_string(report)
```

`parse_diagnostic_input` enforces the `griddiagnose.input.v1` wire contract.
`run_diagnostic` always returns one combined report and records model-specific
failures as warnings when another diagnostic model can still run.

Hosts that need cooperative cancellation can run the checkpointed form:

```moonbit
let control = @griddiagnose.DiagnosticControl::new(
  should_cancel=fn() { @fs.path_exists("STOP.flag") },
  on_stage=fn(stage) { println(stage) },
)
let outcome = @griddiagnose.run_diagnostic_with_control(
  input,
  control~,
)
```

The checkpoints are `input`, `topology`, `outage`, `phase`,
`power_quality`, `telemetry`, and `arbitration`. Cancellation is cooperative:
it occurs between model stages, not by preempting an algorithm in progress.

Hosts that also need workload progress can use:

```moonbit
let outcome = @griddiagnose.run_diagnostic_with_progress(
  input,
  control=control,
  on_progress=fn(progress) {
    println(
      progress.phase + " " +
      progress.fraction().to_string() + " " +
      progress.processed_samples.to_string() + "/" +
      progress.total_samples.to_string(),
    )
  },
)
```

`DiagnosticProgress` includes current model/object, nodes, observations,
samples, completed/total/remaining steps, and a monotonic fraction. The
callbacks cover the model stages, action planning, provenance, analysis
completion, and serialization checkpoint.

For a report that cannot be changed by later caller-array mutation, prepare an
immutable snapshot:

```moonbit
let snapshot = @griddiagnose.prepare_diagnostic_snapshot(input)
let stable_json = snapshot.json_text()
let digest = snapshot.digest()
let limited = snapshot.json_text_limit(16_777_216)
```

`diagnostic_json_string_bounded(report)` provides the same 16 MiB ceiling for
callers that retain the mutable report API.

Every diagnostic report includes `action_plan`, a bounded list of prioritized
evidence-acquisition actions. `expected_information_gain` orders inspection
work. It is computed as normalized entropy reduction over current candidate or
causal-class probabilities. Action records also expose concrete target
measurement channels such as `PMU-M1:current:A`.

The complete executable example is `examples/sdk/main.mbt`.

Calls that do not start from JSON can construct a request directly:

```moonbit
let input = @griddiagnose.DiagnosticInput::new(
  500.0,
  network=network,
  outage_observations=observations,
  phase_readings=readings,
  voltage_series=voltage_series,
)
let report = @griddiagnose.run_diagnostic(input)
```

## Input contract

The unified input schema is
`schema/griddiagnose-input.schema.json`.

Required top-level members:

- `schema`: exactly `griddiagnose.input.v1`;
- `analysis_time`: finite analysis timestamp.

Optional sections are `network`, `observations`, `phase_readings`,
`voltage_series`, `telemetry_series`, `topology_links`, and
`unknown_topology_edge_ids`.

The runtime parser rejects:

- unknown object fields;
- duplicate JSON keys;
- missing required fields and sample arrays;
- mistyped values;
- non-finite numbers;
- negative voltages and currents;
- invalid observation confidence;
- invalid phase identifiers;
- oversize values and collections.

Current limits:

| Resource | Limit |
|---|---:|
| Input JSON | 2,097,152 UTF-8 bytes |
| Nodes | 10,000 |
| Edges | 20,000 |
| Observations | 100,000 |
| Voltage or telemetry series | 10,000 |
| Samples per series | 100,000 |
| Topology links | 100,000 |
| Identifier length | 512 |

`@griddiagnose.input_limit_bytes` exports the JSON limit for host applications.

## Primary model entry points

| Function | Purpose |
|---|---|
| `parse_diagnostic_input` | Strictly decode the unified contract |
| `run_diagnostic` | Run all models with optional greedy/set-cover strategy |
| `diagnostic_to_json` | Convert a report to a JSON value |
| `diagnostic_json_string` | Serialize a report with indentation |
| `prepare_diagnostic_snapshot` | Freeze a stable serialized report and digest |
| `diagnostic_json_string_bounded` | Enforce an explicit output byte ceiling |
| `diagnostic_report_html` | Produce a self-contained operator report |
| `diagnostic_report_csv` | Produce normalized finding/action rows |
| `diagnostic_report_svg` | Render a schematic topology and fault graph |
| `diagnostic_report_geojson` | Export located nodes and sections as GeoJSON |
| `apply_candidate_repair` | Build a counterfactual repaired input |
| `infer_faults` | Rank outage candidates for one snapshot with bounded Top-N output |
| `infer_multiple_faults` | Decompose multiple outage hypotheses |
| `infer_multiple_faults_set_cover` | Decompose via marginal-precision set cover |
| `compare_candidate_evidence` | Compute candidate user/assumption overlap and differences |
| `verify_restoration` | Compare expected and observed restoration |
| `diagnose_phase` | Diagnose the latest per-node phase snapshot |
| `diagnose_power_quality` | Detect sustained sag and swell events |
| `diagnose_telemetry` | Check freshness, clock, constant values, and topology relations |
| `assess_topology` | Classify radial, meshed, partial, disconnected, and empty graphs |
| `arbitrate_causes` | Score supply, measurement, topology, model, mixed, and undetermined causes |

Network nodes may provide paired `longitude` and `latitude` values in the
documented WGS84 range. GeoJSON omission of unlocated nodes is reported in its
top-level metadata.

`diagnose_phase` uses the latest reading per node. Sustained voltage findings
come from `voltage_series` and include start time, end time, duration, extreme
value, and deviation.

The SDK exposes typed `Severity`, `FindingKind`, and `CausalClass` enums.
`to_string()` is the explicit boundary used by the JSON contract.

`DiagnosticProfile` versions phase, unbalance, voltage, power-quality, stale,
and stuck-window thresholds. `ArbitrationWeights` scales the four causal
evidence classes without changing the JSON schema.

## Report contract

Combined reports use:

```json
{
  "schema": "griddiagnose.diagnosis.v2",
  "version": "0.15.0"
}
```

The machine-readable output contract is
`schema/griddiagnose-output.schema.json`.

The report includes topology assessment, outage hypotheses, phase findings,
power-quality events, telemetry findings, causal arbitration, a prioritized
action plan, warnings, and severity counts. Causal arbitration contains typed
category strings in the JSON contract, evidence contributions, independent
evidence sources, conflicts, decision margin, and explicit undetermined
reasons.

Every phase, quality, and telemetry finding includes an `evidence_scope` with
source ID, channel IDs, affected asset IDs, inclusive start/end time, and
topology assumptions. Outage candidates include section asset, cable, cabinet,
and upstream topology-assumption IDs. Multi-fault output adds pairwise
candidate user intersections/differences and shared assumptions.

`provenance` records the output contract, input schema, engine version,
multi-fault strategy, diagnostic profile version, input-size limit, canonical
input/config/profile/weight SHA-256 values, and a deterministic `gd-...`
incident trace ID.

## Errors

`AnalysisError` distinguishes:

- `Parse`: malformed JSON;
- `InvalidInput`: contract violation;
- `Topology`: invalid graph for the requested operation.

Callers should use `AnalysisError::describe()` for diagnostics and preserve the
category when building a host adapter.

## Compatibility

The `analyze` and `verify` CLI commands and the legacy GridLatch input remain
available. The combined `diagnose` command uses the versioned
`griddiagnose.input.v1` schema.
