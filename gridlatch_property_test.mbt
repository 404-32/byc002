///|
priv struct DeterministicRandom {
  mut state : UInt64
}

///|
fn DeterministicRandom::new(seed : UInt64) -> DeterministicRandom {
  { state: seed, }
}

///|
fn DeterministicRandom::next(self : DeterministicRandom) -> UInt64 {
  self.state = self.state * 6364136223846793005UL + 1442695040888963407UL
  self.state
}

///|
fn DeterministicRandom::next_below(
  self : DeterministicRandom,
  limit : Int32,
) -> Int32 {
  (self.next() >> 33).to_int().abs() % limit
}

///|
fn DeterministicRandom::next_unit(self : DeterministicRandom) -> Double {
  (self.next() >> 11).to_double() / 9007199254740992.0
}

///|
fn random_network(
  size : Int32,
  seed : UInt64,
) -> (@griddiagnose.Network, Array[@griddiagnose.Observation]) {
  let random = DeterministicRandom::new(seed)
  let nodes : Array[@griddiagnose.Node] = []
  let edges : Array[@griddiagnose.Edge] = []
  for index in 0..<size {
    let id = "N" + index.to_string()
    let kind = if index == 0 {
      @griddiagnose.NodeKind::Source
    } else if index % 3 == 0 {
      @griddiagnose.NodeKind::Meter
    } else {
      @griddiagnose.NodeKind::Junction
    }
    nodes.push(@griddiagnose.Node::new(id, kind))
    if index > 0 {
      let parent = random.next_below(index)
      edges.push(
        @griddiagnose.Edge::new(
          "E" + index.to_string(),
          "N" + parent.to_string(),
          id,
        ),
      )
    }
  }
  let observations : Array[@griddiagnose.Observation] = []
  for node in nodes {
    if node.kind is @griddiagnose.NodeKind::Meter {
      let state = if random.next_unit() < 0.45 {
        @griddiagnose.PowerState::Outage
      } else if random.next_unit() < 0.9 {
        @griddiagnose.PowerState::Energized
      } else {
        @griddiagnose.PowerState::Unknown
      }
      observations.push(
        @griddiagnose.Observation::new(
          node.id,
          state,
          0.55 + 0.44 * random.next_unit(),
          100.0 - random.next_unit() * 20.0,
        ),
      )
    }
  }
  (@griddiagnose.Network::new("N0", nodes, edges), observations)
}

///|
test "deterministic radial networks remain buildable and normalized" {
  for seed in 1..<33 {
    let (network, observations) = random_network(
      5 + seed % 21,
      seed.to_uint64(),
    )
    let tree = @griddiagnose.build_tree(network)
    assert_true(tree is Ok(_))
    let result = @griddiagnose.infer_faults(network, observations, 100.0)
    assert_true(result.candidates.length() > 0)
    let mut total = 0.0
    for candidate in result.candidates {
      assert_true(candidate.confidence >= 0.0 && candidate.confidence <= 1.0)
      total += candidate.confidence
    }
    assert_true((total - 1.0).abs() < 1.0e-6)
  }
}

///|
test "empty evidence remains structurally deterministic" {
  let (network, _) = random_network(12, 404UL)
  let first = @griddiagnose.infer_faults(network, [], 100.0)
  let second = @griddiagnose.infer_faults(network, [], 100.0)
  assert_eq(first.candidates.length(), second.candidates.length())
  for index in 0..<first.candidates.length() {
    assert_eq(first.candidates[index].edge_id, second.candidates[index].edge_id)
    assert_eq(
      first.candidates[index].confidence,
      second.candidates[index].confidence,
    )
  }
}
