///|
pub struct InputDocument {
  network : Network
  observations : Array[Observation]
  analysis_time : Double
  confirmed_fault_edge_id : String?
}

///|
let input_limit_bytes : Int32 = @analysis.input_limit_bytes

///|
let max_nodes : Int32 = 10_000

///|
let max_edges : Int32 = 20_000

///|
let max_observations : Int32 = 100_000

///|
let max_series : Int32 = 10_000

///|
let max_samples_per_series : Int32 = 100_000

///|
let max_string_length : Int32 = 512

///|
fn object_of(value : Json) -> Map[String, Json] raise AnalysisError {
  match value {
    Object(object) => object
    _ => raise AnalysisError::InvalidInput("expected a JSON object")
  }
}

///|
fn ensure_fields(
  object : Map[String, Json],
  allowed : Array[String],
  context : String,
) -> Unit raise AnalysisError {
  for key in object.keys() {
    if !allowed.contains(key) {
      raise AnalysisError::InvalidInput(
        "unknown field '" + context + "." + key + "'",
      )
    }
  }
}

///|
fn array_of(value : Json) -> Array[Json] raise AnalysisError {
  match value {
    Array(array) => array
    _ => raise AnalysisError::InvalidInput("expected a JSON array")
  }
}

///|
fn bounded_array(
  value : Json,
  limit : Int32,
  field : String,
) -> Array[Json] raise AnalysisError {
  let values = array_of(value)
  if values.length() > limit {
    raise AnalysisError::InvalidInput(
      "field '" + field + "' exceeds its item limit",
    )
  }
  values
}

///|
fn string_of(value : Json) -> String raise AnalysisError {
  match value {
    String(value) => {
      if value.length() > max_string_length {
        raise AnalysisError::InvalidInput("JSON string exceeds its limit")
      }
      value
    }
    _ => raise AnalysisError::InvalidInput("expected a JSON string")
  }
}

///|
fn number_of(value : Json) -> Double raise AnalysisError {
  match value {
    Number(value, ..) => {
      if value - value != 0.0 {
        raise AnalysisError::InvalidInput("expected a finite JSON number")
      }
      value
    }
    _ => raise AnalysisError::InvalidInput("expected a JSON number")
  }
}

///|
fn non_negative_number_of(value : Json) -> Double raise AnalysisError {
  let number = number_of(value)
  if number < 0.0 {
    raise AnalysisError::InvalidInput("expected a non-negative JSON number")
  }
  number
}

///|
fn positive_number_of(value : Json) -> Double raise AnalysisError {
  let number = number_of(value)
  if number <= 0.0 {
    raise AnalysisError::InvalidInput("expected a positive JSON number")
  }
  number
}

///|
fn require_identifier(
  value : String,
  context : String,
) -> Unit raise AnalysisError {
  if value == "" || value.length() > max_string_length {
    raise AnalysisError::InvalidInput(
      context + " must be a non-empty bounded string",
    )
  }
}

///|
fn required(
  object : Map[String, Json],
  key : String,
) -> Json raise AnalysisError {
  match object.get(key) {
    Some(value) => value
    None => raise AnalysisError::InvalidInput("missing field '" + key + "'")
  }
}

///|
fn required_string(
  object : Map[String, Json],
  key : String,
) -> String raise AnalysisError {
  string_of(required(object, key))
}

///|
fn optional_string(
  object : Map[String, Json],
  key : String,
) -> String? raise AnalysisError {
  match object.get(key) {
    None => None
    Some(value) => Some(string_of(value))
  }
}

///|
fn required_number(
  object : Map[String, Json],
  key : String,
) -> Double raise AnalysisError {
  number_of(required(object, key))
}

///|
fn required_non_negative_number(
  object : Map[String, Json],
  key : String,
) -> Double raise AnalysisError {
  non_negative_number_of(required(object, key))
}

///|
fn optional_number(
  object : Map[String, Json],
  key : String,
  default : Double,
) -> Double raise AnalysisError {
  match object.get(key) {
    None => default
    Some(value) => number_of(value)
  }
}

///|
fn optional_number_value(
  object : Map[String, Json],
  key : String,
) -> Double? raise AnalysisError {
  match object.get(key) {
    None => None
    Some(value) => Some(number_of(value))
  }
}

///|
fn parse_node_kind(value : String) -> NodeKind raise AnalysisError {
  match value {
    "source" => Source
    "junction" => Junction
    "meter" => Meter
    _ => raise AnalysisError::InvalidInput("unknown node kind '" + value + "'")
  }
}

