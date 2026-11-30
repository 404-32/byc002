///|
enum Command {
  Diagnose
  Batch
  Analyze
  Verify
}

///|
enum DiagnosticFormat {
  Text
  Json
  Html
  Csv
  Svg
  GeoJson
}

///|
struct CliOptions {
  command : Command
  path : String
  json_output : Bool
  diagnostic_format : DiagnosticFormat
  error_json : Bool
  output_path : String?
  edge_id : String?
  multi_fault_strategy : @core.MultiFaultStrategy
  policy : @core.InferencePolicy
  profile : @core.DiagnosticProfile
  arbitration_weights : @core.ArbitrationWeights
  cancel_file : String?
  recover_stale_lock : Bool
  progress_json : Bool
  timing_json : Bool
  test_pause_before_publish : String?
  test_pause_after_publish : String?
}

///|
struct ExecutionOutcome {
  output : String
  control : @core.DiagnosticControl?
  exit_code : Int32
}

///|
struct BatchJobResult {
  id : String
  status : String
  exit_code : Int32
  category : String
  message : String
  trace_id : String
  primary_class : String
  critical_count : Int32
  input_sha256 : String
  config_sha256 : String
  engine_version : String
  profile_version : String
  multi_fault_strategy : String
}

///|
enum FailureKind {
  Usage
  Input
  Topology
  Output
  Cancelled
}

///|
struct CliFailure {
  kind : FailureKind
  message : String
}

///|
fn failure_category(kind : FailureKind) -> String {
  match kind {
    Usage => "usage"
    Input => "input"
    Topology => "topology"
    Output => "output"
    Cancelled => "cancelled"
  }
}

///|
fn failure_exit_code(kind : FailureKind) -> Int32 {
  match kind {
    Usage | Input => 2
    Topology => 3
    Output => 4
    Cancelled => 5
  }
}

///|
fn analysis_failure(error : @core.AnalysisError) -> CliFailure {
  match error {
    Parse(message) | InvalidInput(message) => { kind: Input, message, }
    Topology(message) => { kind: Topology, message, }
  }
}

///|
enum CliParseError {
  MissingCommand
  UnknownCommand(String)
  MissingPath
  MissingValue(String)
  UnknownOption(String)
  InvalidValue(String)
}

///|
fn cli_error_text(error : CliParseError) -> String {
  match error {
    MissingCommand => "missing command"
    UnknownCommand(command) => "unknown command '" + command + "'"
    MissingPath => "missing input JSON path"
    MissingValue(option) => "missing value after " + option
    UnknownOption(option) => "unknown option " + option
    InvalidValue(option) => "invalid value for " + option
  }
}

///|
fn parse_positive_double(value : String) -> Double? {
  let number = @string.parse_double(value) catch { _ => return None }
  if number > 0.0 && number - number == 0.0 {
    Some(number)
  } else {
    None
  }
}

///|
fn parse_non_negative_double(value : String) -> Double? {
  let number = @string.parse_double(value) catch { _ => return None }
  if number >= 0.0 && number - number == 0.0 {
    Some(number)
  } else {
    None
  }
}

