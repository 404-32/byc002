///|
pub(all) struct FaultHypothesis {
  rank : Int32
  candidate : Candidate
  newly_explained_meter_ids : Array[String]
}

///|
pub(all) struct MultiFaultReport {
  faults : Array[FaultHypothesis]
  residual_outage_meter_ids : Array[String]
  iterations : Int32
  warnings : Array[String]
  candidate_relationships : Array[CandidateRelationship]
}

///|
pub(all) struct CandidateRelationship {
  left_edge_id : String
  right_edge_id : String
  shared_affected_meter_ids : Array[String]
  left_only_affected_meter_ids : Array[String]
  right_only_affected_meter_ids : Array[String]
  shared_topology_assumption_ids : Array[String]
  left_only_topology_assumption_ids : Array[String]
  right_only_topology_assumption_ids : Array[String]
}

///|
fn contains_string(values : Array[String], target : String) -> Bool {
  for value in values {
    if value == target {
      return true
    }
  }
  false
}

///|
fn shared_ids(left : Array[String], right : Array[String]) -> Array[String] {
  let result : Array[String] = []
  for value in left {
    if right.contains(value) && !result.contains(value) {
      result.push(value)
    }
  }
  result.sort()
  result
}

///|
fn left_only_ids(left : Array[String], right : Array[String]) -> Array[String] {
  let result = left.filter(fn(value) { !right.contains(value) })
  result.sort()
  result
}

///|
/// Explain how two fault candidates overlap without collapsing their evidence.
/// Shared topology assumptions show which conclusions would fail together if a
/// registered upstream relation were wrong.
pub fn compare_candidate_evidence(
  left : Candidate,
  right : Candidate,
) -> CandidateRelationship {
  {
    left_edge_id: left.edge_id,
    right_edge_id: right.edge_id,
    shared_affected_meter_ids: shared_ids(
      left.affected_meter_ids,
      right.affected_meter_ids,
    ),
    left_only_affected_meter_ids: left_only_ids(
      left.affected_meter_ids,
      right.affected_meter_ids,
    ),
    right_only_affected_meter_ids: left_only_ids(
      right.affected_meter_ids,
      left.affected_meter_ids,
    ),
    shared_topology_assumption_ids: shared_ids(
      left.topology_assumption_ids,
      right.topology_assumption_ids,
    ),
    left_only_topology_assumption_ids: left_only_ids(
      left.topology_assumption_ids,
      right.topology_assumption_ids,
    ),
    right_only_topology_assumption_ids: left_only_ids(
      right.topology_assumption_ids,
      left.topology_assumption_ids,
    ),
  }
}

///|
fn candidate_relationships(
  faults : Array[FaultHypothesis],
) -> Array[CandidateRelationship] {
  let result : Array[CandidateRelationship] = []
  for left in 0..<faults.length() {
    for right in (left + 1)..<faults.length() {
      result.push(
        compare_candidate_evidence(
          faults[left].candidate,
          faults[right].candidate,
        ),
      )
    }
  }
  result
}

