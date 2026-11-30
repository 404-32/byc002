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
  let control = match control {
    Some(value) => value
    None => DiagnosticControl::new()
  }
  match cancellation_checkpoint(control, "input") {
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
  match cancellation_checkpoint(control, "topology") {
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
            )
          SetCover =>
            infer_multiple_faults_set_cover(
              network,
              input.outage_observations,
              input.analysis_time,
              max_faults=10,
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
  match cancellation_checkpoint(control, "outage") {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let phase = diagnose_phase(input.phase_readings, profile~)
  match cancellation_checkpoint(control, "phase") {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let power_quality = diagnose_power_quality(input.voltage_series, profile~)
  match cancellation_checkpoint(control, "power_quality") {
    Err(error) => return Err(error)
    Ok(_) => ()
  }
  let telemetry = diagnose_telemetry(
    input.telemetry_series,
    input.topology_links,
    input.analysis_time,
    profile~,
  )
  match cancellation_checkpoint(control, "telemetry") {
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
  match cancellation_checkpoint(control, "arbitration") {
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
  let input_sha256 = sha256_hex(diagnostic_input_fingerprint_text(input))
  let config_text = "contract=griddiagnose.diagnosis.v1;" +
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
      contract_version: "griddiagnose.diagnosis.v1",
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
