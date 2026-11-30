///|
test "cooperative cancellation stops at the requested stage" {
  let stages : Array[String] = []
  let control = @griddiagnose.DiagnosticControl::new(
    should_cancel=fn() { stages.contains("topology") },
    on_stage=fn(stage) { stages.push(stage) },
  )
  let outcome = @griddiagnose.run_diagnostic_with_control(
    @griddiagnose.DiagnosticInput::new(100.0),
    control~,
  )
  match outcome {
    Err(@griddiagnose.DiagnosticCancelled::Cancelled(stage)) =>
      assert_eq(stage, "topology")
    Ok(_) => fail("expected cooperative cancellation")
  }
  assert_eq(stages, ["input", "topology"])
}

///|
test "oversized documents are rejected at the resource boundary" {
  let source = " ".repeat(@griddiagnose.input_limit_bytes + 1)
  let outcome = Ok(@griddiagnose.parse_diagnostic_input(source)) catch {
    error => Err(error)
  }
  match outcome {
    Err(@griddiagnose.AnalysisError::InvalidInput(message)) =>
      assert_true(message.contains("byte limit"))
    Err(_) => fail("oversized document used the wrong error category")
    Ok(_) => fail("oversized document was accepted")
  }
}

///|
test "diagnostic snapshots remain stable after caller mutations" {
  let readings = [
    @griddiagnose.PhaseReading::new(
      "M1",
      100.0,
      230.0,
      230.0,
      0.0,
      a_current=4.0,
      b_current=4.0,
      c_current=0.0,
    ),
  ]
  let input = @griddiagnose.DiagnosticInput::new(100.0, phase_readings=readings)
  let snapshot = @griddiagnose.prepare_diagnostic_snapshot(input)
  let before = snapshot.json_text()
  readings.push(@griddiagnose.PhaseReading::new("M2", 101.0, 0.0, 0.0, 0.0))
  assert_eq(snapshot.json_text(), before)
  assert_eq(snapshot.digest().length(), 64)
  assert_true(snapshot.trace_id().has_prefix("gd-"))
  assert_true(snapshot.json_text_limit(16_777_216).contains("action_plan"))
  let report_json = Ok(
    @griddiagnose.diagnostic_json_string_bounded(
      @griddiagnose.run_diagnostic(input),
      max_bytes=16_777_216,
    ),
  ) catch {
    @griddiagnose.AnalysisError::InvalidInput(message) => Err(message)
    error => Err(error.describe())
  }
  assert_true(report_json is Ok(_))
  let report_too_large = Ok(
    @griddiagnose.diagnostic_json_string_bounded(
      @griddiagnose.run_diagnostic(input),
      max_bytes=0,
    ),
  ) catch {
    @griddiagnose.AnalysisError::InvalidInput(message) => Err(message)
    error => Err(error.describe())
  }
  assert_true(report_too_large is Err(_))
  let bounded = Ok(snapshot.json_text_limit(16)) catch {
    @griddiagnose.AnalysisError::InvalidInput(message) => Err(message)
    error => Err(error.describe())
  }
  assert_true(bounded is Err(_))
}

///|
test "phase loss without current evidence creates a concrete next action" {
  let report = @griddiagnose.run_diagnostic(
    @griddiagnose.DiagnosticInput::new(100.0, phase_readings=[
      @griddiagnose.PhaseReading::new("M1", 100.0, 230.0, 230.0, 0.0),
    ]),
  )
  assert_true(report.action_plan.actions.length() > 0)
  assert_true(
    report.action_plan.actions.any(fn(action) {
      action.kind == "collect_phase_currents" &&
      action.target_ids.contains("M1") &&
      action.estimated_minutes > 0.0 &&
      action.decision_value > 0.0
    }),
  )
}
