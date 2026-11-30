import { copyFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const result = spawnSync(
  process.env.MOON || "moon",
  ["build", "bridge/browser", "--target", "js", "--release", "--deny-warn"],
  { cwd: root, stdio: "inherit", shell: false },
);
if (result.error) {
  throw new Error("MoonBit toolchain unavailable; put moon on PATH");
}
if (result.status !== 0) {
  process.exit(result.status || 1);
}
mkdirSync(new URL("../demo/", import.meta.url), { recursive: true });
copyFileSync(
  new URL("../_build/js/release/build/bridge/browser/browser.js", import.meta.url),
  new URL("../demo/engine.js", import.meta.url),
);
console.log("Built demo/engine.js from MoonBit");
