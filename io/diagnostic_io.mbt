///|
let input_schema : String = "griddiagnose.input.v1"

///|
let diagnosis_schema : String = "griddiagnose.diagnosis.v2"

///|
fn optional_array(
  object : Map[String, Json],
  key : String,
  limit : Int32,
) -> Array[Json] raise AnalysisError {
  match object.get(key) {
    None => []
    Some(value) => bounded_array(value, limit, key)
  }
}

///|
fn parse_voltage_point(value : Json) -> VoltagePoint raise AnalysisError {
  let object = object_of(value)
  ensure_fields(object, ["timestamp", "voltage"], "voltage_series[].samples[]")
  VoltagePoint::new(
    required_number(object, "timestamp"),
    required_non_negative_number(object, "voltage"),
  )
}

///|
fn parse_voltage_series(value : Json) -> VoltageSeries raise AnalysisError {
  let object = object_of(value)
  ensure_fields(
    object,
    ["node_id", "source_id", "phase", "nominal_voltage", "samples"],
    "voltage_series[]",
  )
  let samples : Array[VoltagePoint] = []
  for
    sample in bounded_array(
      required(object, "samples"),
      max_samples_per_series,
      "voltage_series[].samples",
    ) {
    samples.push(parse_voltage_point(sample))
  }
  let node_id = required_string(object, "node_id")
  require_identifier(node_id, "voltage-series node id")
  let nominal = match object.get("nominal_voltage") {
    None => 230.0
    Some(value) => positive_number_of(value)
  }
  let source_id = optional_string(object, "source_id")
  let phase = optional_string(object, "phase")
  match phase {
    Some(value) if value != "A" && value != "B" && value != "C" =>
      raise AnalysisError::InvalidInput("voltage phase must be A, B, or C")
    _ => ()
  }
  match (source_id, phase) {
    (Some(source), Some(phase_value)) =>
      VoltageSeries::new(
        node_id,
        nominal,
        samples,
        source_id=source,
        phase=phase_value,
      )
    (Some(source), None) =>
      VoltageSeries::new(node_id, nominal, samples, source_id=source)
    (None, Some(phase_value)) =>
      VoltageSeries::new(node_id, nominal, samples, phase=phase_value)
    (None, None) => VoltageSeries::new(node_id, nominal, samples)
  }
}

///|
fn parse_telemetry_point(value : Json) -> TelemetryPoint raise AnalysisError {
  let object = object_of(value)
  ensure_fields(object, ["timestamp", "value"], "telemetry_series[].samples[]")
  TelemetryPoint::new(
    required_number(object, "timestamp"),
    required_number(object, "value"),
  )
}

///|
fn parse_telemetry_series(value : Json) -> TelemetrySeries raise AnalysisError {
  let object = object_of(value)
  ensure_fields(
    object,
    ["node_id", "source_id", "channel_id", "asset_id", "samples"],
    "telemetry_series[]",
  )
  let samples : Array[TelemetryPoint] = []
  for
    sample in bounded_array(
      required(object, "samples"),
      max_samples_per_series,
      "telemetry_series[].samples",
    ) {
    samples.push(parse_telemetry_point(sample))
  }
  let node_id = required_string(object, "node_id")
  require_identifier(node_id, "telemetry-series node id")
  let source_id = optional_string(object, "source_id")
  let channel_id = optional_string(object, "channel_id")
  let asset_id = optional_string(object, "asset_id")
  TelemetrySeries::new(node_id, samples, source_id?, channel_id?, asset_id?)
}

///|
fn parse_phase_reading(value : Json) -> PhaseReading raise AnalysisError {
  let object = object_of(value)
  ensure_fields(
    object,
    [
      "node_id", "timestamp", "a_voltage", "b_voltage", "c_voltage", "a_current",
      "b_current", "c_current", "source_id", "asset_id",
    ],
    "phase_readings[]",
  )
  let node_id = required_string(object, "node_id")
  require_identifier(node_id, "phase-reading node id")
  let source_id = optional_string(object, "source_id")
  let asset_id = optional_string(object, "asset_id")
  PhaseReading::new(
    node_id,
    required_number(object, "timestamp"),
    required_non_negative_number(object, "a_voltage"),
    required_non_negative_number(object, "b_voltage"),
    required_non_negative_number(object, "c_voltage"),
    source_id?,
    asset_id?,
    a_current=optional_optional_current(object, "a_current"),
    b_current=optional_optional_current(object, "b_current"),
    c_current=optional_optional_current(object, "c_current"),
  )
}

