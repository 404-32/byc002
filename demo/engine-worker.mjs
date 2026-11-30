import * as engine from "./engine.js";

self.postMessage({
  kind: "ready",
  contract: JSON.parse(engine.contract()),
});

self.onmessage = ({ data }) => {
  try {
    const response = data.kind === "diagnose"
      ? JSON.parse(engine.diagnose(data.input))
      : JSON.parse(engine.contract());
    self.postMessage({ id: data.id, response });
  } catch (error) {
    self.postMessage({ id: data.id, error: error.message || String(error) });
  }
};
