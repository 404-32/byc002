///|
fn invariant_network() -> @griddiagnose.Network {
  @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new("T", @griddiagnose.NodeKind::Source),
      @griddiagnose.Node::new("J", @griddiagnose.NodeKind::Junction),
      @griddiagnose.Node::new("M1", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("M2", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("M3", @griddiagnose.NodeKind::Meter),
    ],
    [
      @griddiagnose.Edge::new("E0", "T", "J", section="trunk"),
      @griddiagnose.Edge::new("E1", "J", "M1", section="service-1"),
      @griddiagnose.Edge::new("E2", "J", "M2", section="service-2"),
      @griddiagnose.Edge::new("E3", "J", "M3", section="service-3"),
    ],
  )
}

///|
fn invariant_observations(offset : Double) -> Array[@griddiagnose.Observation] {
  [
    @griddiagnose.Observation::new(
      "M1",
      @griddiagnose.PowerState::Energized,
      1.0,
      100.0 + offset,
    ),
    @griddiagnose.Observation::new(
      "M2",
      @griddiagnose.PowerState::Outage,
      1.0,
      100.0 + offset,
    ),
    @griddiagnose.Observation::new(
      "M3",
      @griddiagnose.PowerState::Energized,
      1.0,
      100.0 + offset,
    ),
  ]
}

///|
test "localization is invariant under node and edge reordering" {
  let reordered = @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new("M3", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("M2", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("J", @griddiagnose.NodeKind::Junction),
      @griddiagnose.Node::new("T", @griddiagnose.NodeKind::Source),
      @griddiagnose.Node::new("M1", @griddiagnose.NodeKind::Meter),
    ],
    [
      @griddiagnose.Edge::new("E3", "J", "M3", section="service-3"),
      @griddiagnose.Edge::new("E1", "J", "M1", section="service-1"),
      @griddiagnose.Edge::new("E0", "T", "J", section="trunk"),
      @griddiagnose.Edge::new("E2", "J", "M2", section="service-2"),
    ],
  )
  let first = @griddiagnose.infer_faults(
    invariant_network(),
    invariant_observations(0.0),
    100.0,
  )
  let second = @griddiagnose.infer_faults(
    reordered,
    invariant_observations(0.0),
    100.0,
  )
  assert_eq(first.top().unwrap().edge_id, second.top().unwrap().edge_id)
  assert_true(
    (first.top().unwrap().confidence - second.top().unwrap().confidence).abs() <
    1.0e-12,
  )
}

///|
test "time translation preserves outage ranking" {
  let base = @griddiagnose.infer_faults(
    invariant_network(),
    invariant_observations(0.0),
    100.0,
  )
  let translated = @griddiagnose.infer_faults(
    invariant_network(),
    invariant_observations(10_000.0),
    10_100.0,
  )
  assert_eq(base.top().unwrap().edge_id, translated.top().unwrap().edge_id)
  assert_true(
    (base.top().unwrap().confidence - translated.top().unwrap().confidence).abs() <
    1.0e-12,
  )
}

///|
test "adding an unrelated energized branch does not move the fault" {
  let extended = @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new("T", @griddiagnose.NodeKind::Source),
      @griddiagnose.Node::new("J", @griddiagnose.NodeKind::Junction),
      @griddiagnose.Node::new("M1", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("M2", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("M3", @griddiagnose.NodeKind::Meter),
      @griddiagnose.Node::new("J2", @griddiagnose.NodeKind::Junction),
      @griddiagnose.Node::new("M4", @griddiagnose.NodeKind::Meter),
    ],
    [
      @griddiagnose.Edge::new("E0", "T", "J", section="trunk"),
      @griddiagnose.Edge::new("E1", "J", "M1", section="service-1"),
      @griddiagnose.Edge::new("E2", "J", "M2", section="service-2"),
      @griddiagnose.Edge::new("E3", "J", "M3", section="service-3"),
      @griddiagnose.Edge::new("E4", "J", "J2", section="new-branch"),
      @griddiagnose.Edge::new("E5", "J2", "M4", section="service-4"),
    ],
  )
  let observations = invariant_observations(0.0)
  observations.push(
    @griddiagnose.Observation::new(
      "M4",
      @griddiagnose.PowerState::Energized,
      1.0,
      100.0,
    ),
  )
  let result = @griddiagnose.infer_faults(extended, observations, 100.0)
  assert_eq(result.top().unwrap().edge_id, "E2")
}

///|
test "operator HTML and CSV exports contain findings and actions" {
  let report = @griddiagnose.run_diagnostic(
    @griddiagnose.DiagnosticInput::new(100.0, phase_readings=[
      @griddiagnose.PhaseReading::new("M<1>", 100.0, 230.0, 230.0, 0.0),
    ]),
  )
  let html = @griddiagnose.diagnostic_report_html(report)
  assert_true(html.contains("配电网联合诊断报告"))
  assert_true(html.contains("建议行动"))
  assert_true(html.contains("M&lt;1&gt;"))
  let csv = @griddiagnose.diagnostic_report_csv(report)
  assert_true(csv.has_prefix("model,rank,node,kind,severity,summary,metric"))
  assert_true(csv.contains("\naction,"))
  let svg = @griddiagnose.diagnostic_report_svg(report, invariant_network())
  assert_true(svg.contains("<svg"))
  assert_true(svg.contains("M1"))
  let located = @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new(
        "T",
        @griddiagnose.NodeKind::Source,
        longitude=121.47,
        latitude=31.23,
      ),
      @griddiagnose.Node::new(
        "M1",
        @griddiagnose.NodeKind::Meter,
        longitude=121.471,
        latitude=31.231,
      ),
    ],
    [@griddiagnose.Edge::new("E0", "T", "M1")],
  )
  let geojson = @griddiagnose.diagnostic_report_geojson(report, located)
  assert_true(geojson.contains("FeatureCollection"))
  assert_true(geojson.contains("LineString"))
  assert_true(geojson.contains("\"complete\": true"))
}

///|
test "applying a fault candidate creates a repaired input for recomputation" {
  let input = @griddiagnose.DiagnosticInput::new(
    100.0,
    network=invariant_network(),
    outage_observations=invariant_observations(0.0),
  )
  let repaired = @griddiagnose.apply_candidate_repair(input, "E2")
  let latest = repaired.outage_observations[repaired.outage_observations.length() -
    1]
  assert_eq(latest.node_id, "M2")
  assert_true(latest.state is @griddiagnose.PowerState::Energized)
  let report = @griddiagnose.run_diagnostic(repaired)
  let residual = report.outage.unwrap().residual_outage_meter_ids
  assert_true(!residual.contains("M2"))
  let missing = Ok(@griddiagnose.apply_candidate_repair(input, "E404")) catch {
    @griddiagnose.AnalysisError::InvalidInput(message) => Err(message)
    error => Err(error.describe())
  }
  assert_true(missing is Err(_))
}
