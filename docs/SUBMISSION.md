# GridDiagnose submission brief

## One-line pitch

GridDiagnose is a MoonBit-native multi-model diagnostic engine that connects
distribution-network topology, outage evidence, phase measurements, voltage
traces, and telemetry quality to produce explainable operational findings.

## Problem

A low-voltage distribution operator may simultaneously see missing meter
messages, a phase voltage at zero, a short voltage sag, and a topology record
that disagrees with observed upstream relationships. A dashboard presents each
as a separate alert. A single-purpose outage locator treats the latter events
as missing or contradictory data.

GridDiagnose makes those signals part of one diagnostic workflow while keeping
their physical meaning separate. The common layer supplies graph context,
timestamp normalization, severity, confidence, affected objects, and evidence.

## Implemented diagnostic coverage

1. **Outage and fault section**: topology-aware ranking, source outage,
   communication dropouts, restoration checks, and greedy multi-fault
   decomposition.
2. **Phase supply**: phase loss, three-phase unbalance, and snapshot
   undervoltage/overvoltage. Sustained voltage events are calculated from
   timestamped voltage series.
3. **Power quality**: grouped voltage-sag and voltage-swell events with
   duration and deviation.
4. **Telemetry integrity**: stale series, frozen values, clock anomalies,
   missing series, and declared-vs-observed parent mismatch.
5. **Topology assessment**: radial, weakly meshed, partial, disconnected, and
   empty network classification.

GridLatch remains available as a compatible outage-specific module.

## Independent contribution: causal arbitration

The project does not merely run four threshold detectors. `arbitrate_causes`
cross-checks the same node, branch, and evidence window across models:

- concordant outage, phase, and voltage evidence becomes a supply-fault cause;
- a phase/quality anomaly on a frozen, stale, or clock-invalid series is
  downgraded when no independent outage supports it;
- a declared/observed parent mismatch or unregistered object creates a
  topology-registration cause;
- distinct simultaneous causes produce a `mixed` diagnosis with separate
  actions rather than a single unexplained score.

The output reports primary class, overall confidence, per-cause confidence,
subjects, supporting models, conflicts, evidence, and recommended actions.
Each supporting or contradictory feature has a signed weight. The three causes
are normalized with a stable softmax, and the report exposes the top-two
decision margin plus the complete contribution trace. This makes the combined
decision reproducible and reviewable instead of depending on an opaque label
ordering.

Independent evidence currently includes phase-current consistency,
multi-sensor phase-loss corroboration, outage-state consistency, telemetry
temporal health, and declared/observed topology relations. If a single
zero-voltage reading is accompanied by frozen telemetry but no independent
current or second voltage sensor, the result is explicitly `undetermined`.
Three committed contrast fixtures demonstrate real phase loss, stuck-sensor
behavior, and the ambiguous boundary with different outputs.

The same pattern is applied to sustained undervoltage: independent sensors and
non-identical temporal evolution support a supply cause; a flat trace plus an
independent normal reference supports measurement failure; a single flat trace
without such corroboration is undetermined. The constant-value label alone never
establishes a sensor fault.

Model applicability is also explicit. A wrong parent relation is
`topology_issue`; a weakly meshed graph that cannot use the radial outage model
is `model_inapplicable`. These classes have separate evidence and recommended
actions.

## Broad deployment scenarios

- utility low-voltage station-area diagnosis;
- campus, park, and commercial-building power operations;
- industrial auxiliary power systems;
- microgrids and distributed-energy low-voltage networks;
- commissioning teams checking topology and sensor integrity;
- operators correlating outages with phase and voltage-quality events.

## What is reusable

The repository does not duplicate generic time-series statistics. Its reusable
capability is domain-specific evidence orchestration:

- typed physical graph and topology classification;
- one JSON contract for multiple diagnostic models;
- deterministic multi-fault reasoning;
- immutable snapshots plus prioritized evidence-acquisition plans;
- typed finding severity and evidence;
- one CLI and report for legacy outage and new multi-model workflows;
- reproducible generators and cross-model benchmark suites.

## Validation

- 51 core MoonBit tests pass on `wasm-gc` and `js`; 7 CLI contract tests pass
  on JS, and CI builds and tests Native on Windows and Linux.
- CI requires `moonc >= 1.0.0-rc1`, builds and tests the portable backends on
  Windows and Linux, and performs a Native smoke test on Ubuntu.
- The legacy outage benchmark contains 36 cases: 91.7% Top-1 accuracy, 94.4%
  Top-3 recall, and 92.6% mean affected-meter Jaccard.