///|
fn optional_optional_current(
  object : Map[String, Json],
  key : String,
) -> Double raise AnalysisError {
  match object.get(key) {
    None => -1.0
    Some(value) => non_negative_number_of(value)
  }
}

///|
fn parse_topology_link(
  value : Json,
) -> TopologyLinkObservation raise AnalysisError {
  let object = object_of(value)
  ensure_fields(
    object,
    ["node_id", "declared_parent", "observed_parent"],
    "topology_links[]",
  )
  let node_id = required_string(object, "node_id")
  let declared = required_string(object, "declared_parent")
  let observed = required_string(object, "observed_parent")
  require_identifier(node_id, "topology-link node id")
  require_identifier(declared, "declared parent id")
  require_identifier(observed, "observed parent id")
  TopologyLinkObservation::new(node_id, declared, observed)
}

///|
fn parse_diagnostic_document(
  source : String,
) -> DiagnosticInput raise AnalysisError {
  if @utf8.encode(source).length() > input_limit_bytes {
    raise AnalysisError::InvalidInput("input JSON exceeds its byte limit")
  }
  let json = @json.parse(source, reject_duplicate_keys=true) catch {
    error => raise AnalysisError::Parse(error.to_string())
  }
  let object = object_of(json)
  ensure_fields(
    object,
    [
      "schema", "analysis_time", "network", "observations", "phase_readings", "voltage_series",
      "telemetry_series", "topology_links", "unknown_topology_edge_ids",
    ],
    "document",
  )
  if required_string(object, "schema") != input_schema {
    raise AnalysisError::InvalidInput("document schema must be " + input_schema)
  }
  let analysis_time = required_number(object, "analysis_time")
  let network = match object.get("network") {
    None => None
    Some(value) => Some(parse_network(value))
  }
  let observations : Array[Observation] = []
  for value in optional_array(object, "observations", max_observations) {
    observations.push(parse_observation(value, analysis_time))
  }
  let phase_readings : Array[PhaseReading] = []
  for value in optional_array(object, "phase_readings", max_observations) {
    phase_readings.push(parse_phase_reading(value))
  }
  let voltage_series : Array[VoltageSeries] = []
  for value in optional_array(object, "voltage_series", max_series) {
    voltage_series.push(parse_voltage_series(value))
  }
  let telemetry_series : Array[TelemetrySeries] = []
  for value in optional_array(object, "telemetry_series", max_series) {
    telemetry_series.push(parse_telemetry_series(value))
  }
  let topology_links : Array[TopologyLinkObservation] = []
  for value in optional_array(object, "topology_links", max_observations) {
    topology_links.push(parse_topology_link(value))
  }
  let unknown_edges : Array[String] = []
  for value in optional_array(object, "unknown_topology_edge_ids", max_edges) {
    let edge_id = string_of(value)
    require_identifier(edge_id, "unknown topology edge id")
    unknown_edges.push(edge_id)
  }
  {
    analysis_time,
    network,
    outage_observations: observations,
    phase_readings,
    voltage_series,
    telemetry_series,
    topology_links,
    unknown_topology_edge_ids: unknown_edges,
  }
}

///|
pub fn parse_diagnostic_input(
  source : String,
) -> DiagnosticInput raise AnalysisError {
  parse_diagnostic_document(source)
}

///|
fn phase_reading_json(reading : PhaseReading) -> Json {
  Json::object(
    Map([
      ("node_id", Json::string(reading.node_id)),
      ("source_id", Json::string(reading.source_id)),
      ("asset_id", Json::string(reading.asset_id)),
      ("timestamp", Json::number(reading.timestamp)),
      ("a_voltage", Json::number(reading.a_voltage)),
      ("b_voltage", Json::number(reading.b_voltage)),
      ("c_voltage", Json::number(reading.c_voltage)),
      ("a_current", Json::number(reading.a_current)),
      ("b_current", Json::number(reading.b_current)),
      ("c_current", Json::number(reading.c_current)),
    ]),
  )
}

///|
fn voltage_series_json(series : VoltageSeries) -> Json {
  Json::object(
    Map([
      ("node_id", Json::string(series.node_id)),
      ("source_id", Json::string(series.source_id)),
      ("phase", Json::string(series.phase)),
      ("nominal_voltage", Json::number(series.nominal_voltage)),
      (
        "samples",
        Json::array(
          series.samples.map(fn(point) {
            Json::object(
              Map([
                ("timestamp", Json::number(point.timestamp)),
                ("voltage", Json::number(point.voltage)),
              ]),
            )
          }),
        ),
      ),
    ]),
  )
}