///|
fn parse_cli(args : Array[String]) -> Result[CliOptions, CliParseError] {
  let offset = if args.length() > 1 && args[1].has_suffix(".js") {
    2
  } else {
    1
  }
  if args.length() <= offset {
    return Err(MissingCommand)
  }
  let command = match args[offset] {
    "diagnose" => Diagnose
    "batch" => Batch
    "analyze" => Analyze
    "verify" => Verify
    other => return Err(UnknownCommand(other))
  }
  let path_index = offset + 1
  if args.length() <= path_index || args[path_index].has_prefix("-") {
    return Err(MissingPath)
  }
  let mut json_output = false
  let mut diagnostic_format = DiagnosticFormat::Text
  let mut error_json = false
  let mut output_path : String? = None
  let mut cancel_file : String? = None
  let mut recover_stale_lock = false
  let mut progress_json = false
  let mut timing_json = false
  let mut test_pause_before_publish : String? = None
  let mut test_pause_after_publish : String? = None
  let mut edge_id : String? = None
  let mut multi_fault_strategy = @core.MultiFaultStrategy::Greedy
  let mut profile_version = "default-2026.11"
  let mut undervoltage_ratio : Double? = None
  let mut overvoltage_ratio : Double? = None
  let mut sag_ratio : Double? = None
  let mut swell_ratio : Double? = None
  let mut supply_scale : Double? = None
  let mut measurement_scale : Double? = None
  let mut topology_scale : Double? = None
  let mut model_scale : Double? = None
  let mut half_life = 120.0
  let mut prior = 0.18
  let mut index = path_index + 1
  while index < args.length() {
    match args[index] {
      "--json" => {
        json_output = true
        diagnostic_format = DiagnosticFormat::Json
        index += 1
      }
      "--format" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--format"))
        }
        diagnostic_format = match args[index + 1] {
          "text" => DiagnosticFormat::Text
          "json" => {
            json_output = true
            DiagnosticFormat::Json
          }
          "html" => DiagnosticFormat::Html
          "csv" => DiagnosticFormat::Csv
          "svg" => DiagnosticFormat::Svg
          "geojson" => DiagnosticFormat::GeoJson
          _ => return Err(InvalidValue("--format"))
        }
        index += 2
      }
      "--error-json" => {
        error_json = true
        index += 1
      }
      "--out" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--out"))
        }
        output_path = Some(args[index + 1])
        index += 2
      }
      "--cancel-file" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--cancel-file"))
        }
        cancel_file = Some(args[index + 1])
        index += 2
      }
      "--recover-stale-lock" => {
        recover_stale_lock = true
        index += 1
      }
      "--progress-json" => {
        progress_json = true
        index += 1
      }
      "--timing-json" => {
        timing_json = true
        index += 1
      }
      "--test-pause-before-publish" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--test-pause-before-publish"))
        }
        test_pause_before_publish = Some(args[index + 1])
        index += 2
      }
      "--test-pause-after-publish" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--test-pause-after-publish"))
        }
        test_pause_after_publish = Some(args[index + 1])
        index += 2
      }
      "--multi-fault-strategy" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--multi-fault-strategy"))
        }
        multi_fault_strategy = match args[index + 1] {
          "greedy" => @core.MultiFaultStrategy::Greedy
          "set-cover" => @core.MultiFaultStrategy::SetCover
          _ => return Err(InvalidValue("--multi-fault-strategy"))
        }
        index += 2
      }
      "--edge" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--edge"))
        }
        edge_id = Some(args[index + 1])
        index += 2
      }
      "--half-life" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--half-life"))
        }
        half_life = match parse_positive_double(args[index + 1]) {
          Some(value) => value
          None => return Err(InvalidValue("--half-life"))
        }
        index += 2
      }
      "--prior" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--prior"))
        }
        prior = match parse_positive_double(args[index + 1]) {
          Some(value) => value
          None => return Err(InvalidValue("--prior"))
        }
        index += 2
      }
      "--profile-version" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--profile-version"))
        }
        profile_version = args[index + 1]
        index += 2
      }
      "--undervoltage-ratio" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--undervoltage-ratio"))
        }
        undervoltage_ratio = match parse_positive_double(args[index + 1]) {
          Some(value) => Some(value)
          None => return Err(InvalidValue("--undervoltage-ratio"))
        }
        index += 2
      }
      "--overvoltage-ratio" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--overvoltage-ratio"))
        }
        overvoltage_ratio = match parse_positive_double(args[index + 1]) {
          Some(value) => Some(value)
          None => return Err(InvalidValue("--overvoltage-ratio"))
        }
        index += 2
      }
      "--sag-ratio" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--sag-ratio"))
        }
        sag_ratio = match parse_positive_double(args[index + 1]) {
          Some(value) => Some(value)
          None => return Err(InvalidValue("--sag-ratio"))
        }
        index += 2
      }
      "--swell-ratio" => {
        if index + 1 >= args.length() {
          return Err(MissingValue("--swell-ratio"))
        }
        swell_ratio = match parse_positive_double(args[index + 1]) {
          Some(value) => Some(value)
          None => return Err(InvalidValue("--swell-ratio"))
        }
        index += 2
      }
      "--supply-scale"
      | "--measurement-scale"
      | "--topology-scale"
      | "--model-scale" => {
        if index + 1 >= args.length() {
          return Err(MissingValue(args[index]))
        }
        let value = match parse_non_negative_double(args[index + 1]) {
          Some(value) => value
          None => return Err(InvalidValue(args[index]))
        }
        match args[index] {
          "--supply-scale" => supply_scale = Some(value)
          "--measurement-scale" => measurement_scale = Some(value)
          "--topology-scale" => topology_scale = Some(value)
          _ => model_scale = Some(value)
        }
        index += 2
      }
      option => return Err(UnknownOption(option))
    }
  }
  match (command, cancel_file) {
    (Diagnose | Batch, _) | (_, None) => ()
    _ => return Err(InvalidValue("--cancel-file"))
  }
  match (command, diagnostic_format) {
    (Analyze | Verify, Text | Json)
    | (Diagnose | Batch, Text | Json)
    | (Diagnose, Html | Csv | Svg | GeoJson) => ()
    _ => return Err(InvalidValue("--format"))
  }
  Ok({
    command,
    path: args[path_index],
    json_output,
    diagnostic_format,
    error_json,
    output_path,
    cancel_file,
    recover_stale_lock,
    progress_json,
    timing_json,
    test_pause_before_publish,
    test_pause_after_publish,
    edge_id,
    multi_fault_strategy,
    policy: @core.InferencePolicy::balanced(half_life, prior),
    profile: @core.DiagnosticProfile::new(
      profile_version,
      undervoltage_ratio=match undervoltage_ratio {
        Some(value) => value
        None => 0.90
      },
      overvoltage_ratio=match overvoltage_ratio {
        Some(value) => value
        None => 1.10
      },
      sag_ratio=match sag_ratio {
        Some(value) => value
        None => 0.90
      },
      swell_ratio=match swell_ratio {
        Some(value) => value
        None => 1.10
      },
    ),
    arbitration_weights: @core.ArbitrationWeights::new(
      supply_scale=match supply_scale {
        Some(value) => value
        None => 1.0
      },
      measurement_scale=match measurement_scale {
        Some(value) => value
        None => 1.0
      },
      topology_scale=match topology_scale {
        Some(value) => value
        None => 1.0
      },
      model_scale=match model_scale {
        Some(value) => value
        None => 1.0
      },
    ),
  })
}