///|
fn parse_node(value : Json) -> Node raise AnalysisError {
  let object = object_of(value)
  ensure_fields(
    object,
    ["id", "kind", "label", "asset_id", "longitude", "latitude"],
    "network.nodes[]",
  )
  let id = required_string(object, "id")
  require_identifier(id, "node id")
  let kind = parse_node_kind(required_string(object, "kind"))
  let label = optional_string(object, "label")
  let asset_id = optional_string(object, "asset_id")
  let longitude = optional_number_value(object, "longitude")
  let latitude = optional_number_value(object, "latitude")
  match (longitude, latitude) {
    (Some(lon), Some(lat)) if lon >= -180.0 &&
      lon <= 180.0 &&
      lat >= -90.0 &&
      lat <= 90.0 =>
      Node::new(id, kind, label?, asset_id?, longitude=lon, latitude=lat)
    (None, None) => Node::new(id, kind, label?, asset_id?)
    _ =>
      raise AnalysisError::InvalidInput(
        "node '" + id + "' requires paired finite longitude/latitude in range",
      )
  }
}

///|
fn parse_edge(value : Json) -> Edge raise AnalysisError {
  let object = object_of(value)
  ensure_fields(
    object,
    ["id", "from", "to", "section", "asset_id", "cable_id", "cabinet_id"],
    "network.edges[]",
  )
  let id = required_string(object, "id")
  require_identifier(id, "edge id")
  let from_id = required_string(object, "from")
  let to_id = required_string(object, "to")
  require_identifier(from_id, "edge source")
  require_identifier(to_id, "edge target")
  let section = optional_string(object, "section")
  let asset_id = optional_string(object, "asset_id")
  let cable_id = optional_string(object, "cable_id")
  let cabinet_id = optional_string(object, "cabinet_id")
  match section {
    Some(value) =>
      Edge::new(
        id,
        from_id,
        to_id,
        section=value,
        asset_id?,
        cable_id?,
        cabinet_id?,
      )
    None => Edge::new(id, from_id, to_id, asset_id?, cable_id?, cabinet_id?)
  }
}

///|
fn parse_power_state(value : String) -> PowerState raise AnalysisError {
  match value {
    "energized" | "powered" | "on" => Energized
    "outage" | "off" | "lost" => Outage
    "unknown" | "blind" => Unknown
    _ =>
      raise AnalysisError::InvalidInput(
        "unknown observation state '" + value + "'",
      )
  }
}

///|
fn parse_observation(
  value : Json,
  analysis_time : Double,
) -> Observation raise AnalysisError {
  let object = object_of(value)
  ensure_fields(
    object,
    ["node_id", "state", "confidence", "observed_at"],
    "observations[]",
  )
  let node_id = required_string(object, "node_id")
  require_identifier(node_id, "observation node id")
  let state = parse_power_state(required_string(object, "state"))
  let confidence = optional_number(object, "confidence", 1.0)
  if confidence < 0.0 || confidence > 1.0 {
    raise AnalysisError::InvalidInput(
      "observation confidence must be between 0 and 1",
    )
  }
  let observed_at = optional_number(object, "observed_at", analysis_time)
  Observation::new(node_id, state, confidence, observed_at)
}

///|
fn parse_network(value : Json) -> Network raise AnalysisError {
  let object = object_of(value)
  ensure_fields(object, ["root", "nodes", "edges"], "network")
  let root_id = required_string(object, "root")
  require_identifier(root_id, "network root")
  let node_values = bounded_array(
    required(object, "nodes"),
    max_nodes,
    "network.nodes",
  )
  let edge_values = bounded_array(
    required(object, "edges"),
    max_edges,
    "network.edges",
  )
  let nodes : Array[Node] = []
  for node_value in node_values {
    nodes.push(parse_node(node_value))
  }
  let edges : Array[Edge] = []
  for edge_value in edge_values {
    edges.push(parse_edge(edge_value))
  }
  Network::new(root_id, nodes, edges)
}

///|
fn parse_document(source : String) -> InputDocument raise AnalysisError {
  if @utf8.encode(source).length() > input_limit_bytes {
    raise AnalysisError::InvalidInput("input JSON exceeds its byte limit")
  }
  let json = @json.parse(source, reject_duplicate_keys=true) catch {
    error => raise AnalysisError::Parse(error.to_string())
  }
  let object = object_of(json)
  ensure_fields(
    object,
    ["analysis_time", "network", "observations", "confirmed_fault_edge_id"],
    "document",
  )
  let analysis_time = required_number(object, "analysis_time")
  let network = parse_network(required(object, "network"))
  let observation_values = bounded_array(
    required(object, "observations"),
    max_observations,
    "observations",
  )
  let observations : Array[Observation] = []
  for observation_value in observation_values {
    observations.push(parse_observation(observation_value, analysis_time))
  }
  let confirmed = optional_string(object, "confirmed_fault_edge_id")
  { network, observations, analysis_time, confirmed_fault_edge_id: confirmed, }
}

