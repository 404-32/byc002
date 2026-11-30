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
