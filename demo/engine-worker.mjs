import * as engine from "./engine.js";

self.postMessage({
  kind: "ready",
  contract: JSON.parse(engine.contract()),
});

self.onmessage = ({ data }) => {
  try {
    const response = data.kind === "diagnose"
      ? JSON.parse(engine.diagnose(data.input))
      : data.kind === "apply_candidate"
      ? JSON.parse(engine.apply_candidate(data.input, data.edge_id))
      : data.kind === "export"
      ? JSON.parse(engine.export_report(data.input, data.format))
      : JSON.parse(engine.contract());
    self.postMessage({
      id: data.id,
      response,
      appliedCandidate: data.appliedCandidate,
      downloadFormat: data.downloadFormat,
    });
  } catch (error) {
    self.postMessage({ id: data.id, error: error.message || String(error) });
  }
};
