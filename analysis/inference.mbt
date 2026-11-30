///|
priv struct CandidatePlan {
  edge_id : String
  fault_node_id : String
  section : String
  asset_id : String
  cable_id : String
  cabinet_id : String
  mask : Array[Bool]
  affected_meters : Array[String]
  topology_assumption_ids : Array[String]
}

///|
fn latest_observations(
  network : Network,
  observations : Array[Observation],
  analysis_time : Double,
) -> (Array[Observation], Array[String]) {
  let latest : Map[String, Observation] = Map([])
  let warnings : Array[String] = []
  let node_index : Map[String, Bool] = Map([])
  for node in network.nodes {
    node_index.set(node.id, true)
  }
  for observation in observations {
    match node_index.get(observation.node_id) {
      Some(_) => {
        let normalized = observation
        if normalized.confidence < 0.0 || normalized.confidence > 1.0 {
          warnings.push(
            "confidence for '" + normalized.node_id + "' was clamped to [0, 1]",
          )
          normalized.confidence = if normalized.confidence < 0.0 {
            0.0
          } else if normalized.confidence > 1.0 {
            1.0
          } else {
            normalized.confidence
          }
        }
        if normalized.observed_at > analysis_time {
          warnings.push(
            "future timestamp for '" +
            normalized.node_id +
            "' was clamped to analysis time",
          )
          normalized.observed_at = analysis_time
        }
        match latest.get(normalized.node_id) {
          Some(previous) if previous.observed_at > normalized.observed_at => ()
          _ => latest.set(normalized.node_id, normalized)
        }
      }
      None =>
        warnings.push(
          "observation for unknown node '" +
          observation.node_id +
          "' was ignored",
        )
    }
  }
  (latest.values().to_array(), warnings)
}

///|
fn observation_weight(
  observation : Observation,
  analysis_time : Double,
  half_life_sec : Double,
) -> Double {
  let age = analysis_time - observation.observed_at
  if age <= 0.0 || half_life_sec <= 0.0 {
    observation.confidence
  } else {
    observation.confidence * @math.pow(0.5, age / half_life_sec)
  }
}

///|
fn plan_for_node(network : Network, tree : Tree, node : Int32) -> CandidatePlan {
  if node == tree.root {
    return {
      edge_id: "SOURCE",
      fault_node_id: network.root_id,
      section: "Transformer / feeder",
      asset_id: network.nodes[node].asset_id,
      cable_id: "",
      cabinet_id: "",
      mask: Array::make(network.nodes.length(), true),
      affected_meters: all_meter_ids(network),
      topology_assumption_ids: network.edges.map(fn(edge) { edge.id }),
    }
  }
  let edge = network.edges[tree.parent_edge[node]]
  let assumptions : Array[String] = []
  let mut cursor = node
  while cursor != tree.root {
    let path_edge = tree.parent_edge[cursor]
    if path_edge >= 0 {
      assumptions.push(network.edges[path_edge].id)
    }
    cursor = tree.parent[cursor]
  }
  assumptions.sort()
  {
    edge_id: edge.id,
    fault_node_id: network.nodes[node].id,
    section: edge.section,
    asset_id: edge.asset_id,
    cable_id: edge.cable_id,
    cabinet_id: edge.cabinet_id,
    mask: downstream_mask(tree, node),
    affected_meters: downstream_meter_ids(network, tree, node),
    topology_assumption_ids: assumptions,
  }
}

