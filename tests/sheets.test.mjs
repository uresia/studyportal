import { test } from "node:test";
import assert from "node:assert/strict";
import { dsa } from "../src/curriculum.ts";
import {
  byLesson,
  dpNotes,
  entries,
  sheets,
  watchUrl,
  sheetMarkdown,
} from "../src/sheets.ts";
import { youtube } from "../src/youtube.ts";

test("each DSA lesson and its notebook have one sheet entry", () => {
  assert.equal(entries.length, byLesson.size);
  assert.equal(entries.length, 255);
  for (const t of dsa.topics) {
    assert.ok(
      entries.some((r) => r.topic === t.id && r.video),
      t.title,
    );
    t.lessons.forEach((_, i) => assert.ok(byLesson.has(t.id + ":" + i)));
  }
  for (const r of entries) {
    assert.ok(r.video, r.title);
    if (r.video) {
      assert.equal(youtube(watchUrl(r.video))?.id, r.video);
      assert.ok(r.creator);
    }
  }
});
test("the DP series covers the full 56-video sequence and 26 extensions", () => {
  const rows = [...dpNotes.values()];
  assert.equal(rows.length, 82);
  assert.equal(new Set(rows.map((r) => r.video)).size, 82);
  assert.deepEqual(
    rows
      .map((r) => r.episode)
      .filter(Boolean)
      .sort((a, b) => a - b),
    Array.from({ length: 56 }, (_, i) => i + 1),
  );
  for (const r of rows) {
    for (const field of [
      "video",
      "state",
      "rule",
      "example",
      "tip",
      "time",
      "space",
    ])
      assert.ok(r[field], r.title + " / " + field);
    if (r.problem) assert.match(r.problem, /^[a-z0-9-]+$/);
  }
  const doc = sheetMarkdown(sheets[0]);
  assert.equal(doc.match(/^### /gm).length, 82);
  assert.equal(doc.match(/www.youtube.com\/watch/g).length, 82);
  assert.equal(doc.match(/leetcode.com\/problems/g).length, 63);
  assert.match(byLesson.get("dsa-dp1:1").title, /fewest coins/);
  assert.match(byLesson.get("dsa-knapsack:0").title, /0\/1/);
  assert.match(byLesson.get("dsa-seq:2").title, /Edit distance/);
  assert.match(byLesson.get("dsa-dpplus:2").title, /Digit DP/);
});
