import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("combined scenario renders diagnosis and downloads JSON", async ({ page }) => {
  const consoleErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

  await page.goto("/");
  await expect(page.locator("#scenario-name")).toHaveText("台区综合异常");
  await expect(page.locator("#result-panel")).toContainText("供电故障为主因");
  await expect(page.locator("#result-panel")).toContainText("下一步建议");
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