///|
fn usage() -> String {
  (
    #|GridDiagnose - multi-model low-voltage distribution diagnostics
    #|
    #|Usage:
    #|  griddiagnose diagnose INPUT.json [--json] [--out NEW_FILE] [--multi-fault-strategy greedy|set-cover]
    #|  griddiagnose batch MANIFEST.json [--json] [--out NEW_FILE] [--cancel-file FILE]
    #|  griddiagnose analyze INPUT.json [--json] [--out NEW_FILE] [--half-life SECONDS] [--prior WEIGHT]
    #|  griddiagnose verify  INPUT.json [--edge EDGE_ID] [--json] [--out NEW_FILE]
    #|
    #|Options:
    #|  --error-json  Write machine-readable errors to stderr
    #|  --format text|json|html|csv|svg|geojson  Select the report format
    #|  --out FILE    Write a new file; existing targets are rejected
    #|  --cancel-file FILE  Stop cooperatively when the marker file appears
    #|  --progress-json  Emit monotonic progress events to stderr
    #|  --timing-json  Emit elapsed time and output size to stderr
    #|  --test-pause-before-publish MARKER  Fault-injection test hook
    #|  --test-pause-after-publish MARKER   Fault-injection test hook
    #|  --recover-stale-lock  Remove an explicitly abandoned output lock
    #|  --profile-version NAME  Label a custom diagnostic profile
    #|  --undervoltage-ratio R  Set snapshot undervoltage ratio
    #|  --overvoltage-ratio R   Set snapshot overvoltage ratio
    #|  --sag-ratio R / --swell-ratio R  Set voltage-series limits
    #|  --supply-scale R / --measurement-scale R / --topology-scale R
    #|  --model-scale R  Scale arbitration evidence classes
    #|
    #|Examples:
    #|  griddiagnose diagnose examples/griddiagnose_multimodel.json
    #|  griddiagnose analyze examples/branch_fault.json
    #|  griddiagnose verify examples/restore_case.json --edge E17 --json
  )
}

///|
fn join_ids(values : Array[String]) -> String {
  if values.length() == 0 {
    "(none)"
  } else {
    values.join(", ")
  }
}

///|
fn percent(value : Double) -> String {
  (value * 100.0).to_string() + "%"
}

///|
fn analyze_text(
  document : @core.InputDocument,
  result : @core.InferenceResult,
) -> String {
  let top = match result.top() {
    Some(value) => value
    None => return "No fault candidates were generated."
  }
  let mut output = "GridDiagnose outage fault localization\n"
  output += "Analysis time: " + result.analysis_time.to_string() + " s\n"
  output += "Observations used: " +
    result.used_observation_count.to_string() +
    "\n\n"
  output += "Top candidate: " + top.edge_id + " [" + top.section + "]\n"
  output += "Fault node: " + top.fault_node_id + "\n"
  output += "Confidence: " + percent(top.confidence) + "\n"
  output += "Affected meters (" +
    top.affected_meter_ids.length().to_string() +
    "): "
  output += join_ids(top.affected_meter_ids) + "\n"
  output += "Supporting nodes: " + join_ids(top.supporting_node_ids) + "\n"
  output += "Contradicting nodes: " +
    join_ids(top.contradicting_node_ids) +
    "\n"
  output += "Blind nodes: " + join_ids(top.blind_node_ids) + "\n\n"
  output += "Candidate ranking:\n"
  let limit = if result.candidates.length() < 5 {
    result.candidates.length()
  } else {
    5
  }
  for index in 0..<limit {
    let candidate = result.candidates[index]
    output += "  " + (index + 1).to_string() + ". "
    output += candidate.edge_id + " [" + candidate.section + "]  "
    output += percent(candidate.confidence) + "\n"
  }
  if result.warnings.length() > 0 {
    output += "\nWarnings:\n"
    for warning in result.warnings {
      output += "  - " + warning + "\n"
    }
  }
  let _ = document
  output
}

