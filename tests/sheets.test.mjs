import { test } from "node:test";
import assert from "node:assert/strict";
import { dsa } from "../src/curriculum.ts";
import {
  byLesson,
  dpNotes,
  entries,
  coursesFor,
  videoUrl,
  videosFor,
  sheets,
  watchUrl,
  sheetMarkdown,
} from "../src/sheets.ts";
import { alternatives, courses } from "../src/instructors.ts";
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
  assert.equal(doc.match(/www.youtube.com\/watch/g).length, 105);
  assert.equal(doc.match(/leetcode.com\/problems/g).length, 63);
  assert.match(byLesson.get("dsa-dp1:1").title, /fewest coins/);
  assert.match(byLesson.get("dsa-knapsack:0").title, /0\/1/);
  assert.match(byLesson.get("dsa-seq:2").title, /Edit distance/);
  assert.match(byLesson.get("dsa-dpplus:2").title, /Digit DP/);
});

test("Striver links use the correct video IDs for each lesson", () => {
  for (const [lesson, id] of Object.entries({
    "binary:4": "hjR1IYVx9lY",
    "dsa-patterns:3": "JDOXKqF60RQ",
    "stack:1": "xwjS0iZhw4I",
    "dsa-dag:1": "5lZ0iJMrUMk",
  })) {
    const row = byLesson.get(lesson);
    assert.equal(row.creator, "Striver", lesson);
    assert.equal(row.video, id, lesson);
  }
});

test("extra videos and course URLs survive Markdown export and bookmark parsing", () => {
  assert.equal(Object.keys(alternatives).length, 122);
  for (const id of Object.keys(alternatives)) assert.ok(byLesson.has(id), id);
  assert.equal(entries.flatMap(videosFor).length, 439);
  assert.equal(courses.length, 9);
  assert.deepEqual(
    sheets.map((s) => coursesFor(s).length),
    [4, 5],
  );
  for (const s of sheets) {
    const md = sheetMarkdown(s);
    const rows = s.sections.flatMap((section) => section.rows);
    const shelf = coursesFor(s);
    for (const r of rows) {
      const urls = videosFor(r).map(videoUrl);
      assert.equal(urls.length, new Set(urls).size, r.title);
      assert.equal(urls[0], watchUrl(r.video));
    }
    for (const v of [...rows.flatMap(videosFor), ...shelf]) {
      assert.ok(v.creator && v.label);
      const url = videoUrl(v);
      assert.equal(youtube(url)?.href(), url, url);
      assert.ok(md.includes("](" + url + ")"), url);
    }
  }
  const chapters = videosFor(byLesson.get("dp:0")).filter(
    (v) => v.creator === "freeCodeCamp",
  );
  assert.deepEqual(chapters.map(videoUrl), [
    "https://www.youtube.com/watch?v=oBt53YbR9Kk&t=210s",
    "https://www.youtube.com/watch?v=oBt53YbR9Kk&t=11453s",
  ]);
});
