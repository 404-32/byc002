///|
pub(all) struct TelemetryPoint {
  timestamp : Double
  value : Double
}

///|
pub fn TelemetryPoint::new(
  timestamp : Double,
  value : Double,
) -> TelemetryPoint {
  { timestamp, value, }
}

///|
pub(all) struct TelemetrySeries {
  node_id : String
  source_id : String
  channel_id : String
  asset_id : String
  samples : Array[TelemetryPoint]
}

///|
pub fn TelemetrySeries::new(
  node_id : String,
  samples : Array[TelemetryPoint],
  source_id? : String,
  channel_id? : String,
  asset_id? : String,
) -> TelemetrySeries {
  {
    node_id,
    source_id: match source_id {
      Some(value) if value != "" => value
      _ => node_id
    },
    channel_id: match channel_id {
      Some(value) if value != "" => value
      _ => "telemetry:value"
    },
    asset_id: match asset_id {
      Some(value) if value != "" => value
      _ => node_id
    },
    samples,
  }
}

///|
pub(all) struct TopologyLinkObservation {
  node_id : String
  declared_parent_id : String
  observed_parent_id : String
}

///|
pub fn TopologyLinkObservation::new(
  node_id : String,
  declared_parent_id : String,
  observed_parent_id : String,
) -> TopologyLinkObservation {
  { node_id, declared_parent_id, observed_parent_id, }
}

///|
pub(all) struct TelemetryFinding {
  node_id : String
  kind : FindingKind
  severity : Severity
  summary : String
  metric : Double
  scope : EvidenceScope
}

///|
pub(all) struct TelemetryReport {
  findings : Array[TelemetryFinding]
  warnings : Array[String]
}

///|
fn sorted_telemetry_points(
  samples : Array[TelemetryPoint],
) -> Array[TelemetryPoint] {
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
/// Diagnose stale series, delayed timestamps, duplicate samples, frozen values,
/// and declared-vs-observed topology mismatches.
pub fn diagnose_telemetry(
  series : Array[TelemetrySeries],
  links : Array[TopologyLinkObservation],
  analysis_time : Double,
  stale_after_sec? : Double,
  stuck_window_sec? : Double,
  constant_tolerance? : Double,
  profile? : DiagnosticProfile,
  control? : DiagnosticControl,
  on_item? : (DiagnosticItemProgress) -> Unit,
) -> TelemetryReport {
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
  let stale_after = match stale_after_sec {
    Some(value) if value > 0.0 => value
    _ => profile.stale_after_sec
  }
  let stuck_window = match stuck_window_sec {
    Some(value) if value > 0.0 => value
    _ => profile.stuck_window_sec
  }
  let tolerance = match constant_tolerance {
    Some(value) if value >= 0.0 => value
    _ => 1.0e-9
  }
  let findings : Array[TelemetryFinding] = []
  let warnings : Array[String] = []
  let total_samples = series.fold(init=0, fn(total, item) {
    total + item.samples.length()
  })
  let total_items = total_samples + links.length()
  let mut processed_samples = 0
  for item in series {
    match
      item_checkpoint(control, on_item, {
        phase: "telemetry",
        current_object_id: item.source_id,
        processed_items: processed_samples,
        total_items,
      }) {
      Ok(_) => ()
      Err(_) => return { findings, warnings, }
    }
    if item.samples.length() == 0 {
      findings.push({
        node_id: item.node_id,
        kind: FindingKind::MissingSeries,
        severity: Severity::Warning,
        summary: "no telemetry samples are available",
        metric: 0.0,
        scope: EvidenceScope::new(
          item.source_id,
          analysis_time,
          analysis_time,
          channel_ids=[item.channel_id],
          affected_asset_ids=[item.asset_id],
        ),
      })
      continue
    }
    let mut clock_issues = 0
    for index in 1..<item.samples.length() {
      match
        item_checkpoint(control, on_item, {
          phase: "telemetry",
          current_object_id: item.source_id,
          processed_items: processed_samples + index,
          total_items,
        }) {
        Ok(_) => ()
        Err(_) => return { findings, warnings, }
      }
      if item.samples[index].timestamp <= item.samples[index - 1].timestamp {
        clock_issues += 1
      }
    }
    if clock_issues > 0 {
      findings.push({
        node_id: item.node_id,
        kind: FindingKind::ClockAnomaly,
        severity: Severity::Warning,
        summary: "timestamps are duplicated or not strictly increasing",
        metric: clock_issues.to_double(),
        scope: EvidenceScope::new(
          item.source_id,
          item.samples[0].timestamp,
          item.samples[item.samples.length() - 1].timestamp,
          channel_ids=[item.channel_id],
          affected_asset_ids=[item.asset_id],
        ),
      })
    }
    let points = sorted_telemetry_points(item.samples)
    let latest = points[points.length() - 1]
    let age = analysis_time - latest.timestamp
    if age > stale_after {
      findings.push({
        node_id: item.node_id,
        kind: FindingKind::StaleSeries,
        severity: if age > 2.0 * stale_after {
          Severity::Critical
        } else {
          Severity::Warning
        },
        summary: "latest telemetry sample is older than the stale threshold",
        metric: age,
        scope: EvidenceScope::new(
          item.source_id,
          latest.timestamp,
          analysis_time,
          channel_ids=[item.channel_id],
          affected_asset_ids=[item.asset_id],
        ),
      })
    }
    let mut run_start = points[0].timestamp
    let mut run_end = points[0].timestamp
    let mut run_value = points[0].value
    let mut stuck_found = false
    for index in 1..<points.length() {
      match
        item_checkpoint(control, on_item, {
          phase: "telemetry",
          current_object_id: item.source_id,
          processed_items: processed_samples + index,
          total_items,
        }) {
        Ok(_) => ()
        Err(_) => return { findings, warnings, }
      }
      let point = points[index]
      if (point.value - run_value).abs() <= tolerance {
        run_end = point.timestamp
        if run_end - run_start >= stuck_window {
          stuck_found = true
        }
      } else {
        run_start = point.timestamp
        run_end = point.timestamp
        run_value = point.value
      }
    }
    if stuck_found {
      findings.push({
        node_id: item.node_id,
        kind: FindingKind::ConstantSeries,
        severity: Severity::Warning,
        summary: "telemetry value is constant; this alone does not prove sensor failure",
        metric: run_end - run_start,
        scope: EvidenceScope::new(
          item.source_id,
          run_start,
          run_end,
          channel_ids=[item.channel_id],
          affected_asset_ids=[item.asset_id],
        ),
      })
    }
    processed_samples += points.length()
  }
  for link_index in 0..<links.length() {
    let link = links[link_index]
    match
      item_checkpoint(control, on_item, {
        phase: "telemetry",
        current_object_id: link.node_id,
        processed_items: total_samples + link_index,
        total_items,
      }) {
      Ok(_) => ()
      Err(_) => return { findings, warnings, }
    }
    if link.declared_parent_id != link.observed_parent_id {
      findings.push({
        node_id: link.node_id,
        kind: FindingKind::TopologyMismatch,
        severity: Severity::Critical,
        summary: "observed upstream relation differs from the registered topology",
        metric: 1.0,
        scope: EvidenceScope::new(
          link.node_id,
          analysis_time,
          analysis_time,
          affected_asset_ids=[link.node_id],
          topology_assumption_ids=[
            "topology:" + link.node_id + ":declared_parent",
          ],
        ),
      })
    }
  }
  if series.length() == 0 && links.length() == 0 {
    warnings.push("no telemetry or topology-relation evidence was supplied")
  }
  { findings, warnings, }
}