///|
fn score_plan(
  plan : CandidatePlan,
  network : Network,
  observations : Array[Observation],
  analysis_time : Double,
  policy : InferencePolicy,
) -> Candidate {
  let supporting : Array[String] = []
  let contradicting : Array[String] = []
  let blind : Array[String] = []
  let mut raw_score = 0.0
  for observation in observations {
    let node_index = match network.find_node(observation.node_id) {
      Some(index) => index
      None => continue
    }
    let predicted_outage = plan.mask[node_index]
    let weight = observation_weight(
      observation,
      analysis_time,
      policy.half_life_sec,
    )
    match observation.state {
      PowerState::Unknown => blind.push(observation.node_id)
      PowerState::Outage if predicted_outage => {
        raw_score += weight
        supporting.push(observation.node_id)
      }
      PowerState::Outage => {
        raw_score -= policy.outage_penalty * weight
        contradicting.push(observation.node_id)
      }
      PowerState::Energized if predicted_outage => {
        raw_score -= policy.powered_penalty * weight
        contradicting.push(observation.node_id)
      }
      PowerState::Energized => {
        raw_score += weight
        supporting.push(observation.node_id)
      }
    }
  }
  // The weak structural prior breaks ties toward the smallest faulted section
  // without overwhelming direct meter evidence.
  let prior = policy.structural_prior *
    @math.ln(1.0 + plan.affected_meters.length().to_double())
  raw_score -= prior
  if plan.edge_id == "SOURCE" {
    // A transformer/feeder-source outage requires explicit root evidence.
    // Without it, prefer the first downstream cable, which has the same meter
    // footprint and is the locally testable fault boundary.
    raw_score -= 0.35
  }
  {
    edge_id: plan.edge_id,
    fault_node_id: plan.fault_node_id,
    section: plan.section,
    asset_id: plan.asset_id,
    cable_id: plan.cable_id,
    cabinet_id: plan.cabinet_id,
    raw_score,
    confidence: 0.0,
    affected_meter_ids: plan.affected_meters,
    supporting_node_ids: supporting,
    contradicting_node_ids: contradicting,
    blind_node_ids: blind,
    topology_assumption_ids: plan.topology_assumption_ids,
  }
}

///|
/// Rank fault candidates from noisy outage evidence using topology-aware
/// likelihood scoring. The function is deterministic and does not mutate its
/// inputs.
pub fn infer_faults(
  network : Network,
  observations : Array[Observation],
  analysis_time : Double,
  policy? : InferencePolicy,
  max_candidates? : Int32,
) -> InferenceResult raise AnalysisError {
  let tree = match build_tree(network) {
    Ok(tree) => tree
    Err(error) => raise AnalysisError::Topology(error.describe())
  }
  let (effective, warning_values) = latest_observations(
    network, observations, analysis_time,
  )
  let warnings = warning_values
  if effective.length() == 0 {
    warnings.push(
      "no usable observations: candidate ranking is structural only",
    )
  }
  let policy = match policy {
    Some(value) => value
    None => InferencePolicy::default()
  }
  let node_index : Map[String, Int32] = Map([])
  for index in 0..<network.nodes.length() {
    node_index.set(network.nodes[index].id, index)
  }
  let subtree_delta : Array[Double] = Array::make(tree.node_count(), 0.0)
  let subtree_meters : Array[Int32] = Array::make(tree.node_count(), 0)
  for index in 0..<network.nodes.length() {
    if network.nodes[index].kind is NodeKind::Meter {
      subtree_meters[index] = 1
    }
  }
  let mut base_score = 0.0
  for observation in effective {
    let index = match node_index.get(observation.node_id) {
      Some(value) => value
      None => continue
    }
    let weight = observation_weight(
      observation,
      analysis_time,
      policy.half_life_sec,
    )
    match observation.state {
      PowerState::Unknown => ()
      PowerState::Outage => {
        base_score -= policy.outage_penalty * weight
        subtree_delta[index] += (1.0 + policy.outage_penalty) * weight
      }
      PowerState::Energized => {
        base_score += weight
        subtree_delta[index] -= (1.0 + policy.powered_penalty) * weight
      }
    }
  }
  let mut reverse = tree.node_count()
  while reverse > 0 {
    reverse -= 1
    let node = tree.order[reverse]
    let parent = tree.parent[node]
    if parent >= 0 {
      subtree_delta[parent] += subtree_delta[node]
      subtree_meters[parent] += subtree_meters[node]
    }
  }
  let ranked : Array[(Double, Int32, String)] = []
  for node in tree.order {
    let edge_id = if node == tree.root {
      "SOURCE"
    } else {
      network.edges[tree.parent_edge[node]].id
    }
    let raw_score = base_score +
      subtree_delta[node] -
      policy.structural_prior * @math.ln(1.0 + subtree_meters[node].to_double()) -
      (if node == tree.root { 0.35 } else { 0.0 })
    ranked.push((raw_score, node, edge_id))
  }
  ranked.sort_by(fn(left, right) {
    let score_order = if left.0 > right.0 {
      -1
    } else if left.0 < right.0 {
      1
    } else {
      0
    }
    if score_order != 0 {
      score_order
    } else {
      left.2.compare(right.2)
    }
  })
  let candidate_limit = match max_candidates {
    Some(value) if value > 0 => value
    _ => 1_000
  }
  if ranked.length() > candidate_limit {
    warnings.push(
      "candidate output truncated from " +
      ranked.length().to_string() +
      " to " +
      candidate_limit.to_string(),
    )
  }
  let candidates : Array[Candidate] = []
  let limited : Array[Candidate] = []
  let kept_count = if ranked.length() < candidate_limit {
    ranked.length()
  } else {
    candidate_limit
  }
  for index in 0..<kept_count {
    let plan = plan_for_node(network, tree, ranked[index].1)
    candidates.push(score_plan(plan, network, effective, analysis_time, policy))
  }
  for candidate in candidates {
    limited.push(candidate)
  }
  let mut max_score = limited[0].raw_score
  for candidate in limited {
    if candidate.raw_score > max_score {
      max_score = candidate.raw_score
    }
  }
  let mut normalizer = 0.0
  for candidate in limited {
    normalizer += @math.exp(candidate.raw_score - max_score)
  }
  for candidate in limited {
    candidate.confidence = if normalizer > 0.0 {
      @math.exp(candidate.raw_score - max_score) / normalizer
    } else {
      0.0
    }
  }
  {
    analysis_time,
    candidates: limited,
    used_observation_count: effective.length(),
    warnings,
  }
}