///|
fn telemetry_series_json(series : TelemetrySeries) -> Json {
  Json::object(
    Map([
      ("node_id", Json::string(series.node_id)),
      ("source_id", Json::string(series.source_id)),
      ("channel_id", Json::string(series.channel_id)),
      ("asset_id", Json::string(series.asset_id)),
      (
        "samples",
        Json::array(
          series.samples.map(fn(point) {
            Json::object(
              Map([
                ("timestamp", Json::number(point.timestamp)),
                ("value", Json::number(point.value)),
              ]),
            )
          }),
        ),
      ),
    ]),
  )
}

///|
fn topology_link_json(link : TopologyLinkObservation) -> Json {
  Json::object(
    Map([
      ("node_id", Json::string(link.node_id)),
      ("declared_parent", Json::string(link.declared_parent_id)),
      ("observed_parent", Json::string(link.observed_parent_id)),
    ]),
  )
}

///|
pub fn diagnostic_input_to_json(input : DiagnosticInput) -> Json {
  let object : Map[String, Json] = Map([
    ("schema", Json::string(input_schema)),
    ("analysis_time", Json::number(input.analysis_time)),
    ("observations", observations_to_json(input.outage_observations)),
    (
      "phase_readings",
      Json::array(input.phase_readings.map(phase_reading_json)),
    ),
    (
      "voltage_series",
      Json::array(input.voltage_series.map(voltage_series_json)),
    ),
    (
      "telemetry_series",
      Json::array(input.telemetry_series.map(telemetry_series_json)),
    ),
    (
      "topology_links",
      Json::array(input.topology_links.map(topology_link_json)),
    ),
    ("unknown_topology_edge_ids", strings_json(input.unknown_topology_edge_ids)),
  ])
  match input.network {
    Some(network) => object.set("network", network_to_json(network))
    None => ()
  }
  Json::object(object)
}

///|
fn phase_finding_json(finding : PhaseFinding) -> Json {
  Json::object(
    Map([
      ("node_id", Json::string(finding.node_id)),
      ("kind", Json::string(finding.kind.to_string())),
      ("severity", Json::string(finding.severity.to_string())),
      ("metric", Json::number(finding.metric)),
      ("affected_phases", strings_json(finding.affected_phases)),
      ("summary", Json::string(finding.summary)),
      (
        "evidence_scope",
        Json::object(
          Map([
            (
              "measurement_source_id",
              Json::string(finding.scope.measurement_source_id),
            ),
            ("channel_ids", strings_json(finding.scope.channel_ids)),
            (
              "affected_asset_ids",
              strings_json(finding.scope.affected_asset_ids),
            ),
            ("start_time", Json::number(finding.scope.start_time)),
            ("end_time", Json::number(finding.scope.end_time)),
            (
              "topology_assumption_ids",
              strings_json(finding.scope.topology_assumption_ids),
            ),
          ]),
        ),
      ),
    ]),
  )
}

///|
fn power_quality_event_json(event : PowerQualityEvent) -> Json {
  Json::object(
    Map([
      ("node_id", Json::string(event.node_id)),
      ("source_id", Json::string(event.source_id)),
      ("phase", Json::string(event.phase)),
      ("kind", Json::string(event.kind.to_string())),
      ("severity", Json::string(event.severity.to_string())),
      ("start_time", Json::number(event.start_time)),
      ("end_time", Json::number(event.end_time)),
      ("duration_sec", Json::number(event.duration_sec)),
      ("extreme_voltage", Json::number(event.extreme_voltage)),
      ("deviation_percent", Json::number(event.deviation_percent)),
      ("minimum_voltage", Json::number(event.minimum_voltage)),
      ("maximum_voltage", Json::number(event.maximum_voltage)),
      ("variation_percent", Json::number(event.variation_percent)),
      (
        "evidence_scope",
        Json::object(
          Map([
            (
              "measurement_source_id",
              Json::string(event.scope.measurement_source_id),
            ),
            ("channel_ids", strings_json(event.scope.channel_ids)),
            ("affected_asset_ids", strings_json(event.scope.affected_asset_ids)),
            ("start_time", Json::number(event.scope.start_time)),
            ("end_time", Json::number(event.scope.end_time)),
            (
              "topology_assumption_ids",
              strings_json(event.scope.topology_assumption_ids),
            ),
          ]),
        ),
      ),
    ]),
  )
}

