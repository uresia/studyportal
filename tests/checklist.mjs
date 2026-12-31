import { writeFileSync } from "node:fs";
import { curriculum } from "../src/curriculum.ts";

const lines = [
  "# PrepMap interview curriculum",
  "",
  "Use this checklist to organize your own video links and typed notes. In PrepMap, select a subject and use List → No saved video to find topics without personal links. Open Sheets for recommended DSA videos and worked notes. Open a topic to attach resources to individual lessons.",
  "",
  "| Subject | Topics | Lessons | Practice questions |",
  "| --- | ---: | ---: | ---: |",
];
for (const s of curriculum) {
  lines.push(
    `| ${s.title} | ${s.topics.length} | ${s.topics.flatMap((t) => t.lessons).length} | ${s.topics.flatMap((t) => t.problems).length} |`,
  );
}
lines.push(
  "",
  "## Suggested DSA study order",
  "",
  "1. Study Big O, arrays, string basics and sorting. Practice explaining the time and memory cost aloud.",
  "2. Learn two pointers, sliding windows, prefix sums, binary search and array patterns.",
  "3. Work through linked lists, stacks, queues, recursion, trees, heaps and tries.",
  "4. Practice greedy choices and backtracking. Solve one small example on paper before coding.",
  "5. Build up dynamic programming from one-dimensional states to grids, subsets, sequences and trees.",
  "6. Move from BFS and DFS to shortest paths, connectivity, topological order and minimum spanning trees.",
  "7. Use advanced graph, string, range-query and geometry topics when the interview calls for them.",
  "",
);
for (const s of curriculum) {
  lines.push(`## ${s.title}`, "");
  for (const t of s.topics) {
    lines.push(
      `### ${t.title}`,
      "",
      ...t.lessons.map(([name]) => "- [ ] " + name),
      "",
      "**Try aloud**",
      t.problems[0][1],
      "",
    );
  }
}
writeFileSync("design/PrepMap-curriculum.md", lines.join("\n"));
