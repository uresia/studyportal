import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(5500);
const btn = (name, scope = p) =>
  scope.getByRole("button", { name, exact: true });
const dialog = p.locator("dialog");
const click = (name, scope = dialog) => btn(name, scope).first().click();
const label = (name) => p.getByLabel(name, { exact: true }).first();
const shot = async (f) => {
  await p.waitForTimeout(270);
  await p.screenshot({ path: "test-results/" + f + ".png" });
};
const go = (name) => click(name, p.locator("nav"));
const exact = (value) => p.getByText(value, { exact: true }).first();
const checkWidth = async () =>
  assert.equal(await dialog.evaluate((e) => e.scrollWidth - e.clientWidth), 0);
const close = () => click("Close");
const vid = "https://youtu.be/aV1DemoID_2?t=2m14s";
let requests = 0;
await p.route("https://www.youtube-nocookie.com/**", async (r) => {
  requests++;
  await r.fulfill({
    contentType: "text/html",
    body: "<html>Player test</html>",
  });
});
try {
  await p.goto(process.env.TEST_URL || "http://localhost:5173", {
    waitUntil: "networkidle",
  });
  await p.locator(".subject").click();
  await shot("subjects");
  await p.locator(".dismiss").click({ position: { x: 2, y: 2 } });
  await p.locator(".search").click();
  await dialog.locator("input").fill("Dijkstra");
  await dialog.locator("button.linkrow").first().click();
  await dialog
    .getByText("Dijkstra’s algorithm", { exact: false })
    .first()
    .waitFor();
  await click("Mark studied");
  await dialog.getByText("1 of 5 studied").waitFor();
  await click("Add video");
  await label("YouTube URL").fill(
    "https://youtube.com.invalid/watch?v=12345678901",
  );
  await click("Save link");
  await dialog.getByRole("alert").waitFor();
  await label("YouTube URL").fill(vid);
  await label("Title (optional)").fill("Priority queue walkthrough");
  await shot("add-video");
  await click("Save link");
  await exact("Priority queue walkthrough").waitFor();
  assert.equal(requests, 0);
  await click("Toggle reading width");
  await label("Typed lesson notes").fill(
    "## Dijkstra’s algorithm\n\n2:14 — Why skip stale entries?\n\nA cheaper route may have been discovered after this entry was pushed.\n\n6:05 — Trace the graph by hand.",
  );
  await shot("notebook");
  await click("2:14");
  await p.waitForFunction(() => !!document.querySelector("iframe"));
  assert.match(await p.locator("iframe").getAttribute("src"), /start=134/);
  await click("6:05");
  assert.match(await p.locator("iframe").getAttribute("src"), /start=365/);
  await click("Mark watched");
  await click("Edit link");
  await label("Title (optional)").fill("Heap walkthrough");
  await click("Save changes");
  await click("Notes");
  assert.match(await label("Typed lesson notes").inputValue(), /stale/);
  await click("Preview");
  await dialog.locator(".mdpreview h2").waitFor();
  await close();
  await p.reload();
  await click("List", p);
  await label("Resource filter").selectOption("watch");
  assert.equal(await p.locator(".listrow").count(), 0);
  await label("Resource filter").selectOption("notes");
  assert.equal(await p.locator(".listrow").count(), 1);
  await label("Resource filter").selectOption("empty");
  assert.equal(await p.locator(".listrow").count(), 39);
  await go("My notes");
  await p.locator(".journaltiles button").first().click();
  assert.match(await label("Typed lesson notes").inputValue(), /stale/);
  await click("Make review card");
  await click("Add to review");
  await click("Reveal answer", p);
  await p.locator(".review p").waitFor();
  await go("Videos");
  await label("Watched status").selectOption("new");
  await exact("No matching videos").waitFor();
  await label("Watched status").selectOption("watched");
  await exact("Heap walkthrough").click();
  await click("Add link");
  await label("YouTube URL").fill(vid);
  await click("Save link");
  await exact("This link is already saved to this lesson.").waitFor();
  await label("YouTube URL").fill(
    "https://www.youtube.com/playlist?list=PL123456789",
  );
  await click("Save link");
  await dialog.locator(".previewclip").click();
  assert.match(
    await p.locator("iframe").getAttribute("src"),
    /list=PL123456789/,
  );
  p.on("dialog", (d) => d.accept());
  await click("Delete link");
  await close();
  await p.setViewportSize({ width: 390, height: 844 });
  await go("Study map");
  await p.reload();
  await shot("phone-path");
  await p.locator(".listrow").first().click();
  await checkWidth();
  await shot("phone-lesson");
  await click("Add YouTube link");
  await label("YouTube URL").fill(vid);
  await click("Save link");
  await label("Typed lesson notes").fill("Arrays example");
  await checkWidth();
  await shot("phone-note");
  await close();
  await go("Videos");
  await shot("phone-library");
  await click("Add link", p);
  await label("Subject").selectOption("os");
  await click("Add YouTube link");
  await label("YouTube URL").fill(vid);
  await click("Save link");
  await close();
  await p.locator("button.avatar").click();
  const download = p.waitForEvent("download");
  await click("Export backup");
  const file = await (await download).path();
  await p.locator("input[type=file]").setInputFiles(file);
  await dialog.waitFor({ state: "detached" });
  await p.reload();
  const saved = await p.evaluate(() =>
    JSON.parse(localStorage.getItem("prepmap-data-v1")),
  );
  assert.equal(saved.clips.length, 3);
  assert.ok(saved.clips.find((c) => c.title === "Heap walkthrough").watched);
  assert.equal(saved.journals["arrays:-1"], "Arrays example");
  assert.deepEqual(errors, []);
  console.log(
    "Lesson resources, timestamps, playback URLs, mobile UI, backup, Markdown and review checks passed.",
  );
} catch (e) {
  console.log(errors, (await p.locator("body").innerText()).slice(-700));
  await shot("study-error");
  throw e;
} finally {
  await browser.close();
}