///|
fn telemetry_finding_json(finding : TelemetryFinding) -> Json {
  Json::object(
    Map([
      ("node_id", Json::string(finding.node_id)),
      ("kind", Json::string(finding.kind.to_string())),
      ("severity", Json::string(finding.severity.to_string())),
      ("summary", Json::string(finding.summary)),
      ("metric", Json::number(finding.metric)),
      (
        "evidence_scope",
        Json::object(
          Map([
            (
              "measurement_source_id",
              Json::string(finding.scope.measurement_source_id),
            ),
            ("channel_ids", strings_json(finding.scope.channel_ids)),
            (
              "affected_asset_ids",
              strings_json(finding.scope.affected_asset_ids),
            ),
            ("start_time", Json::number(finding.scope.start_time)),
            ("end_time", Json::number(finding.scope.end_time)),
            (
              "topology_assumption_ids",
              strings_json(finding.scope.topology_assumption_ids),
            ),
          ]),
        ),
      ),
    ]),
  )
}

///|
fn cause_hypothesis_json(cause : CauseHypothesis) -> Json {
  Json::object(
    Map([
      ("class", Json::string(cause.class.to_string())),
      ("raw_score", Json::number(cause.raw_score)),
      ("confidence", Json::number(cause.confidence)),
      ("subject_ids", strings_json(cause.subject_ids)),
      ("supporting_models", strings_json(cause.supporting_models)),
      ("evidence", strings_json(cause.evidence)),
      ("recommended_action", Json::string(cause.recommended_action)),
    ]),
  )
}

///|
fn evidence_contribution_json(contribution : EvidenceContribution) -> Json {
  Json::object(
    Map([
      ("cause_class", Json::string(contribution.cause_class.to_string())),
      ("feature", Json::string(contribution.feature)),
      ("weight", Json::number(contribution.weight)),
      ("detail", Json::string(contribution.detail)),
    ]),
  )
}

///|
fn arbitration_json(arbitration : CausalArbitration) -> Json {
  Json::object(
    Map([
      ("primary_class", Json::string(arbitration.primary_class.to_string())),
      ("overall_confidence", Json::number(arbitration.overall_confidence)),
      ("decision_margin", Json::number(arbitration.decision_margin)),
      ("causes", Json::array(arbitration.causes.map(cause_hypothesis_json))),
      (
        "contributions",
        Json::array(arbitration.contributions.map(evidence_contribution_json)),
      ),
      ("conflicts", strings_json(arbitration.conflicts)),
      (
        "independent_evidence_sources",
        strings_json(arbitration.independent_evidence_sources),
      ),
      ("undetermined_reasons", strings_json(arbitration.undetermined_reasons)),
    ]),
  )
}

///|
fn topology_json(topology : TopologyAssessment) -> Json {
  Json::object(
    Map([
      ("status", Json::string(topology.status)),
      ("node_count", Json::number(topology.node_count.to_double())),
      ("edge_count", Json::number(topology.edge_count.to_double())),
      (
        "connected_components",
        Json::number(topology.connected_components.to_double()),
      ),
      ("cycle_rank", Json::number(topology.cycle_rank.to_double())),
      ("unknown_edge_ids", strings_json(topology.unknown_edge_ids)),
      ("isolated_node_ids", strings_json(topology.isolated_node_ids)),
      ("warnings", strings_json(topology.warnings)),
    ]),
  )
}

///|
fn provenance_json(provenance : DiagnosticProvenance) -> Json {
  Json::object(
    Map([
      ("contract_version", Json::string(provenance.contract_version)),
      ("input_schema", Json::string(provenance.input_schema)),
      ("engine_version", Json::string(provenance.engine_version)),
      (
        "multi_fault_strategy",
        Json::string(provenance.multi_fault_strategy.to_string()),
      ),
      (
        "input_limit_bytes",
        Json::number(provenance.input_limit_bytes.to_double()),
      ),
      ("input_sha256", Json::string(provenance.input_sha256)),
      ("config_sha256", Json::string(provenance.config_sha256)),
      ("profile_version", Json::string(provenance.profile_version)),
      ("profile_sha256", Json::string(provenance.profile_sha256)),
      ("weights_sha256", Json::string(provenance.weights_sha256)),
      ("trace_id", Json::string(provenance.trace_id)),
    ]),
  )
}