///|
/// Greedy multi-fault decomposition. Each accepted hypothesis must explain at
/// least one currently unexplained outage and exceed the confidence threshold.
/// Explained observations are masked as unknown before the next iteration.
pub fn infer_multiple_faults(
  network : Network,
  observations : Array[Observation],
  analysis_time : Double,
  max_faults? : Int32,
  minimum_confidence? : Double,
  control? : DiagnosticControl,
  on_iteration? : (String, Int32, Int32) -> Unit,
) -> MultiFaultReport raise AnalysisError {
  let control = match control {
    Some(value) => value
    None => DiagnosticControl::new()
  }
  let on_iteration = match on_iteration {
    Some(value) => value
    None => fn(_object_id, _processed, _total) { () }
  }
  let limit = match max_faults {
    Some(value) if value > 0 => value
    _ => 3
  }
  let threshold = match minimum_confidence {
    Some(value) if value >= 0.0 && value <= 1.0 => value
    // In a multi-fault incident, probability mass is split between independent
    // fault components. A per-component confidence around 0.35 is therefore
    // still actionable when the hypothesis explains otherwise unexplained
    // telemetry.
    _ => 0.30
  }
  let working : Array[Observation] = []
  for observation in observations {
    working.push(
      Observation::new(
        observation.node_id,
        observation.state,
        observation.confidence,
        observation.observed_at,
      ),
    )
  }
  let faults : Array[FaultHypothesis] = []
  let warnings : Array[String] = []
  let mut iterations = 0
  while iterations < limit {
    if should_cancel(control) {
      warnings.push(
        "cooperative cancellation requested during multi-fault search",
      )
      break
    }
    iterations += 1
    let result = infer_faults(
      network,
      working,
      analysis_time,
      max_candidates=50,
    )
    for warning in result.warnings {
      if !warnings.contains(warning) {
        warnings.push(warning)
      }
    }
    let top = match result.top() {
      Some(value) => value
      None => break
    }
    on_iteration(top.edge_id, iterations, limit)
    if top.confidence < threshold {
      warnings.push(
        "stopped multi-fault search at confidence " +
        top.confidence.to_string() +
        " below threshold " +
        threshold.to_string(),
      )
      break
    }
    let explained : Array[String] = []
    for meter_id in top.affected_meter_ids {
      let mut has_unexplained_outage = false
      for observation in working {
        if observation.node_id == meter_id &&
          observation.state is PowerState::Outage {
          has_unexplained_outage = true
          break
        }
      }
      if has_unexplained_outage {
        explained.push(meter_id)
      }
    }
    if explained.length() == 0 {
      break
    }
    faults.push({
      rank: faults.length() + 1,
      candidate: top,
      newly_explained_meter_ids: explained,
    })
    // Mask every observation in the explained subtree. This prevents the same
    // fault from being selected again while leaving independent components
    // available for the next iteration.
    for index in 0..<working.length() {
      let observation = working[index]
      if contains_string(top.affected_meter_ids, observation.node_id) {
        working[index] = Observation::new(
          observation.node_id,
          PowerState::Unknown,
          observation.confidence,
          observation.observed_at,
        )
      }
    }
    let mut remaining_outages = 0
    for observation in working {
      if observation.state is PowerState::Outage {
        remaining_outages += 1
      }
    }
    if remaining_outages == 0 {
      break
    }
  }
  let residual : Array[String] = []
  for observation in working {
    if observation.state is PowerState::Outage &&
      !contains_string(residual, observation.node_id) {
      residual.push(observation.node_id)
    }
  }
  if residual.length() > 0 && faults.length() >= limit {
    warnings.push(
      "fault limit reached with unexplained outage evidence remaining",
    )
  }
  {
    faults,
    residual_outage_meter_ids: residual,
    iterations,
    warnings,
    candidate_relationships: candidate_relationships(faults),
  }
}

///|
pub(all) enum MultiFaultStrategy {
  Greedy
  SetCover
}

///|
pub fn MultiFaultStrategy::to_string(self : MultiFaultStrategy) -> String {
  match self {
    Greedy => "greedy"
    SetCover => "set-cover"
  }
}

///|
fn latest_outage_meter_ids(observations : Array[Observation]) -> Array[String] {
  let latest : Map[String, Observation] = Map([])
  for observation in observations {
    match latest.get(observation.node_id) {
      Some(previous) if previous.observed_at > observation.observed_at => ()
      _ => latest.set(observation.node_id, observation)
    }
  }
  let result : Array[String] = []
  for observation in latest.values() {
    if observation.state is PowerState::Outage {
      result.push(observation.node_id)
    }
  }
  result.sort()
  result
}

///|
fn candidate_is_selected(selected : Array[String], edge_id : String) -> Bool {
  for item in selected {
    if item == edge_id {
      return true
    }
  }
  false
}

