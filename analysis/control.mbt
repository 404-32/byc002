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
/// Monotonic work accounting for a combined diagnostic run. Counts refer to
/// objects accepted by the engine, not raw JSON tokens. A callback receives a
/// complete immutable snapshot at every observable checkpoint.
pub(all) struct DiagnosticProgress {
  phase : String
  current_model : String
  current_object_id : String
  completed_steps : Int32
  total_steps : Int32
  processed_nodes : Int32
  total_nodes : Int32
  processed_observations : Int32
  total_observations : Int32
  processed_samples : Int32
  total_samples : Int32
  remaining_steps : Int32
}

///|
pub fn DiagnosticProgress::fraction(self : DiagnosticProgress) -> Double {
  if self.total_steps <= 0 {
    1.0
  } else {
    self.completed_steps.to_double() / self.total_steps.to_double()
  }
}

///|
pub fn DiagnosticProgress::remaining_work(self : DiagnosticProgress) -> Int32 {
  self.remaining_steps
}

///|
/// One object-level checkpoint inside a diagnostic model. These events allow
/// hosts to observe and cancel long phase, telemetry, voltage-series, and
/// multi-fault loops before the whole model completes.
pub(all) struct DiagnosticItemProgress {
  phase : String
  current_object_id : String
  processed_items : Int32
  total_items : Int32
}

///|
#derive(Eq)
pub(all) enum DiagnosticCancelled {
  Cancelled(String)
}

///|
fn progress_checkpoint(
  control : DiagnosticControl,
  on_progress : (DiagnosticProgress) -> Unit,
  progress : DiagnosticProgress,
) -> Result[Unit, DiagnosticCancelled] {
  notify_stage(control, progress.phase)
  on_progress(progress)
  if should_cancel(control) {
    Err(Cancelled(progress.phase))
  } else {
    Ok(())
  }
}

///|
pub fn item_checkpoint(
  control : DiagnosticControl,
  on_item : (DiagnosticItemProgress) -> Unit,
  progress : DiagnosticItemProgress,
) -> Result[Unit, DiagnosticCancelled] {
  on_item(progress)
  if should_cancel(control) {
    Err(Cancelled(progress.phase))
  } else {
    Ok(())
  }
}
