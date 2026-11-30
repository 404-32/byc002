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
fn html_scope(scope : EvidenceScope) -> String {
  html_escape(
    scope.measurement_source_id +
    " / " +
    scope.channel_ids.join(", ") +
    " / " +
    scope.affected_asset_ids.join(", ") +
    " / " +
    scope.start_time.to_string() +
    "-" +
    scope.end_time.to_string() +
    " s / " +
    scope.topology_assumption_ids.join(", "),
  )
}

///|
fn csv_scope_fields(scope : EvidenceScope) -> String {
  "," +
  csv_escape(scope.measurement_source_id) +
  "," +
  csv_escape(scope.channel_ids.join("|")) +
  "," +
  csv_escape(scope.affected_asset_ids.join("|")) +
  "," +
  scope.start_time.to_string() +
  "," +
  scope.end_time.to_string() +
  "," +
  csv_escape(scope.topology_assumption_ids.join("|"))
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
    (if action.target_channel_ids.length() > 0 {
      "；通道：" + html_escape(action.target_channel_ids.join(", "))
    } else {
      ""
    }) +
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
    "</td><td>" +
    html_scope(finding.scope) +
    "</td></tr>"
  })
  let quality_rows : Array[String] = report.power_quality.events.map(fn(event) {
    "<tr><td>power_quality</td><td>" +
    html_escape(event.node_id) +
    "</td><td>" +
    html_escape(event.kind.to_string()) +
    "</td><td>" +
    event.duration_sec.to_string() +
    " s</td><td>" +
    html_scope(event.scope) +
    "</td></tr>"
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
    "</td><td>" +
    html_scope(finding.scope) +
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
  "</tbody></table><h2>诊断证据</h2><table><thead><tr><th>模型</th><th>对象</th><th>类型</th><th>说明</th><th>证据范围</th></tr></thead><tbody>" +
  phase_rows.join("") +
  quality_rows.join("") +
  telemetry_rows.join("") +
  "</tbody></table><p class=\"meta\">本报告是运维决策支持，不执行保护或自动控制。</p></body></html>"
}

///|
/// Produce normalized rows for spreadsheet and SIEM ingestion.
pub fn diagnostic_report_csv(report : DiagnosticReport) -> String {
  let rows : Array[String] = [
    "model,rank,node,kind,severity,summary,metric,measurement_source,channels,assets,start_time,end_time,topology_assumptions",
  ]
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
      finding.metric.to_string() +
      csv_scope_fields(finding.scope),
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
      event.deviation_percent.to_string() +
      csv_scope_fields(event.scope),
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
      finding.metric.to_string() +
      csv_scope_fields(finding.scope),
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
      csv_escape(
        action.rationale +
        (if action.target_channel_ids.length() > 0 {
          " | channels=" + action.target_channel_ids.join("|")
        } else {
          ""
        }),
      ) +
      "," +
      action.expected_information_gain.to_string() +
      ",,,,,,",
    )
  }
  rows.join("\n")
}

///|
/// Produce a schematic topology SVG. Positions are deterministic schematic
/// placements, not geographic coordinates.
pub fn diagnostic_report_svg(
  report : DiagnosticReport,
  network : Network,
) -> String {
  let tree = match @analysis.build_tree(network) {
    Ok(value) => value
    Err(_) =>
      return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"640\" height=\"120\"><text x=\"20\" y=\"50\">Topology is not a radial tree; SVG export unavailable.</text></svg>"
  }
  let depth : Array[Int32] = Array::make(tree.node_count(), 0)
  for node in tree.order {
    for child in tree.children[node] {
      depth[child] = depth[node] + 1
    }
  }
  let positions_x : Array[Double] = Array::make(tree.node_count(), 0.0)
  for index in 0..<tree.node_count() {
    positions_x[index] = 90.0 + index.to_double() * 115.0
  }
  let affected : Array[String] = []
  let fault_edges : Array[String] = []
  match report.outage {
    Some(outage) =>
      for fault in outage.faults {
        fault_edges.push(fault.candidate.edge_id)
        for meter_id in fault.candidate.affected_meter_ids {
          if !affected.contains(meter_id) {
            affected.push(meter_id)
          }
        }
      }
    None => ()
  }
  let edge_markup : Array[String] = network.edges.map(fn(edge) {
    let from = network.find_node(edge.from_id).unwrap()
    let to = network.find_node(edge.to_id).unwrap()
    let color = if fault_edges.contains(edge.id) {
      "#e23650"
    } else {
      "#8aa6b5"
    }
    "<line x1=\"" +
    positions_x[from].to_string() +
    "\" y1=\"" +
    (70 + depth[from] * 105).to_string() +
    "\" x2=\"" +
    positions_x[to].to_string() +
    "\" y2=\"" +
    (70 + depth[to] * 105).to_string() +
    "\" stroke=\"" +
    color +
    "\" stroke-width=\"3\"/>"
  })
  let node_markup : Array[String] = network.nodes.map(fn(node) {
    let index = network.find_node(node.id).unwrap()
    let color = if affected.contains(node.id) {
      "#e23650"
    } else {
      match node.kind {
        NodeKind::Source => "#207fa8"
        NodeKind::Junction => "#5b7180"
        NodeKind::Meter => "#2a9d72"
      }
    }
    "<circle cx=\"" +
    positions_x[index].to_string() +
    "\" cy=\"" +
    (70 + depth[index] * 105).to_string() +
    "\" r=\"18\" fill=\"" +
    color +
    "\"/><text x=\"" +
    positions_x[index].to_string() +
    "\" y=\"" +
    (100 + depth[index] * 105).to_string() +
    "\" text-anchor=\"middle\" font-size=\"12\">" +
    html_escape(node.id) +
    "</text>"
  })
  let mut max_depth = 0
  for node in tree.order {
    if depth[node] > max_depth {
      max_depth = depth[node]
    }
  }
  let height = 150 + (max_depth + 1) * 105
  "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"" +
  (150.0 + tree.node_count().to_double() * 115.0).to_string() +
  "\" height=\"" +
  height.to_string() +
  "\" viewBox=\"0 0 " +
  (150.0 + tree.node_count().to_double() * 115.0).to_string() +
  " " +
  height.to_string() +
  "\"><rect width=\"100%\" height=\"100%\" fill=\"#f5f9fb\"/><text x=\"24\" y=\"34\" font-size=\"18\" font-family=\"sans-serif\">GridDiagnose " +
  html_escape(report.provenance.trace_id) +
  "</text>" +
  edge_markup.join("") +
  node_markup.join("") +
  "</svg>"
}

