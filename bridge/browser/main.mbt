///|
pub fn version() -> String {
  @core.version()
}

///|
pub fn input_limit_bytes() -> Int32 {
  @core.input_limit_bytes
}

///|
pub fn contract() -> String {
  Json::object(
    Map([
      ("input_schema", Json::string("griddiagnose.input.v1")),
      ("output_schema", Json::string("griddiagnose.diagnosis.v2")),
      ("engine_version", Json::string(version())),
      ("input_limit_bytes", Json::number(input_limit_bytes().to_double())),
    ]),
  ).stringify()
}

///|
pub fn diagnose(source : String) -> String {
  let input = @core.parse_diagnostic_input(source) catch {
    error =>
      return Json::object(
        Map([
          ("status", Json::string("error")),
          ("category", Json::string("input")),
          ("message", Json::string(error.describe())),
        ]),
      ).stringify()
  }
  @core.diagnostic_json_string(@core.run_diagnostic(input))
}

///|
pub fn export_report(source : String, format : String) -> String {
  let input = @core.parse_diagnostic_input(source) catch {
    error =>
      return Json::object(
        Map([
          ("status", Json::string("error")),
          ("category", Json::string("input")),
          ("message", Json::string(error.describe())),
        ]),
      ).stringify()
  }
  let report = @core.run_diagnostic(input)
  let content = match format {
    "json" => @core.diagnostic_json_string(report)
    "html" => @core.diagnostic_report_html(report)
    "csv" => @core.diagnostic_report_csv(report)
    "svg" =>
      match input.network {
        Some(network) => @core.diagnostic_report_svg(report, network)
        None => ""
      }
    "geojson" =>
      match input.network {
        Some(network) => @core.diagnostic_report_geojson(report, network)
        None => ""
      }
    _ =>
      return Json::object(
        Map([
          ("status", Json::string("error")),
          ("category", Json::string("format")),
          ("message", Json::string("unsupported report format")),
        ]),
      ).stringify()
  }
  Json::object(
    Map([
      ("status", Json::string("ok")),
      ("format", Json::string(format)),
      ("content", Json::string(content)),
    ]),
  ).stringify()
}

///|
pub fn apply_candidate(source : String, edge_id : String) -> String {
  let input = @core.parse_diagnostic_input(source) catch {
    error =>
      return Json::object(
        Map([
          ("status", Json::string("error")),
          ("category", Json::string("input")),
          ("message", Json::string(error.describe())),
        ]),
      ).stringify()
  }
  let repaired = @core.apply_candidate_repair(input, edge_id) catch {
    error =>
      return Json::object(
        Map([
          ("status", Json::string("error")),
          ("category", Json::string("candidate")),
          ("message", Json::string(error.describe())),
        ]),
      ).stringify()
  }
  Json::object(
    Map([
      ("input", @core.diagnostic_input_to_json(repaired)),
      ("report", @core.diagnostic_to_json(@core.run_diagnostic(repaired))),
    ]),
  ).stringify()
}

///|
fn main {
  ()
}