///|
fn restore_text(report : @core.RestoreReport) -> String {
  let mut output = "GridDiagnose restoration verification\n"
  output += "Fault edge: " + report.fault_edge_id + "\n"
  output += "Status: " + report.status.to_string() + "\n"
  output += "Expected affected: " +
    report.expected_affected_meter_ids.length().to_string() +
    "\n"
  output += "Restored: " + report.restored_meter_ids.length().to_string() + "\n"
  output += "Still out: " +
    report.still_out_meter_ids.length().to_string() +
    "\n"
  output += "Unknown: " + report.unknown_meter_ids.length().to_string() + "\n"
  if report.unexpected_outage_node_ids.length() > 0 {
    output += "Unexpected outage outside the repaired section: "
    output += join_ids(report.unexpected_outage_node_ids) + "\n"
  }
  output
}

///|
fn diagnostic_text(report : @core.DiagnosticReport) -> String {
  let mut output = "GridDiagnose combined diagnostic report\n"
  output += "Analysis time: " + report.analysis_time.to_string() + " s\n"
  output += "Critical findings: " + report.critical_count.to_string() + "\n"
  output += "Warnings: " + report.warning_count.to_string() + "\n\n"
  output += "Primary diagnosis: " + report.arbitration.primary_class.to_string()
  output += " (" + percent(report.arbitration.overall_confidence) + ")\n"
  output += "Decision margin: " +
    percent(report.arbitration.decision_margin) +
    "\n"
  for cause in report.arbitration.causes {
    output += "  [" + cause.class.to_string() + "] "
    output += percent(cause.confidence) + " -> "
    output += join_ids(cause.subject_ids) + "\n"
  }
  if report.arbitration.independent_evidence_sources.length() > 0 {
    output += "  independent evidence: "
    output += join_ids(report.arbitration.independent_evidence_sources) + "\n"
  }
  if report.arbitration.undetermined_reasons.length() > 0 {
    output += "  undetermined:\n"
    for reason in report.arbitration.undetermined_reasons {
      output += "    - " + reason + "\n"
    }
  }
  for conflict in report.arbitration.conflicts {
    output += "  conflict: " + conflict + "\n"
  }
  output += "Evidence scoring:\n"
  for contribution in report.arbitration.contributions {
    output += "  " +
      contribution.cause_class.to_string() +
      "/" +
      contribution.feature
    output += " = " + contribution.weight.to_string() + "\n"
  }
  output += "\n"
  match report.topology {
    Some(topology) => {
      output += "Topology: " + topology.status + "\n"
      output += "  nodes=" + topology.node_count.to_string()
      output += " edges=" + topology.edge_count.to_string()
      output += " components=" + topology.connected_components.to_string()
      output += " cycles=" + topology.cycle_rank.to_string() + "\n"
    }
    None => output += "Topology: not supplied\n"
  }
  match report.outage {
    Some(outage) => {
      output += "\nOutage hypotheses: " +
        outage.faults.length().to_string() +
        "\n"
      for hypothesis in outage.faults {
        let candidate = hypothesis.candidate
        output += "  " + hypothesis.rank.to_string() + ". "
        output += candidate.edge_id + " [" + candidate.section + "] "
        output += "stage confidence " + percent(candidate.confidence) + "\n"
        output += "     affected: "
        output += join_ids(candidate.affected_meter_ids) + "\n"
      }
      if outage.residual_outage_meter_ids.length() > 0 {
        output += "  unexplained: "
        output += join_ids(outage.residual_outage_meter_ids) + "\n"
      }
    }
    None => output += "\nOutage hypotheses: not run\n"
  }
  output += "\nPhase findings: " +
    report.phase.findings.length().to_string() +
    "\n"
  for finding in report.phase.findings {
    output += "  [" +
      finding.severity.to_string() +
      "] " +
      finding.node_id +
      " "
    output += finding.kind.to_string() + ": " + finding.summary + "\n"
  }
  output += "\nPower-quality events: " +
    report.power_quality.events.length().to_string() +
    "\n"
  for event in report.power_quality.events {
    output += "  [" + event.severity.to_string() + "] " + event.node_id + " "
    output += event.kind.to_string() +
      " for " +
      event.duration_sec.to_string() +
      " s"
    output += ", deviation " + event.deviation_percent.to_string() + "%\n"
  }
  output += "\nTelemetry findings: " +
    report.telemetry.findings.length().to_string() +
    "\n"
  for finding in report.telemetry.findings {
    output += "  [" +
      finding.severity.to_string() +
      "] " +
      finding.node_id +
      " "
    output += finding.kind.to_string() + ": " + finding.summary + "\n"
  }
  if report.warnings.length() > 0 {
    output += "\nWarnings:\n"
    for warning in report.warnings {
      output += "  - " + warning + "\n"
    }
  }
  output
}

