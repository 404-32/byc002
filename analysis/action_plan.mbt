///|
/// One bounded, operator-facing evidence-acquisition action.
pub(all) struct InspectionAction {
  rank : Int32
  priority : Int32
  kind : String
  target_ids : Array[String]
  target_channel_ids : Array[String]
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
  target_channel_ids : Array[String],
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
    target_channel_ids,
    rationale,
    expected_information_gain,
    estimated_minutes,
    affected_customer_count,
    decision_value: expected_information_gain /
    (if estimated_minutes < 1.0 { 1.0 } else { estimated_minutes }),
  })
}

///|
fn entropy_bits(probabilities : Array[Double]) -> Double {
  let mut entropy = 0.0
  for probability in probabilities {
    if probability > 0.0 {
      entropy -= probability * (@math.ln(probability) / @math.ln(2.0))
    }
  }
  entropy
}

///|
fn normalized_probabilities(values : Array[Double]) -> Array[Double] {
  let result : Array[Double] = []
  let mut total = 0.0
  for value in values {
    if value > 0.0 {
      total += value
    }
  }
  if total <= 0.0 {
    return result
  }
  for value in values {
    result.push(if value > 0.0 { value / total } else { 0.0 })
  }
  result
}

///|
fn candidate_information_gain(
  confidences : Array[Double],
  target_index : Int32,
) -> Double {
  if target_index < 0 || target_index >= confidences.length() {
    return 0.0
  }
  let probabilities = normalized_probabilities(confidences)
  if probabilities.length() < 2 || target_index >= probabilities.length() {
    return 0.0
  }
  let baseline = entropy_bits(probabilities)
  if baseline <= 1.0e-12 {
    return 0.0
  }
  let target_probability = probabilities[target_index]
  let remaining : Array[Double] = []
  for index in 0..<probabilities.length() {
    if index != target_index {
      remaining.push(probabilities[index])
    }
  }
  let remaining_probabilities = normalized_probabilities(remaining)
  let posterior = (1.0 - target_probability) *
    entropy_bits(remaining_probabilities)
  ((baseline - posterior) / baseline).clamp(min=0.0, max=1.0)
}

