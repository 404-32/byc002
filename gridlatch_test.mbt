///|
fn sample_network() -> @griddiagnose.Network {
  @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new("T", @griddiagnose.NodeKind::Source),
      @griddiagnose.Node::new("J1", @griddiagnose.NodeKind::Junction),
      @griddiagnose.Node::new("M1", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("J2", @griddiagnose.NodeKind::Junction),
      @griddiagnose.Node::new("M2", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("M3", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("J3", @griddiagnose.NodeKind::Junction),
      @griddiagnose.Node::new("M4", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("M5", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("M6", @griddiagnose.NodeKind::Meter),
    ],
    [
      @griddiagnose.Edge::new("E0", "T", "J1", section="feeder"),
      @griddiagnose.Edge::new("E1", "J1", "M1", section="leaf-1"),
      @griddiagnose.Edge::new("E2", "J1", "J2", section="trunk-2"),
      @griddiagnose.Edge::new("E3", "J2", "M2", section="leaf-2"),
      @griddiagnose.Edge::new("E4", "J2", "M3", section="leaf-3"),
      @griddiagnose.Edge::new("E5", "J2", "J3", section="branch-3"),
      @griddiagnose.Edge::new("E6", "J3", "M4", section="leaf-4"),
      @griddiagnose.Edge::new("E7", "J3", "M5", section="leaf-5"),
      @griddiagnose.Edge::new("E8", "J3", "M6", section="leaf-6"),
    ],
  )
}

///|
fn obs(
  node : String,
  state : @griddiagnose.PowerState,
  at : Double,
) -> @griddiagnose.Observation {
  @griddiagnose.Observation::new(node, state, 1.0, at)
}

///|
test "public version is exposed" {
  assert_eq(@griddiagnose.version(), "0.13.2")
}

///|
test "localizes a branch fault from meter evidence" {
  let result = @griddiagnose.infer_faults(
    sample_network(),
    [
      obs("M1", @griddiagnose.PowerState::Energized, 100.0),
      obs("M2", @griddiagnose.PowerState::Energized, 100.0),
      obs("M3", @griddiagnose.PowerState::Energized, 100.0),
      obs("M4", @griddiagnose.PowerState::Outage, 100.0),
      obs("M5", @griddiagnose.PowerState::Outage, 100.0),
      obs("M6", @griddiagnose.PowerState::Outage, 100.0),
    ],
    100.0,
  )
  let top = match result.top() {
    Some(value) => value
    None => fail("expected a candidate")
  }
  assert_eq(top.edge_id, "E5")
  assert_eq(top.affected_meter_ids, ["M4", "M5", "M6"])
  assert_true(top.confidence > 0.8)
}

///|
test "communication dropouts are represented as unknown evidence" {
  let result = @griddiagnose.infer_faults(
    sample_network(),
    [
      obs("M1", @griddiagnose.PowerState::Energized, 100.0),
      obs("M2", @griddiagnose.PowerState::Energized, 100.0),
      obs("M3", @griddiagnose.PowerState::Energized, 100.0),
      obs("M4", @griddiagnose.PowerState::Outage, 100.0),
      obs("M5", @griddiagnose.PowerState::Unknown, 100.0),
      obs("M6", @griddiagnose.PowerState::Outage, 100.0),
    ],
    100.0,
  )
  let top = match result.top() {
    Some(value) => value
    None => fail("expected a candidate")
  }
  assert_eq(top.edge_id, "E5")
  assert_eq(top.blind_node_ids, ["M5"])
}

///|
test "the latest observation for a node wins" {
  let result = @griddiagnose.infer_faults(
    sample_network(),
    [
      obs("M1", @griddiagnose.PowerState::Energized, 100.0),
      obs("M2", @griddiagnose.PowerState::Energized, 100.0),
      obs("M3", @griddiagnose.PowerState::Energized, 100.0),
      obs("M4", @griddiagnose.PowerState::Outage, 100.0),
      obs("M5", @griddiagnose.PowerState::Outage, 100.0),
      obs("M6", @griddiagnose.PowerState::Outage, 100.0),
      obs("M5", @griddiagnose.PowerState::Energized, 111.0),
    ],
    120.0,
  )
  assert_eq(result.used_observation_count, 6)
  let branch_candidate = match
    result.candidates.filter(fn(candidate) { candidate.edge_id == "E5" }).get(0) {
    Some(value) => value
    None => fail("expected E5 candidate")
  }
  assert_eq(branch_candidate.contradicting_node_ids, ["M5"])
}

///|
test "source outage explains a complete feeder loss" {
  let result = @griddiagnose.infer_faults(
    sample_network(),
    [
      obs("T", @griddiagnose.PowerState::Outage, 100.0),
      obs("M1", @griddiagnose.PowerState::Outage, 100.0),
      obs("M2", @griddiagnose.PowerState::Outage, 100.0),
      obs("M3", @griddiagnose.PowerState::Outage, 100.0),
      obs("M4", @griddiagnose.PowerState::Outage, 100.0),
      obs("M5", @griddiagnose.PowerState::Outage, 100.0),
      obs("M6", @griddiagnose.PowerState::Outage, 100.0),
    ],
    100.0,
  )
  let top = match result.top() {
    Some(value) => value
    None => fail("expected a candidate")
  }
  assert_eq(top.edge_id, "SOURCE")
}

///|
test "candidate probabilities form a normalized distribution" {
  let result = @griddiagnose.infer_faults(
    sample_network(),
    [
      obs("M1", @griddiagnose.PowerState::Energized, 100.0),
      obs("M2", @griddiagnose.PowerState::Energized, 100.0),
      obs("M3", @griddiagnose.PowerState::Energized, 100.0),
      obs("M4", @griddiagnose.PowerState::Outage, 100.0),
      obs("M5", @griddiagnose.PowerState::Outage, 100.0),
      obs("M6", @griddiagnose.PowerState::Outage, 100.0),
    ],
    100.0,
  )
  let mut sum = 0.0
  for candidate in result.candidates {
    sum += candidate.confidence
  }
  assert_true(sum > 0.999 && sum < 1.001)
}

///|
test "candidate output is bounded with a truncation warning" {
  let result = @griddiagnose.infer_faults(
    sample_network(),
    [
      obs("M1", @griddiagnose.PowerState::Outage, 100.0),
      obs("M2", @griddiagnose.PowerState::Energized, 100.0),
      obs("M3", @griddiagnose.PowerState::Energized, 100.0),
      obs("M4", @griddiagnose.PowerState::Outage, 100.0),
    ],
    100.0,
    max_candidates=2,
  )
  assert_eq(result.candidates.length(), 2)
  assert_true(
    result.warnings.contains("candidate output truncated from 10 to 2"),
  )
}

///|
test "restoration verification distinguishes partial and unexpected outages" {
  let network = sample_network()
  let partial = @griddiagnose.verify_restoration(
    network,
    "E5",
    [
      obs("M4", @griddiagnose.PowerState::Energized, 200.0),
      obs("M5", @griddiagnose.PowerState::Energized, 200.0),
      obs("M6", @griddiagnose.PowerState::Unknown, 200.0),
    ],
    200.0,
  )
  assert_eq(partial.status.to_string(), "partial")
  assert_eq(partial.restored_meter_ids, ["M4", "M5"])
  assert_eq(partial.unknown_meter_ids, ["M6"])

  let unexpected = @griddiagnose.verify_restoration(
    network,
    "E5",
    [
      obs("M1", @griddiagnose.PowerState::Outage, 200.0),
      obs("M4", @griddiagnose.PowerState::Energized, 200.0),
      obs("M5", @griddiagnose.PowerState::Energized, 200.0),
      obs("M6", @griddiagnose.PowerState::Energized, 200.0),
    ],
    200.0,
  )
  assert_eq(unexpected.status.to_string(), "unexpected_outage")
  assert_eq(unexpected.unexpected_outage_node_ids, ["M1"])
}

///|
test "JSON input is parsed into the public data model" {
  let source =
    #|{
    #|  "analysis_time": 100,
    #|  "network": {
    #|    "root": "T",
    #|    "nodes": [
    #|      {"id":"T","kind":"source"},
    #|      {"id":"M1","kind":"meter"}
    #|    ],
    #|    "edges": [
    #|      {"id":"E1","from":"T","to":"M1","section":"only-load"}
    #|    ]
    #|  },
    #|  "observations": [
    #|    {"node_id":"M1","state":"outage","confidence":0.9}
    #|  ]
    #|}
  let document = @griddiagnose.parse_input(source)
  assert_eq(document.network.root_id, "T")
  assert_eq(document.observations.length(), 1)
  let result = @griddiagnose.infer_faults(
    document.network,
    document.observations,
    document.analysis_time,
  )
  assert_eq(result.top().unwrap().edge_id, "E1")
}

///|
test "invalid non-radial topology is rejected" {
  let network = @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new("T", @griddiagnose.NodeKind::Source),
      @griddiagnose.Node::new("A", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("B", @griddiagnose.NodeKind::Meter),
    ],
    [
      @griddiagnose.Edge::new("E1", "T", "A"),
      @griddiagnose.Edge::new("E2", "T", "B"),
      @griddiagnose.Edge::new("E3", "A", "B"),
    ],
  )
  let outcome = Ok(@griddiagnose.infer_faults(network, [], 100.0)) catch {
    error => Err(error)
  }
  assert_true(outcome is Err(@griddiagnose.AnalysisError::Topology(_)))
}

///|
test "malformed JSON returns a structured parse error" {
  let outcome = Ok(@griddiagnose.parse_input("{")) catch { error => Err(error) }
  assert_true(outcome is Err(@griddiagnose.AnalysisError::Parse(_)))
}

///|
test "diagnostic input enforces its schema and required sample arrays" {
  let unknown_field =
    #|{
    #|  "schema": "griddiagnose.input.v1",
    #|  "analysis_time": 10,
    #|  "typo": true
    #|}
  let unknown_outcome = Ok(@griddiagnose.parse_diagnostic_input(unknown_field)) catch {
    error => Err(error)
  }
  assert_true(
    unknown_outcome is Err(@griddiagnose.AnalysisError::InvalidInput(_)),
  )

  let missing_samples =
    #|{
    #|  "schema": "griddiagnose.input.v1",
    #|  "analysis_time": 10,
    #|  "voltage_series": [{"node_id": "M1"}]
    #|}
  let sample_outcome = Ok(@griddiagnose.parse_diagnostic_input(missing_samples)) catch {
    error => Err(error)
  }
  assert_true(
    sample_outcome is Err(@griddiagnose.AnalysisError::InvalidInput(_)),
  )

  let duplicate_key =
    #|{
    #|  "schema": "griddiagnose.input.v1",
    #|  "analysis_time": 10,
    #|  "analysis_time": 11
    #|}
  let duplicate_outcome = Ok(
    @griddiagnose.parse_diagnostic_input(duplicate_key),
  ) catch {
    error => Err(error)
  }
  assert_true(duplicate_outcome is Err(@griddiagnose.AnalysisError::Parse(_)))
}

///|
test "invalid confidence, future timestamps, and unknown nodes are reported" {
  let network = @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new("T", @griddiagnose.NodeKind::Source),
      @griddiagnose.Node::new("M1", @griddiagnose.NodeKind::Meter),
    ],
    [@griddiagnose.Edge::new("E1", "T", "M1")],
  )
  let result = @griddiagnose.infer_faults(
    network,
    [
      @griddiagnose.Observation::new(
        "M1",
        @griddiagnose.PowerState::Outage,
        2.0,
        120.0,
      ),
      @griddiagnose.Observation::new(
        "UNKNOWN",
        @griddiagnose.PowerState::Unknown,
        1.0,
        90.0,
      ),
    ],
    100.0,
  )
  assert_eq(result.used_observation_count, 1)
  assert_eq(result.warnings.length(), 3)
}

