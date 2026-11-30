///|
pub let max_diagnostic_output_bytes : Int32 = 16_777_216

///|
/// Immutable serialized diagnostic result. The source report and all caller
/// arrays may be mutated after preparation without changing this snapshot.
pub(all) struct DiagnosticSnapshot {
  json_text : String
  digest : String
  trace_id : String
}

///|
pub fn DiagnosticSnapshot::json_text(self : DiagnosticSnapshot) -> String {
  self.json_text
}

///|
pub fn DiagnosticSnapshot::digest(self : DiagnosticSnapshot) -> String {
  self.digest
}

///|
pub fn DiagnosticSnapshot::trace_id(self : DiagnosticSnapshot) -> String {
  self.trace_id
}

///|
pub fn DiagnosticSnapshot::json_text_limit(
  self : DiagnosticSnapshot,
  limit : Int32,
) -> String raise AnalysisError {
  if limit < 0 {
    raise InvalidInput("output byte limit must be non-negative")
  }
  if @utf8.encode(self.json_text).length() > limit {
    raise InvalidInput("serialized diagnostic exceeds its byte limit")
  }
  self.json_text
}

///|
pub fn prepare_diagnostic_snapshot(
  input : DiagnosticInput,
  multi_fault_strategy? : MultiFaultStrategy,
  profile? : DiagnosticProfile,
  weights? : ArbitrationWeights,
) -> DiagnosticSnapshot {
  let strategy = match multi_fault_strategy {
    Some(value) => value
    None => Greedy
  }
  let profile = match profile {
    Some(value) => value
    None => DiagnosticProfile::default()
  }
  let weights = match weights {
    Some(value) => value
    None => ArbitrationWeights::default()
  }
  let report = @analysis.run_diagnostic(
    input,
    multi_fault_strategy=strategy,
    profile~,
    weights~,
  )
  let text = diagnostic_json_string(report)
  {
    json_text: text,
    digest: @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(text))),
    trace_id: report.provenance.trace_id,
  }
}

///|
pub fn diagnostic_json_string_bounded(
  report : DiagnosticReport,
  max_bytes? : Int32,
) -> String raise AnalysisError {
  let limit = match max_bytes {
    Some(value) => value
    None => max_diagnostic_output_bytes
  }
  if limit < 0 {
    raise InvalidInput("output byte limit must be non-negative")
  }
  let text = diagnostic_json_string(report)
  if @utf8.encode(text).length() > limit {
    raise InvalidInput("serialized diagnostic exceeds its byte limit")
  } else {
    text
  }
}
