///|
pub(all) struct DiagnosticInput {
  analysis_time : Double
  network : Network?
  outage_observations : Array[Observation]
  phase_readings : Array[PhaseReading]
  voltage_series : Array[VoltageSeries]
  telemetry_series : Array[TelemetrySeries]
  topology_links : Array[TopologyLinkObservation]
  unknown_topology_edge_ids : Array[String]
}

///|
pub fn DiagnosticInput::new(
  analysis_time : Double,
  network? : Network,
  outage_observations? : Array[Observation],
  phase_readings? : Array[PhaseReading],
  voltage_series? : Array[VoltageSeries],
  telemetry_series? : Array[TelemetrySeries],
  topology_links? : Array[TopologyLinkObservation],
  unknown_topology_edge_ids? : Array[String],
) -> DiagnosticInput {
  {
    analysis_time,
    network,
    outage_observations: match outage_observations {
      Some(value) => value
      None => []
    },
    phase_readings: match phase_readings {
      Some(value) => value
      None => []
    },
    voltage_series: match voltage_series {
      Some(value) => value
      None => []
    },
    telemetry_series: match telemetry_series {
      Some(value) => value
      None => []
    },
    topology_links: match topology_links {
      Some(value) => value
      None => []
    },
    unknown_topology_edge_ids: match unknown_topology_edge_ids {
      Some(value) => value
      None => []
    },
  }
}

///|
pub(all) struct DiagnosticReport {
  version : String
  analysis_time : Double
  topology : TopologyAssessment?
  outage : MultiFaultReport?
  phase : PhaseReport
  power_quality : PowerQualityReport
  telemetry : TelemetryReport
  arbitration : CausalArbitration
  warnings : Array[String]
  critical_count : Int32
  warning_count : Int32
  provenance : DiagnosticProvenance
  action_plan : DiagnosticActionPlan
}

///|
pub(all) struct DiagnosticProvenance {
  contract_version : String
  input_schema : String
  engine_version : String
  multi_fault_strategy : MultiFaultStrategy
  input_limit_bytes : Int32
  input_sha256 : String
  config_sha256 : String
  profile_version : String
  profile_sha256 : String
  weights_sha256 : String
  trace_id : String
}

///|
fn sha256_hex(value : String) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(value)))
}

///|
fn severity_count_findings(
  findings : Array[PhaseFinding],
  target : Severity,
) -> Int32 {
  let mut count = 0
  for finding in findings {
    if finding.severity == target {
      count += 1
    }
  }
  count
}

///|
fn severity_count_telemetry(
  findings : Array[TelemetryFinding],
  target : Severity,
) -> Int32 {
  let mut count = 0
  for finding in findings {
    if finding.severity == target {
      count += 1
    }
  }
  count
}

///|
fn severity_count_power_quality(
  events : Array[PowerQualityEvent],
  target : Severity,
) -> Int32 {
  let mut count = 0
  for event in events {
    if event.severity == target {
      count += 1
    }
  }
  count
}

///|
/// Run every supplied diagnostic model through one report.
pub fn run_diagnostic_with_control(
  input : DiagnosticInput,
  multi_fault_strategy? : MultiFaultStrategy,
  profile? : DiagnosticProfile,
  weights? : ArbitrationWeights,
  control? : DiagnosticControl,
) -> Result[DiagnosticReport, DiagnosticCancelled] {
  let strategy = match multi_fault_strategy {
    Some(value) => value
    None => Greedy
  }
  let profile = match profile {
    Some(value) => value
    None => DiagnosticProfile::default()
  }
  let weights = match weights {
    Some(value) => value
    None => ArbitrationWeights::default()
  }
  let control = match control {
    Some(value) => value
    None => DiagnosticControl::new()
  }
  run_diagnostic_with_progress(
    input,
    multi_fault_strategy=strategy,
    profile~,
    weights~,
    control~,
    on_progress=fn(_progress) { () },
  )
}

