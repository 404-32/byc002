///|
/// Self-contained public-API example. It uses no filesystem or host bridge.
fn main {
  let network = @griddiagnose.Network::new(
    "T1",
    [
      @griddiagnose.Node::new("T1", @griddiagnose.NodeKind::Source),
      @griddiagnose.Node::new("M1", @griddiagnose.NodeKind::Meter),
    ],
    [@griddiagnose.Edge::new("E1", "T1", "M1", section="service")],
  )
  let readings = [
    @griddiagnose.PhaseReading::new(
      "M1",
      520.0,
      230.0,
      230.0,
      0.0,
      a_current=8.2,
      b_current=8.1,
      c_current=0.0,
    ),
  ]
  let voltage_series = [
    @griddiagnose.VoltageSeries::new(
      "M1",
      230.0,
      [
        @griddiagnose.VoltagePoint::new(500.0, 230.0),
        @griddiagnose.VoltagePoint::new(505.0, 0.0),
        @griddiagnose.VoltagePoint::new(510.0, 0.0),
        @griddiagnose.VoltagePoint::new(515.0, 0.0),
        @griddiagnose.VoltagePoint::new(520.0, 0.0),
      ],
      source_id="feeder-meter",
      phase="C",
    ),
  ]
  let input = @griddiagnose.DiagnosticInput::new(
    520.0,
    network~,
    phase_readings=readings,
    voltage_series~,
  )
  let report = @griddiagnose.run_diagnostic(input)
  if report.phase.findings.length() == 0 {
    abort("SDK example did not detect the missing phase")
  }
  if report.arbitration.primary_class.to_string() != "supply_fault" {
    abort(
      "SDK example expected supply_fault, found " +
      report.arbitration.primary_class.to_string(),
    )
  }
  println(@griddiagnose.diagnostic_json_string(report))
  println("PASS: typed SDK built input and produced a supply-fault diagnosis")
}