///|
test "restoration verification reports complete and still-out states" {
  let network = sample_network()
  let complete = @griddiagnose.verify_restoration(
    network,
    "E5",
    [
      obs("M4", @griddiagnose.PowerState::Energized, 210.0),
      obs("M5", @griddiagnose.PowerState::Energized, 210.0),
      obs("M6", @griddiagnose.PowerState::Energized, 210.0),
    ],
    210.0,
  )
  assert_eq(complete.status.to_string(), "complete")

  let still_out = @griddiagnose.verify_restoration(
    network,
    "E5",
    [
      obs("M4", @griddiagnose.PowerState::Energized, 210.0),
      obs("M5", @griddiagnose.PowerState::Outage, 210.0),
      obs("M6", @griddiagnose.PowerState::Energized, 210.0),
    ],
    210.0,
  )
  assert_eq(still_out.status.to_string(), "partial")
  assert_eq(still_out.still_out_meter_ids, ["M5"])
}

///|
test "topology assessment distinguishes radial and weakly meshed graphs" {
  let radial = sample_network()
  let radial_report = @griddiagnose.assess_topology(radial)
  assert_eq(radial_report.status, "radial")

  let meshed = @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new("T", @griddiagnose.NodeKind::Source),
      @griddiagnose.Node::new("A", @griddiagnose.NodeKind::Junction),
      @griddiagnose.Node::new("B", @griddiagnose.NodeKind::Junction),
    ],
    [
      @griddiagnose.Edge::new("E1", "T", "A"),
      @griddiagnose.Edge::new("E2", "T", "B"),
      @griddiagnose.Edge::new("E3", "A", "B"),
    ],
  )
  let meshed_report = @griddiagnose.assess_topology(meshed)
  assert_eq(meshed_report.status, "weakly_meshed")
  assert_eq(meshed_report.cycle_rank, 1)
}