///|
fn analysis_json(
  document : @core.InputDocument,
  result : @core.InferenceResult,
) -> String {
  let object : Map[String, Json] = Map([
    ("network", @core.network_to_json(document.network)),
    ("analysed_observations", @core.observations_to_json(document.observations)),
    ("analysis", @core.result_to_json(result)),
  ])
  let restoration = match document.confirmed_fault_edge_id {
    Some(edge_id) => {
      let report = @core.verify_restoration(
        document.network,
        edge_id,
        document.observations,
        document.analysis_time,
      ) catch {
        _ => return Json::object(object).stringify(indent=2)
      }
      Some(@core.restore_to_json(report))
    }
    None => None
  }
  match restoration {
    Some(value) => object.set("restoration", value)
    None => ()
  }
  Json::object(object).stringify(indent=2)
}

///|
fn progress_to_json(progress : @core.DiagnosticProgress) -> String {
  let object : Map[String, Json] = Map([
    ("schema", Json::string("griddiagnose.progress.v1")),
    ("phase", Json::string(progress.phase)),
    ("current_model", Json::string(progress.current_model)),
    ("current_object_id", Json::string(progress.current_object_id)),
    ("completed_steps", Json::number(progress.completed_steps.to_double())),
    ("total_steps", Json::number(progress.total_steps.to_double())),
    ("processed_nodes", Json::number(progress.processed_nodes.to_double())),
    ("total_nodes", Json::number(progress.total_nodes.to_double())),
    (
      "processed_observations",
      Json::number(progress.processed_observations.to_double()),
    ),
    (
      "total_observations",
      Json::number(progress.total_observations.to_double()),
    ),
    ("processed_samples", Json::number(progress.processed_samples.to_double())),
    ("total_samples", Json::number(progress.total_samples.to_double())),
    ("fraction", Json::number(progress.fraction())),
  ])
  Json::object(object).stringify()
}

///|
fn progress_at_phase(
  progress : @core.DiagnosticProgress,
  phase : String,
  completed_steps : Int32,
) -> @core.DiagnosticProgress {
  {
    phase,
    current_model: progress.current_model,
    current_object_id: progress.current_object_id,
    completed_steps,
    total_steps: progress.total_steps,
    processed_nodes: progress.processed_nodes,
    total_nodes: progress.total_nodes,
    processed_observations: progress.processed_observations,
    total_observations: progress.total_observations,
    processed_samples: progress.processed_samples,
    total_samples: progress.total_samples,
    remaining_steps: progress.total_steps - completed_steps,
  }
}

///|
fn cancelled_failure(stage : String) -> CliFailure {
  {
    kind: Cancelled,
    message: "diagnostic cancelled during stage '" + stage + "'",
  }
}

///|
fn path_is_absolute(path : String) -> Bool {
  if path.has_prefix("/") {
    return true
  }
  path.length() >= 2 && path.get_char(1) is Some(':')
}

///|
fn parent_directory(path : String) -> String {
  let mut separator = -1
  for index in 0..<path.length() {
    match path.get_char(index) {
      Some('/') | Some('\\') => separator = index
      _ => ()
    }
  }
  if separator < 0 {
    "."
  } else if separator == 0 {
    path[:1].to_owned()
  } else {
    path[:separator].to_owned()
  }
}

///|
fn resolve_batch_input(manifest_path : String, input_path : String) -> String {
  if path_is_absolute(input_path) {
    input_path
  } else {
    parent_directory(manifest_path) + "/" + input_path
  }
}

///|
fn batch_result_json(result : BatchJobResult) -> Json {
  Json::object(
    Map([
      ("id", Json::string(result.id)),
      ("status", Json::string(result.status)),
      ("exit_code", Json::number(result.exit_code.to_double())),
      ("category", Json::string(result.category)),
      ("message", Json::string(result.message)),
      ("trace_id", Json::string(result.trace_id)),
      ("primary_class", Json::string(result.primary_class)),
      ("critical_count", Json::number(result.critical_count.to_double())),
      ("input_sha256", Json::string(result.input_sha256)),
      ("config_sha256", Json::string(result.config_sha256)),
      ("engine_version", Json::string(result.engine_version)),
      ("profile_version", Json::string(result.profile_version)),
      ("multi_fault_strategy", Json::string(result.multi_fault_strategy)),
    ]),
  )
}

///|
fn batch_json(
  manifest : @core.BatchManifest,
  results : Array[BatchJobResult],
  exit_code : Int32,
) -> String {
  let passed = results.fold(init=0, fn(count, result) {
    if result.status == "pass" {
      count + 1
    } else {
      count
    }
  })
  let object : Map[String, Json] = Map([
    ("schema", Json::string("griddiagnose.batch-result.v1")),
    ("manifest_sha256", Json::string(manifest.manifest_sha256)),
    ("total", Json::number(results.length().to_double())),
    ("passed", Json::number(passed.to_double())),
    ("failed", Json::number((results.length() - passed).to_double())),
    ("all_passed", Json::boolean(exit_code == 0)),
    ("exit_code", Json::number(exit_code.to_double())),
    ("results", Json::array(results.map(batch_result_json))),
  ])
  Json::object(object).stringify(indent=2)
}

