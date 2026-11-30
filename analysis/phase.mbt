///|
pub(all) struct PhaseReading {
  node_id : String
  source_id : String
  asset_id : String
  timestamp : Double
  a_voltage : Double
  b_voltage : Double
  c_voltage : Double
  a_current : Double
  b_current : Double
  c_current : Double
}

///|
pub fn PhaseReading::new(
  node_id : String,
  timestamp : Double,
  a_voltage : Double,
  b_voltage : Double,
  c_voltage : Double,
  source_id? : String,
  asset_id? : String,
  a_current? : Double,
  b_current? : Double,
  c_current? : Double,
) -> PhaseReading {
  let source_id = match source_id {
    Some(value) if value != "" => value
    _ => node_id
  }
  let asset_id = match asset_id {
    Some(value) if value != "" => value
    _ => node_id
  }
  let a_current = match a_current {
    Some(value) => value
    None => -1.0
  }
  let b_current = match b_current {
    Some(value) => value
    None => -1.0
  }
  let c_current = match c_current {
    Some(value) => value
    None => -1.0
  }
  {
    node_id,
    source_id,
    asset_id,
    timestamp,
    a_voltage,
    b_voltage,
    c_voltage,
    a_current,
    b_current,
    c_current,
  }
}

///|
pub(all) struct PhaseFinding {
  node_id : String
  kind : FindingKind
  severity : Severity
  metric : Double
  affected_phases : Array[String]
  summary : String
  scope : EvidenceScope
}

///|
pub(all) struct PhaseReport {
  findings : Array[PhaseFinding]
  warnings : Array[String]
}

///|
fn phase_voltage(value : Double, nominal : Double, ratio : Double) -> Bool {
  value >= ratio * nominal
}

///|
fn phase_channel_ids(
  source_id : String,
  phases : Array[String],
) -> Array[String] {
  phases.map(fn(phase) { source_id + ":voltage:" + phase })
}

///|
fn phase_unbalance(values : Array[Double]) -> Double {
  if values.length() == 0 {
    return 0.0
  }
  let mut minimum = values[0]
  let mut maximum = values[0]
  let mut sum = 0.0
  for value in values {
    if value < minimum {
      minimum = value
    }
    if value > maximum {
      maximum = value
    }
    sum += value
  }
  let mean = sum / values.length().to_double()
  if mean <= 0.0 {
    0.0
  } else {
    100.0 * (maximum - minimum) / mean
  }
}

///|
fn latest_phase_readings(readings : Array[PhaseReading]) -> Array[PhaseReading] {
  let latest : Map[String, PhaseReading] = Map([])
  for reading in readings {
    let replace = match latest.get(reading.node_id) {
      None => true
      Some(previous) => reading.timestamp >= previous.timestamp
    }
    if replace {
      latest.set(reading.node_id, reading)
    }
  }
  let result : Array[PhaseReading] = []
  for _, reading in latest {
    result.push(reading)
  }
  result.sort_by(fn(left, right) { left.node_id.compare(right.node_id) })
  result
}

