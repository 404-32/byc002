// Stable facade for the 0.12 package split. Implementations live in
// `model`, `analysis`, `io`, and `host`; this package preserves the public
// import path used by existing Native, WebAssembly, and JavaScript clients.

///|
pub using @model {
  type Severity,
  type FindingKind,
  type CausalClass,
  type NodeKind,
  type Node,
  type Edge,
  type Network,
  type PowerState,
  type Observation,
  type InferencePolicy,
  type Candidate,
  type InferenceResult,
  type RestoreState,
  type RestoreReport,
  type AnalysisError,
  type DiagnosticProfile,
}

///|
pub using @analysis {
  type TopologyError,
  type Tree,
  type TopologyAssessment,
  type FaultHypothesis,
  type MultiFaultReport,
  type MultiFaultStrategy,
  type PhaseReading,
  type PhaseFinding,
  type PhaseReport,
  type VoltagePoint,
  type VoltageSeries,
  type PowerQualityEvent,
  type PowerQualityReport,
  type TelemetryPoint,
  type TelemetrySeries,
  type TopologyLinkObservation,
  type TelemetryFinding,
  type TelemetryReport,
  type CauseHypothesis,
  type EvidenceContribution,
  type CausalArbitration,
  type ArbitrationWeights,
  type DiagnosticInput,
  type DiagnosticReport,
  type DiagnosticProvenance,
  type InspectionAction,
  type DiagnosticActionPlan,
  type DiagnosticControl,
  type DiagnosticCancelled,
  input_limit_bytes,
  diagnostic_input_fingerprint_text,
  plan_inspection_actions,
  apply_candidate_repair,
  should_cancel,
  notify_stage,
  run_diagnostic_with_control,
  build_tree,
  downstream_mask,
  downstream_meter_ids,
  all_meter_ids,
  fault_node_for_edge,
  infer_faults,
  verify_restoration,
  infer_multiple_faults,
  infer_multiple_faults_set_cover,
  diagnose_phase,
  diagnose_power_quality,
  diagnose_telemetry,
  arbitrate_causes,
  assess_topology,
  run_diagnostic,
}

///|
pub using @io {
  type InputDocument,
  type DiagnosticSnapshot,
  max_diagnostic_output_bytes,
  parse_input,
  parse_diagnostic_input,
  network_to_json,
  observations_to_json,
  result_to_json,
  restore_to_json,
  result_json_string,
  restore_json_string,
  diagnostic_input_to_json,
  diagnostic_to_json,
  diagnostic_json_string,
  diagnostic_json_string_bounded,
  prepare_diagnostic_snapshot,
  diagnostic_report_html,
  diagnostic_report_csv,
  diagnostic_report_svg,
  diagnostic_report_geojson,
}

///|
/// Public package version. Keep this synchronized with `moon.mod`.
pub fn version() -> String {
  "0.13.2"
}
