///|
pub let max_batch_manifest_bytes : Int32 = 1_048_576

///|
pub let max_batch_jobs : Int32 = 64

///|
pub(all) struct BatchJob {
  id : String
  input : String
  config : BatchJobConfig?
}

///|
pub(all) struct BatchJobConfig {
  multi_fault_strategy : MultiFaultStrategy
  profile : DiagnosticProfile
  weights : ArbitrationWeights
}

///|
pub(all) struct BatchManifest {
  manifest_sha256 : String
  jobs : Array[BatchJob]
}

///|
fn batch_object(value : Json) -> Map[String, Json] raise AnalysisError {
  match value {
    Object(object) => object
    _ => raise InvalidInput("batch manifest entries must be JSON objects")
  }
}

///|
fn batch_string(value : Json, field : String) -> String raise AnalysisError {
  match value {
    String(text) if text != "" => text
    _ => raise InvalidInput("batch field '" + field + "' must be a string")
  }
}

///|
fn batch_only_fields(
  object : Map[String, Json],
  allowed : Array[String],
  context : String,
) -> Unit raise AnalysisError {
  for key in object.keys() {
    if !allowed.contains(key) {
      raise InvalidInput("unknown field '" + context + "." + key + "'")
    }
  }
}

///|
fn batch_positive_optional(
  object : Map[String, Json],
  key : String,
) -> Double? raise AnalysisError {
  match optional_number_value(object, key) {
    None => None
    Some(value) if value > 0.0 => Some(value)
    Some(_) =>
      raise AnalysisError::InvalidInput(
        "batch config '" + key + "' must be positive",
      )
  }
}

///|
fn batch_non_negative_optional(
  object : Map[String, Json],
  key : String,
) -> Double? raise AnalysisError {
  match optional_number_value(object, key) {
    None => None
    Some(value) if value >= 0.0 => Some(value)
    Some(_) =>
      raise AnalysisError::InvalidInput(
        "batch config '" + key + "' must be non-negative",
      )
  }
}

///|
fn parse_batch_config(value : Json) -> BatchJobConfig raise AnalysisError {
  let object = object_of(value)
  ensure_fields(
    object,
    [
      "multi_fault_strategy", "profile_version", "phase_present_ratio", "unbalance_warning_percent",
      "unbalance_critical_percent", "undervoltage_ratio", "overvoltage_ratio", "sag_ratio",
      "swell_ratio", "minimum_event_duration_sec", "stale_after_sec", "stuck_window_sec",
      "supply_scale", "measurement_scale", "topology_scale", "model_scale",
    ],
    "jobs[].config",
  )
  let strategy = match optional_string(object, "multi_fault_strategy") {
    None | Some("greedy") => MultiFaultStrategy::Greedy
    Some("set-cover") => MultiFaultStrategy::SetCover
    Some(_) =>
      raise AnalysisError::InvalidInput(
        "batch multi_fault_strategy must be greedy or set-cover",
      )
  }
  let version = match optional_string(object, "profile_version") {
    Some(value) if value != "" => value
    _ => "default-2026.11"
  }
  let profile = DiagnosticProfile::new(
    version,
    phase_present_ratio?=batch_positive_optional(object, "phase_present_ratio"),
    unbalance_warning_percent?=batch_non_negative_optional(
      object, "unbalance_warning_percent",
    ),
    unbalance_critical_percent?=batch_non_negative_optional(
      object, "unbalance_critical_percent",
    ),
    undervoltage_ratio?=batch_positive_optional(object, "undervoltage_ratio"),
    overvoltage_ratio?=batch_positive_optional(object, "overvoltage_ratio"),
    sag_ratio?=batch_positive_optional(object, "sag_ratio"),
    swell_ratio?=batch_positive_optional(object, "swell_ratio"),
    minimum_event_duration_sec?=batch_positive_optional(
      object, "minimum_event_duration_sec",
    ),
    stale_after_sec?=batch_positive_optional(object, "stale_after_sec"),
    stuck_window_sec?=batch_positive_optional(object, "stuck_window_sec"),
  )
  let weights = ArbitrationWeights::new(
    supply_scale?=batch_non_negative_optional(object, "supply_scale"),
    measurement_scale?=batch_non_negative_optional(object, "measurement_scale"),
    topology_scale?=batch_non_negative_optional(object, "topology_scale"),
    model_scale?=batch_non_negative_optional(object, "model_scale"),
  )
  { multi_fault_strategy: strategy, profile, weights, }
}

///|
/// Parse a bounded batch manifest. Job IDs must be unique and both IDs and
/// paths have explicit length bounds so hostile manifests cannot amplify work.
pub fn parse_batch_manifest(
  source : String,
) -> BatchManifest raise AnalysisError {
  if @utf8.encode(source).length() > max_batch_manifest_bytes {
    raise InvalidInput("batch manifest exceeds its 1 MiB limit")
  }
  let document = @json.parse(source, reject_duplicate_keys=true) catch {
    error => raise Parse(error.to_string())
  }
  let object = batch_object(document)
  batch_only_fields(object, ["schema", "jobs"], "batch")
  let schema = match object.get("schema") {
    Some(String(value)) => value
    _ => raise InvalidInput("batch manifest must contain a string schema")
  }
  if schema != "griddiagnose.batch.v1" {
    raise InvalidInput("batch schema must be griddiagnose.batch.v1")
  }
  let values = match object.get("jobs") {
    Some(Array(items)) => items
    _ => raise InvalidInput("batch jobs must be an array")
  }
  if values.length() == 0 || values.length() > max_batch_jobs {
    raise InvalidInput("batch jobs must contain 1..64 entries")
  }
  let jobs : Array[BatchJob] = []
  let seen_ids : Map[String, Bool] = Map([])
  for index in 0..<values.length() {
    let job = batch_object(values[index])
    batch_only_fields(
      job,
      ["id", "input", "config"],
      "jobs[" + index.to_string() + "]",
    )
    let id = batch_string(
      match job.get("id") {
        Some(value) => value
        None => raise InvalidInput("batch job is missing id")
      },
      "id",
    )
    let input = batch_string(
      match job.get("input") {
        Some(value) => value
        None => raise InvalidInput("batch job is missing input")
      },
      "input",
    )
    if id.length() > 128 {
      raise InvalidInput("batch job id exceeds 128 characters")
    }
    if input.length() > 512 {
      raise InvalidInput("batch input path exceeds 512 characters")
    }
    if seen_ids.get(id) is Some(_) {
      raise InvalidInput("batch job ids must be unique")
    }
    seen_ids.set(id, true)
    let config = match job.get("config") {
      None => None
      Some(value) => Some(parse_batch_config(value))
    }
    jobs.push({ id, input, config, })
  }
  let digest = @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(source)))
  { manifest_sha256: digest, jobs, }
}
