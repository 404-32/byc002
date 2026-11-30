///|
/// One bounded, operator-facing evidence-acquisition action.
pub(all) struct InspectionAction {
  rank : Int32
  priority : Int32
  kind : String
  target_ids : Array[String]
  rationale : String
  expected_information_gain : Double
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
      let section_targets : Array[String] = []
      for hypothesis in report.faults {
        if section_targets.length() >= 3 {
          break
        }
        add_unique(section_targets, hypothesis.candidate.fault_node_id)
      }
      add_action(
        actions, 1, "verify_fault_section", section_targets, "Verify the highest-ranked fault sections before field isolation.",
        0.34,
      )
      let blind_targets : Array[String] = []
      for hypothesis in report.faults {
        for node_id in hypothesis.candidate.blind_node_ids {
          add_unique(blind_targets, node_id)
        }
      }
      add_action(
        actions, 2, "restore_telemetry", blind_targets, "Recover missing meter reports to reduce blind evidence in the fault subtree.",
        0.26,
      )
      if report.residual_outage_meter_ids.length() > 0 {
        add_action(
          actions,
          2,
          "inspect_unexplained_outage",
          report.residual_outage_meter_ids,
          "Residual outages are not explained by accepted fault hypotheses.",
          0.28,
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
    actions, 1, "collect_phase_currents", current_targets, "Phase currents distinguish a supply-side missing phase from a stuck voltage sensor.",
    0.38,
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
    actions, 2, "inspect_sensor", sensor_targets, "Check sensor power, clock, sampling, and communication before trusting its values.",
    0.24,
  )
  add_action(
    actions, 1, "reconcile_topology", topology_targets, "Observed parent relationships disagree with the registered network.",
    0.31,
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
      )
    _ => ()
  }
  let quality_targets : Array[String] = []
  for event in quality.events {
    add_unique(quality_targets, event.node_id)
  }
  add_action(
    actions, 3, "verify_voltage_event", quality_targets, "Cross-check the voltage event with a second source or a synchronized trace.",
    0.18,
  )
  if arbitration.primary_class == CausalClass::Undetermined {
    let targets : Array[String] = []
    for cause in arbitration.causes {
      for subject in cause.subject_ids {
        add_unique(targets, subject)
      }
    }
    add_action(
      actions, 1, "collect_discriminating_evidence", targets, "Current evidence cannot distinguish the competing physical explanations.",
      0.42,
    )
  }
  actions.sort_by(fn(left, right) {
    if left.priority != right.priority {
      left.priority.compare(right.priority)
    } else if left.expected_information_gain != right.expected_information_gain {
      right.expected_information_gain.compare(left.expected_information_gain)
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