///|
/// Run the engine with both cooperative cancellation and monotonic progress
/// snapshots. Every phase publishes processed object and sample counts before
/// checking cancellation, so a caller can distinguish observed progress from
/// an untouched queued task.
pub fn run_diagnostic_with_progress(
  input : DiagnosticInput,
  multi_fault_strategy? : MultiFaultStrategy,
  profile? : DiagnosticProfile,
  weights? : ArbitrationWeights,
  control? : DiagnosticControl,
  on_progress? : (DiagnosticProgress) -> Unit,
) -> Result[DiagnosticReport, DiagnosticCancelled] {
  let control = match control {
    Some(value) => value
    None => DiagnosticControl::new()
  }
  let on_progress = match on_progress {
    Some(value) => value
    None => fn(_progress) { () }
  }
  let total_nodes = match input.network {
    Some(network) => network.nodes.length()
    None => 0
  }
  let total_observations = input.outage_observations.length()
  let phase_sample_count = input.phase_readings.length()
  let voltage_sample_count = input.voltage_series.fold(init=0, fn(
    accumulator,
    item,
  ) {
    accumulator + item.samples.length()
  })
  let telemetry_sample_count = input.telemetry_series.fold(init=0, fn(
    accumulator,
    item,
  ) {
    accumulator + item.samples.length()
  })
  let total_samples = phase_sample_count +
    voltage_sample_count +
    telemetry_sample_count
  let total_steps = 10
  let input_progress : DiagnosticProgress = {
    phase: "input",
    current_model: "all",
    current_object_id: "",
    completed_steps: 1,
    total_steps,
    processed_nodes: 0,
    total_nodes,
    processed_observations: 0,
    total_observations,
    processed_samples: 0,
    total_samples,
    remaining_steps: total_steps - 1,
  }
  match progress_checkpoint(control, on_progress, input_progress) {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let strategy = match multi_fault_strategy {
    Some(value) => value
    None => Greedy
  }
  let profile = match profile {
    Some(value) => value
    None => DiagnosticProfile::default()
  }
  let weights = match weights {
    Some(value) => value
    None => ArbitrationWeights::default()
  }
  let warnings : Array[String] = []
  let topology = match input.network {
    Some(network) =>
      Some(
        assess_topology(
          network,
          unknown_edge_ids=input.unknown_topology_edge_ids,
        ),
      )
    None => None
  }
  let topology_progress : DiagnosticProgress = {
    phase: "topology",
    current_model: "topology",
    current_object_id: match input.network {
      Some(network) => network.root_id
      None => ""
    },
    completed_steps: 2,
    total_steps,
    processed_nodes: total_nodes,
    total_nodes,
    processed_observations: 0,
    total_observations,
    processed_samples: 0,
    total_samples,
    remaining_steps: total_steps - 2,
  }
  match progress_checkpoint(control, on_progress, topology_progress) {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let outage = match input.network {
    Some(network) if input.outage_observations.length() > 0 => {
      let outcome = Ok(
        match strategy {
          Greedy =>
            infer_multiple_faults(
              network,
              input.outage_observations,
              input.analysis_time,
              max_faults=10,
              control~,
              on_iteration=fn(object_id, processed, _total) {
                on_progress({
                  phase: "outage",
                  current_model: "multi_fault",
                  current_object_id: object_id,
                  completed_steps: 3,
                  total_steps,
                  processed_nodes: total_nodes,
                  total_nodes,
                  processed_observations: processed,
                  total_observations,
                  processed_samples: 0,
                  total_samples,
                  remaining_steps: total_steps - 3,
                })
              },
            )
          SetCover =>
            infer_multiple_faults_set_cover(
              network,
              input.outage_observations,
              input.analysis_time,
              max_faults=10,
              control~,
              on_iteration=fn(object_id, processed, _total) {
                on_progress({
                  phase: "outage",
                  current_model: "set_cover",
                  current_object_id: object_id,
                  completed_steps: 3,
                  total_steps,
                  processed_nodes: total_nodes,
                  total_nodes,
                  processed_observations: processed,
                  total_observations,
                  processed_samples: 0,
                  total_samples,
                  remaining_steps: total_steps - 3,
                })
              },
            )
        },
      ) catch {
        error => Err(error)
      }
      match outcome {
        Ok(value) => Some(value)
        Err(error) => {
          warnings.push("outage diagnosis skipped: " + error.describe())
          None
        }
      }
    }
    _ => None
  }
  let outage_progress : DiagnosticProgress = {
    phase: "outage",
    current_model: "outage",
    current_object_id: match outage {
      Some(report) =>
        match report.faults.get(0) {
          Some(fault) => fault.candidate.edge_id
          None => ""
        }
      None => ""
    },
    completed_steps: 3,
    total_steps,
    processed_nodes: total_nodes,
    total_nodes,
    processed_observations: total_observations,
    total_observations,
    processed_samples: 0,
    total_samples,
    remaining_steps: total_steps - 3,
  }
  match progress_checkpoint(control, on_progress, outage_progress) {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let phase = diagnose_phase(input.phase_readings, profile~, control~, on_item=fn(
    item,
  ) {
    on_progress({
      phase: "phase",
      current_model: "phase_snapshot",
      current_object_id: item.current_object_id,
      completed_steps: 3,
      total_steps,
      processed_nodes: total_nodes,
      total_nodes,
      processed_observations: total_observations,
      total_observations,
      processed_samples: item.processed_items,
      total_samples,
      remaining_steps: total_steps - 3,
    })
  })
  let phase_progress : DiagnosticProgress = {
    phase: "phase",
    current_model: "phase",
    current_object_id: match phase.findings.get(0) {
      Some(finding) => finding.node_id
      None =>
        match input.phase_readings.get(0) {
          Some(reading) => reading.node_id
          None => ""
        }
    },
    completed_steps: 4,
    total_steps,
    processed_nodes: total_nodes,
    total_nodes,
    processed_observations: total_observations,
    total_observations,
    processed_samples: phase_sample_count,
    total_samples,
    remaining_steps: total_steps - 4,
  }
  match progress_checkpoint(control, on_progress, phase_progress) {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let power_quality = diagnose_power_quality(
    input.voltage_series,
    profile~,
    control~,
    on_item=fn(item) {
      on_progress({
        phase: "power_quality",
        current_model: "voltage_series",
        current_object_id: item.current_object_id,
        completed_steps: 4,
        total_steps,
        processed_nodes: total_nodes,
        total_nodes,
        processed_observations: total_observations,
        total_observations,
        processed_samples: phase_sample_count + item.processed_items,
        total_samples,
        remaining_steps: total_steps - 4,
      })
    },
  )
  let power_quality_progress : DiagnosticProgress = {
    phase: "power_quality",
    current_model: "power_quality",
    current_object_id: match power_quality.events.get(0) {
      Some(event) => event.source_id
      None =>
        match input.voltage_series.get(0) {
          Some(series) => series.source_id
          None => ""
        }
    },
    completed_steps: 5,
    total_steps,
    processed_nodes: total_nodes,
    total_nodes,
    processed_observations: total_observations,
    total_observations,
    processed_samples: phase_sample_count + voltage_sample_count,
    total_samples,
    remaining_steps: total_steps - 5,
  }
  match progress_checkpoint(control, on_progress, power_quality_progress) {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let telemetry = diagnose_telemetry(
    input.telemetry_series,
    input.topology_links,
    input.analysis_time,
    profile~,
    control~,
    on_item=fn(item) {
      let telemetry_done = if item.processed_items > telemetry_sample_count {
        telemetry_sample_count
      } else {
        item.processed_items
      }
      on_progress({
        phase: "telemetry",
        current_model: "telemetry_integrity",
        current_object_id: item.current_object_id,
        completed_steps: 5,
        total_steps,
        processed_nodes: total_nodes,
        total_nodes,
        processed_observations: total_observations,
        total_observations,
        processed_samples: phase_sample_count +
        voltage_sample_count +
        telemetry_done,
        total_samples,
        remaining_steps: total_steps - 5,
      })
    },
  )
  let telemetry_progress : DiagnosticProgress = {
    phase: "telemetry",
    current_model: "telemetry",
    current_object_id: match telemetry.findings.get(0) {
      Some(finding) => finding.node_id
      None =>
        match input.telemetry_series.get(0) {
          Some(series) => series.node_id
          None =>
            match input.topology_links.get(0) {
              Some(link) => link.node_id
              None => ""
            }
        }
    },
    completed_steps: 6,
    total_steps,
    processed_nodes: total_nodes,
    total_nodes,
    processed_observations: total_observations,
    total_observations,
    processed_samples: total_samples,
    total_samples,
    remaining_steps: total_steps - 6,
  }
  match progress_checkpoint(control, on_progress, telemetry_progress) {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let arbitration = arbitrate_causes(
    topology,
    outage,
    phase,
    power_quality,
    telemetry,
    input.phase_readings,
    voltage_series=input.voltage_series,
    weights~,
  )
  let arbitration_progress : DiagnosticProgress = {
    phase: "arbitration",
    current_model: "joint_arbitration",
    current_object_id: match arbitration.causes.get(0) {
      Some(cause) =>
        match cause.subject_ids.get(0) {
          Some(subject) => subject
          None => ""
        }
      None => ""
    },
    completed_steps: 7,
    total_steps,
    processed_nodes: total_nodes,
    total_nodes,
    processed_observations: total_observations,
    total_observations,
    processed_samples: total_samples,
    total_samples,
    remaining_steps: total_steps - 7,
  }
  match progress_checkpoint(control, on_progress, arbitration_progress) {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  for warning in phase.warnings {
    warnings.push(warning)
  }
  for warning in power_quality.warnings {
    warnings.push(warning)
  }
  for warning in telemetry.warnings {
    warnings.push(warning)
  }
  let critical_count = severity_count_findings(
      phase.findings,
      Severity::Critical,
    ) +
    severity_count_telemetry(telemetry.findings, Severity::Critical) +
    severity_count_power_quality(power_quality.events, Severity::Critical)
  let warning_count = severity_count_findings(phase.findings, Severity::Warning) +
    severity_count_telemetry(telemetry.findings, Severity::Warning) +
    severity_count_power_quality(power_quality.events, Severity::Warning)
  let critical_count = match outage {
    Some(value) => critical_count + value.faults.length()
    None => critical_count
  }
  let critical_count = match topology {
    Some(value) if value.status == "disconnected" || value.status == "empty" =>
      critical_count + 1
    _ => critical_count
  }
  let warning_count = match topology {
    Some(value) if value.status == "partial" || value.status == "weakly_meshed" =>
      warning_count + 1
    _ => warning_count
  }
  let action_plan = plan_inspection_actions(
    topology,
    outage,
    phase,
    power_quality,
    telemetry,
    input.phase_readings,
    arbitration,
  )
  let action_progress : DiagnosticProgress = {
    phase: "action_plan",
    current_model: "action_optimization",
    current_object_id: match action_plan.actions.get(0) {
      Some(action) =>
        match action.target_ids.get(0) {
          Some(target) => target
          None => ""
        }
      None => ""
    },
    completed_steps: 8,
    total_steps,
    processed_nodes: total_nodes,
    total_nodes,
    processed_observations: total_observations,
    total_observations,
    processed_samples: total_samples,
    total_samples,
    remaining_steps: total_steps - 8,
  }
  match progress_checkpoint(control, on_progress, action_progress) {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let input_sha256 = sha256_hex(diagnostic_input_fingerprint_text(input))
  let config_text = "contract=griddiagnose.diagnosis.v2;" +
    "schema=griddiagnose.input.v1;" +
    "engine=" +
    engine_version +
    ";strategy=" +
    strategy.to_string() +
    ";input_limit=" +
    input_limit_bytes.to_string() +
    ";profile=" +
    profile.fingerprint_text() +
    ";weights=" +
    weights.supply_scale.to_string() +
    "," +
    weights.measurement_scale.to_string() +
    "," +
    weights.topology_scale.to_string() +
    "," +
    weights.model_scale.to_string()
  let config_sha256 = sha256_hex(config_text)
  let profile_sha256 = sha256_hex(profile.fingerprint_text())
  let weights_sha256 = sha256_hex(
    weights.supply_scale.to_string() +
    "," +
    weights.measurement_scale.to_string() +
    "," +
    weights.topology_scale.to_string() +
    "," +
    weights.model_scale.to_string(),
  )
  let provenance_progress : DiagnosticProgress = {
    phase: "provenance",
    current_model: "provenance",
    current_object_id: "gd-" + input_sha256[:16].to_owned(),
    completed_steps: 9,
    total_steps,
    processed_nodes: total_nodes,
    total_nodes,
    processed_observations: total_observations,
    total_observations,
    processed_samples: total_samples,
    total_samples,
    remaining_steps: total_steps - 9,
  }
  match progress_checkpoint(control, on_progress, provenance_progress) {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let completed_progress : DiagnosticProgress = {
    phase: "analysis_complete",
    current_model: "all",
    current_object_id: "",
    completed_steps: 10,
    total_steps,
    processed_nodes: total_nodes,
    total_nodes,
    processed_observations: total_observations,
    total_observations,
    processed_samples: total_samples,
    total_samples,
    remaining_steps: 0,
  }
  match progress_checkpoint(control, on_progress, completed_progress) {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  Ok({
    version: engine_version,
    analysis_time: input.analysis_time,
    topology,
    outage,
    phase,
    power_quality,
    telemetry,
    arbitration,
    warnings,
    critical_count,
    warning_count,
    action_plan,
    provenance: {
      contract_version: "griddiagnose.diagnosis.v2",
      input_schema: "griddiagnose.input.v1",
      engine_version,
      multi_fault_strategy: strategy,
      input_limit_bytes,
      input_sha256,
      config_sha256,
      profile_version: profile.version,
      profile_sha256,
      weights_sha256,
      trace_id: "gd-" + input_sha256[:16].to_owned(),
    },
  })
}

///|
pub fn run_diagnostic(
  input : DiagnosticInput,
  multi_fault_strategy? : MultiFaultStrategy,
  profile? : DiagnosticProfile,
  weights? : ArbitrationWeights,
) -> DiagnosticReport {
  let strategy = match multi_fault_strategy {
    Some(value) => value
    None => Greedy
  }
  let profile = match profile {
    Some(value) => value
    None => DiagnosticProfile::default()
  }
  let weights = match weights {
    Some(value) => value
    None => ArbitrationWeights::default()
  }
  match
    run_diagnostic_with_control(
      input,
      multi_fault_strategy=strategy,
      profile~,
      weights~,
    ) {
    Ok(report) => report
    Err(_) => abort("the default diagnostic control cannot cancel")
  }
}