///|
fn batch_text(
  manifest : @core.BatchManifest,
  results : Array[BatchJobResult],
  exit_code : Int32,
) -> String {
  let mut output = "GridDiagnose native batch replay\n"
  output += "Manifest SHA-256: " + manifest.manifest_sha256 + "\n"
  output += "Jobs: " + results.length().to_string() + "\n"
  for result in results {
    output += "  [" + result.status + "] " + result.id
    if result.status != "pass" {
      output += " (" + result.category + "): " + result.message
    } else {
      output += " " + result.primary_class + " trace=" + result.trace_id
    }
    output += "\n"
  }
  output += "Exit code: " + exit_code.to_string() + "\n"
  output
}

///|
fn failed_batch_job(
  id : String,
  category : String,
  exit_code : Int32,
  message : String,
) -> BatchJobResult {
  {
    id,
    status: "fail",
    exit_code,
    category,
    message,
    trace_id: "",
    primary_class: "",
    critical_count: 0,
    input_sha256: "",
    config_sha256: "",
    engine_version: "",
    profile_version: "",
    multi_fault_strategy: "",
  }
}

///|
fn run_batch_job(
  options : CliOptions,
  manifest_path : String,
  job : @core.BatchJob,
  control : @core.DiagnosticControl,
) -> BatchJobResult {
  let input_path = resolve_batch_input(manifest_path, job.input)
  let source = @fs.read_file_to_string(input_path) catch {
    @fs.IOError::IOError(message) =>
      return failed_batch_job(
        job.id,
        "input",
        2,
        "cannot read '" + input_path + "': " + message,
      )
  }
  let input = @core.parse_diagnostic_input(source) catch {
    error => {
      let failure = analysis_failure(error)
      return failed_batch_job(
        job.id,
        failure_category(failure.kind),
        failure_exit_code(failure.kind),
        failure.message,
      )
    }
  }
  let report_progress = fn(progress : @core.DiagnosticProgress) {
    if options.progress_json {
      eprintln(
        Json::object(
          Map([
            ("schema", Json::string("griddiagnose.batch-progress.v1")),
            ("job_id", Json::string(job.id)),
            ("phase", Json::string(progress.phase)),
            ("fraction", Json::number(progress.fraction())),
            (
              "processed_nodes",
              Json::number(progress.processed_nodes.to_double()),
            ),
            ("total_nodes", Json::number(progress.total_nodes.to_double())),
          ]),
        ).stringify(),
      )
    }
  }
  let strategy = match job.config {
    Some(value) => value.multi_fault_strategy
    None => options.multi_fault_strategy
  }
  let profile = match job.config {
    Some(value) => value.profile
    None => options.profile
  }
  let weights = match job.config {
    Some(value) => value.weights
    None => options.arbitration_weights
  }
  let outcome = @core.run_diagnostic_with_progress(
    input,
    multi_fault_strategy=strategy,
    profile~,
    weights~,
    control~,
    on_progress=report_progress,
  )
  match outcome {
    Ok(report) =>
      {
        id: job.id,
        status: "pass",
        exit_code: 0,
        category: "",
        message: "",
        trace_id: report.provenance.trace_id,
        primary_class: report.arbitration.primary_class.to_string(),
        critical_count: report.critical_count,
        input_sha256: report.provenance.input_sha256,
        config_sha256: report.provenance.config_sha256,
        engine_version: report.provenance.engine_version,
        profile_version: report.provenance.profile_version,
        multi_fault_strategy: report.provenance.multi_fault_strategy.to_string(),
      }
    Err(@core.DiagnosticCancelled::Cancelled(stage)) =>
      failed_batch_job(
        job.id,
        "cancelled",
        5,
        "cancelled during stage '" + stage + "'",
      )
  }
}

