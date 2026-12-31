import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
await mkdir("test-results", { recursive: true });
const b = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const errors = [];
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(5500);
const get = (text) => p.getByText(text, { exact: true }).first();
const click = async (t) => {
  await get(t).click();
};
const title = async (t) => p.getByTitle(t, { exact: true }).first().click();
const shot = async (f) => {
  await p.waitForTimeout(230);
  await p.screenshot({ path: "test-results/" + f + ".png" });
};
const close = () => title("Close");
const url = process.env.TEST_URL || "http://localhost:5173";
try {
  await p.goto(url, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await shot("map");
  await click("Two Pointers");
  await shot("lesson");
  await click("Visualize");
  await get("Move R left").waitFor();
  await title("Next step");
  await get("Move L right").waitFor();
  await title("Next step");
  await get("Return [1, 3]").waitFor();
  await shot("trace");
  await title("Previous step");
  await title("Restart");
  await p.getByLabel("Target").fill("30");
  await title("Play");
  await get("No pair").waitFor({ timeout: 10000 });
  await click("Mark complete");
  await get("1 of 40 topics completed").waitFor();
  await click("Add note");
  await p.getByLabel("Note title").fill("A question");
  await p.getByLabel("Note body").fill("A favorite answer");
  await click("Done");
  await p.reload();
  await get("1 of 40 topics completed").waitFor();
  await click("My notes");
  await click("A question");
  await click("Make review card");
  await click("Add to review");
  await click("Reveal answer");
  await p.getByRole("button", { name: /Good/ }).click();
  await get("All caught up").waitFor();
  await p.reload();
  await click("Review");
  await get("All caught up").waitFor();
  await click("Practice");
  await click("Pair of prices");
  await p.locator("textarea").first().fill("solution");
  await click("Reveal solution");
  await p.getByRole("button", { name: "Needed help" }).click();
  await close();
  await click("Pair of prices");
  assert.equal(await p.locator("textarea").first().inputValue(), "solution");
  await close();
  await click("Study map");
  await click("Data Structures & Algorithms");
  await click("SQL & Databases");
  await click("Joins");
  await click("Visualize");
  await click("Left join");
  await click("Filter unmatched");
  await click("Run query");
  await p.locator("td").filter({ hasText: "Ben" }).waitFor();
  await shot("sql");
  await p.getByLabel("Include an order from Ben").check();
  await click("Run query");
  await get("Done. No rows returned.").waitFor();
  await click("Reset");
  await click("Run query");
  await p.locator("td").filter({ hasText: "Ben" }).waitFor();
  await close();
  await click("SQL & Databases");
  await click("New subject");
  await p.getByLabel("Subject name").fill("Networks");
  await click("Create study map");
  await click("Add first topic");
  for (const name of ["IP", "TCP"]) {
    if (name === "TCP") await title("Add topic");
    await p.getByLabel("Topic name").fill(name);
    await click("Add to map");
  }
  await title("Connect topics");
  await click("Connect");
  await title("Return to first topic");
  await p.locator("g[role=button]").first().press("Enter");
  await click("Open topic");
  await close();
  await title("Workspace settings");
  const waitDownload = p.waitForEvent("download");
  await click("Export backup");
  const file = await (await waitDownload).path();
  p.on("dialog", (d) => d.accept());
  await p.locator("input[type=file]").setInputFiles({
    name: "invalid.json",
    mimeType: "application/json",
    buffer: Buffer.from("{}"),
  });
  await get(
    "Invalid PrepMap backup. Your current data is unchanged.",
  ).waitFor();
  await p.locator("input[type=file]").setInputFiles(file);
  await p.locator("dialog").waitFor({ state: "detached" });
  await get("TCP").waitFor();
  await click("Networks");
  await click("Data Structures & Algorithms");
  await title("Return to first topic");
  const card = p.locator('[data-card="arrays"]');
  const start = await card.boundingBox();
  await p.mouse.move(start.x + 30, start.y + 10);
  await p.mouse.down();
  await p.mouse.move(start.x + 90, start.y + 20, { steps: 10 });
  await p.mouse.up();
  assert.ok((await card.boundingBox()).x - start.x > 52);
  await title("Undo");
  assert.ok(Math.abs((await card.boundingBox()).x - start.x) < 2);
  await p.setViewportSize({ width: 390, height: 844 });
  await p.evaluate(() => localStorage.clear());
  await p.reload({ waitUntil: "networkidle" });
  await shot("phone");
  await click("Arrays & Hashing");
  await click("Visualize");
  await shot("phone-trace");
  assert.equal(
    await p.locator("dialog").evaluate((e) => e.scrollWidth - e.clientWidth),
    0,
  );
  await close();
  await click("Map");
  await shot("phone-map");
  await click("List");
  await click("Practice");
  await click("First repeat");
  await click("Reveal solution");
  await close();
  assert.deepEqual(errors, []);
  console.log(
    "Study session, SQL, custom maps, backups, drag and phone checks passed",
  );
} catch (e) {
  await shot("error");
  console.log(errors, (await p.locator("body").innerText()).slice(-520));
  throw e;
} finally {
  await b.close();
}