///|
fn group_information_gain(target_count : Int32, total_count : Int32) -> Double {
  if target_count <= 0 || total_count <= 1 {
    return 0.0
  }
  let probability = (target_count.to_double() / total_count.to_double()).clamp(
    min=1.0e-9,
    max=1.0 - 1.0e-9,
  )
  -probability * (@math.ln(probability) / @math.ln(2.0)) -
  (1.0 - probability) * (@math.ln(1.0 - probability) / @math.ln(2.0))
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
      let candidate_confidences : Array[Double] = report.faults.map(fn(
        hypothesis,
      ) {
        hypothesis.candidate.confidence
      })
      for index in 0..<report.faults.length() {
        if index >= 3 {
          break
        }
        let hypothesis = report.faults[index]
        add_action(
          actions,
          1,
          "verify_fault_section",
          [hypothesis.candidate.fault_node_id],
          [],
          "Verify candidate " +
          hypothesis.candidate.section +
          " affecting " +
          hypothesis.candidate.affected_meter_ids.length().to_string() +
          " meter(s).",
          candidate_information_gain(candidate_confidences, index),
          18.0 +
          3.0 * hypothesis.candidate.affected_meter_ids.length().to_double(),
          hypothesis.candidate.affected_meter_ids.length(),
        )
      }
      let blind_targets : Array[String] = []
      let blind_channels : Array[String] = []
      let mut affected_total = 0
      for hypothesis in report.faults {
        affected_total += hypothesis.candidate.affected_meter_ids.length()
        for node_id in hypothesis.candidate.blind_node_ids {
          add_unique(blind_targets, node_id)
          add_unique(blind_channels, node_id + ":reported_state")
        }
      }
      add_action(
        actions,
        2,
        "restore_telemetry",
        blind_targets,
        blind_channels,
        "Recover missing meter reports to reduce blind evidence in the fault subtree.",
        group_information_gain(
          blind_targets.length(),
          if affected_total > 1 {
            affected_total
          } else {
            2
          },
        ),
        6.0 + 1.5 * blind_targets.length().to_double(),
        blind_targets.length(),
      )
      if report.residual_outage_meter_ids.length() > 0 {
        let residual_total = if affected_total >
          report.residual_outage_meter_ids.length() {
          affected_total
        } else {
          report.residual_outage_meter_ids.length()
        }
        add_action(
          actions,
          2,
          "inspect_unexplained_outage",
          report.residual_outage_meter_ids,
          report.residual_outage_meter_ids.map(fn(node_id) {
            node_id + ":reported_state"
          }),
          "Residual outages are not explained by accepted fault hypotheses.",
          group_information_gain(
            report.residual_outage_meter_ids.length(),
            residual_total + 1,
          ),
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
          order.map(fn(node_id) { node_id + ":reported_state" }),
          "Verify restored meters in this order, prioritizing blind reports before remaining affected customers.",
          group_information_gain(
            order.length(),
            if order.length() > 1 {
              order.length()
            } else {
              2
            },
          ),
          4.0 + 3.0 * order.length().to_double(),
          order.length(),
        )
      }
    }
    None => ()
  }
  let current_targets : Array[String] = []
  let current_channels : Array[String] = []
  for finding in phase.findings {
    for reading in phase_readings {
      if reading.node_id == finding.node_id &&
        (
          reading.a_current < 0.0 ||
          reading.b_current < 0.0 ||
          reading.c_current < 0.0
        ) {
        add_unique(current_targets, finding.node_id)
        if reading.a_current < 0.0 {
          add_unique(current_channels, reading.source_id + ":current:A")
        }
        if reading.b_current < 0.0 {
          add_unique(current_channels, reading.source_id + ":current:B")
        }
        if reading.c_current < 0.0 {
          add_unique(current_channels, reading.source_id + ":current:C")
        }
      }
    }
  }
  add_action(
    actions,
    1,
    "collect_phase_currents",
    current_targets,
    current_channels,
    "Phase currents distinguish a supply-side missing phase from a stuck voltage sensor.",
    group_information_gain(
      current_targets.length(),
      if phase_readings.length() > 1 {
        phase_readings.length()
      } else {
        2
      },
    ),
    8.0 + 2.0 * current_targets.length().to_double(),
    current_targets.length(),
  )
  let sensor_targets : Array[String] = []
  let sensor_channels : Array[String] = []
  let topology_targets : Array[String] = []
  let topology_channels : Array[String] = []
  for finding in telemetry.findings {
    match finding.kind {
      FindingKind::ConstantSeries
      | FindingKind::StaleSeries
      | FindingKind::ClockAnomaly
      | FindingKind::MissingSeries => {
        add_unique(sensor_targets, finding.node_id)
        for channel in finding.scope.channel_ids {
          add_unique(sensor_channels, channel)
        }
      }
      FindingKind::TopologyMismatch => {
        add_unique(topology_targets, finding.node_id)
        for assumption in finding.scope.topology_assumption_ids {
          add_unique(topology_channels, assumption)
        }
      }
      _ => ()
    }
  }
  add_action(
    actions,
    2,
    "inspect_sensor",
    sensor_targets,
    sensor_channels,
    "Check sensor power, clock, sampling, and communication before trusting its values.",
    group_information_gain(
      sensor_targets.length(),
      if telemetry.findings.length() > 1 {
        telemetry.findings.length()
      } else {
        2
      },
    ),
    12.0 + 5.0 * sensor_targets.length().to_double(),
    sensor_targets.length(),
  )
  add_action(
    actions,
    1,
    "reconcile_topology",
    topology_targets,
    topology_channels,
    "Observed parent relationships disagree with the registered network.",
    group_information_gain(
      topology_targets.length(),
      if telemetry.findings.length() > 1 {
        telemetry.findings.length()
      } else {
        2
      },
    ),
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
        [],
        "Resolve unregistered or cyclic topology evidence before radial localization.",
        group_information_gain(
          value.unknown_edge_ids.length(),
          if value.edge_count > 1 {
            value.edge_count
          } else {
            2
          },
        ),
        35.0 + 6.0 * value.unknown_edge_ids.length().to_double(),
        value.unknown_edge_ids.length(),
      )
    _ => ()
  }
  let quality_targets : Array[String] = []
  let quality_channels : Array[String] = []
  for event in quality.events {
    add_unique(quality_targets, event.node_id)
    for channel in event.scope.channel_ids {
      add_unique(quality_channels, channel)
    }
  }
  add_action(
    actions,
    3,
    "verify_voltage_event",
    quality_targets,
    quality_channels,
    "Cross-check the voltage event with a second source or a synchronized trace.",
    group_information_gain(
      quality_targets.length(),
      quality.events.length() + 1,
    ),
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
    let cause_confidences : Array[Double] = arbitration.causes.map(fn(cause) {
      cause.confidence
    })
    let gain = candidate_information_gain(cause_confidences, 0)
    add_action(
      actions,
      1,
      "collect_discriminating_evidence",
      targets,
      [],
      "Current evidence cannot distinguish the competing physical explanations.",
      gain,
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
      target_channel_ids: bounded[index].target_channel_ids,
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
