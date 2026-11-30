///|
/// Cooperative cancellation and progress reporting for diagnostic stages.
pub(all) struct DiagnosticControl {
  should_cancel_fn : () -> Bool
  on_stage_fn : (String) -> Unit
}

///|
pub fn DiagnosticControl::new(
  should_cancel? : () -> Bool,
  on_stage? : (String) -> Unit,
) -> DiagnosticControl {
  {
    should_cancel_fn: match should_cancel {
      Some(callback) => callback
      None => fn() { false }
    },
    on_stage_fn: match on_stage {
      Some(callback) => callback
      None => fn(_stage) { () }
    },
  }
}

///|
pub fn should_cancel(control : DiagnosticControl) -> Bool {
  (control.should_cancel_fn)()
}

///|
pub fn notify_stage(control : DiagnosticControl, stage : String) -> Unit {
  (control.on_stage_fn)(stage)
}

///|
#derive(Eq)
pub(all) enum DiagnosticCancelled {
  Cancelled(String)
}

///|
fn cancellation_checkpoint(
  control : DiagnosticControl,
  stage : String,
) -> Result[Unit, DiagnosticCancelled] {
  notify_stage(control, stage)
  if should_cancel(control) {
    Err(Cancelled(stage))
  } else {
    Ok(())
  }
}
