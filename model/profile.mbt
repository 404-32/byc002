///|
pub(all) struct DiagnosticProfile {
  version : String
  phase_present_ratio : Double
  unbalance_warning_percent : Double
  unbalance_critical_percent : Double
  undervoltage_ratio : Double
  overvoltage_ratio : Double
  sag_ratio : Double
  swell_ratio : Double
  minimum_event_duration_sec : Double
  stale_after_sec : Double
  stuck_window_sec : Double
}

///|
pub fn DiagnosticProfile::default() -> DiagnosticProfile {
  {
    version: "default-2026.11",
    phase_present_ratio: 0.15,
    unbalance_warning_percent: 5.0,
    unbalance_critical_percent: 10.0,
    undervoltage_ratio: 0.90,
    overvoltage_ratio: 1.10,
    sag_ratio: 0.90,
    swell_ratio: 1.10,
    minimum_event_duration_sec: 0.02,
    stale_after_sec: 300.0,
    stuck_window_sec: 60.0,
  }
}

///|
pub fn DiagnosticProfile::new(
  version : String,
  phase_present_ratio? : Double,
  unbalance_warning_percent? : Double,
  unbalance_critical_percent? : Double,
  undervoltage_ratio? : Double,
  overvoltage_ratio? : Double,
  sag_ratio? : Double,
  swell_ratio? : Double,
  minimum_event_duration_sec? : Double,
  stale_after_sec? : Double,
  stuck_window_sec? : Double,
) -> DiagnosticProfile {
  let base = DiagnosticProfile::default()
  fn pick(value : Double?, fallback : Double) -> Double {
    match value {
      Some(value) => value
      None => fallback
    }
  }
  {
    version,
    phase_present_ratio: pick(phase_present_ratio, base.phase_present_ratio),
    unbalance_warning_percent: pick(
      unbalance_warning_percent,
      base.unbalance_warning_percent,
    ),
    unbalance_critical_percent: pick(
      unbalance_critical_percent,
      base.unbalance_critical_percent,
    ),
    undervoltage_ratio: pick(undervoltage_ratio, base.undervoltage_ratio),
    overvoltage_ratio: pick(overvoltage_ratio, base.overvoltage_ratio),
    sag_ratio: pick(sag_ratio, base.sag_ratio),
    swell_ratio: pick(swell_ratio, base.swell_ratio),
    minimum_event_duration_sec: pick(
      minimum_event_duration_sec,
      base.minimum_event_duration_sec,
    ),
    stale_after_sec: pick(stale_after_sec, base.stale_after_sec),
    stuck_window_sec: pick(stuck_window_sec, base.stuck_window_sec),
  }
}

///|
pub fn DiagnosticProfile::fingerprint_text(self : DiagnosticProfile) -> String {
  self.version +
  "|phase=" +
  self.phase_present_ratio.to_string() +
  "|unbalance=" +
  self.unbalance_warning_percent.to_string() +
  "," +
  self.unbalance_critical_percent.to_string() +
  "|u=" +
  self.undervoltage_ratio.to_string() +
  "|o=" +
  self.overvoltage_ratio.to_string() +
  "|sag=" +
  self.sag_ratio.to_string() +
  "|swell=" +
  self.swell_ratio.to_string() +
  "|duration=" +
  self.minimum_event_duration_sec.to_string() +
  "|stale=" +
  self.stale_after_sec.to_string() +
  "|stuck=" +
  self.stuck_window_sec.to_string()
}