///|
fn execute(options : CliOptions) -> Result[ExecutionOutcome, CliFailure] {
  let source = @fs.read_file_to_string(options.path) catch {
    @fs.IOError::IOError(message) =>
      return Err({
        kind: Input,
        message: "cannot read '" + options.path + "': " + message,
      })
  }
  match options.command {
    Batch => {
      let manifest = @core.parse_batch_manifest(source) catch {
        error => return Err(analysis_failure(error))
      }
      let control = match options.cancel_file {
        Some(path) =>
          @host.cancel_file_control(@core.DiagnosticControl::new(), path)
        None => @core.DiagnosticControl::new()
      }
      let results : Array[BatchJobResult] = []
      let mut cancelled = false
      let mut any_failed = false
      for job in manifest.jobs {
        if @core.should_cancel(control) {
          cancelled = true
          results.push(
            failed_batch_job(
              "__batch__", "cancelled", 5, "cancelled before starting the next job",
            ),
          )
          break
        }
        let result = run_batch_job(options, options.path, job, control)
        if result.status != "pass" {
          any_failed = true
        }
        if result.exit_code == 5 {
          cancelled = true
        }
        results.push(result)
      }
      let exit_code = if cancelled { 5 } else if any_failed { 2 } else { 0 }
      let output = match options.diagnostic_format {
        Json => batch_json(manifest, results, exit_code)
        _ => batch_text(manifest, results, exit_code)
      }
      Ok({ output, control: Some(control), exit_code, })
    }
    Diagnose => {
      let input = @core.parse_diagnostic_input(source) catch {
        error => return Err(analysis_failure(error))
      }
      let control = match options.cancel_file {
        Some(path) =>
          @host.cancel_file_control(@core.DiagnosticControl::new(), path)
        None => @core.DiagnosticControl::new()
      }
      let mut latest_progress : @core.DiagnosticProgress? = None
      let report_progress = fn(progress) {
        latest_progress = Some(progress)
        if options.progress_json {
          eprintln(progress_to_json(progress))
        }
      }
      let outcome = @core.run_diagnostic_with_progress(
        input,
        multi_fault_strategy=options.multi_fault_strategy,
        profile=options.profile,
        weights=options.arbitration_weights,
        control~,
        on_progress=report_progress,
      )
      let report = match outcome {
        Ok(value) => value
        Err(@core.DiagnosticCancelled::Cancelled(stage)) =>
          return Err(cancelled_failure(stage))
      }
      @core.notify_stage(control, "serialization_before")
      match latest_progress {
        Some(progress) => {
          let progress = progress_at_phase(progress, "serialization_before", 10)
          if options.progress_json {
            eprintln(progress_to_json(progress))
          }
        }
        None => ()
      }
      if @core.should_cancel(control) {
        return Err(cancelled_failure("serialization_before"))
      }
      let output = match options.diagnostic_format {
        Json => @core.diagnostic_json_string(report)
        Html => @core.diagnostic_report_html(report)
        Csv => @core.diagnostic_report_csv(report)
        Svg =>
          match input.network {
            Some(network) => @core.diagnostic_report_svg(report, network)
            None =>
              return Err({
                kind: Input,
                message: "SVG report requires a radial network",
              })
          }
        GeoJson =>
          match input.network {
            Some(network) => @core.diagnostic_report_geojson(report, network)
            None =>
              return Err({
                kind: Input,
                message: "GeoJSON report requires a network",
              })
          }
        Text => diagnostic_text(report)
      }
      Ok({ output, control: Some(control), exit_code: 0, })
    }
    Analyze => {
      let document = @core.parse_input(source) catch {
        error => return Err(analysis_failure(error))
      }
      let result = @core.infer_faults(
        document.network,
        document.observations,
        document.analysis_time,
        policy=options.policy,
      ) catch {
        error => return Err(analysis_failure(error))
      }
      if options.json_output {
        Ok({
          output: analysis_json(document, result),
          control: None,
          exit_code: 0,
        })
      } else {
        Ok({
          output: analyze_text(document, result),
          control: None,
          exit_code: 0,
        })
      }
    }
    Verify => {
      let document = @core.parse_input(source) catch {
        error => return Err(analysis_failure(error))
      }
      let edge_id = match options.edge_id {
        Some(value) => value
        None =>
          match document.confirmed_fault_edge_id {
            Some(value) => value
            None =>
              return Err({
                kind: Input,
                message: "missing --edge and no confirmed_fault_edge_id in input",
              })
          }
      }
      let report = @core.verify_restoration(
        document.network,
        edge_id,
        document.observations,
        document.analysis_time,
      ) catch {
        error => return Err(analysis_failure(error))
      }
      if options.json_output {
        Ok({
          output: @core.restore_json_string(report),
          control: None,
          exit_code: 0,
        })
      } else {
        Ok({ output: restore_text(report), control: None, exit_code: 0, })
      }
    }
  }
}

///|
/// Bounded spin used only by cross-process crash-injection tests. The process
/// is expected to be terminated after the marker appears.
fn pause_for_fault_test(marker : String) -> Unit {
  @fs.write_string_to_file(marker, "ready") catch {
    @fs.IOError::IOError(_) => ()
  }
  let mut spins = 0
  while spins < 20_000_000 {
    if @fs.path_exists(marker + ".release") {
      return
    }
    spins += 1
  }
}