///|
test "partial topology is reported separately" {
  let report = @griddiagnose.assess_topology(sample_network(), unknown_edge_ids=[
    "E-UNREGISTERED",
  ])
  assert_eq(report.status, "partial")
  assert_eq(report.unknown_edge_ids, ["E-UNREGISTERED"])
}

///|
test "phase diagnosis detects phase loss and imbalance" {
  let report = @griddiagnose.diagnose_phase([
    @griddiagnose.PhaseReading::new("M1", 100.0, 230.0, 230.0, 0.0),
    @griddiagnose.PhaseReading::new("M2", 100.0, 240.0, 215.0, 230.0),
  ])
  assert_eq(report.findings.length(), 2)
  assert_eq(report.findings[0].kind.to_string(), "phase_loss")
  assert_eq(report.findings[0].affected_phases, ["C"])
  assert_eq(report.findings[1].kind.to_string(), "voltage_unbalance")
}

///|
test "phase diagnosis uses one latest snapshot per node" {
  let report = @griddiagnose.diagnose_phase([
    @griddiagnose.PhaseReading::new("M1", 0.0, 230.0, 230.0, 180.0),
    @griddiagnose.PhaseReading::new("M1", 1.0, 230.0, 230.0, 230.0),
    @griddiagnose.PhaseReading::new("M2", 0.0, 175.0, 175.0, 175.0),
    @griddiagnose.PhaseReading::new("M2", 1.0, 175.0, 175.0, 175.0),
  ])
  assert_eq(report.findings.length(), 1)
  assert_eq(report.findings[0].node_id, "M2")
  assert_eq(report.findings[0].kind.to_string(), "undervoltage")
}

