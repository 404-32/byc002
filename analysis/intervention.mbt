///|
/// Apply one ranked fault candidate as a simulated repair and return a new
/// diagnostic input. All meters in the candidate's affected set receive a new
/// energized observation at the current analysis time.
pub fn apply_candidate_repair(
  input : DiagnosticInput,
  edge_id : String,
) -> DiagnosticInput raise AnalysisError {
  let network = match input.network {
    Some(value) => value
    None => raise InvalidInput("candidate repair requires a network")
  }
  let outcome = infer_multiple_faults_set_cover(
    network,
    input.outage_observations,
    input.analysis_time,
    max_faults=10,
  )
  let affected : Array[String] = []
  for hypothesis in outcome.faults {
    if hypothesis.candidate.edge_id == edge_id {
      for meter_id in hypothesis.candidate.affected_meter_ids {
        add_unique(affected, meter_id)
      }
    }
  }
  if affected.length() == 0 {
    raise InvalidInput("fault candidate '" + edge_id + "' was not found")
  }
  let observations = input.outage_observations.copy()
  for meter_id in affected {
    observations.push(
      Observation::new(
        meter_id,
        PowerState::Energized,
        0.92,
        input.analysis_time,
      ),
    )
  }
  {
    analysis_time: input.analysis_time,
    network: input.network,
    outage_observations: observations,
    phase_readings: input.phase_readings,
    voltage_series: input.voltage_series,
    telemetry_series: input.telemetry_series,
    topology_links: input.topology_links,
    unknown_topology_edge_ids: input.unknown_topology_edge_ids,
  }
}
