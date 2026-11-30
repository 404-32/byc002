///|
/// Host-side cooperative cancellation backed by a caller-owned marker file.
pub fn cancel_file_control(
  control : @analysis.DiagnosticControl,
  path : String,
) -> @analysis.DiagnosticControl {
  @analysis.DiagnosticControl::new(
    should_cancel=fn() {
      @analysis.should_cancel(control) || (path != "" && @fs.path_exists(path))
    },
    on_stage=fn(stage) { @analysis.notify_stage(control, stage) },
  )
}