///|
test "custom diagnostic profile changes thresholds and provenance" {
  let profile = @griddiagnose.DiagnosticProfile::new(
    "site-test",
    undervoltage_ratio=0.70,
    sag_ratio=0.80,
  )
  let phase = @griddiagnose.diagnose_phase(
    [@griddiagnose.PhaseReading::new("M1", 1.0, 180.0, 180.0, 180.0)],
    profile~,
  )
  assert_eq(phase.findings.length(), 0)
  let quality = @griddiagnose.diagnose_power_quality(
    [
      @griddiagnose.VoltageSeries::new("M1", 230.0, [
        @griddiagnose.VoltagePoint::new(0.0, 230.0),
        @griddiagnose.VoltagePoint::new(0.1, 200.0),
      ]),
    ],
    profile~,
  )
  assert_eq(quality.events.length(), 0)
  let report = @griddiagnose.run_diagnostic(
    @griddiagnose.DiagnosticInput::new(1.0, phase_readings=[
      @griddiagnose.PhaseReading::new("M1", 1.0, 180.0, 180.0, 180.0),
    ]),
    profile~,
  )
  assert_eq(report.provenance.profile_version, "site-test")
  assert_eq(report.provenance.profile_sha256.length(), 64)
  let baseline = @griddiagnose.run_diagnostic(
    @griddiagnose.DiagnosticInput::new(1.0, phase_readings=[
      @griddiagnose.PhaseReading::new("M1", 1.0, 180.0, 180.0, 180.0),
    ]),
  )
  assert_true(
    report.provenance.profile_sha256 != baseline.provenance.profile_sha256,
  )
  assert_true(
    report.provenance.config_sha256 != baseline.provenance.config_sha256,
  )
  let perturbed = @griddiagnose.run_diagnostic(
    @griddiagnose.DiagnosticInput::new(1.0, phase_readings=[
      @griddiagnose.PhaseReading::new("M1", 1.0, 180.0, 180.0, 180.0),
    ]),
    weights=@griddiagnose.ArbitrationWeights::new(supply_scale=0.5),
  )
  assert_true(
    perturbed.provenance.weights_sha256 != baseline.provenance.weights_sha256,
  )
  assert_true(
    perturbed.provenance.config_sha256 != baseline.provenance.config_sha256,
  )
}

///|
test "arbitration weight perturbation changes evidence score" {
  let readings = [
    @griddiagnose.PhaseReading::new(
      "M1",
      100.0,
      230.0,
      230.0,
      0.0,
      a_current=4.0,
      b_current=4.0,
      c_current=0.0,
    ),
  ]
  let phase = @griddiagnose.diagnose_phase(readings)
  let quality = @griddiagnose.diagnose_power_quality([])
  let telemetry = @griddiagnose.diagnose_telemetry([], [], 100.0)
  let base = @griddiagnose.arbitrate_causes(
    None,
    None,
    phase,
    quality,
    telemetry,
    readings,
  )
  let perturbed = @griddiagnose.arbitrate_causes(
    None,
    None,
    phase,
    quality,
    telemetry,
    readings,
    weights=@griddiagnose.ArbitrationWeights::new(supply_scale=0.5),
  )
  assert_true(perturbed.causes[0].raw_score < base.causes[0].raw_score)
}

///|
test "power quality diagnosis groups sag and swell intervals" {
  let samples = [
    @griddiagnose.VoltagePoint::new(0.00, 230.0),
    @griddiagnose.VoltagePoint::new(0.01, 230.0),
    @griddiagnose.VoltagePoint::new(0.02, 180.0),
    @griddiagnose.VoltagePoint::new(0.03, 175.0),
    @griddiagnose.VoltagePoint::new(0.04, 230.0),
    @griddiagnose.VoltagePoint::new(0.05, 260.0),
    @griddiagnose.VoltagePoint::new(0.06, 265.0),
    @griddiagnose.VoltagePoint::new(0.07, 230.0),
  ]
  let report = @griddiagnose.diagnose_power_quality(
    [@griddiagnose.VoltageSeries::new("M1", 230.0, samples)],
    minimum_duration_sec=0.02,
  )
  assert_eq(report.events.length(), 2)
  assert_eq(report.events[0].kind.to_string(), "voltage_sag")
  assert_eq(report.events[1].kind.to_string(), "voltage_swell")
  assert_true(report.events[0].duration_sec >= 0.019999)
}

