(() => {
  const scenarios = window.GRIDDIAGNOSE_SCENARIOS || [];
  const state = {
    scenario: null,
    selectedCandidate: 0,
    positions: new Map(),
    orientedChildren: new Map(),
    faultNode: null,
    engine: null,
    engineRequest: 0,
    waiters: new Map(),
  };

  const COLORS = {
    energized: "#44dfa3",
    outage: "#ff6178",
    unknown: "#8192a1",
    junction: "#5b83b4",
    source: "#5ed8ff",
    fault: "#ffbf5b",
  };

  const $ = (selector) => document.querySelector(selector);
  const escapeXml = (value) =>
    String(value).replace(/[<>&'"]/g, (char) => ({
      "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;",
    }[char]));

  function latestObservations(observations) {
    const latest = new Map();
    for (const observation of observations) {
      const previous = latest.get(observation.node_id);
      if (!previous || observation.observed_at >= previous.observed_at) {
        latest.set(observation.node_id, observation);
      }
    }
    return latest;
  }

  function orientNetwork(network) {
    const adjacency = new Map(network.nodes.map((node) => [node.id, []]));
    for (const edge of network.edges) {
      adjacency.get(edge.from).push([edge.to, edge.id]);
      adjacency.get(edge.to).push([edge.from, edge.id]);
    }
    const parent = new Map();
    const children = new Map(network.nodes.map((node) => [node.id, []]));
    const depth = new Map([[network.root, 0]]);
    const queue = [network.root];
    while (queue.length) {
      const current = queue.shift();
      for (const [neighbor, edgeId] of adjacency.get(current)) {
        if (depth.has(neighbor)) continue;
        depth.set(neighbor, depth.get(current) + 1);
        parent.set(neighbor, { parent: current, edgeId });
        children.get(current).push(neighbor);
        queue.push(neighbor);
      }
    }
    return { parent, children, depth };
  }

  function layout(network, children, depth) {
    const positions = new Map();
    const maxDepth = Math.max(...depth.values());
    let leafIndex = 0;
    const leafCount = network.nodes.filter((node) => !(children.get(node.id) || []).length).length;
    const width = 960;
    const left = 80;
    const step = leafCount > 1 ? width / (leafCount - 1) : 0;
    const visit = (nodeId) => {
      const kids = children.get(nodeId) || [];
      const d = depth.get(nodeId) || 0;
      const y = 70 + (maxDepth ? d * (460 / maxDepth) : 200);
      if (!kids.length) {
        const x = leafCount === 1 ? 560 : left + leafIndex * step;
        leafIndex += 1;
        positions.set(nodeId, { x, y });
        return x;
      }
      const xs = kids.map(visit);
      const x = xs.reduce((sum, value) => sum + value, 0) / xs.length;
      positions.set(nodeId, { x, y });
      return x;
    };
    visit(network.root);
    return positions;
  }

  function candidateState() {
    if (state.scenario.kind === "analysis" && state.scenario.analysis) {
      return state.scenario.analysis.candidates[state.selectedCandidate] || null;
    }
    return null;
  }

  function renderedNetwork() {
    const { network, observations } = state.scenario;
    const latest = latestObservations(observations);
    const oriented = orientNetwork(network);
    state.positions = layout(network, oriented.children, oriented.depth);
    state.orientedChildren = oriented.children;
    const candidate = candidateState();
    const affected = new Set(candidate?.affected_meter_ids || []);
    state.faultNode = candidate?.fault_node_id || null;

    const edges = network.edges.map((edge) => {
      const a = state.positions.get(edge.from);
      const b = state.positions.get(edge.to);
      if (!a || !b) return "";
      const sourceSide = oriented.depth.get(edge.from) < oriented.depth.get(edge.to) ? edge.from : edge.to;
      const targetSide = sourceSide === edge.from ? edge.to : edge.from;
      const downstream = new Set();
      const stack = [targetSide];
      while (stack.length) {
        const node = stack.pop();
        if (downstream.has(node)) continue;
        downstream.add(node);
        stack.push(...(oriented.children.get(node) || []));
      }
      let className = "edge";
      if ([...downstream].some((node) => affected.has(node))) className += " affected";
      if (targetSide === state.faultNode) className += " fault";
      return `<line class="${className}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" />`;
    }).join("");

    const nodes = network.nodes.map((node) => {
      const position = state.positions.get(node.id);
      const observation = latest.get(node.id);
      let color = COLORS.source;
      let subtitle = "SOURCE";
      if (node.kind === "junction") {
        color = observation?.state === "outage" ? COLORS.outage : COLORS.junction;
        subtitle = "JUNCTION";
      } else if (node.kind === "meter") {
        color = COLORS[observation?.state || "unknown"];
        subtitle = observation?.state?.toUpperCase() || "NO DATA";
      }
      const radius = node.kind === "source" ? 20 : node.kind === "junction" ? 15 : 11;
      const affectedRing = affected.has(node.id)
        ? `<circle cx="${position.x}" cy="${position.y}" r="${radius + 7}" fill="none" stroke="${COLORS.fault}" stroke-opacity=".7" stroke-width="2" />`
        : "";
      const halo = node.kind === "source"
        ? `<circle class="source-halo" cx="${position.x}" cy="${position.y}" r="34" />`
        : "";
      return `
        <g class="node" data-node-id="${escapeXml(node.id)}">
          ${halo}
          ${affectedRing}
          <circle cx="${position.x}" cy="${position.y}" r="${radius}" fill="${color}1f" stroke="${color}" stroke-width="2" />
          <circle cx="${position.x}" cy="${position.y}" r="${Math.max(3, radius / 3)}" fill="${color}" />
          <text class="node-label" x="${position.x}" y="${position.y + radius + 15}">${escapeXml(node.label)}</text>
          <text class="node-sub" x="${position.x}" y="${position.y + radius + 27}">${escapeXml(subtitle)}</text>
        </g>`;
    }).join("");

    return edges + nodes;
  }

  function renderMap() {
    $("#scenario-eyebrow").textContent = state.scenario.eyebrow;
    $("#scenario-name").textContent = state.scenario.name;
    $("#scenario-description").textContent = state.scenario.description;
    $("#observation-count").textContent = `${state.scenario.observations.length} observations · ${state.scenario.network.nodes.length} nodes`;
    $("#network-map").innerHTML = renderedNetwork();
  }

  function rankingHtml() {
    if (state.scenario.kind === "restore") {
      const report = state.scenario.restoration;
      const statusText = report.status === "complete" ? "复电完成" : report.status === "partial" ? "部分恢复" : report.status === "unexpected_outage" ? "异常掉电" : "证据不足";
      return `
        <div class="restore-status">
          <strong>${statusText}</strong>
          <span>系统将“已确认恢复”“仍未恢复”和“暂无回传”分开处理，避免把通信缺失当成成功或失败。</span>
        </div>
        <div class="metrics">
          <div class="metric"><b>${report.restored_meter_ids.length}</b><span>已恢复</span></div>
          <div class="metric"><b>${report.unknown_meter_ids.length}</b><span>待核验</span></div>
          <div class="metric"><b>${report.still_out_meter_ids.length}</b><span>仍停电</span></div>
          <div class="metric"><b>${report.unexpected_outage_node_ids.length}</b><span>范围外异常</span></div>
        </div>`;
    }
    const candidates = state.scenario.analysis.candidates.slice(0, 5);
    return `<div class="ranking">${candidates.map((candidate, index) => `
      <button class="rank-row ${index === state.selectedCandidate ? "selected" : ""}" data-candidate="${index}" type="button">
        <div class="rank-top">
          <span class="rank-name">${index + 1}. ${escapeXml(candidate.section)}</span>
          <span class="rank-pct">${(candidate.confidence * 100).toFixed(1)}%</span>
        </div>
        <div class="rank-track"><div class="rank-fill" style="width:${Math.max(2, candidate.confidence * 100).toFixed(2)}%"></div></div>
      </button>`).join("")}</div>`;
  }

  function renderInspector() {
    if (state.scenario.kind === "combined") {
      const diagnostic = state.scenario.diagnostic;
      const outages = diagnostic.outage?.faults || [];
      const issues = [];
      if (diagnostic.topology) {
        issues.push({
          severity: diagnostic.topology.status === "radial" ? "ok" : "warning",
          title: `拓扑状态：${diagnostic.topology.status}`,
          detail: `${diagnostic.topology.connected_components} 个连通分量，${diagnostic.topology.cycle_rank} 个独立环路`,
        });
      }
      for (const fault of outages) {
        issues.push({
          severity: "critical",
          title: `故障假设 ${fault.candidate.edge_id} · ${fault.candidate.section}`,
          detail: `影响 ${fault.candidate.affected_meter_ids.length} 户，阶段置信度 ${(fault.candidate.confidence * 100).toFixed(1)}%；资产 ${fault.candidate.asset_id}，电缆 ${fault.candidate.cable_id || "未登记"}，柜体 ${fault.candidate.cabinet_id || "未登记"}`,
        });
      }
      for (const finding of diagnostic.phase.findings) {
        const scope = finding.evidence_scope;
        issues.push({
          severity: finding.severity,
          title: `三相诊断 · ${finding.node_id} · ${finding.kind}`,
          detail: `${finding.summary}；通道 ${scope.channel_ids.join(", ")}；资产 ${scope.affected_asset_ids.join(", ")}；时间 ${scope.start_time}–${scope.end_time} s`,
        });
      }
      for (const event of diagnostic.power_quality.events) {
        issues.push({
          severity: event.severity,
          title: `电能质量 · ${event.node_id} · ${event.kind}`,
          detail: `持续 ${event.duration_sec.toFixed(3)} s，偏离 ${event.deviation_percent.toFixed(1)}%`,
        });
      }
      for (const finding of diagnostic.telemetry.findings) {
        const scope = finding.evidence_scope;
        issues.push({
          severity: finding.severity,
          title: `可信度诊断 · ${finding.node_id} · ${finding.kind}`,
          detail: `${finding.summary}；来源 ${scope.measurement_source_id}；通道 ${scope.channel_ids.join(", ")}；时间 ${scope.start_time}–${scope.end_time} s`,
        });
      }
      const primaryLabels = {
        supply_fault: "供电故障为主因",
        measurement_issue: "量测失真为主因",
        topology_issue: "拓扑登记问题为主因",
        mixed: "供电、量测与拓扑问题并存",
        no_incident: "未发现明确异常",
      };
      const causeLabels = {
        supply_fault: "供电故障",
        measurement_issue: "量测问题",
        topology_issue: "拓扑问题",
      };
      const caveats = [
        ...diagnostic.arbitration.undetermined_reasons,
        ...diagnostic.arbitration.conflicts,
      ];
      $("#result-panel").innerHTML = `
        <div class="result-hero">
          <div class="result-kicker">CAUSAL ARBITRATION</div>
          <h2>${primaryLabels[diagnostic.arbitration.primary_class] || diagnostic.arbitration.primary_class}</h2>
          <div class="result-section">跨模型核对设备、分支、时间窗和可信度后再确定主因</div>
          <div class="metrics">
            <div class="metric"><b>${outages.length}</b><span>故障假设</span></div>
            <div class="metric"><b>${diagnostic.phase.findings.length}</b><span>三相异常</span></div>
            <div class="metric"><b>${diagnostic.power_quality.events.length}</b><span>电压事件</span></div>
            <div class="metric"><b>${diagnostic.telemetry.findings.length}</b><span>可信度异常</span></div>
          </div>
          <div class="restore-status">
            <strong>综合置信度 ${(diagnostic.arbitration.overall_confidence * 100).toFixed(0)}%</strong>
            <span>${caveats.length ? escapeXml(caveats.join("；")) : "当前未发现跨模型证据冲突。"}</span>
          </div>
        </div>
        <div class="panel-title">根因分类</div>
        <div class="finding-list">${diagnostic.arbitration.causes.map((cause) => `
          <div class="finding ${cause.class === "supply_fault" ? "critical" : "warning"}">
            <i></i>
            <div><strong>${causeLabels[cause.class] || cause.class} · ${(cause.confidence * 100).toFixed(0)}%</strong><span>${escapeXml(cause.subject_ids.join(", "))}</span></div>
          </div>`).join("")}</div>
        <div class="panel-title">模型证据</div>
        <div class="finding-list">${issues.map((issue) => `
          <div class="finding ${issue.severity}">
            <i></i>
            <div><strong>${escapeXml(issue.title)}</strong><span>${escapeXml(issue.detail)}</span></div>
          </div>`).join("")}</div>
        ${outages.length ? `<div class="panel-title">候选影响仿真</div>
        <div class="finding-list">${outages.map((fault) => `
          <button class="rank-row" data-apply-fault="${escapeXml(fault.candidate.edge_id)}" type="button">
            <div class="rank-top">
              <span class="rank-name">应用 ${escapeXml(fault.candidate.section)} 并复算</span>
              <span class="rank-pct">${(fault.candidate.confidence * 100).toFixed(0)}%</span>
            </div>
          </button>`).join("")}</div>` : ""}
        ${diagnostic.outage?.candidate_relationships?.length ? `<div class="panel-title">候选证据交集 / 差集</div>
        <div class="finding-list">${diagnostic.outage.candidate_relationships.map((relationship) => `
          <div class="finding warning">
            <i></i>
            <div>
              <strong>${escapeXml(relationship.left_edge_id)} ↔ ${escapeXml(relationship.right_edge_id)}</strong>
              <span>共有用户 ${escapeXml(relationship.shared_affected_meter_ids.join(", ") || "无")}；仅左 ${escapeXml(relationship.left_only_affected_meter_ids.join(", ") || "无")}；仅右 ${escapeXml(relationship.right_only_affected_meter_ids.join(", ") || "无")}；共享拓扑假设 ${escapeXml(relationship.shared_topology_assumption_ids.join(", ") || "无")}</span>
            </div>
          </div>`).join("")}</div>` : ""}
        <div class="panel-title">下一步建议</div>
        <div class="finding-list">${(diagnostic.action_plan?.actions || []).map((action) => `
          <div class="finding warning">
            <i></i>
            <div>
              <strong>${action.rank}. ${escapeXml(action.kind)} · ${(action.expected_information_gain * 100).toFixed(0)}%</strong>
              <span>${escapeXml(action.target_ids.join(", "))}${action.target_channel_ids?.length ? ` · 通道 ${escapeXml(action.target_channel_ids.join(", "))}` : ""} · 影响 ${action.affected_customer_count} 户 · ${action.estimated_minutes.toFixed(0)} 分钟 · 收益/成本 ${action.decision_value.toFixed(3)} · ${escapeXml(action.rationale)}</span>
            </div>
          </div>`).join("") || '<div class="result-section">无需补充证据。</div>'}</div>`;
    } else if (state.scenario.kind === "analysis") {
      const candidate = candidateState();
      const analysis = state.scenario.analysis;
      const confidence = Math.max(0, Math.min(100, candidate.confidence * 100));
      $("#result-panel").innerHTML = `
        <div class="result-hero">
          <div class="result-kicker">TOP FAULT CANDIDATE</div>
          <h2>${escapeXml(candidate.section)}</h2>
          <div class="result-section">${escapeXml(candidate.edge_id)} · 故障节点 ${escapeXml(candidate.fault_node_id)}</div>
          <div class="confidence-row">
            <div class="confidence-ring" style="--confidence:${confidence}%"><span class="confidence-value">${confidence.toFixed(1)}%</span></div>
            <div class="confidence-copy">
              <strong>拓扑一致证据最高</strong>
              <span>使用 ${analysis.used_observation_count} 条最新观测，排序概率已归一化。</span>
            </div>
          </div>
          <div class="metrics">
            <div class="metric"><b>${candidate.affected_meter_ids.length}</b><span>受影响电表</span></div>
            <div class="metric"><b>${candidate.contradicting_node_ids.length}</b><span>矛盾证据</span></div>
            <div class="metric"><b>${candidate.blind_node_ids.length}</b><span>通信盲区</span></div>
            <div class="metric"><b>${analysis.candidates.length}</b><span>候选故障段</span></div>
          </div>
        </div>
        <div class="panel-title">候选排序</div>
        ${rankingHtml()}`;
    } else {
      $("#result-panel").innerHTML = `
        <div class="result-hero">
          <div class="result-kicker">RESTORATION VERIFICATION</div>
          <h2>${escapeXml(state.scenario.restoration.fault_edge_id)} 抢修核验</h2>
          <div class="result-section">按故障影响集合逐户核对复电状态</div>
        </div>
        ${rankingHtml()}`;
    }
    renderEvidence();
  }

  function renderEvidence() {
    const observations = [...state.scenario.observations]
      .sort((a, b) => b.observed_at - a.observed_at)
      .slice(0, 30);
    const labels = new Map(state.scenario.network.nodes.map((node) => [node.id, node.label]));
    $("#evidence-list").innerHTML = observations.map((observation) => {
      const color = COLORS[observation.state] || COLORS.unknown;
      const stateLabel = observation.state === "energized" ? "带电" : observation.state === "outage" ? "停电" : "未知";
      return `<div class="evidence">
        <i class="state-dot" style="background:${color};box-shadow:0 0 7px ${color}"></i>
        <div><div class="node-name">${escapeXml(labels.get(observation.node_id) || observation.node_id)}</div><div class="result-section">${escapeXml(observation.node_id)}</div></div>
        <div class="evidence-meta">${stateLabel}<br>${observation.observed_at}s · ${(observation.confidence * 100).toFixed(0)}%</div>
      </div>`;
    }).join("");
  }

  function renderScenarioList() {
    $("#scenario-list").innerHTML = scenarios.map((scenario, index) => `
      <button class="scenario ${scenario.id === state.scenario?.id ? "active" : ""}" data-scenario="${index}" type="button">
        <span class="mini-kicker">${escapeXml(scenario.eyebrow)}</span>
        <strong>${escapeXml(scenario.name)}</strong>
        <small>${escapeXml(scenario.description)}</small>
      </button>`).join("");
  }

  function selectScenario(index) {
    state.scenario = scenarios[index];
    state.selectedCandidate = 0;
    if (state.scenario.input && $("#engine-input")) {
      $("#engine-input").value = JSON.stringify(state.scenario.input, null, 2);
    }
    history.replaceState(null, "", `#${state.scenario.id}`);
    renderScenarioList();
    renderMap();
    renderInspector();
  }

  function startEngine() {
    const status = $("#engine-status");
    const button = $("#run-engine");
    if (!status || !button) return;
    try {
      const worker = new Worker("./engine-worker.mjs", { type: "module" });
      worker.onmessage = ({ data }) => {
        if (data.kind === "ready") {
          state.engine = worker;
          button.disabled = false;
          status.textContent = `MoonBit ${data.contract.engine_version} 已就绪`;
          return;
        }
        button.disabled = false;
        const waiter = state.waiters.get(data.id);
        if (waiter) {
          state.waiters.delete(data.id);
          waiter(data);
          return;
        }
        if (data.error) {
          status.textContent = `运行失败：${data.error}`;
          return;
        }
        if (data.response.status === "error") {
          status.textContent = `输入错误：${data.response.message}`;
          return;
        }
        if (data.downloadFormat) {
          const extensions = {
            html: ["html", "text/html"],
            csv: ["csv", "text/csv"],
            svg: ["svg", "image/svg+xml"],
            geojson: ["geojson", "application/geo+json"],
            json: ["json", "application/json"],
          };
          const [extension, type] =
            extensions[data.downloadFormat] || ["txt", "text/plain"];
          downloadText(
            data.response.content,
            `griddiagnose-${state.scenario?.id || "live"}.${extension}`,
            type,
          );
          status.textContent = `已导出 ${data.downloadFormat.toUpperCase()}`;
          return;
        }
        if (data.appliedCandidate) {
          const applied = data.response;
          state.scenario = {
            id: "applied",
            eyebrow: "候选影响仿真",
            name: `已应用候选 ${data.appliedCandidate}`,
            description: "故障段内电表被模拟为恢复，并立即重新运行全部模型。",
            kind: "combined",
            network: applied.input.network,
            observations: applied.input.observations || [],
            input: applied.input,
            diagnostic: applied.report,
          };
          $("#engine-input").value = JSON.stringify(applied.input, null, 2);
          state.selectedCandidate = 0;
          status.textContent =
            `候选已应用并复算 · ${applied.report.provenance.trace_id}`;
          renderMap();
          renderInspector();
          return;
        }
        const parsed = JSON.parse($("#engine-input").value);
        state.scenario = {
          id: "live",
          eyebrow: "浏览器内 MoonBit 实时计算",
          name: "实时诊断结果",
          description: "本结果由浏览器 Worker 直接运行 MoonBit 引擎生成。",
          kind: "combined",
          network: parsed.network,
          observations: parsed.observations || [],
          input: parsed,
          diagnostic: data.response,
        };
        state.selectedCandidate = 0;
        status.textContent = `计算完成 · ${data.response.provenance.trace_id}`;
        renderMap();
        renderInspector();
      };
      worker.onerror = (error) => {
        status.textContent =
          `引擎加载失败：${error.message || "engine.js 未构建"}`;
      };
      state.engine = worker;
      status.textContent = "连接 MoonBit 引擎中…";
    } catch (error) {
      status.textContent = `引擎启动失败：${error.message}`;
    }
  }

  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    for (let index = 0; index < text.length; index += 1) {
      const char = text[index];
      if (quoted) {
        if (char === '"' && text[index + 1] === '"') {
          field += '"';
          index += 1;
        } else if (char === '"') {
          quoted = false;
        } else {
          field += char;
        }
      } else if (char === '"') {
        quoted = true;
      } else if (char === ",") {
        row.push(field);
        field = "";
      } else if (char === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else if (char !== "\r") {
        field += char;
      }
    }
    if (field || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }

  function importAmiCsv(text, mapping = null) {
    const rows = parseCsv(text);
    if (rows.length < 2) throw new Error("CSV 没有数据行");
    const headers = rows[0].map((value) => value.trim());
    const required = [
      "node_id", "timestamp", "state", "a_voltage", "b_voltage", "c_voltage",
    ];
    const columnFor = (name) => mapping?.columns?.[name] || name;
    for (const name of required) {
      if (!headers.includes(columnFor(name))) {
        throw new Error(`CSV 缺少列 ${columnFor(name)}`);
      }
    }
    const index = (name) => headers.indexOf(columnFor(name));
    const value = (row, name, fallback = "") =>
      index(name) >= 0 ? row[index(name)]?.trim() ?? fallback : fallback;
    const stateValue = (raw) => {
      const mapped = mapping?.states?.[raw] || mapping?.states?.[raw.toUpperCase()];
      return (mapped || raw || "unknown").trim().toLowerCase();
    };
    const input = state.scenario.input
      ? JSON.parse(JSON.stringify(state.scenario.input))
      : JSON.parse($("#engine-input").value);
    if (!input.network) throw new Error("当前输入没有 network");
    const phaseReadings = [];
    const latest = new Map();
    const series = new Map();
    for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
      const row = rows[rowIndex];
      if (!row.length || !row.some((value) => value.trim())) continue;
      const nodeId = value(row, "node_id");
      const timestamp = Number(value(row, "timestamp"));
      const phase = (value(row, "phase", "A") || "A").toUpperCase();
      if (!nodeId || !Number.isFinite(timestamp)) {
        throw new Error(`CSV 第 ${rowIndex + 1} 行缺少有效 node_id/timestamp`);
      }
      if (!["A", "B", "C"].includes(phase)) {
        throw new Error(`CSV 第 ${rowIndex + 1} 行 phase 无效`);
      }
      const current = (name) => {
        const raw = value(row, name);
        return raw === "" ? -1 : Number(raw);
      };
      const reading = {
        node_id: nodeId,
        timestamp,
        a_voltage: Number(value(row, "a_voltage")),
        b_voltage: Number(value(row, "b_voltage")),
        c_voltage: Number(value(row, "c_voltage")),
        a_current: current("a_current"),
        b_current: current("b_current"),
        c_current: current("c_current"),
      };
      phaseReadings.push(reading);
      const observation = {
        node_id: nodeId,
        state: stateValue(value(row, "state", "unknown")),
        confidence: 1.0,
        observed_at: timestamp,
      };
      if (!latest.has(nodeId) || latest.get(nodeId).observed_at <= timestamp) {
        latest.set(nodeId, observation);
      }
      const source = value(row, "source_id", `${nodeId}:ami`);
      const asset = value(row, "asset_id", nodeId);
      const nominal = Number(value(row, "nominal_voltage", "230"));
      const key = `${nodeId}\u0000${source}\u0000${phase}`;
      if (!series.has(key)) {
        series.set(key, {
          node_id: nodeId,
          source_id: source,
          phase,
          nominal_voltage: Number.isFinite(nominal) && nominal > 0 ? nominal : 230,
          samples: [],
        });
      }
      series.get(key).samples.push({
        timestamp,
        voltage: reading[`${phase.toLowerCase()}_voltage`],
      });
      reading.source_id = source;
      reading.asset_id = asset;
    }
    const analysisTime = Math.max(...phaseReadings.map((item) => item.timestamp));
    input.schema = "griddiagnose.input.v1";
    input.analysis_time = analysisTime;
    input.observations = [...latest.values()];
    input.phase_readings = phaseReadings.sort(
      (left, right) => left.timestamp - right.timestamp,
    );
    input.voltage_series = [...series.values()].map((item) => ({
      ...item,
      samples: item.samples.sort((left, right) => left.timestamp - right.timestamp),
    }));
    $("#engine-input").value = JSON.stringify(input, null, 2);
    return { input, rows: phaseReadings.length, nodes: latest.size };
  }

  const importAmi = $("#import-ami");
  if (importAmi) {
    importAmi.addEventListener("click", async () => {
      const file = $("#ami-file").files?.[0];
      if (!file) {
        $("#engine-status").textContent = "请选择 AMI CSV 文件";
        return;
      }
      try {
        const mappingFile = $("#ami-mapping-file").files?.[0];
        let mapping = null;
        if (mappingFile) {
          mapping = JSON.parse(await mappingFile.text());
          if (mapping.schema !== "griddiagnose.ami-mapping.v1") {
            throw new Error("AMI 映射 Schema 必须为 griddiagnose.ami-mapping.v1");
          }
        }
        const result = importAmiCsv(await file.text(), mapping);
        $("#engine-status").textContent =
          `AMI 已导入 ${result.rows} 行 / ${result.nodes} 个节点，运行 MoonBit 中…`;
        state.engine.postMessage({
          id: ++state.engineRequest,
          kind: "diagnose",
          input: JSON.stringify(result.input),
        });
      } catch (error) {
        $("#engine-status").textContent = `AMI 导入失败：${error.message}`;
      }
    });
  }

  const runEngine = $("#run-engine");
  if (runEngine) {
    runEngine.addEventListener("click", () => {
      if (!state.engine) return;
      const input = $("#engine-input").value;
      try {
        JSON.parse(input);
      } catch (error) {
        $("#engine-status").textContent = `JSON 语法错误：${error.message}`;
        return;
      }
      runEngine.disabled = true;
      $("#engine-status").textContent = "MoonBit 引擎计算中…";
      state.engine.postMessage({
        id: ++state.engineRequest,
        kind: "diagnose",
        input,
      });
    });
  }

  document.addEventListener("click", (event) => {
    const apply = event.target.closest("[data-apply-fault]");
    if (!apply || !state.engine || !state.scenario.input) return;
    const edgeId = apply.dataset.applyFault;
    $("#engine-status").textContent = `模拟修复 ${edgeId} 并复算…`;
    state.engine.postMessage({
      id: ++state.engineRequest,
      kind: "apply_candidate",
      input: JSON.stringify(state.scenario.input),
      edge_id: edgeId,
      appliedCandidate: edgeId,
    });
  });

  document.addEventListener("click", (event) => {
    const scenario = event.target.closest("[data-scenario]");
    if (scenario) {
      selectScenario(Number(scenario.dataset.scenario));
      return;
    }
    const candidate = event.target.closest("[data-candidate]");
    if (candidate) {
      state.selectedCandidate = Number(candidate.dataset.candidate);
      renderMap();
      renderInspector();
    }
  });

  $("#download-json").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.scenario, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `gridlatch-${state.scenario.id}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  });

  function downloadText(content, filename, type = "text/plain") {
    const blob = content instanceof Blob ? content : new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function currentInputText() {
    if (!state.scenario?.input) {
      throw new Error("当前场景没有可导出的统一输入");
    }
    return JSON.stringify(state.scenario.input);
  }

  function requestEngineExport(format) {
    if (!state.engine) return Promise.reject(new Error("MoonBit 引擎未加载"));
    return new Promise((resolve) => {
      const id = ++state.engineRequest;
      state.waiters.set(id, resolve);
      state.engine.postMessage({
        id,
        kind: "export",
        input: currentInputText(),
        format,
      });
    });
  }

  function buildDxf(network) {
    const oriented = orientNetwork(network);
    const positions = layout(network, oriented.children, oriented.depth);
    const output = ["0", "SECTION", "2", "ENTITIES"];
    for (const edge of network.edges) {
      const from = positions.get(edge.from);
      const to = positions.get(edge.to);
      if (!from || !to) continue;
      output.push(
        "0", "LINE", "8", "GRID_SECTION",
        "10", String(from.x), "20", String(from.y),
        "11", String(to.x), "21", String(to.y),
      );
    }
    for (const node of network.nodes) {
      const position = positions.get(node.id);
      if (!position) continue;
      output.push(
        "0", "CIRCLE", "8", `GRID_${node.kind.toUpperCase()}`,
        "10", String(position.x), "20", String(position.y), "40",
        node.kind === "meter" ? "8" : "12",
        "0", "TEXT", "8", "GRID_LABEL",
        "10", String(position.x + 12), "20", String(position.y + 12),
        "40", "8", "1", String(node.id),
      );
    }
    output.push("0", "ENDSEC", "0", "EOF");
    return output.join("\n") + "\n";
  }

  function u16(value) {
    const output = new Uint8Array(2);
    new DataView(output.buffer).setUint16(0, value, true);
    return output;
  }

  function u32(value) {
    const output = new Uint8Array(4);
    new DataView(output.buffer).setUint32(0, value >>> 0, true);
    return output;
  }

  function joinBytes(parts) {
    const length = parts.reduce((total, part) => total + part.length, 0);
    const output = new Uint8Array(length);
    let offset = 0;
    for (const part of parts) {
      output.set(part, offset);
      offset += part.length;
    }
    return output;
  }

  function crc32(bytes) {
    const table = new Uint32Array(256);
    for (let index = 0; index < 256; index += 1) {
      let value = index;
      for (let bit = 0; bit < 8; bit += 1) {
        value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
      }
      table[index] = value >>> 0;
    }
    let crc = 0xffffffff;
    for (const byte of bytes) crc = table[(crc ^ byte) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }

  function buildZip(entries) {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    for (const [name, content] of entries) {
      const nameBytes = encoder.encode(name);
      const data = encoder.encode(content);
      const crc = crc32(data);
      const local = joinBytes([
        u32(0x04034b50), u16(20), u16(0), u16(0), u16(0), u16(0),
        u32(crc), u32(data.length), u32(data.length),
        u16(nameBytes.length), u16(0), nameBytes, data,
      ]);
      localParts.push(local);
      centralParts.push(joinBytes([
        u32(0x02014b50), u16(20), u16(20), u16(0), u16(0), u16(0), u16(0),
        u32(crc), u32(data.length), u32(data.length),
        u16(nameBytes.length), u16(0), u16(0), u16(0), u16(0), u32(0),
        u32(offset), nameBytes,
      ]));
      offset += local.length;
    }
    const central = joinBytes(centralParts);
    return joinBytes([
      ...localParts,
      central,
      joinBytes([
        u32(0x06054b50), u16(0), u16(0),
        u16(entries.length), u16(entries.length),
        u32(central.length), u32(offset), u16(0),
      ]),
    ]);
  }

  async function sha256Text(content) {
    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(content),
    );
    return [...new Uint8Array(digest)]
      .map((value) => value.toString(16).padStart(2, "0"))
      .join("");
  }

  async function exportBundle() {
    const responses = {};
    for (const format of ["json", "html", "csv", "svg", "geojson"]) {
      const response = await requestEngineExport(format);
      if (response.error || response.response?.status !== "ok") {
        throw new Error(
          response.error || response.response?.message || `${format} 导出失败`,
        );
      }
      responses[format] = response.response.content;
    }
    const report = state.scenario.diagnostic;
    const files = {
      "input.json": currentInputText() + "\n",
      "report.json": responses.json,
      "report.html": responses.html,
      "findings.csv": responses.csv,
      "topology.svg": responses.svg,
      "topology.geojson": responses.geojson,
      "topology.dxf": buildDxf(state.scenario.network),
    };
    const manifestFiles = {};
    for (const [name, content] of Object.entries(files)) {
      manifestFiles[name] = {
        bytes: new TextEncoder().encode(content).length,
        sha256: await sha256Text(content),
      };
    }
    const manifest = {
      schema: "griddiagnose.bundle.v1",
      trace_id: report.provenance.trace_id,
      input_sha256: report.provenance.input_sha256,
      files: manifestFiles,
    };
    const entries = Object.entries(files);
    entries.push(["manifest.json", JSON.stringify(manifest, null, 2) + "\n"]);
    downloadText(
      new Blob([buildZip(entries)], { type: "application/zip" }),
      `griddiagnose-${state.scenario.id}.zip`,
    );
  }

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-download-format]");
    if (!button) return;
    const format = button.dataset.downloadFormat;
    try {
      if (state.scenario?.kind !== "combined" || !state.scenario.input) {
        throw new Error("工程导出仅适用于综合诊断场景");
      }
      if (format === "dxf") {
        downloadText(
          buildDxf(state.scenario.network),
          `griddiagnose-${state.scenario.id}.dxf`,
        );
      } else if (format === "zip") {
        await exportBundle();
      } else {
        state.engine.postMessage({
          id: ++state.engineRequest,
          kind: "export",
          input: currentInputText(),
          format,
          downloadFormat: format,
        });
      }
    } catch (error) {
      $("#engine-status").textContent = `导出失败：${error.message}`;
    }
  });

  if (scenarios.length) {
    const requested = scenarios.findIndex((scenario) => `#${scenario.id}` === location.hash);
    selectScenario(requested >= 0 ? requested : 0);
  }
  startEngine();
})();
