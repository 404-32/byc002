///|
/// One bounded, operator-facing evidence-acquisition action.
pub(all) struct InspectionAction {
  rank : Int32
  priority : Int32
  kind : String
  target_ids : Array[String]
  rationale : String
  expected_information_gain : Double
  estimated_minutes : Double
  affected_customer_count : Int32
  decision_value : Double
}

///|
pub(all) struct DiagnosticActionPlan {
  actions : Array[InspectionAction]
  summary : String
}

///|
fn add_action(
  actions : Array[InspectionAction],
  priority : Int32,
  kind : String,
  target_ids : Array[String],
  rationale : String,
  expected_information_gain : Double,
  estimated_minutes : Double,
  affected_customer_count : Int32,
) -> Unit {
  if target_ids.length() == 0 {
    return
  }
  for action in actions {
    if action.kind == kind {
      let same_target = action.target_ids.length() == target_ids.length() &&
        action.target_ids.all(fn(target) { target_ids.contains(target) })
      if same_target {
        return
      }
    }
  }
  actions.push({
    rank: 0,
    priority,
    kind,
    target_ids,
    rationale,
    expected_information_gain,
    estimated_minutes,
    affected_customer_count,
    decision_value: expected_information_gain /
    (if estimated_minutes < 1.0 { 1.0 } else { estimated_minutes }),
  })
}