///|
test "telemetry diagnosis detects stale, frozen, clock, and topology issues" {
  let samples = [
    @griddiagnose.TelemetryPoint::new(100.0, 12.0),
    @griddiagnose.TelemetryPoint::new(50.0, 12.0),
    @griddiagnose.TelemetryPoint::new(10.0, 12.0),
  ]
  let report = @griddiagnose.diagnose_telemetry(
    [@griddiagnose.TelemetrySeries::new("M1", samples)],
    [@griddiagnose.TopologyLinkObservation::new("M1", "J1", "J2")],
    500.0,
    stuck_window_sec=50.0,
  )
  let mut stale = false
  let mut stuck = false
  let mut clock = false
  let mut mismatch = false
  for finding in report.findings {
    if finding.kind is @griddiagnose.FindingKind::StaleSeries {
      stale = true
    }
    if finding.kind is @griddiagnose.FindingKind::ConstantSeries {
      stuck = true
    }
    if finding.kind is @griddiagnose.FindingKind::ClockAnomaly {
      clock = true
    }
    if finding.kind is @griddiagnose.FindingKind::TopologyMismatch {
      mismatch = true
    }
  }
  assert_true(stale && stuck && clock && mismatch)
}

///|
test "multiple independent faults are decomposed into hypotheses" {
  let report = @griddiagnose.infer_multiple_faults(
    sample_network(),
    [
      obs("M1", @griddiagnose.PowerState::Outage, 100.0),
      obs("M2", @griddiagnose.PowerState::Energized, 100.0),
      obs("M3", @griddiagnose.PowerState::Energized, 100.0),
      obs("M4", @griddiagnose.PowerState::Outage, 100.0),
      obs("M5", @griddiagnose.PowerState::Outage, 100.0),
      obs("M6", @griddiagnose.PowerState::Outage, 100.0),
    ],
    100.0,
  )
  assert_eq(report.faults.length(), 2)
  assert_true(
    report.faults[0].candidate.edge_id != report.faults[1].candidate.edge_id,
  )
  assert_eq(report.residual_outage_meter_ids.length(), 0)
}

///|
test "set-cover strategy covers independent outage components" {
  let report = @griddiagnose.infer_multiple_faults_set_cover(
    sample_network(),
    [
      obs("M1", @griddiagnose.PowerState::Outage, 100.0),
      obs("M2", @griddiagnose.PowerState::Energized, 100.0),
      obs("M3", @griddiagnose.PowerState::Energized, 100.0),
      obs("M4", @griddiagnose.PowerState::Outage, 100.0),
      obs("M5", @griddiagnose.PowerState::Outage, 100.0),
      obs("M6", @griddiagnose.PowerState::Outage, 100.0),
    ],
    100.0,
  )
  assert_eq(report.faults.length(), 2)
  assert_eq(report.residual_outage_meter_ids.length(), 0)
  assert_true(
    report.faults[0].candidate.edge_id != report.faults[1].candidate.edge_id,
  )
}

///|
test "unified diagnostic input produces one combined report" {
  let source =
    #|{
    #|  "schema": "griddiagnose.input.v1",
    #|  "analysis_time": 100,
    #|  "phase_readings": [
    #|    {"node_id":"M1","timestamp":99,"a_voltage":230,"b_voltage":230,"c_voltage":0}
    #|  ],
    #|  "voltage_series": [
    #|    {
    #|      "node_id":"M1",
    #|      "nominal_voltage":230,
    #|      "samples":[
    #|        {"timestamp":0,"voltage":230},
    #|        {"timestamp":0.01,"voltage":180},
    #|        {"timestamp":0.02,"voltage":175},
    #|        {"timestamp":0.03,"voltage":230}
    #|      ]
    #|    }
    #|  ]
    #|}
  let input = @griddiagnose.parse_diagnostic_input(source)
  let report = @griddiagnose.run_diagnostic(input)
  assert_eq(report.version, "0.13.2")
  assert_eq(report.provenance.input_schema, "griddiagnose.input.v1")
  assert_eq(report.provenance.engine_version, "0.13.2")
  assert_eq(report.provenance.multi_fault_strategy.to_string(), "greedy")
  assert_eq(report.provenance.input_sha256.length(), 64)
  assert_eq(report.provenance.config_sha256.length(), 64)
  assert_true(report.provenance.trace_id.has_prefix("gd-"))
  assert_true(
    @griddiagnose.diagnostic_json_string(report).contains(
      "\"schema\": \"griddiagnose.diagnosis.v1\"",
    ),
  )
  assert_true(report.critical_count >= 1)
  assert_eq(report.phase.findings[0].kind.to_string(), "phase_loss")
  assert_eq(report.power_quality.events[0].kind.to_string(), "voltage_sag")
  assert_eq(report.arbitration.primary_class.to_string(), "undetermined")
}

