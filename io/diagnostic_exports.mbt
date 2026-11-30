///|
fn html_escape(value : String) -> String {
  value
  .replace(old="&", new="&amp;")
  .replace(old="<", new="&lt;")
  .replace(old=">", new="&gt;")
  .replace(old="\"", new="&quot;")
}

///|
fn csv_escape(value : String) -> String {
  if value.contains(",") || value.contains("\"") || value.contains("\n") {
    "\"" + value.replace(old="\"", new="\"\"") + "\""
  } else {
    value
  }
}

///|
/// Produce a self-contained operator report suitable for local review.
pub fn diagnostic_report_html(report : DiagnosticReport) -> String {
  let action_rows : Array[String] = report.action_plan.actions.map(fn(action) {
    "<tr><td>" +
    action.rank.to_string() +
    "</td><td>" +
    html_escape(action.kind) +
    "</td><td>" +
    html_escape(action.target_ids.join(", ")) +
    "</td><td>" +
    html_escape(action.rationale) +
    "</td><td>" +
    action.expected_information_gain.to_string() +
    "</td></tr>"
  })
  let phase_rows : Array[String] = report.phase.findings.map(fn(finding) {
    "<tr><td>phase</td><td>" +
    html_escape(finding.node_id) +
    "</td><td>" +
    html_escape(finding.kind.to_string()) +
    "</td><td>" +
    html_escape(finding.summary) +
    "</td></tr>"
  })
  let quality_rows : Array[String] = report.power_quality.events.map(fn(event) {
    "<tr><td>power_quality</td><td>" +
    html_escape(event.node_id) +
    "</td><td>" +
    html_escape(event.kind.to_string()) +
    "</td><td>" +
    event.duration_sec.to_string() +
    " s</td></tr>"
  })
  let telemetry_rows : Array[String] = report.telemetry.findings.map(fn(
    finding,
  ) {
    "<tr><td>telemetry</td><td>" +
    html_escape(finding.node_id) +
    "</td><td>" +
    html_escape(finding.kind.to_string()) +
    "</td><td>" +
    html_escape(finding.summary) +
    "</td></tr>"
  })
  "<!doctype html><html><head><meta charset=\"utf-8\"><title>GridDiagnose " +
  html_escape(report.provenance.trace_id) +
  "</title><style>body{font-family:system-ui,sans-serif;max-width:1100px;margin:32px auto;padding:0 24px;color:#17222c}h1,h2{color:#0d526f}table{width:100%;border-collapse:collapse;margin:12px 0 24px}th,td{border:1px solid #ccd8de;padding:8px;text-align:left;vertical-align:top}th{background:#eef6f8}.meta{color:#5d7380;font-size:13px}</style></head><body><h1>配电网联合诊断报告</h1><p class=\"meta\">trace " +
  html_escape(report.provenance.trace_id) +
  " · engine " +
  html_escape(report.provenance.engine_version) +
  " · input " +
  html_escape(report.provenance.input_sha256) +
  "</p><h2>结论</h2><p>主因：<strong>" +
  html_escape(report.arbitration.primary_class.to_string()) +
  "</strong>，综合置信度 " +
  report.arbitration.overall_confidence.to_string() +
  "。</p><p>" +
  html_escape(report.action_plan.summary) +
  "</p><h2>建议行动</h2><table><thead><tr><th>顺序</th><th>动作</th><th>对象</th><th>原因</th><th>期望信息增益</th></tr></thead><tbody>" +
  action_rows.join("") +
  "</tbody></table><h2>诊断证据</h2><table><thead><tr><th>模型</th><th>对象</th><th>类型</th><th>说明</th></tr></thead><tbody>" +
  phase_rows.join("") +
  quality_rows.join("") +
  telemetry_rows.join("") +
  "</tbody></table><p class=\"meta\">本报告是运维决策支持，不执行保护或自动控制。</p></body></html>"
}

///|
/// Produce normalized rows for spreadsheet and SIEM ingestion.
pub fn diagnostic_report_csv(report : DiagnosticReport) -> String {
  let rows : Array[String] = ["model,rank,node,kind,severity,summary,metric"]
  for finding in report.phase.findings {
    rows.push(
      "phase,0," +
      csv_escape(finding.node_id) +
      "," +
      csv_escape(finding.kind.to_string()) +
      "," +
      finding.severity.to_string() +
      "," +
      csv_escape(finding.summary) +
      "," +
      finding.metric.to_string(),
    )
  }
  for event in report.power_quality.events {
    rows.push(
      "power_quality,0," +
      csv_escape(event.node_id) +
      "," +
      event.kind.to_string() +
      "," +
      event.severity.to_string() +
      "," +
      csv_escape(
        event.start_time.to_string() + "-" + event.end_time.to_string() + "s",
      ) +
      "," +
      event.deviation_percent.to_string(),
    )
  }
  for finding in report.telemetry.findings {
    rows.push(
      "telemetry,0," +
      csv_escape(finding.node_id) +
      "," +
      finding.kind.to_string() +
      "," +
      finding.severity.to_string() +
      "," +
      csv_escape(finding.summary) +
      "," +
      finding.metric.to_string(),
    )
  }
  for action in report.action_plan.actions {
    rows.push(
      "action," +
      action.rank.to_string() +
      "," +
      csv_escape(action.target_ids.join("|")) +
      "," +
      csv_escape(action.kind) +
      ",info," +
      csv_escape(action.rationale) +
      "," +
      action.expected_information_gain.to_string(),
    )
  }
  rows.join("\n")
}
