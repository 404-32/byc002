import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

function parseStoredZip(buffer) {
  const entries = new Map();
  let offset = 0;
  while (offset + 30 <= buffer.length && buffer.readUInt32LE(offset) === 0x04034b50) {
    const method = buffer.readUInt16LE(offset + 8);
    if (method !== 0) throw new Error("browser ZIP must use stored entries");
    const compressed = buffer.readUInt32LE(offset + 18);
    const nameLength = buffer.readUInt16LE(offset + 26);
    const extraLength = buffer.readUInt16LE(offset + 28);
    const nameStart = offset + 30;
    const dataStart = nameStart + nameLength + extraLength;
    const name = buffer.subarray(nameStart, nameStart + nameLength).toString("utf8");
    entries.set(name, buffer.subarray(dataStart, dataStart + compressed));
    offset = dataStart + compressed;
  }
  return entries;
}

test("combined scenario renders diagnosis and downloads JSON", async ({ page }) => {
  const consoleErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

  await page.goto("/");
  await expect(page.locator("#scenario-name")).toHaveText("台区综合异常");
  await expect(page.locator("#result-panel")).toContainText("供电故障为主因");
  await expect(page.locator("#result-panel")).toContainText("下一步建议");
  await expect(page.locator("#result-panel")).toContainText("候选证据交集 / 差集");
  await expect(page.locator("#result-panel")).toContainText("资产");
  await expect(page.locator("#result-panel")).toContainText("通道");
  await expect(page.locator("#network-map .node")).not.toHaveCount(0);

  const downloadPromise = page.waitForEvent("download");
  await page.locator("#download-json").click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("gridlatch-combined.json");
  const downloaded = JSON.parse(
    await readFile(await download.path(), "utf8"),
  );
  expect(downloaded.id).toBe("combined");
  expect(consoleErrors).toEqual([]);
});

test("scenario and candidate switching update the inspector", async ({ page }) => {
  await page.goto("/#branch");
  await expect(page.locator("#scenario-name")).toHaveText("东侧电缆故障");
  await expect(page.locator("#result-panel")).toContainText("TOP FAULT CANDIDATE");

  const secondCandidate = page.locator('[data-candidate="1"]');
  await secondCandidate.click();
  await expect(secondCandidate).toHaveClass(/selected/);
  await expect(page.locator("#result-panel")).not.toContainText("No candidates");
});

test("restoration scenario exposes partial recovery evidence", async ({ page }) => {
  await page.goto("/#restore");
  await expect(page.locator("#scenario-name")).toHaveText("复电范围核验");
  await expect(page.locator("#result-panel")).toContainText("部分恢复");
});

test("browser worker executes the MoonBit engine on edited input", async ({ page }) => {
  await page.goto("/#combined");
  const engineModule = await page.evaluate(async () => {
    try {
      const module = await import("/engine.js");
      return { exports: Object.keys(module) };
    } catch (error) {
      return { error: error.message || String(error) };
    }
  });
  expect(engineModule.error).toBeUndefined();
  await page.locator(".engine-panel summary").click();
  await expect(page.locator("#engine-status")).toContainText("MoonBit", {
    timeout: 15_000,
  });
  const input = page.locator("#engine-input");
  const parsed = JSON.parse(await input.inputValue());
  parsed.analysis_time = 521;
  await input.fill(JSON.stringify(parsed, null, 2));
  await page.locator("#run-engine").click();
  await expect(page.locator("#engine-status")).toContainText("计算完成", {
    timeout: 15_000,
  });
  await expect(page.locator("#scenario-name")).toHaveText("实时诊断结果");
  await expect(page.locator("#result-panel")).toContainText("供电故障为主因");
  await page.locator("[data-apply-fault]").first().click();
  await expect(page.locator("#engine-status")).toContainText("候选已应用并复算", {
    timeout: 15_000,
  });
  await expect(page.locator("#scenario-name")).toContainText("已应用候选");
});

test("AMI CSV upload is normalized and executed locally", async ({ page }) => {
  await page.goto("/#combined");
  await page.locator(".engine-panel summary").click();
  await expect(page.locator("#engine-status")).toContainText("MoonBit", {
    timeout: 15_000,
  });
  const csv = [
    "node_id,timestamp,state,a_voltage,b_voltage,c_voltage,a_current,b_current,c_current",
    "M21,520,energized,230,229,230,4,4,4",
    "M31,520,outage,230,230,0,3,3,0",
  ].join("\n");
  await page.locator("#ami-file").setInputFiles({
    name: "ami.csv",
    mimeType: "text/csv",
    buffer: Buffer.from(csv, "utf8"),
  });
  await page.locator("#import-ami").click();
  await expect(page.locator("#engine-status")).toContainText("计算完成", {
    timeout: 15_000,
  });
  const input = JSON.parse(await page.locator("#engine-input").inputValue());
  expect(input.observations).toHaveLength(2);
  expect(input.phase_readings).toHaveLength(2);
});

test("vendor AMI mapping and engineering exports run online", async ({ page }) => {
  await page.goto("/#combined");
  await page.locator(".engine-panel summary").click();
  await expect(page.locator("#engine-status")).toContainText("MoonBit", {
    timeout: 15_000,
  });
  const csv = await readFile("examples/ami_vendor_itron.csv", "utf8");
  const mapping = await readFile("examples/ami_vendor_mapping.json", "utf8");
  await page.locator("#ami-file").setInputFiles({
    name: "vendor.csv",
    mimeType: "text/csv",
    buffer: Buffer.from(csv, "utf8"),
  });
  await page.locator("#ami-mapping-file").setInputFiles({
    name: "mapping.json",
    mimeType: "application/json",
    buffer: Buffer.from(mapping, "utf8"),
  });
  await page.locator("#import-ami").click();
  await expect(page.locator("#engine-status")).toContainText("计算完成", {
    timeout: 15_000,
  });
  const input = JSON.parse(await page.locator("#engine-input").inputValue());
  expect(input.phase_readings[0].source_id).toBe("HE-01");
  expect(input.phase_readings[0].asset_id).toBe("METER-ASSET-1");

  const expected = {
    html: "<!doctype html>",
    csv: "model,rank,node",
    svg: "<svg",
    geojson: "FeatureCollection",
    dxf: "ENTITIES",
    zip: "manifest.json",
  };
  for (const [format, marker] of Object.entries(expected)) {
    const downloadPromise = page.waitForEvent("download");
    await page.locator(`[data-download-format="${format}"]`).click();
    const download = await downloadPromise;
    const content = await readFile(await download.path());
    expect(content.includes(Buffer.from(marker))).toBe(true);
    if (format === "zip") {
      const entries = parseStoredZip(content);
      expect([...entries.keys()].sort()).toEqual([
        "findings.csv",
        "input.json",
        "manifest.json",
        "report.html",
        "report.json",
        "topology.dxf",
        "topology.geojson",
        "topology.svg",
      ]);
      const manifest = JSON.parse(entries.get("manifest.json").toString("utf8"));
      expect(manifest.schema).toBe("griddiagnose.bundle.v1");
      expect(Object.keys(manifest.files)).toHaveLength(7);
      expect(entries.get("topology.dxf").toString("utf8")).toContain("ENTITIES");
    }
  }
});