///|
/// Convert diagnostics into a short list of evidence-acquisition tasks. The
/// score is a deterministic heuristic, not a guarantee of information gain.
pub fn plan_inspection_actions(
  topology : TopologyAssessment?,
  outage : MultiFaultReport?,
  phase : PhaseReport,
  quality : PowerQualityReport,
  telemetry : TelemetryReport,
  phase_readings : Array[PhaseReading],
  arbitration : CausalArbitration,
) -> DiagnosticActionPlan {
  let actions : Array[InspectionAction] = []
  match outage {
    Some(report) => {
      let mut candidate_count = 0
      for hypothesis in report.faults {
        if candidate_count >= 3 {
          break
        }
        add_action(
          actions,
          1,
          "verify_fault_section",
          [hypothesis.candidate.fault_node_id],
          "Verify candidate " +
          hypothesis.candidate.section +
          " affecting " +
          hypothesis.candidate.affected_meter_ids.length().to_string() +
          " meter(s).",
          0.18 + 0.28 * hypothesis.candidate.confidence,
          18.0 +
          3.0 * hypothesis.candidate.affected_meter_ids.length().to_double(),
          hypothesis.candidate.affected_meter_ids.length(),
        )
        candidate_count += 1
      }
      let blind_targets : Array[String] = []
      for hypothesis in report.faults {
        for node_id in hypothesis.candidate.blind_node_ids {
          add_unique(blind_targets, node_id)
        }
      }
      add_action(
        actions,
        2,
        "restore_telemetry",
        blind_targets,
        "Recover missing meter reports to reduce blind evidence in the fault subtree.",
        0.26,
        6.0 + 1.5 * blind_targets.length().to_double(),
        blind_targets.length(),
      )
      if report.residual_outage_meter_ids.length() > 0 {
        add_action(
          actions,
          2,
          "inspect_unexplained_outage",
          report.residual_outage_meter_ids,
          "Residual outages are not explained by accepted fault hypotheses.",
          0.28,
          10.0 + 2.0 * report.residual_outage_meter_ids.length().to_double(),
          report.residual_outage_meter_ids.length(),
        )
      }
      if report.faults.length() > 0 {
        let order : Array[String] = []
        for node_id in blind_targets {
          add_unique(order, node_id)
        }
        for hypothesis in report.faults {
          for meter_id in hypothesis.candidate.affected_meter_ids {
            add_unique(order, meter_id)
          }
        }
        add_action(
          actions,
          2,
          "verify_restoration_sequence",
          order,
          "Verify restored meters in this order, prioritizing blind reports before remaining affected customers.",
          0.22,
          4.0 + 3.0 * order.length().to_double(),
          order.length(),
        )
      }
    }
    None => ()
  }
  let current_targets : Array[String] = []
  for finding in phase.findings {
    for reading in phase_readings {
      if reading.node_id == finding.node_id &&
        (
          reading.a_current < 0.0 ||
          reading.b_current < 0.0 ||
          reading.c_current < 0.0
        ) {
        add_unique(current_targets, finding.node_id)
      }
    }
  }
  add_action(
    actions,
    1,
    "collect_phase_currents",
    current_targets,
    "Phase currents distinguish a supply-side missing phase from a stuck voltage sensor.",
    0.38,
    8.0 + 2.0 * current_targets.length().to_double(),
    current_targets.length(),
  )
  let sensor_targets : Array[String] = []
  let topology_targets : Array[String] = []
  for finding in telemetry.findings {
    match finding.kind {
      FindingKind::ConstantSeries
      | FindingKind::StaleSeries
      | FindingKind::ClockAnomaly
      | FindingKind::MissingSeries =>
        add_unique(sensor_targets, finding.node_id)
      FindingKind::TopologyMismatch =>
        add_unique(topology_targets, finding.node_id)
      _ => ()
    }
  }
  add_action(
    actions,
    2,
    "inspect_sensor",
    sensor_targets,
    "Check sensor power, clock, sampling, and communication before trusting its values.",
    0.24,
    12.0 + 5.0 * sensor_targets.length().to_double(),
    sensor_targets.length(),
  )
  add_action(
    actions,
    1,
    "reconcile_topology",
    topology_targets,
    "Observed parent relationships disagree with the registered network.",
    0.31,
    25.0 + 8.0 * topology_targets.length().to_double(),
    topology_targets.length(),
  )
  match topology {
    Some(value) if value.status == "partial" || value.status == "weakly_meshed" =>
      add_action(
        actions,
        2,
        "complete_topology",
        value.unknown_edge_ids,
        "Resolve unregistered or cyclic topology evidence before radial localization.",
        0.30,
        35.0 + 6.0 * value.unknown_edge_ids.length().to_double(),
        value.unknown_edge_ids.length(),
      )
    _ => ()
  }
  let quality_targets : Array[String] = []
  for event in quality.events {
    add_unique(quality_targets, event.node_id)
  }
  add_action(
    actions,
    3,
    "verify_voltage_event",
    quality_targets,
    "Cross-check the voltage event with a second source or a synchronized trace.",
    0.18,
    10.0 + 4.0 * quality_targets.length().to_double(),
    quality_targets.length(),
  )
  if arbitration.primary_class == CausalClass::Undetermined {
    let targets : Array[String] = []
    for cause in arbitration.causes {
      for subject in cause.subject_ids {
        add_unique(targets, subject)
      }
    }
    add_action(
      actions,
      1,
      "collect_discriminating_evidence",
      targets,
      "Current evidence cannot distinguish the competing physical explanations.",
      0.42,
      12.0 + 4.0 * targets.length().to_double(),
      targets.length(),
    )
  }
  actions.sort_by(fn(left, right) {
    if left.priority != right.priority {
      left.priority.compare(right.priority)
    } else if left.decision_value != right.decision_value {
      right.decision_value.compare(left.decision_value)
    } else {
      left.kind.compare(right.kind)
    }
  })
  let bounded = if actions.length() > 8 {
    actions[:8].to_owned()
  } else {
    actions
  }
  for index in 0..<bounded.length() {
    bounded[index] = {
      rank: index + 1,
      priority: bounded[index].priority,
      kind: bounded[index].kind,
      target_ids: bounded[index].target_ids,
      rationale: bounded[index].rationale,
      expected_information_gain: bounded[index].expected_information_gain,
      estimated_minutes: bounded[index].estimated_minutes,
      affected_customer_count: bounded[index].affected_customer_count,
      decision_value: bounded[index].decision_value,
    }
  }
  let summary = if bounded.length() == 0 {
    "No additional evidence acquisition is required."
  } else {
    "Start with " +
    bounded[0].kind +
    " on " +
    bounded[0].target_ids.join(", ") +
    "."
  }
  { actions: bounded, summary, }
}
