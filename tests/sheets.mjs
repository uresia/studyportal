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
  await button("DP Series").click();
  const teacher = page.getByLabel("Filter by teacher");
  await teacher.selectOption("freeCodeCamp");
  assert.equal(await row.count(), 4);
  const fib = row.filter({ hasText: "Fibonacci · memoization" });
  assert.match(
    await fib.locator("a.sheet-video").getAttribute("href"),
    /oBt53YbR9Kk&t=210s$/,
  );
  const memo = fib.locator(".sheet-row-title .sheet-save");
  const tabulation = fib
    .locator(".extra-lessons .suggested")
    .filter({ hasText: "Fibonacci with tabulation" })
    .locator(".sheet-save");
  await memo.click();
  await tabulation.click();
  assert.equal(await fib.locator(".is-saved").count(), 2);
  await tabulation.click();
  const watch = page.locator("dialog .activeclip a.ytsearch");
  assert.match(await watch.getAttribute("href"), /&t=11453s$/);
  await button("Close").click();
  await memo.click();
  assert.match(await watch.getAttribute("href"), /&t=210s$/);
  await button("Close").click();
  await button("Full courses").click();
  assert.equal(await page.locator(".teacher-shelf .suggested").count(), 4);
  await teacher.selectOption("Vivek Gupta");
  assert.equal(await page.locator(".teacher-shelf .suggested").count(), 1);
  const vivek = page
    .locator(".teacher-shelf .suggested")
    .filter({ hasText: "Vivek Gupta" });
  const playlist = await vivek.locator("a").getAttribute("href");
  assert.match(playlist, /playlist\?list=PLqf9emQRQrnKA_EeveiXQj_uP25w8_5qL$/);
  await vivek.locator(".sheet-save").click();
  await vivek.locator(".sheet-save").click();
  assert.match(
    await page.locator("dialog .previewclip").innerText(),
    /Load YouTube playlist/,
  );
  assert.equal(await watch.getAttribute("href"), playlist);
  await button("Close").click();
  await button("DSA Essentials").click();
  await teacher.selectOption("CS50");
  assert.equal(await row.count(), 14);
  await teacher.selectOption("Shradha Khapra · Apna College");
  assert.ok((await row.count()) > 85);
  assert.match(
    await row.first().locator("a.sheet-video").getAttribute("title"),
    /Apna College/,
  );
  await page.setViewportSize({ width: 320, height: 710 });
  await teacher.selectOption("CodeWithHarry");
  await page
    .locator(".teacher-shelf a")
    .filter({ hasText: "CodeWithHarry" })
    .waitFor();
  assert.equal(
    await page
      .locator(".sheet-scroll")
      .evaluate((e) => e.scrollWidth > e.clientWidth + 1),
    false,
  );
  await button("Clear filters").click();
  await query.fill("gate smashers");
  assert.match(
    await page.locator(".teacher-shelf a").innerText(),
    /Gate Smashers/,
  );
  assert.equal(requests, 0);
  assert.deepEqual(errors, []);
  console.log(
    "Sheet filters, teachers, courses, chapter bookmarks, deep links, Markdown, video saving, notebook, progress and responsive widths passed.",
  );
} finally {
  await browser.close();
}
