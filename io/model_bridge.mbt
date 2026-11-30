///|
using @model {
  type NodeKind,
  type Node,
  type Edge,
  type Network,
  type PowerState,
  type Observation,
  type Candidate,
  type InferenceResult,
  type RestoreReport,
  type AnalysisError,
}

///|
using @analysis {
  type TopologyAssessment,
  type FaultHypothesis,
  type MultiFaultReport,
  type PhaseReading,
  type PhaseFinding,
  type VoltagePoint,
  type VoltageSeries,
  type PowerQualityEvent,
  type TelemetryPoint,
  type TelemetrySeries,
  type TopologyLinkObservation,
  type TelemetryFinding,
  type CauseHypothesis,
  type EvidenceContribution,
  type CausalArbitration,
  type DiagnosticInput,
  type DiagnosticReport,
  type DiagnosticProvenance,
}