///|
/// Export GIS-compatible node and section features. Nodes without coordinates
/// are reported in metadata but omitted from geometry.
pub fn diagnostic_report_geojson(
  report : DiagnosticReport,
  network : Network,
) -> String {
  let affected : Array[String] = []
  let fault_edges : Array[String] = []
  match report.outage {
    Some(outage) =>
      for fault in outage.faults {
        fault_edges.push(fault.candidate.edge_id)
        for meter_id in fault.candidate.affected_meter_ids {
          if !affected.contains(meter_id) {
            affected.push(meter_id)
          }
        }
      }
    None => ()
  }
  let features : Array[Json] = []
  let mut coordinate_nodes = 0
  for node in network.nodes {
    match (node.longitude, node.latitude) {
      (Some(longitude), Some(latitude)) => {
        coordinate_nodes += 1
        features.push(
          Json::object(
            Map([
              ("type", Json::string("Feature")),
              (
                "geometry",
                Json::object(
                  Map([
                    ("type", Json::string("Point")),
                    (
                      "coordinates",
                      Json::array([
                        Json::number(longitude),
                        Json::number(latitude),
                      ]),
                    ),
                  ]),
                ),
              ),
              (
                "properties",
                Json::object(
                  Map([
                    ("id", Json::string(node.id)),
                    ("label", Json::string(node.label)),
                    ("kind", Json::string(node.kind.to_string())),
                    ("affected", Json::boolean(affected.contains(node.id))),
                  ]),
                ),
              ),
            ]),
          ),
        )
      }
      _ => ()
    }
  }
  for edge in network.edges {
    if network.find_node(edge.from_id) is Some(from) &&
      network.find_node(edge.to_id) is Some(to) {
      match
        (
          network.nodes[from].longitude,
          network.nodes[from].latitude,
          network.nodes[to].longitude,
          network.nodes[to].latitude,
        ) {
        (Some(from_lon), Some(from_lat), Some(to_lon), Some(to_lat)) =>
          features.push(
            Json::object(
              Map([
                ("type", Json::string("Feature")),
                (
                  "geometry",
                  Json::object(
                    Map([
                      ("type", Json::string("LineString")),
                      (
                        "coordinates",
                        Json::array([
                          Json::array([
                            Json::number(from_lon),
                            Json::number(from_lat),
                          ]),
                          Json::array([
                            Json::number(to_lon),
                            Json::number(to_lat),
                          ]),
                        ]),
                      ),
                    ]),
                  ),
                ),
                (
                  "properties",
                  Json::object(
                    Map([
                      ("id", Json::string(edge.id)),
                      ("section", Json::string(edge.section)),
                      (
                        "fault_candidate",
                        Json::boolean(fault_edges.contains(edge.id)),
                      ),
                    ]),
                  ),
                ),
              ]),
            ),
          )
        _ => ()
      }
    }
  }
  Json::object(
    Map([
      ("type", Json::string("FeatureCollection")),
      ("features", Json::array(features)),
      (
        "properties",
        Json::object(
          Map([
            ("trace_id", Json::string(report.provenance.trace_id)),
            ("coordinate_nodes", Json::number(coordinate_nodes.to_double())),
            ("total_nodes", Json::number(network.nodes.length().to_double())),
            (
              "complete",
              Json::boolean(coordinate_nodes == network.nodes.length()),
            ),
          ]),
        ),
      ),
    ]),
  ).stringify(indent=2)
}
