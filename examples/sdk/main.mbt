///|
/// Self-contained public-API example. It uses no filesystem or host bridge.
fn main {
  let source =
    #|{
    #|  "schema": "griddiagnose.input.v1",
    #|  "analysis_time": 520,
    #|  "phase_readings": [
    #|    {
    #|      "node_id": "M1",
    #|      "timestamp": 520,
    #|      "a_voltage": 230,
    #|      "b_voltage": 230,
    #|      "c_voltage": 0,
    #|      "a_current": 8.2,
    #|      "b_current": 8.1,
    #|      "c_current": 0
    #|    }
    #|  ],
    #|  "voltage_series": [
    #|    {
    #|      "node_id": "M1",
    #|      "source_id": "feeder-meter",
    #|      "phase": "C",
    #|      "nominal_voltage": 230,
    #|      "samples": [
    #|        {"timestamp": 500, "voltage": 230},
    #|        {"timestamp": 505, "voltage": 0},
    #|        {"timestamp": 510, "voltage": 0},
    #|        {"timestamp": 515, "voltage": 0},
    #|        {"timestamp": 520, "voltage": 0}
    #|      ]
    #|    }
    #|  ]
    #|}
  let input = @griddiagnose.parse_diagnostic_input(source) catch {
    error => abort(error.describe())
  }
  let report = @griddiagnose.run_diagnostic(input)
  if report.phase.findings.length() == 0 {
    abort("SDK example did not detect the missing phase")
  }
  if report.arbitration.primary_class.to_string() != "supply_fault" {
    abort(
      "SDK example expected supply_fault, found " +
      report.arbitration.primary_class.to_string(),
    )
  }
  println(@griddiagnose.diagnostic_json_string(report))
  println("PASS: public SDK parsed input and produced a supply-fault diagnosis")
}
