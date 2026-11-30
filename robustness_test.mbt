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