///|
pub fn verify_restoration(
  network : Network,
  fault_edge_id : String,
  observations : Array[Observation],
  analysis_time : Double,
) -> RestoreReport raise AnalysisError {
  let tree = match build_tree(network) {
    Ok(tree) => tree
    Err(error) => raise AnalysisError::Topology(error.describe())
  }
  let (fault_node, expected) = if fault_edge_id == "SOURCE" {
    (tree.root, all_meter_ids(network))
  } else {
    let node = match fault_node_for_edge(network, tree, fault_edge_id) {
      Some(index) => index
      None =>
        raise AnalysisError::InvalidInput(
          "unknown fault edge '" + fault_edge_id + "'",
        )
    }
    (node, downstream_meter_ids(network, tree, node))
  }
  let expected_mask = if fault_edge_id == "SOURCE" {
    Array::make(network.nodes.length(), true)
  } else {
    downstream_mask(tree, fault_node)
  }
  let (effective, _warnings) = latest_observations(
    network, observations, analysis_time,
  )
  let state_by_node : Map[String, PowerState] = Map([])
  for observation in effective {
    state_by_node.set(observation.node_id, observation.state)
  }
  let restored : Array[String] = []
  let still_out : Array[String] = []
  let unknown : Array[String] = []
  let unexpected : Array[String] = []
  for meter_id in expected {
    match state_by_node.get(meter_id) {
      Some(PowerState::Energized) => restored.push(meter_id)
      Some(PowerState::Outage) => still_out.push(meter_id)
      _ => unknown.push(meter_id)
    }
  }
  for node in network.nodes {
    let index = match network.find_node(node.id) {
      Some(value) => value
      None => continue
    }
    if expected_mask[index] {
      continue
    }
    match state_by_node.get(node.id) {
      Some(PowerState::Outage) => unexpected.push(node.id)
      _ => ()
    }
  }
  let status = if unexpected.length() > 0 {
    RestoreState::UnexpectedOutage
  } else if still_out.length() > 0 {
    RestoreState::Partial
  } else if unknown.length() == 0 {
    RestoreState::Complete
  } else if unknown.length() > 0 && restored.length() == 0 {
    RestoreState::Indeterminate
  } else {
    RestoreState::Partial
  }
  {
    fault_edge_id,
    status,
    expected_affected_meter_ids: expected,
    restored_meter_ids: restored,
    still_out_meter_ids: still_out,
    unknown_meter_ids: unknown,
    unexpected_outage_node_ids: unexpected,
  }
}
