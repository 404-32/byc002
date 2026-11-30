///|
test "CLI parses safe output and structured error flags" {
  let options = parse_cli([
    "griddiagnose", "diagnose", "input.json", "--json", "--error-json", "--out",
    "report.json", "--cancel-file", "stop.flag", "--recover-stale-lock",
  ]).unwrap()
  assert_true(options.json_output)
  assert_true(options.error_json)
  assert_eq(options.output_path, Some("report.json"))
  assert_eq(options.cancel_file, Some("stop.flag"))
  assert_true(options.recover_stale_lock)
  assert_true(options.diagnostic_format is DiagnosticFormat::Json)
}

///|
test "CLI rejects an output flag without a path" {
  let outcome = parse_cli(["griddiagnose", "diagnose", "input.json", "--out"])
  assert_true(outcome is Err(CliParseError::MissingValue("--out")))
}

///|
test "CLI limits cancellation to combined diagnosis" {
  let outcome = parse_cli([
    "griddiagnose", "analyze", "input.json", "--cancel-file", "stop.flag",
  ])
  assert_true(outcome is Err(CliParseError::InvalidValue("--cancel-file")))
}

///|
test "CLI parses diagnostic report formats" {
  let html = parse_cli([
    "griddiagnose", "diagnose", "input.json", "--format", "html",
  ]).unwrap()
  assert_true(html.diagnostic_format is DiagnosticFormat::Html)
  let csv = parse_cli([
    "griddiagnose", "diagnose", "input.json", "--format", "csv",
  ]).unwrap()
  assert_true(csv.diagnostic_format is DiagnosticFormat::Csv)
  let svg = parse_cli([
    "griddiagnose", "diagnose", "input.json", "--format", "svg",
  ]).unwrap()
  assert_true(svg.diagnostic_format is DiagnosticFormat::Svg)
  let geojson = parse_cli([
    "griddiagnose", "diagnose", "input.json", "--format", "geojson",
  ]).unwrap()
  assert_true(geojson.diagnostic_format is DiagnosticFormat::GeoJson)
  let invalid = parse_cli([
    "griddiagnose", "diagnose", "input.json", "--format", "pdf",
  ])
  assert_true(invalid is Err(CliParseError::InvalidValue("--format")))
}

///|
test "CLI failure categories have stable exit codes" {
  assert_eq(failure_exit_code(Usage), 2)
  assert_eq(failure_exit_code(Input), 2)
  assert_eq(failure_exit_code(Topology), 3)
  assert_eq(failure_exit_code(Output), 4)
  assert_eq(failure_exit_code(Cancelled), 5)
}

///|
test "CLI parses multi-fault strategies" {
  let set_cover = parse_cli([
    "griddiagnose", "diagnose", "input.json", "--multi-fault-strategy", "set-cover",
  ]).unwrap()
  assert_true(
    set_cover.multi_fault_strategy is @core.MultiFaultStrategy::SetCover,
  )
  let invalid = parse_cli([
    "griddiagnose", "diagnose", "input.json", "--multi-fault-strategy", "other",
  ])
  assert_true(
    invalid is Err(CliParseError::InvalidValue("--multi-fault-strategy")),
  )
}

///|
test "CLI parses diagnostic profile and arbitration scales" {
  let options = parse_cli([
    "griddiagnose", "diagnose", "input.json", "--profile-version", "site", "--undervoltage-ratio",
    "0.8", "--sag-ratio", "0.85", "--supply-scale", "0.5",
  ]).unwrap()
  assert_eq(options.profile.version, "site")
  assert_eq(options.profile.undervoltage_ratio, 0.8)
  assert_eq(options.profile.sag_ratio, 0.85)
  assert_eq(options.arbitration_weights.supply_scale, 0.5)
}
