///|
pub(all) struct VoltagePoint {
  timestamp : Double
  voltage : Double
}

///|
pub fn VoltagePoint::new(timestamp : Double, voltage : Double) -> VoltagePoint {
  { timestamp, voltage, }
}

///|
pub(all) struct VoltageSeries {
  node_id : String
  source_id : String
  phase : String
  nominal_voltage : Double
  samples : Array[VoltagePoint]
}

///|
pub fn VoltageSeries::new(
  node_id : String,
  nominal_voltage : Double,
  samples : Array[VoltagePoint],
  source_id? : String,
  phase? : String,
) -> VoltageSeries {
  let source_id = match source_id {
    Some(value) if value != "" => value
    _ => node_id + ":default"
  }
  let phase = match phase {
    Some(value) if value != "" => value
    _ => "A"
  }
  { node_id, source_id, phase, nominal_voltage, samples, }
}

///|
pub(all) struct PowerQualityEvent {
  node_id : String
  source_id : String
  phase : String
  kind : FindingKind
  severity : Severity
  start_time : Double
  end_time : Double
  duration_sec : Double
  extreme_voltage : Double
  deviation_percent : Double
  minimum_voltage : Double
  maximum_voltage : Double
  variation_percent : Double
  scope : EvidenceScope
}

///|
pub(all) struct PowerQualityReport {
  events : Array[PowerQualityEvent]
  warnings : Array[String]
}

///|
fn sorted_voltage_points(samples : Array[VoltagePoint]) -> Array[VoltagePoint] {
  let points = samples.copy()
  points.sort_by(fn(left, right) {
    if left.timestamp < right.timestamp {
      -1
    } else if left.timestamp > right.timestamp {
      1
    } else {
      0
    }
  })
  points
}

///|
/// Detect persistent voltage-sag and voltage-swell intervals.
pub fn diagnose_power_quality(
  series : Array[VoltageSeries],
  minimum_duration_sec? : Double,
  profile? : DiagnosticProfile,
  control? : DiagnosticControl,
  on_item? : (DiagnosticItemProgress) -> Unit,
) -> PowerQualityReport {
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
  let minimum_duration = match minimum_duration_sec {
    Some(value) if value > 0.0 => value
    _ => profile.minimum_event_duration_sec
  }
  let events : Array[PowerQualityEvent] = []
  let warnings : Array[String] = []
  let total_samples = series.fold(init=0, fn(total, item) {
    total + item.samples.length()
  })
  let mut processed_samples = 0
  for item in series {
    match
      item_checkpoint(control, on_item, {
        phase: "power_quality",
        current_object_id: item.source_id,
        processed_items: processed_samples,
        total_items: total_samples,
      }) {
      Ok(_) => ()
      Err(_) => return { events, warnings, }
    }
    let points = sorted_voltage_points(item.samples)
    if points.length() < 2 {
      warnings.push(
        "node '" + item.node_id + "' has fewer than two voltage samples",
      )
      continue
    }
    let nominal = if item.nominal_voltage > 0.0 {
      item.nominal_voltage
    } else {
      230.0
    }
    let intervals : Array[Double] = []
    for index in 1..<points.length() {
      intervals.push(points[index].timestamp - points[index - 1].timestamp)
    }
    intervals.sort()
    let sample_period = intervals[intervals.length() / 2]
    let mut index = 0
    while index < points.length() {
      match
        item_checkpoint(control, on_item, {
          phase: "power_quality",
          current_object_id: item.source_id,
          processed_items: processed_samples + index,
          total_items: total_samples,
        }) {
        Ok(_) => ()
        Err(_) => return { events, warnings, }
      }
      let point = points[index]
      let kind = if point.voltage < profile.sag_ratio * nominal {
        Some(FindingKind::VoltageSag)
      } else if point.voltage > profile.swell_ratio * nominal {
        Some(FindingKind::VoltageSwell)
      } else {
        None
      }
      let kind = match kind {
        Some(value) => value
        None => {
          index += 1
          continue
        }
      }
      let start = point.timestamp
      let mut end = point.timestamp
      let mut extreme = point.voltage
      let mut event_min = point.voltage
      let mut event_max = point.voltage
      let mut next = index + 1
      while next < points.length() {
        let next_point = points[next]
        let same_kind = if kind is FindingKind::VoltageSag {
          next_point.voltage < profile.sag_ratio * nominal
        } else {
          next_point.voltage > profile.swell_ratio * nominal
        }
        if !same_kind || next_point.timestamp - end > 2.5 * sample_period {
          break
        }
        end = next_point.timestamp
        if next_point.voltage < event_min {
          event_min = next_point.voltage
        }
        if next_point.voltage > event_max {
          event_max = next_point.voltage
        }
        if kind is FindingKind::VoltageSag && next_point.voltage < extreme {
          extreme = next_point.voltage
        }
        if kind is FindingKind::VoltageSwell && next_point.voltage > extreme {
          extreme = next_point.voltage
        }
        next += 1
      }
      let duration = end - start + sample_period
      if duration + 1.0e-9 >= minimum_duration {
        let deviation = if kind is FindingKind::VoltageSag {
          100.0 * (1.0 - extreme / nominal)
        } else {
          100.0 * (extreme / nominal - 1.0)
        }
        let severity = if duration >= 1.0 || deviation >= 20.0 {
          Severity::Critical
        } else {
          Severity::Warning
        }
        events.push({
          node_id: item.node_id,
          source_id: item.source_id,
          phase: item.phase,
          kind,
          severity,
          start_time: start,
          end_time: end,
          duration_sec: duration,
          extreme_voltage: extreme,
          deviation_percent: deviation,
          minimum_voltage: event_min,
          maximum_voltage: event_max,
          variation_percent: 100.0 * (event_max - event_min) / nominal,
          scope: EvidenceScope::new(
            item.source_id,
            start,
            end,
            channel_ids=[item.source_id + ":voltage:" + item.phase],
            affected_asset_ids=[item.node_id],
          ),
        })
      }
      index = next
    }
    processed_samples += points.length()
  }
  if series.length() == 0 {
    warnings.push("no voltage series were supplied")
  }
  { events, warnings, }
}