///|
/// Parse the public JSON input contract used by the CLI and demo.
pub fn parse_input(source : String) -> InputDocument raise AnalysisError {
  parse_document(source)
}

///|
fn strings_json(values : Array[String]) -> Json {
  Json::array(values.map(fn(value) { Json::string(value) }))
}

///|
fn node_json(node : Node) -> Json {
  let object : Map[String, Json] = Map([
    ("id", Json::string(node.id)),
    ("label", Json::string(node.label)),
    ("kind", Json::string(node.kind.to_string())),
    ("asset_id", Json::string(node.asset_id)),
  ])
  match (node.longitude, node.latitude) {
    (Some(longitude), Some(latitude)) => {
      object.set("longitude", Json::number(longitude))
      object.set("latitude", Json::number(latitude))
    }
    _ => ()
  }
  Json::object(object)
}

///|
fn edge_json(edge : Edge) -> Json {
  Json::object(
    Map([
      ("id", Json::string(edge.id)),
      ("from", Json::string(edge.from_id)),
      ("to", Json::string(edge.to_id)),
      ("section", Json::string(edge.section)),
      ("asset_id", Json::string(edge.asset_id)),
      ("cable_id", Json::string(edge.cable_id)),
      ("cabinet_id", Json::string(edge.cabinet_id)),
    ]),
  )
}

///|
fn observation_json(observation : Observation) -> Json {
  Json::object(
    Map([
      ("node_id", Json::string(observation.node_id)),
      ("state", Json::string(observation.state.to_string())),
      ("confidence", Json::number(observation.confidence)),
      ("observed_at", Json::number(observation.observed_at)),
    ]),
  )
}

///|
pub fn network_to_json(network : Network) -> Json {
  Json::object(
    Map([
      ("root", Json::string(network.root_id)),
      ("nodes", Json::array(network.nodes.map(node_json))),
      ("edges", Json::array(network.edges.map(edge_json))),
    ]),
  )
}

///|
pub fn observations_to_json(observations : Array[Observation]) -> Json {
  Json::array(observations.map(observation_json))
}

///|
fn candidate_json(candidate : Candidate) -> Json {
  Json::object(
    Map([
      ("edge_id", Json::string(candidate.edge_id)),
      ("fault_node_id", Json::string(candidate.fault_node_id)),
      ("section", Json::string(candidate.section)),
      ("asset_id", Json::string(candidate.asset_id)),
      ("cable_id", Json::string(candidate.cable_id)),
      ("cabinet_id", Json::string(candidate.cabinet_id)),
      ("raw_score", Json::number(candidate.raw_score)),
      ("confidence", Json::number(candidate.confidence)),
      ("affected_meter_ids", strings_json(candidate.affected_meter_ids)),
      ("supporting_node_ids", strings_json(candidate.supporting_node_ids)),
      ("contradicting_node_ids", strings_json(candidate.contradicting_node_ids)),
      ("blind_node_ids", strings_json(candidate.blind_node_ids)),
      (
        "topology_assumption_ids",
        strings_json(candidate.topology_assumption_ids),
      ),
    ]),
  )
}

///|
pub fn result_to_json(result : InferenceResult) -> Json {
  Json::object(
    Map([
      ("analysis_time", Json::number(result.analysis_time)),
      (
        "used_observation_count",
        Json::number(result.used_observation_count.to_double()),
      ),
      ("warnings", strings_json(result.warnings)),
      ("candidates", Json::array(result.candidates.map(candidate_json))),
    ]),
  )
}

///|
pub fn restore_to_json(report : RestoreReport) -> Json {
  Json::object(
    Map([
      ("fault_edge_id", Json::string(report.fault_edge_id)),
      ("status", Json::string(report.status.to_string())),
      (
        "expected_affected_meter_ids",
        strings_json(report.expected_affected_meter_ids),
      ),
      ("restored_meter_ids", strings_json(report.restored_meter_ids)),
      ("still_out_meter_ids", strings_json(report.still_out_meter_ids)),
      ("unknown_meter_ids", strings_json(report.unknown_meter_ids)),
      (
        "unexpected_outage_node_ids",
        strings_json(report.unexpected_outage_node_ids),
      ),
    ]),
  )
}

///|
pub fn result_json_string(result : InferenceResult) -> String {
  result_to_json(result).stringify()
}

///|
pub fn restore_json_string(report : RestoreReport) -> String {
  restore_to_json(report).stringify()
}
