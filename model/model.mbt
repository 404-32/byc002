///|
#derive(Eq)
pub(all) enum Severity {
  Warning
  Critical
}

///|
pub fn Severity::to_string(self : Severity) -> String {
  match self {
    Warning => "warning"
    Critical => "critical"
  }
}

///|
#derive(Eq)
pub(all) enum FindingKind {
  PhaseLoss
  VoltageUnbalance
  Undervoltage
  Overvoltage
  VoltageSag
  VoltageSwell
  MissingSeries
  ClockAnomaly
  StaleSeries
  ConstantSeries
  TopologyMismatch
}

///|
pub fn FindingKind::to_string(self : FindingKind) -> String {
  match self {
    PhaseLoss => "phase_loss"
    VoltageUnbalance => "voltage_unbalance"
    Undervoltage => "undervoltage"
    Overvoltage => "overvoltage"
    VoltageSag => "voltage_sag"
    VoltageSwell => "voltage_swell"
    MissingSeries => "missing_series"
    ClockAnomaly => "clock_anomaly"
    StaleSeries => "stale_series"
    ConstantSeries => "constant_series"
    TopologyMismatch => "topology_mismatch"
  }
}

///|
#derive(Eq)
pub(all) enum CausalClass {
  NoIncident
  SupplyFault
  MeasurementIssue
  TopologyIssue
  ModelInapplicable
  Mixed
  Undetermined
}

///|
pub fn CausalClass::to_string(self : CausalClass) -> String {
  match self {
    NoIncident => "no_incident"
    SupplyFault => "supply_fault"
    MeasurementIssue => "measurement_issue"
    TopologyIssue => "topology_issue"
    ModelInapplicable => "model_inapplicable"
    Mixed => "mixed"
    Undetermined => "undetermined"
  }
}

///|
/// Role of a node in a low-voltage distribution tree.
pub(all) enum NodeKind {
  Source
  Junction
  Meter
}

///|
pub fn NodeKind::to_string(self : NodeKind) -> String {
  match self {
    Source => "source"
    Junction => "junction"
    Meter => "meter"
  }
}

///|
pub(all) struct Node {
  id : String
  label : String
  kind : NodeKind
  asset_id : String
  longitude : Double?
  latitude : Double?
}

///|
pub fn Node::new(
  id : String,
  kind : NodeKind,
  label? : String,
  asset_id? : String,
  longitude? : Double,
  latitude? : Double,
) -> Node {
  let label = match label {
    Some(value) if value != "" => value
    _ => id
  }
  let asset_id = match asset_id {
    Some(value) if value != "" => value
    _ => id
  }
  { id, label, kind, asset_id, longitude, latitude, }
}

///|
pub(all) struct Edge {
  id : String
  from_id : String
  to_id : String
  section : String
  asset_id : String
  cable_id : String
  cabinet_id : String
}

///|
pub fn Edge::new(
  id : String,
  from_id : String,
  to_id : String,
  section? : String,
  asset_id? : String,
  cable_id? : String,
  cabinet_id? : String,
) -> Edge {
  let section = match section {
    Some(value) if value != "" => value
    _ => id
  }
  let asset_id = match asset_id {
    Some(value) if value != "" => value
    _ => id
  }
  let cable_id = match cable_id {
    Some(value) => value
    None => ""
  }
  let cabinet_id = match cabinet_id {
    Some(value) => value
    None => ""
  }
  { id, from_id, to_id, section, asset_id, cable_id, cabinet_id, }
}

///|
pub(all) struct Network {
  root_id : String
  nodes : Array[Node]
  edges : Array[Edge]
}

///|
pub fn Network::new(
  root_id : String,
  nodes : Array[Node],
  edges : Array[Edge],
) -> Network {
  { root_id, nodes, edges, }
}

///|
pub fn Network::find_node(self : Network, id : String) -> Int32? {
  let mut i = 0
  while i < self.nodes.length() {
    if self.nodes[i].id == id {
      return Some(i)
    }
    i += 1
  }
  None
}

///|
pub(all) enum PowerState {
  Energized
  Outage
  Unknown
}

///|
pub fn PowerState::to_string(self : PowerState) -> String {
  match self {
    Energized => "energized"
    Outage => "outage"
    Unknown => "unknown"
  }
}

///|
pub(all) struct Observation {
  node_id : String
  state : PowerState
  mut confidence : Double
  mut observed_at : Double
}

///|
pub fn Observation::new(
  node_id : String,
  state : PowerState,
  confidence : Double,
  observed_at : Double,
) -> Observation {
  { node_id, state, confidence, observed_at, }
}

///|
pub(all) struct InferencePolicy {
  half_life_sec : Double
  structural_prior : Double
  outage_penalty : Double
  powered_penalty : Double
}

///|
pub fn InferencePolicy::default() -> InferencePolicy {
  {
    half_life_sec: 120.0,
    structural_prior: 0.18,
    outage_penalty: 2.2,
    powered_penalty: 2.8,
  }
}

///|
pub fn InferencePolicy::balanced(
  half_life_sec : Double,
  structural_prior : Double,
) -> InferencePolicy {
  {
    half_life_sec,
    structural_prior,
    outage_penalty: 2.2,
    powered_penalty: 2.8,
  }
}

///|
pub(all) struct Candidate {
  edge_id : String
  fault_node_id : String
  section : String
  asset_id : String
  cable_id : String
  cabinet_id : String
  raw_score : Double
  mut confidence : Double
  affected_meter_ids : Array[String]
  supporting_node_ids : Array[String]
  contradicting_node_ids : Array[String]
  blind_node_ids : Array[String]
  topology_assumption_ids : Array[String]
}

///|
pub(all) struct InferenceResult {
  analysis_time : Double
  candidates : Array[Candidate]
  used_observation_count : Int32
  warnings : Array[String]
}

///|
pub fn InferenceResult::top(self : InferenceResult) -> Candidate? {
  self.candidates.get(0)
}

///|
pub(all) enum RestoreState {
  Complete
  Partial
  UnexpectedOutage
  Indeterminate
}

///|
pub fn RestoreState::to_string(self : RestoreState) -> String {
  match self {
    Complete => "complete"
    Partial => "partial"
    UnexpectedOutage => "unexpected_outage"
    Indeterminate => "indeterminate"
  }
}

///|
pub(all) struct RestoreReport {
  fault_edge_id : String
  status : RestoreState
  expected_affected_meter_ids : Array[String]
  restored_meter_ids : Array[String]
  still_out_meter_ids : Array[String]
  unknown_meter_ids : Array[String]
  unexpected_outage_node_ids : Array[String]
}

///|
#warnings("-unused_constructor")
pub(all) suberror AnalysisError {
  Parse(String)
  InvalidInput(String)
  Topology(String)
}

///|
pub fn AnalysisError::describe(self : AnalysisError) -> String {
  match self {
    Parse(message) => "JSON parse error: " + message
    InvalidInput(message) => "invalid input: " + message
    Topology(message) => "invalid topology: " + message
  }
}