///|
test "arbitration separates supply faults from measurement faults" {
  let supply = @griddiagnose.arbitrate_causes(
    None,
    None,
    @griddiagnose.diagnose_phase([
      @griddiagnose.PhaseReading::new(
        "M1",
        100.0,
        230.0,
        230.0,
        0.0,
        a_current=4.8,
        b_current=4.7,
        c_current=0.0,
      ),
    ]),
    @griddiagnose.diagnose_power_quality([]),
    @griddiagnose.diagnose_telemetry([], [], 100.0),
    [
      @griddiagnose.PhaseReading::new(
        "M1",
        100.0,
        230.0,
        230.0,
        0.0,
        a_current=4.8,
        b_current=4.7,
        c_current=0.0,
      ),
    ],
  )
  assert_eq(supply.primary_class.to_string(), "supply_fault")

  let measurement = @griddiagnose.arbitrate_causes(
    None,
    None,
    @griddiagnose.diagnose_phase([]),
    @griddiagnose.diagnose_power_quality([]),
    @griddiagnose.diagnose_telemetry(
      [
        @griddiagnose.TelemetrySeries::new("M1", [
          @griddiagnose.TelemetryPoint::new(0.0, 1.0),
          @griddiagnose.TelemetryPoint::new(100.0, 1.0),
        ]),
      ],
      [],
      1000.0,
      stuck_window_sec=50.0,
    ),
    [],
  )
  assert_eq(measurement.primary_class.to_string(), "measurement_issue")
}

///|
test "co-located phase and telemetry anomalies without corroboration are undetermined" {
  let phase_reading = @griddiagnose.PhaseReading::new(
    "M1", 100.0, 230.0, 0.0, 0.0,
  )
  let phase = @griddiagnose.diagnose_phase([phase_reading])
  let telemetry = @griddiagnose.diagnose_telemetry(
    [
      @griddiagnose.TelemetrySeries::new("M1", [
        @griddiagnose.TelemetryPoint::new(0.0, 1.0),
        @griddiagnose.TelemetryPoint::new(100.0, 1.0),
      ]),
    ],
    [],
    1000.0,
    stuck_window_sec=50.0,
  )
  let result = @griddiagnose.arbitrate_causes(
    None,
    None,
    phase,
    @griddiagnose.diagnose_power_quality([]),
    telemetry,
    [phase_reading],
  )
  assert_eq(result.primary_class.to_string(), "undetermined")
  assert_true(result.undetermined_reasons.length() > 0)
  assert_true(result.contributions.length() > 0)
  assert_true(result.decision_margin == 0.0)
}

///|
test "phase-current evidence prevents sustained-voltage ambiguity" {
  let readings = [
    @griddiagnose.PhaseReading::new(
      "M1",
      520.0,
      230.0,
      230.0,
      0.0,
      a_current=8.0,
      b_current=8.0,
      c_current=0.0,
    ),
  ]
  let voltage_series = [
    @griddiagnose.VoltageSeries::new("M1", 230.0, [
      @griddiagnose.VoltagePoint::new(500.0, 230.0),
      @griddiagnose.VoltagePoint::new(505.0, 0.0),
      @griddiagnose.VoltagePoint::new(510.0, 0.0),
      @griddiagnose.VoltagePoint::new(515.0, 0.0),
      @griddiagnose.VoltagePoint::new(520.0, 0.0),
    ]),
  ]
  let result = @griddiagnose.arbitrate_causes(
    None,
    None,
    @griddiagnose.diagnose_phase(readings),
    @griddiagnose.diagnose_power_quality(voltage_series),
    @griddiagnose.diagnose_telemetry([], [], 520.0),
    readings,
    voltage_series~,
  )
  assert_eq(result.primary_class.to_string(), "supply_fault")
  assert_true(
    result.independent_evidence_sources.contains("phase_current_consistency"),
  )
  assert_eq(result.undetermined_reasons.length(), 0)
}

