import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { sheetMarkdown, sheets } from "../src/sheets.ts";
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.setDefaultTimeout(12000);
const url = process.env.TEST_URL || "http://localhost:5173";
const button = (name) => page.getByRole("button", { name, exact: true });
const query = page.getByLabel("Search this sheet");
const filter = page.getByLabel("Filter sheet");
let requests = 0;
await page.route("https://**youtube**/**", (r) => {
  requests++;
  return r.abort();
});
try {
  await page.goto(url + "/#/dsa/dp/sheet", { waitUntil: "networkidle" });
  await page
    .getByRole("heading", { name: "Dynamic Programming", exact: true })
    .waitFor();
  await page.screenshot({ path: "test-results/sheet.png" });
  const downloading = page.waitForEvent("download");
  await button("Download master sheet").click();
  assert.equal(
    await readFile(await (await downloading).path(), "utf8"),
    sheetMarkdown(sheets[0]),
  );
  await query.fill("cherry pickup");
  assert.equal(await page.locator(".sheet-row").count(), 1);
  const row = page.locator(".sheet-row");
  await row.locator(".sheet-expand").click();
  assert.match(
    await row.locator("a.sheet-video").getAttribute("href"),
    /QGfn7JeXK54$/,
  );
  await row.locator(".sheet-save").click();
  await button("Mark studied").click();
  await button("Write notes").click();
  await page
    .getByLabel("Typed lesson notes")
    .fill("Nine shifts, count the shared cell once.");
  await button("Close").click();
  await page.reload({ waitUntil: "networkidle" });
  await filter.selectOption("saved");
  assert.equal(await row.count(), 1);
  assert.equal(
    await row.locator(".sheet-tick").getAttribute("aria-pressed"),
    "true",
  );
  await row.locator(".sheet-expand").click();
  await row.getByRole("button", { name: "My notes", exact: true }).click();
  assert.match(
    await page.getByLabel("Typed lesson notes").inputValue(),
    /Nine shifts/,
  );
  await button("Close").click();
  await row.locator(".sheet-save").click();
  await page.locator(".activeclip").waitFor();
  await button("Close").click();
  await button("DSA Essentials").click();
  await query.fill("Dijkstra");
  await page
    .locator("button.sheet-expand")
    .filter({ hasText: "Dijkstra" })
    .first()
    .waitFor();
  await button("DP Series").click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "test-results/sheet-mobile.png" });
  await page.getByLabel("Choose section").selectOption("10");
  await button("Digit DP · range counting").waitFor();
  await page.reload({ waitUntil: "networkidle" });
  await button("Digit DP · range counting").waitFor();
  await button("Study map").click();
  await page.locator(".search").click();
  await page.locator("dialog input").fill("Cherry pickup");
  await page.locator("dialog button.linkrow:has(.locator)").first().click();
  await page.locator("dialog button.sheet-intro").click();
  await page
    .locator(".sheet-row.expanded")
    .filter({ hasText: "Cherry pickup" })
    .waitFor();
  for (const width of [320, 390, 768, 950, 1100, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    assert.equal(
      await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            "nav,header,.sheet-scroll,.sheet-wrap,.sheet-page",
          ),
        ].some((e) => e.scrollWidth > e.clientWidth + 1),
      ),
      false,
      "width " + width,
    );
  }
  assert.equal(requests, 0);
  assert.deepEqual(errors, []);
  console.log(
    "Sheet filters, deep links, Markdown, video saving, notebook, progress and responsive widths passed.",
  );
} finally {
  await browser.close();
}