///|
fn inspection_action_json(action : InspectionAction) -> Json {
  Json::object(
    Map([
      ("rank", Json::number(action.rank.to_double())),
      ("priority", Json::number(action.priority.to_double())),
      ("kind", Json::string(action.kind)),
      ("target_ids", strings_json(action.target_ids)),
      ("target_channel_ids", strings_json(action.target_channel_ids)),
      ("rationale", Json::string(action.rationale)),
      (
        "expected_information_gain",
        Json::number(action.expected_information_gain),
      ),
      ("estimated_minutes", Json::number(action.estimated_minutes)),
      (
        "affected_customer_count",
        Json::number(action.affected_customer_count.to_double()),
      ),
      ("decision_value", Json::number(action.decision_value)),
    ]),
  )
}

///|
fn action_plan_json(plan : DiagnosticActionPlan) -> Json {
  Json::object(
    Map([
      ("summary", Json::string(plan.summary)),
      ("actions", Json::array(plan.actions.map(inspection_action_json))),
    ]),
  )
}

///|
fn fault_hypothesis_json(hypothesis : FaultHypothesis) -> Json {
  Json::object(
    Map([
      ("rank", Json::number(hypothesis.rank.to_double())),
      ("candidate", candidate_json(hypothesis.candidate)),
      (
        "newly_explained_meter_ids",
        strings_json(hypothesis.newly_explained_meter_ids),
      ),
    ]),
  )
}

///|
fn candidate_relationship_json(relationship : CandidateRelationship) -> Json {
  Json::object(
    Map([
      ("left_edge_id", Json::string(relationship.left_edge_id)),
      ("right_edge_id", Json::string(relationship.right_edge_id)),
      (
        "shared_affected_meter_ids",
        strings_json(relationship.shared_affected_meter_ids),
      ),
      (
        "left_only_affected_meter_ids",
        strings_json(relationship.left_only_affected_meter_ids),
      ),
      (
        "right_only_affected_meter_ids",
        strings_json(relationship.right_only_affected_meter_ids),
      ),
      (
        "shared_topology_assumption_ids",
        strings_json(relationship.shared_topology_assumption_ids),
      ),
      (
        "left_only_topology_assumption_ids",
        strings_json(relationship.left_only_topology_assumption_ids),
      ),
      (
        "right_only_topology_assumption_ids",
        strings_json(relationship.right_only_topology_assumption_ids),
      ),
    ]),
  )
}

///|
fn multi_fault_json(report : MultiFaultReport) -> Json {
  Json::object(
    Map([
      ("faults", Json::array(report.faults.map(fault_hypothesis_json))),
      (
        "residual_outage_meter_ids",
        strings_json(report.residual_outage_meter_ids),
      ),
      ("iterations", Json::number(report.iterations.to_double())),
      ("warnings", strings_json(report.warnings)),
      (
        "candidate_relationships",
        Json::array(
          report.candidate_relationships.map(candidate_relationship_json),
        ),
      ),
    ]),
  )
}

///|
pub fn diagnostic_to_json(report : DiagnosticReport) -> Json {
  let object : Map[String, Json] = Map([
    ("schema", Json::string(diagnosis_schema)),
    ("version", Json::string(report.version)),
    ("analysis_time", Json::number(report.analysis_time)),
    ("critical_count", Json::number(report.critical_count.to_double())),
    ("warning_count", Json::number(report.warning_count.to_double())),
    ("warnings", strings_json(report.warnings)),
    (
      "phase",
      Json::object(
        Map([
          (
            "findings",
            Json::array(report.phase.findings.map(phase_finding_json)),
          ),
          ("warnings", strings_json(report.phase.warnings)),
        ]),
      ),
    ),
    (
      "power_quality",
      Json::object(
        Map([
          (
            "events",
            Json::array(
              report.power_quality.events.map(power_quality_event_json),
            ),
          ),
          ("warnings", strings_json(report.power_quality.warnings)),
        ]),
      ),
    ),
    (
      "telemetry",
      Json::object(
        Map([
          (
            "findings",
            Json::array(report.telemetry.findings.map(telemetry_finding_json)),
          ),
          ("warnings", strings_json(report.telemetry.warnings)),
        ]),
      ),
    ),
    ("arbitration", arbitration_json(report.arbitration)),
    ("action_plan", action_plan_json(report.action_plan)),
    ("provenance", provenance_json(report.provenance)),
  ])
  match report.topology {
    Some(value) => object.set("topology", topology_json(value))
    None => ()
  }
  match report.outage {
    Some(value) => object.set("outage", multi_fault_json(value))
    None => ()
  }
  Json::object(object)
}

///|
pub fn diagnostic_json_string(report : DiagnosticReport) -> String {
  diagnostic_to_json(report).stringify(indent=2)
}