- The multi-model suite contains 72 deterministic cases, 12 per model, and all
  expected classes pass.
- A Python graph oracle independently validates outage truth, candidate
  affected-meter sets, and confidence normalization.
- A phase/voltage-event oracle independently validates snapshot and interval
  calculations.
- An arbitration oracle classifies all committed contrast inputs from physical
  current, voltage, and topology evidence before comparing the CLI.
- A normalized AMI CSV adapter is exercised end to end through the real CLI.
- The browser imports AMI CSV locally, normalizes it, and executes the same
  MoonBit engine without sending telemetry to a server.
- A documented OpenDSS topology subset is checked against a low-voltage feeder
  sample and outage localization.
- OpenDSSDirect independently compiles and solves the same feeder and agrees on
  normalized buses, line edges, load buses, and source selection.
- An OpenDSS line-open fault simulation is converted back into GridDiagnose
  input and must localize to the opened service section.
- Voltage and load-current evidence are both read from OpenDSS; a generated
  1,500-bus feeder is faulted and localized end to end.
- A bounded CIM/RDF terminal adapter imports an additional standard topology
  format.
- Multi-fault decomposition includes compatible greedy and marginal set-cover
  strategies with a deterministic two-to-five-fault comparison.
- Generated-network property tests cover varying radial topologies and CI
  enforces a 75% core coverage floor.
- Arbitration calibration reports class accuracy, Brier score, and confidence
  bins across 15 committed arbitration cases.
- CLI output uses staged no-overwrite JavaScript publication, stale-stage
  recovery, HTML/CSV exports, output-size enforcement, and stable structured
  errors and exit codes.
- Native output uses staged file/directory synchronization, an OS no-overwrite
  publish, and explicit interrupted-stage recovery.
- Monotonic progress exposes processed nodes, observations, and samples without
  mixing NDJSON progress with report data.
- Candidate repair, automatic recomputation, action work cost, affected-customer
  scope, restoration order, SVG/GeoJSON, and complete ZIP bundles are verified.
- Native MoonBit batch replay isolates malformed jobs, binds per-job
  provenance, supports global cancellation, and protects the summary output.
- Object-level evidence scopes add measurement channel, exact interval, asset,
  and topology-assumption context to findings and candidate relationships.
- A 501-variant AMI/CIM/OpenDSS matrix complements 6,136-row AMI, 1,000-node
  CIM, and 1,500-bus OpenDSS end-to-end replays.
- Real JS/Native processes are killed before and after atomic publication,
  proving half-file and stale-lock recovery behavior.
- Browser acceptance verifies vendor AMI mapping plus JSON/HTML/CSV/SVG/
  GeoJSON/DXF/ZIP exports.
- `ezdxf`, recursive Redirect tests, irregular long-series properties, labeled
  calibration replay, asset reconciliation, and local/SSH host benchmark
  examples cover previously manual evidence paths.
- Playwright tests cover the interactive scenes, diagnosis and restoration
  rendering, candidate switching, JSON download, a Worker-backed live MoonBit
  calculation after input editing, vendor AMI mapping, HTML/CSV/SVG/GeoJSON/
  DXF/ZIP exports, and browser console errors.
- Windows and Linux JS results are compared through deterministic report
  manifests in a dedicated consistency job.
- GitHub Actions runs formatting, checks, tests, release metadata validation,
  and both benchmark suites.

## Distinction from adjacent MoonBit projects

- `MoonElec` provides electrical calculations.
- `moon-power-flow` and `GridFlow` solve power flow.
- `MoonSignalKit` provides generic streaming telemetry statistics.
- `moon-stream-quality` provides generic data-quality rules.
- GridDiagnose applies physical distribution-network context to combine
  topology, outages, phases, power quality, and telemetry into diagnostic
  findings.

It is not a rebrand of the rejected MoonCompat API guard, and it is not a
repackaging of an existing power-flow library.

## Three-minute demo

1. Open `demo/index.html` on the combined scenario.
2. Point out two independent outage hypotheses.
3. Show M21 phase loss and M31 voltage unbalance.
4. Show M33 sag and swell events from the same voltage trace.
5. Show M22 frozen, duplicated-timestamp telemetry and topology mismatch.
6. Switch to the legacy outage scenario to show compatibility.

## Boundaries

Outage localization requires a rooted radial network. Weakly meshed and partial
topologies are assessed and surfaced, but unknown edges are not invented.
Multi-fault search is greedy. Phase and power-quality thresholds require
site-specific calibration. The project is decision support, not protection or
automatic switching.