///|
fn write_output(
  path : String,
  output : String,
  recover_stale_lock : Bool,
  control : @core.DiagnosticControl?,
  pause_before_publish : String?,
  pause_after_publish : String?,
) -> Result[Unit, CliFailure] {
  if @utf8.encode(output).length() > @core.max_diagnostic_output_bytes {
    return Err({
      kind: Output,
      message: "serialized report exceeds the diagnostic output byte limit",
    })
  }
  let target_exists = @fs.path_exists(path)
  if recover_stale_lock &&
    !@host.recover_stale_output_lock(path + ".griddiagnose.lock") {
    return Err({
      kind: Output,
      message: "cannot recover stale output lock for '" + path + "'",
    })
  }
  if recover_stale_lock && !@host.recover_abandoned_output_stages(path) {
    return Err({
      kind: Output,
      message: "cannot remove abandoned output staging for '" + path + "'",
    })
  }
  if target_exists {
    return Err({
      kind: Output,
      message: "refusing to overwrite existing output '" + path + "'",
    })
  }
  match control {
    Some(value) => {
      @core.notify_stage(value, "write_before")
      if @core.should_cancel(value) {
        return Err(cancelled_failure("write_before"))
      }
    }
    None => ()
  }
  let lock_path = path + ".griddiagnose.lock"
  if !@host.try_acquire_output_lock(lock_path) {
    return Err({
      kind: Output,
      message: "output target is locked or cannot be acquired: '" + path + "'",
    })
  }
  if @fs.path_exists(path) {
    @host.release_output_lock(lock_path)
    return Err({
      kind: Output,
      message: "refusing to overwrite existing output '" + path + "'",
    })
  }
  let before_publish = fn() {
    match pause_before_publish {
      Some(marker) => pause_for_fault_test(marker)
      None => ()
    }
  }
  if !@host.write_new_atomic_file_with_hook(path, output + "\n", before_publish) {
    @host.release_output_lock(lock_path)
    return Err({
      kind: Output,
      message: "cannot atomically write '" + path + "'",
    })
  }
  match pause_after_publish {
    Some(marker) => pause_for_fault_test(marker)
    None => ()
  }
  @host.release_output_lock(lock_path)
  match control {
    Some(value) => @core.notify_stage(value, "write_complete")
    None => ()
  }
  Ok(())
}

///|
fn print_failure(error_json : Bool, failure : CliFailure) -> Unit {
  if error_json {
    let object : Map[String, Json] = Map([
      ("status", Json::string("error")),
      ("category", Json::string(failure_category(failure.kind))),
      ("exit_code", Json::number(failure_exit_code(failure.kind).to_double())),
      ("message", Json::string(failure.message)),
    ])
    eprintln(Json::object(object).stringify())
  } else {
    eprintln("griddiagnose: " + failure.message)
  }
}

///|
fn print_timing(
  started : @bench.Timestamp,
  enabled : Bool,
  output_bytes : Int32,
  exit_code : Int32,
) -> Unit {
  if !enabled {
    return
  }
  let elapsed = @bench.monotonic_clock_end(started)
  eprintln(
    Json::object(
      Map([
        ("schema", Json::string("griddiagnose.timing.v1")),
        ("elapsed_seconds", Json::number(elapsed)),
        ("output_bytes", Json::number(output_bytes.to_double())),
        ("exit_code", Json::number(exit_code.to_double())),
      ]),
    ).stringify(),
  )
}

///|
fn main {
  let args = @env.args()
  if args.contains("--version") {
    println(@core.version())
    return
  }
  if args.contains("--help") {
    println(usage())
    return
  }
  let options = match parse_cli(args) {
    Ok(value) => value
    Err(error) => {
      let failure = { kind: Usage, message: cli_error_text(error), }
      print_failure(args.contains("--error-json"), failure)
      if !args.contains("--error-json") {
        eprintln(usage())
      }
      @env.exit(failure_exit_code(failure.kind))
      return
    }
  }
  let started = @bench.monotonic_clock_start()
  match execute(options) {
    Ok(outcome) =>
      match options.output_path {
        Some(path) =>
          match
            write_output(
              path,
              outcome.output,
              options.recover_stale_lock,
              outcome.control,
              options.test_pause_before_publish,
              options.test_pause_after_publish,
            ) {
            Ok(_) => {
              print_timing(
                started,
                options.timing_json,
                @utf8.encode(outcome.output).length() + 1,
                outcome.exit_code,
              )
              if outcome.exit_code != 0 {
                @env.exit(outcome.exit_code)
              }
            }
            Err(failure) => {
              print_failure(options.error_json, failure)
              @env.exit(failure_exit_code(failure.kind))
            }
          }
        None => {
          println(outcome.output)
          print_timing(
            started,
            options.timing_json,
            @utf8.encode(outcome.output).length(),
            outcome.exit_code,
          )
          if outcome.exit_code != 0 {
            @env.exit(outcome.exit_code)
          }
        }
      }
    Err(failure) => {
      print_failure(options.error_json, failure)
      @env.exit(failure_exit_code(failure.kind))
    }
  }
}