///|
/// Diagnose phase loss, unbalance, and instantaneous undervoltage/overvoltage.
/// Sustained voltage events belong to `diagnose_power_quality`.
pub fn diagnose_phase(
  readings : Array[PhaseReading],
  nominal_voltage? : Double,
  profile? : DiagnosticProfile,
  control? : DiagnosticControl,
  on_item? : (DiagnosticItemProgress) -> Unit,
) -> PhaseReport {
  let control = match control {
    Some(value) => value
    None => DiagnosticControl::new()
  }
  let on_item = match on_item {
    Some(value) => value
    None => fn(_progress) { () }
  }
  let profile = match profile {
    Some(value) => value
    None => DiagnosticProfile::default()
  }
  let nominal = match nominal_voltage {
    Some(value) if value > 0.0 => value
    _ => 230.0
  }
  let findings : Array[PhaseFinding] = []
  let warnings : Array[String] = []
  let normalized = latest_phase_readings(readings)
  for index in 0..<normalized.length() {
    let reading = normalized[index]
    match
      item_checkpoint(control, on_item, {
        phase: "phase",
        current_object_id: reading.node_id,
        processed_items: index,
        total_items: normalized.length(),
      }) {
      Ok(_) => ()
      Err(_) => return { findings, warnings, }
    }
    let active : Array[String] = []
    let values : Array[Double] = []
    if phase_voltage(reading.a_voltage, nominal, profile.phase_present_ratio) {
      active.push("A")
      values.push(reading.a_voltage)
    }
    if phase_voltage(reading.b_voltage, nominal, profile.phase_present_ratio) {
      active.push("B")
      values.push(reading.b_voltage)
    }
    if phase_voltage(reading.c_voltage, nominal, profile.phase_present_ratio) {
      active.push("C")
      values.push(reading.c_voltage)
    }
    if active.length() < 3 {
      let missing : Array[String] = []
      if !phase_voltage(reading.a_voltage, nominal, profile.phase_present_ratio) {
        missing.push("A")
      }
      if !phase_voltage(reading.b_voltage, nominal, profile.phase_present_ratio) {
        missing.push("B")
      }
      if !phase_voltage(reading.c_voltage, nominal, profile.phase_present_ratio) {
        missing.push("C")
      }
      findings.push({
        node_id: reading.node_id,
        kind: FindingKind::PhaseLoss,
        severity: Severity::Critical,
        metric: active.length().to_double(),
        affected_phases: missing,
        summary: "one or more phase voltages are missing",
        scope: EvidenceScope::new(
          reading.source_id,
          reading.timestamp,
          reading.timestamp,
          channel_ids=phase_channel_ids(reading.source_id, missing),
          affected_asset_ids=[reading.asset_id],
        ),
      })
    } else {
      let unbalance = phase_unbalance(values)
      if unbalance > profile.unbalance_critical_percent {
        findings.push({
          node_id: reading.node_id,
          kind: FindingKind::VoltageUnbalance,
          severity: Severity::Critical,
          metric: unbalance,
          affected_phases: ["A", "B", "C"],
          summary: "three-phase voltage unbalance exceeds 10%",
          scope: EvidenceScope::new(
            reading.source_id,
            reading.timestamp,
            reading.timestamp,
            channel_ids=phase_channel_ids(reading.source_id, ["A", "B", "C"]),
            affected_asset_ids=[reading.asset_id],
          ),
        })
      } else if unbalance > profile.unbalance_warning_percent {
        findings.push({
          node_id: reading.node_id,
          kind: FindingKind::VoltageUnbalance,
          severity: Severity::Warning,
          metric: unbalance,
          affected_phases: ["A", "B", "C"],
          summary: "three-phase voltage unbalance exceeds 5%",
          scope: EvidenceScope::new(
            reading.source_id,
            reading.timestamp,
            reading.timestamp,
            channel_ids=phase_channel_ids(reading.source_id, ["A", "B", "C"]),
            affected_asset_ids=[reading.asset_id],
          ),
        })
      }
      let minimum = match values.get(0) {
        Some(value) => value
        None => nominal
      }
      let maximum = match values.get(0) {
        Some(value) => value
        None => nominal
      }
      let mut min_value = minimum
      let mut max_value = maximum
      for value in values {
        if value < min_value {
          min_value = value
        }
        if value > max_value {
          max_value = value
        }
      }
      if min_value < profile.undervoltage_ratio * nominal {
        findings.push({
          node_id: reading.node_id,
          kind: FindingKind::Undervoltage,
          severity: Severity::Warning,
          metric: 100.0 * (1.0 - min_value / nominal),
          affected_phases: ["A", "B", "C"],
          summary: "latest phase snapshot is below 90% nominal voltage",
          scope: EvidenceScope::new(
            reading.source_id,
            reading.timestamp,
            reading.timestamp,
            channel_ids=phase_channel_ids(reading.source_id, ["A", "B", "C"]),
            affected_asset_ids=[reading.asset_id],
          ),
        })
      }
      if max_value > profile.overvoltage_ratio * nominal {
        findings.push({
          node_id: reading.node_id,
          kind: FindingKind::Overvoltage,
          severity: Severity::Warning,
          metric: 100.0 * (max_value / nominal - 1.0),
          affected_phases: ["A", "B", "C"],
          summary: "latest phase snapshot is above 110% nominal voltage",
          scope: EvidenceScope::new(
            reading.source_id,
            reading.timestamp,
            reading.timestamp,
            channel_ids=phase_channel_ids(reading.source_id, ["A", "B", "C"]),
            affected_asset_ids=[reading.asset_id],
          ),
        })
      }
    }
  }
  if readings.length() == 0 {
    warnings.push("no phase readings were supplied")
  }
  { findings, warnings, }
}