///|
test "combined report exposes all three root-cause classes" {
  let source =
    #|{
    #|  "schema": "griddiagnose.input.v1",
    #|  "analysis_time": 500,
    #|  "network": {
    #|    "root":"T1",
    #|    "nodes":[
    #|      {"id":"T1","kind":"source"},
    #|      {"id":"J1","kind":"junction"},
    #|      {"id":"M1","kind":"meter"},
    #|      {"id":"M2","kind":"meter"}
    #|    ],
    #|    "edges":[
    #|      {"id":"E0","from":"T1","to":"J1","section":"feeder"},
    #|      {"id":"E1","from":"J1","to":"M1","section":"service M1"},
    #|      {"id":"E2","from":"J1","to":"M2","section":"service M2"}
    #|    ]
    #|  },
    #|  "unknown_topology_edge_ids":["X-NEW"],
    #|  "observations":[
    #|    {"node_id":"M1","state":"outage","confidence":0.99},
    #|    {"node_id":"M2","state":"energized","confidence":0.99}
    #|  ],
    #|  "phase_readings":[
    #|    {"node_id":"M1","timestamp":499,"a_voltage":230,"b_voltage":230,"c_voltage":0}
    #|  ],
    #|  "telemetry_series":[
    #|    {"node_id":"M2","samples":[
    #|      {"timestamp":0,"value":1.0},
    #|      {"timestamp":100,"value":1.0}
    #|    ]}
    #|  ],
    #|  "topology_links":[
    #|    {"node_id":"M2","declared_parent":"J1","observed_parent":"T1"}
    #|  ]
    #|}
  let report = @griddiagnose.run_diagnostic(
    @griddiagnose.parse_diagnostic_input(source),
  )
  assert_eq(report.arbitration.primary_class.to_string(), "supply_fault")
  assert_eq(report.arbitration.causes.length(), 3)
}

///|
test "phase current and spatial evidence distinguish supply from sensor fault" {
  let real_phase = @griddiagnose.arbitrate_causes(
    None,
    None,
    @griddiagnose.diagnose_phase([
      @griddiagnose.PhaseReading::new(
        "M1",
        100.0,
        230.0,
        229.0,
        0.0,
        a_current=4.8,
        b_current=4.7,
        c_current=0.0,
      ),
      @griddiagnose.PhaseReading::new(
        "M2",
        100.0,
        229.0,
        230.0,
        0.0,
        a_current=4.9,
        b_current=4.8,
        c_current=0.0,
      ),
    ]),
    @griddiagnose.diagnose_power_quality([]),
    @griddiagnose.diagnose_telemetry([], [], 100.0),
    [
      @griddiagnose.PhaseReading::new(
        "M1",
        100.0,
        230.0,
        229.0,
        0.0,
        a_current=4.8,
        b_current=4.7,
        c_current=0.0,
      ),
      @griddiagnose.PhaseReading::new(
        "M2",
        100.0,
        229.0,
        230.0,
        0.0,
        a_current=4.9,
        b_current=4.8,
        c_current=0.0,
      ),
    ],
  )
  assert_eq(real_phase.primary_class.to_string(), "supply_fault")
  assert_true(
    real_phase.independent_evidence_sources.contains(
      "phase_current_consistency",
    ),
  )

  let sensor_phase = @griddiagnose.PhaseReading::new(
    "M1",
    100.0,
    230.0,
    229.0,
    0.0,
    a_current=4.8,
    b_current=4.7,
    c_current=4.8,
  )
  let sensor = @griddiagnose.arbitrate_causes(
    None,
    None,
    @griddiagnose.diagnose_phase([sensor_phase]),
    @griddiagnose.diagnose_power_quality([]),
    @griddiagnose.diagnose_telemetry(
      [
        @griddiagnose.TelemetrySeries::new("M1", [
          @griddiagnose.TelemetryPoint::new(0.0, 0.0),
          @griddiagnose.TelemetryPoint::new(100.0, 0.0),
        ]),
      ],
      [],
      1000.0,
      stuck_window_sec=50.0,
    ),
    [sensor_phase],
  )
  assert_eq(sensor.primary_class.to_string(), "measurement_issue")
  assert_true(
    sensor.independent_evidence_sources.contains("phase_current_contradiction"),
  )
}

///|
test "single zero phase without independent evidence is undetermined" {
  let reading = @griddiagnose.PhaseReading::new("M1", 100.0, 230.0, 229.0, 0.0)
  let result = @griddiagnose.arbitrate_causes(
    None,
    None,
    @griddiagnose.diagnose_phase([reading]),
    @griddiagnose.diagnose_power_quality([]),
    @griddiagnose.diagnose_telemetry(
      [
        @griddiagnose.TelemetrySeries::new("M1", [
          @griddiagnose.TelemetryPoint::new(0.0, 0.0),
          @griddiagnose.TelemetryPoint::new(100.0, 0.0),
        ]),
      ],
      [],
      1000.0,
      stuck_window_sec=50.0,
    ),
    [reading],
  )
  assert_eq(result.primary_class.to_string(), "undetermined")
  assert_true(result.undetermined_reasons.length() > 0)
}

