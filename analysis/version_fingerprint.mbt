///|
let engine_version : String = "0.14.0"

///|
pub let input_limit_bytes : Int32 = 2_097_152

///|
fn hash_text_part(value : String) -> String {
  @utf8.encode(value).length().to_string() + ":" + value
}

///|
fn network_fingerprint(network : Network) -> String {
  let parts : Array[String] = ["root", hash_text_part(network.root_id)]
  for node in network.nodes {
    parts.push("node")
    parts.push(hash_text_part(node.id))
    parts.push(hash_text_part(node.label))
    parts.push(node.kind.to_string())
    parts.push(hash_text_part(node.asset_id))
  }
  for edge in network.edges {
    parts.push("edge")
    parts.push(hash_text_part(edge.id))
    parts.push(hash_text_part(edge.from_id))
    parts.push(hash_text_part(edge.to_id))
    parts.push(hash_text_part(edge.section))
    parts.push(hash_text_part(edge.asset_id))
    parts.push(hash_text_part(edge.cable_id))
    parts.push(hash_text_part(edge.cabinet_id))
  }
  parts.join("|")
}

///|
fn observation_fingerprint(value : Observation) -> String {
  hash_text_part(value.node_id) +
  ":" +
  value.state.to_string() +
  ":" +
  value.confidence.to_string() +
  ":" +
  value.observed_at.to_string()
}

///|
fn phase_reading_fingerprint(value : PhaseReading) -> String {
  hash_text_part(value.node_id) +
  ":" +
  hash_text_part(value.source_id) +
  ":" +
  hash_text_part(value.asset_id) +
  ":" +
  value.timestamp.to_string() +
  ":" +
  value.a_voltage.to_string() +
  ":" +
  value.b_voltage.to_string() +
  ":" +
  value.c_voltage.to_string() +
  ":" +
  value.a_current.to_string() +
  ":" +
  value.b_current.to_string() +
  ":" +
  value.c_current.to_string()
}

///|
fn voltage_series_fingerprint(value : VoltageSeries) -> String {
  let parts : Array[String] = [
    hash_text_part(value.node_id),
    hash_text_part(value.source_id),
    hash_text_part(value.phase),
    value.nominal_voltage.to_string(),
  ]
  for point in value.samples {
    parts.push(point.timestamp.to_string() + ":" + point.voltage.to_string())
  }
  parts.join("|")
}

///|
fn telemetry_series_fingerprint(value : TelemetrySeries) -> String {
  let parts : Array[String] = [
    hash_text_part(value.node_id),
    hash_text_part(value.source_id),
    hash_text_part(value.channel_id),
    hash_text_part(value.asset_id),
  ]
  for point in value.samples {
    parts.push(point.timestamp.to_string() + ":" + point.value.to_string())
  }
  parts.join("|")
}

///|
fn topology_link_fingerprint(value : TopologyLinkObservation) -> String {
  hash_text_part(value.node_id) +
  ":" +
  hash_text_part(value.declared_parent_id) +
  ":" +
  hash_text_part(value.observed_parent_id)
}

///|
/// Stable, length-delimited canonical text used for provenance hashing.
pub fn diagnostic_input_fingerprint_text(input : DiagnosticInput) -> String {
  let parts : Array[String] = [
    "griddiagnose.input.v1",
    input.analysis_time.to_string(),
  ]
  match input.network {
    Some(network) => parts.push("network=" + network_fingerprint(network))
    None => parts.push("network=none")
  }
  for item in input.outage_observations {
    parts.push("observation=" + observation_fingerprint(item))
  }
  for item in input.phase_readings {
    parts.push("phase=" + phase_reading_fingerprint(item))
  }
  for item in input.voltage_series {
    parts.push("voltage=" + voltage_series_fingerprint(item))
  }
  for item in input.telemetry_series {
    parts.push("telemetry=" + telemetry_series_fingerprint(item))
  }
  for item in input.topology_links {
    parts.push("link=" + topology_link_fingerprint(item))
  }
  for edge_id in input.unknown_topology_edge_ids {
    parts.push("unknown_edge=" + hash_text_part(edge_id))
  }
  parts.join("\n")
}
