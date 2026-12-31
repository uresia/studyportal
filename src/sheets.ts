import { dsa } from "./curriculum.ts";
import { dpGroups, type DPNote } from "./dp.ts";
import { recommendations } from "./recommendations.ts";

export type Entry = {
  topic: string;
  lesson: number;
  title: string;
  state: string;
  example: string;
  rule?: string;
  time?: string;
  space?: string;
  tip?: string;
  video?: string;
  creator?: string;
  problem?: string;
  episode?: number;
};
export type Section = { name: string; guide?: string; rows: Entry[] };
export const keyOf = (row: Pick<Entry, "topic" | "lesson">) =>
  row.topic + ":" + row.lesson;
export const watchUrl = (video: string) =>
  "https://www.youtube.com/watch?v=" + video;
export const practiceUrl = (slug: string) =>
  "https://leetcode.com/problems/" + slug + "/";
export const dpNotes = new Map<string, DPNote>(
  dpGroups.flatMap((g) => g.rows.map((r) => [keyOf(r), r] as const)),
);
export const chapters: Section[] = Object.entries(recommendations).map(
  ([topic, clips]) => {
    const t = dsa.topics.find((t) => t.id === topic)!;
    return {
      name: t.title,
      rows: t.lessons.map(([title, state, example], lesson) => {
        const [video, creator] = clips[lesson] ?? [];
        return { topic, lesson, title, state, example, video, creator };
      }),
    };
  },
);
export const sheets = [
  { title: "Dynamic Programming", sections: dpGroups as Section[] },
  { title: "DSA Essentials", sections: chapters },
];
export const entries = sheets.flatMap((sheet) =>
  sheet.sections.flatMap((section) => section.rows),
);
export const byLesson = new Map(entries.map((row) => [keyOf(row), row]));
export function recommended(topic: string, lesson: number) {
  return lesson < 0
    ? entries.find((r) => r.topic === topic && r.video)
    : byLesson.get(topic + ":" + lesson);
}

export function sheetMarkdown(sheet: (typeof sheets)[number]) {
  const lines = [
    "# " + sheet.title + " · PrepMap master sheet",
    "",
    "Try each example on paper. Say the rule aloud, check your result and work through the linked video if you get stuck.",
    "",
  ];
  let i = 0;
  for (const group of sheet.sections) {
    lines.push("## " + group.name, "");
    if (group.guide) lines.push(group.guide, "");
    for (const r of group.rows) {
      const resources = [
        r.video &&
          "[" +
            r.creator +
            (r.episode ? " · DP " + r.episode : "") +
            " on YouTube](" +
            watchUrl(r.video) +
            ")",
        r.problem && "[Practice on LeetCode](" + practiceUrl(r.problem) + ")",
      ].filter(Boolean);
      lines.push("### " + ++i + ". " + r.title, "", r.state, "");
      if (r.rule) lines.push(r.rule, "");
      lines.push("**Worked example**", "", "" + r.example, "");
      if (r.time)
        lines.push(
          "**Time** `" + r.time + "` · **Space** `" + r.space + "`",
          "",
          "**Interview tip**",
          "",
          "" + r.tip,
          "",
        );
      if (resources.length) lines.push(resources.join(" · "), "");
    }
  }
  return lines.join("\n");
}