///|
test "sustained undervoltage and frozen voltage values remain distinguishable" {
  let varying_series = [
    @griddiagnose.VoltageSeries::new("M1", 230.0, [
      @griddiagnose.VoltagePoint::new(0.0, 176.0),
      @griddiagnose.VoltagePoint::new(1.0, 174.0),
      @griddiagnose.VoltagePoint::new(2.0, 178.0),
    ]),
    @griddiagnose.VoltageSeries::new("M2", 230.0, [
      @griddiagnose.VoltagePoint::new(0.0, 179.0),
      @griddiagnose.VoltagePoint::new(1.0, 177.0),
      @griddiagnose.VoltagePoint::new(2.0, 181.0),
    ]),
  ]
  let varying = @griddiagnose.diagnose_power_quality(varying_series)
  let supply = @griddiagnose.arbitrate_causes(
    None,
    None,
    @griddiagnose.diagnose_phase([]),
    varying,
    @griddiagnose.diagnose_telemetry([], [], 3.0),
    [],
    voltage_series=varying_series,
  )
  assert_eq(supply.primary_class.to_string(), "supply_fault")

  let sensor_series = [
    @griddiagnose.VoltageSeries::new(
      "M1",
      230.0,
      [
        @griddiagnose.VoltagePoint::new(0.0, 180.0),
        @griddiagnose.VoltagePoint::new(1.0, 180.0),
        @griddiagnose.VoltagePoint::new(2.0, 180.0),
      ],
      source_id="suspect",
    ),
    @griddiagnose.VoltageSeries::new(
      "M1",
      230.0,
      [
        @griddiagnose.VoltagePoint::new(0.0, 230.0),
        @griddiagnose.VoltagePoint::new(1.0, 229.0),
        @griddiagnose.VoltagePoint::new(2.0, 230.0),
      ],
      source_id="reference",
    ),
  ]
  let flat = @griddiagnose.diagnose_power_quality(sensor_series)
  let sensor = @griddiagnose.arbitrate_causes(
    None,
    None,
    @griddiagnose.diagnose_phase([]),
    flat,
    @griddiagnose.diagnose_telemetry(
      [
        @griddiagnose.TelemetrySeries::new("M1", [
          @griddiagnose.TelemetryPoint::new(0.0, 180.0),
          @griddiagnose.TelemetryPoint::new(1.0, 180.0),
        ]),
      ],
      [],
      10.0,
      stuck_window_sec=0.5,
    ),
    [],
    voltage_series=sensor_series,
  )
  assert_eq(sensor.primary_class.to_string(), "measurement_issue")

  let ambiguous_series = [
    @griddiagnose.VoltageSeries::new("M1", 230.0, [
      @griddiagnose.VoltagePoint::new(0.0, 180.0),
      @griddiagnose.VoltagePoint::new(1.0, 180.0),
      @griddiagnose.VoltagePoint::new(2.0, 180.0),
    ]),
  ]
  let ambiguous = @griddiagnose.arbitrate_causes(
    None,
    None,
    @griddiagnose.diagnose_phase([]),
    @griddiagnose.diagnose_power_quality(ambiguous_series),
    @griddiagnose.diagnose_telemetry([], [], 3.0),
    [],
    voltage_series=ambiguous_series,
  )
  assert_eq(ambiguous.primary_class.to_string(), "undetermined")
}

///|
test "model inapplicability is distinct from topology registration error" {
  let meshed = @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new("T", @griddiagnose.NodeKind::Source),
      @griddiagnose.Node::new("A", @griddiagnose.NodeKind::Junction),
      @griddiagnose.Node::new("B", @griddiagnose.NodeKind::Junction),
      @griddiagnose.Node::new("M1", @griddiagnose.NodeKind::Meter),
    ],
    [
      @griddiagnose.Edge::new("E0", "T", "A"),
      @griddiagnose.Edge::new("E1", "A", "B"),
      @griddiagnose.Edge::new("E2", "B", "A"),
      @griddiagnose.Edge::new("E3", "B", "M1"),
    ],
  )
  let topology = @griddiagnose.assess_topology(meshed)
  let inapplicable = @griddiagnose.arbitrate_causes(
    Some(topology),
    None,
    @griddiagnose.diagnose_phase([]),
    @griddiagnose.diagnose_power_quality([]),
    @griddiagnose.diagnose_telemetry([], [], 100.0),
    [],
  )
  assert_eq(inapplicable.primary_class.to_string(), "model_inapplicable")

  let radial = @griddiagnose.assess_topology(
    @griddiagnose.Network::new(
      "T",
      [
        @griddiagnose.Node::new("T", @griddiagnose.NodeKind::Source),
        @griddiagnose.Node::new("J1", @griddiagnose.NodeKind::Junction),
        @griddiagnose.Node::new("M1", @griddiagnose.NodeKind::Meter),
      ],
      [
        @griddiagnose.Edge::new("E0", "T", "J1"),
        @griddiagnose.Edge::new("E1", "J1", "M1"),
      ],
    ),
  )
  let registration = @griddiagnose.arbitrate_causes(
    Some(radial),
    None,
    @griddiagnose.diagnose_phase([]),
    @griddiagnose.diagnose_power_quality([]),
    @griddiagnose.diagnose_telemetry(
      [],
      [@griddiagnose.TopologyLinkObservation::new("M1", "J1", "T")],
      100.0,
    ),
    [],
  )
  assert_eq(registration.primary_class.to_string(), "topology_issue")
}
