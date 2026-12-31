import { test } from "node:test";
import assert from "node:assert/strict";
import { trace } from "../src/trace.ts";
import { dsa, sql, curriculum } from "../src/curriculum.ts";
import { initial, read, cyclic } from "../src/state.ts";
const outcome = (id, input, n) => trace(id, input, n).steps.at(-1).action;
test("the reference pair search and boundary cases", () => {
  const s = trace("pointers", "1, 3, 4, 6, 10", 9).steps;
  assert.deepEqual(
    s.map((step) => step.detail),
    ["1 + 10 = 11", "1 + 6 = 7", "3 + 6 = 9"],
  );
  assert.equal(s.at(-1).action, "Return [1, 3]");
  assert.equal(outcome("pointers", "1, 3, 4, 6, 10", 30), "No pair");
  assert.equal(outcome("pointers", "", 0), "No pair");
  assert.equal(outcome("pointers", "2", 4), "No pair");
  assert.equal(outcome("pointers", "-3, -3", -6), "Return [0, 1]");
  assert.throws(() => trace("pointers", "4, 2", 6), /sorted/);
});
test("hashing, lower bounds, negative windows and nesting", () => {
  assert.equal(outcome("arrays", "5,2,7,4", 12), "Return [0, 2]");
  assert.equal(outcome("arrays", "5", 10), "No pair");
  assert.equal(outcome("binary", "1,4,4,4,8", 4), "Return 1");
  assert.equal(outcome("binary", "1,2,3", 4), "Return −1");
  assert.equal(outcome("window", "4,-1,2,7,0", 3), "Return 9");
  assert.equal(outcome("window", "-2,-4,-7", 2), "Return -6");
  assert.equal(outcome("stack", "([])"), "Valid");
  assert.equal(outcome("stack", "([)]"), "Invalid");
  assert.equal(outcome("stack", "("), "Invalid");
  assert.equal(outcome("stack", ")"), "Invalid");
});
test("lesson data and valid backups", () => {
  assert.equal(dsa.topics.length, 40);
  assert.equal(sql.topics.length, 13);
  for (const subject of curriculum) {
    for (const topic of subject.topics) {
      assert.ok(topic.problems.length && topic.lessons.length);
      assert.ok(topic.problems.every((row) => row.length === 4));
      assert.ok(topic.lessons.every((row) => row.length === 3));
    }
  }
  assert.equal(cyclic(dsa.edges, "pointers", "arrays"), true);
  assert.equal(cyclic(dsa.edges, "pointers", "stack"), false);
  assert.deepEqual(read(JSON.stringify(initial())), initial());
  assert.throws(() => read("{}"));
});

import { youtube, seconds } from "../src/youtube.ts";
test("all subjects have complete worked notes and practice prompts", () => {
  const topics = curriculum.flatMap((s) => s.topics);
  assert.equal(curriculum.length, 11);
  assert.equal(topics.length, 116);
  assert.equal(topics.flatMap((t) => t.lessons).length, 417);
  assert.equal(topics.flatMap((t) => t.problems).length, 125);
  for (const t of topics) {
    assert.ok(
      t.lessons.every((row) => row.every(Boolean)),
      t.id,
    );
    assert.ok(
      t.problems.every((row) => row.every(Boolean)),
      t.id,
    );
  }
});
test("safe YouTube normalization, playlist and timestamp handling", () => {
  const vid = "aV1DemoID_2";
  for (const url of [
    "youtu.be/" + vid,
    "youtube.com/shorts/" + vid,
    "https://www.youtube.com/watch?v=" + vid,
    "https://m.youtube.com/live/" + vid,
    "https://www.youtube-nocookie.com/embed/" + vid,
  ]) {
    assert.equal(youtube(url).id, vid);
  }
  assert.equal(seconds("1:02:03"), 3723);
  assert.equal(youtube("https://youtu.be/" + vid + "?t=1h2m3s").start, 3723);
  assert.equal(
    youtube("https://youtube.com/playlist?list=PL123456789").list,
    "PL123456789",
  );
  for (const url of [
    "https://youtube.com.test/watch?v=" + vid,
    "https://youtube.com@invalid.example/watch?v=" + vid,
    "youtu.be/bad",
    "javascript:alert(1)",
    "https://invalid.example/",
  ])
    assert.equal(youtube(url), undefined);
});
test("migration preserves data saved before videos were added", () => {
  const s = initial();
  s.progress.arrays = "done";
  const { clips, studied, journals, lastLesson, ...old } = s;
  assert.deepEqual(read(JSON.stringify(old)), s);
  s.clips.push({
    id: "video",
    subject: "dsa",
    topic: "arrays",
    url: "data:text/plain,example",
    title: "invalid",
    lesson: 0,
    watched: false,
  });
  assert.throws(() => read(JSON.stringify(s)));
});