///|
fn marginal_coverage(
  candidate : Candidate,
  target : Array[String],
  covered : Map[String, Bool],
) -> Array[String] {
  let result : Array[String] = []
  for meter_id in candidate.affected_meter_ids {
    if contains_string(target, meter_id) && covered.get(meter_id) is None {
      result.push(meter_id)
    }
  }
  result
}

///|
/// Weighted marginal-coverage set-cover decomposition. Unlike the greedy
/// baseline, this strategy scores each candidate by how many currently
/// unexplained outage meters it adds, then uses its original evidence score as
/// a tie-breaker. It keeps the same report contract and masks covered meters.
pub fn infer_multiple_faults_set_cover(
  network : Network,
  observations : Array[Observation],
  analysis_time : Double,
  max_faults? : Int32,
  minimum_confidence? : Double,
  control? : DiagnosticControl,
  on_iteration? : (String, Int32, Int32) -> Unit,
) -> MultiFaultReport raise AnalysisError {
  let control = match control {
    Some(value) => value
    None => DiagnosticControl::new()
  }
  let on_iteration = match on_iteration {
    Some(value) => value
    None => fn(_object_id, _processed, _total) { () }
  }
  let limit = match max_faults {
    Some(value) if value > 0 => value
    _ => 3
  }
  let threshold = match minimum_confidence {
    Some(value) if value >= 0.0 && value <= 1.0 => value
    // Fixed candidates are scored against the complete incident, so small
    // independent faults can have low probability mass before masking.
    _ => 0.0
  }
  let result = infer_faults(
    network,
    observations,
    analysis_time,
    max_candidates=50,
  )
  let target = latest_outage_meter_ids(observations)
  let candidates = result.candidates.copy()
  let selected : Array[String] = []
  let covered : Map[String, Bool] = Map([])
  let faults : Array[FaultHypothesis] = []
  let warnings = result.warnings.copy()
  let mut iterations = 0
  while iterations < limit && covered.length() < target.length() {
    if should_cancel(control) {
      warnings.push(
        "cooperative cancellation requested during set-cover search",
      )
      break
    }
    iterations += 1
    let mut best_index = -1
    let mut best_coverage : Array[String] = []
    let mut best_precision = 0.0
    let mut index = 0
    while index < candidates.length() {
      let candidate = candidates[index]
      if candidate_is_selected(selected, candidate.edge_id) ||
        candidate.confidence < threshold {
        index += 1
        continue
      }
      let coverage = marginal_coverage(candidate, target, covered)
      if coverage.length() == 0 {
        index += 1
        continue
      }
      let precision = coverage.length().to_double() /
        candidate.affected_meter_ids.length().to_double()
      let replace = if best_index < 0 {
        true
      } else {
        let current = candidates[best_index]
        precision > best_precision ||
        (
          precision == best_precision &&
          (
            candidate.raw_score > current.raw_score ||
            (
              candidate.raw_score == current.raw_score &&
              candidate.edge_id.compare(current.edge_id) < 0
            )
          )
        )
      }
      if replace {
        best_index = index
        best_coverage = coverage
        best_precision = precision
      }
      index += 1
    }
    if best_index < 0 {
      warnings.push("set-cover search made no positive marginal coverage gain")
      break
    }
    let candidate = candidates[best_index]
    on_iteration(candidate.edge_id, iterations, limit)
    selected.push(candidate.edge_id)
    for meter_id in best_coverage {
      covered.set(meter_id, true)
    }
    faults.push({
      rank: faults.length() + 1,
      candidate,
      newly_explained_meter_ids: best_coverage,
    })
  }
  let residual : Array[String] = []
  for meter_id in target {
    if covered.get(meter_id) is None {
      residual.push(meter_id)
    }
  }
  if residual.length() > 0 && faults.length() >= limit {
    warnings.push(
      "fault limit reached with unexplained outage evidence remaining",
    )
  }
  {
    faults,
    residual_outage_meter_ids: residual,
    iterations,
    warnings,
    candidate_relationships: candidate_relationships(faults),
  }
}
