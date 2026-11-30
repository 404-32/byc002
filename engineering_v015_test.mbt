///|
test "action planning computes entropy-based gains and channel targets" {
  let report = @griddiagnose.run_diagnostic(
    @griddiagnose.DiagnosticInput::new(100.0, phase_readings=[
      @griddiagnose.PhaseReading::new(
        "M1",
        100.0,
        230.0,
        230.0,
        0.0,
        source_id="PMU-M1",
      ),
    ]),
  )
  let mut selected : @griddiagnose.InspectionAction? = None
  for action in report.action_plan.actions {
    if action.kind == "collect_phase_currents" {
      selected = Some(action)
    }
  }
  let action = selected.unwrap()
  assert_true(action.expected_information_gain > 0.0)
  assert_true(action.expected_information_gain <= 1.0)
  assert_eq(action.target_channel_ids, [
    "PMU-M1:current:A", "PMU-M1:current:B", "PMU-M1:current:C",
  ])
  assert_true(action.decision_value > 0.0)
}

///|
test "cancellation responds inside the phase item loop" {
  let readings : Array[@griddiagnose.PhaseReading] = []
  for index in 0..<100 {
    readings.push(
      @griddiagnose.PhaseReading::new(
        "M" + index.to_string(),
        100.0,
        230.0,
        230.0,
        230.0,
      ),
    )
  }
  let mut phase_items = 0
  let mut cancel = false
  let control = @griddiagnose.DiagnosticControl::new(should_cancel=fn() {
    cancel
  })
  let outcome = @griddiagnose.run_diagnostic_with_progress(
    @griddiagnose.DiagnosticInput::new(100.0, phase_readings=readings),
    control~,
    on_progress=fn(progress) {
      if progress.phase == "phase" && progress.current_model == "phase_snapshot" {
        phase_items += 1
        if phase_items >= 2 {
          cancel = true
        }
      }
    },
  )
  assert_true(
    outcome is Err(@griddiagnose.DiagnosticCancelled::Cancelled("phase")),
  )
  assert_eq(phase_items, 2)
}
