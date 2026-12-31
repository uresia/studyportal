import {
  type Point,
  type Subject,
  type Topic,
  type Edge,
  DX,
  DY,
} from "./content.ts";
import { curriculum } from "./curriculum.ts";
import { youtube, type Clip } from "./youtube.ts";
export type View = { zoom: number; dx: number; dy: number };
export type Note = Point & {
  id: string;
  subject: string;
  topic: string;
  title: string;
  text: string;
  color: string;
};
export type Attempt = { answer?: string; result?: string; star?: boolean };
export type Review = {
  id: string;
  subject: string;
  topic: string;
  question: string;
  answer: string;
  due: number;
};
export type MapChanges = {
  nodes: Topic[];
  edges: Edge[];
  positions: Record<string, Point>;
};
export const empty = (): MapChanges => ({
  nodes: [],
  edges: [],
  positions: {},
});
export const initial = () => ({
  version: 1,
  subject: "dsa",
  name: "My workspace",
  custom: [] as Subject[],
  maps: {} as Record<string, MapChanges>,
  views: {} as Record<string, View>,
  notes: [] as Note[],
  clips: [] as Clip[],
  journals: {} as Record<string, string>,
  studied: {} as Record<string, boolean>,
  lastLesson: {} as Record<string, number>,
  reviews: [] as Review[],
  progress: {} as Record<string, string>,
  attempts: {} as Record<string, Attempt>,
  last: {} as Record<string, string>,
});
export type State = ReturnType<typeof initial>;
export function getSubjects(s: State) {
  return [...curriculum, ...s.custom].map((base) => {
    const m = s.maps[base.id] || empty();
    return {
      ...base,
      topics: [...base.topics, ...m.nodes].map((t) => ({
        ...t,
        ...m.positions[t.id],
      })),
      edges: [...base.edges, ...m.edges],
    };
  });
}
export function nextPos(sub: Subject) {
  for (let i = 0; i < 5000; i++) {
    const p = {
      x:
        sub.id === "dsa" || sub.id === "sql"
          ? (i % 2 ? 2 : -2) * (1 + Math.floor(i / 16)) * DX
          : i === 0
            ? 0
            : (((i - 1) % 3) - 1) * DX,
      y:
        sub.id === "dsa" || sub.id === "sql"
          ? Math.floor((i % 16) / 2) * DY
          : Math.ceil(i / 3) * DY,
    };
    if (
      !sub.topics.some(
        (t) => Math.abs(t.x - p.x) < 260 && Math.abs(t.y - p.y) < 160,
      )
    )
      return p;
  }
  throw Error("Map full");
}
export const uid = () => crypto.randomUUID();
export function cyclic(edges: Edge[], from: string, to: string) {
  const seen = new Set<string>();
  function reaches(v: string): boolean {
    if (v === from) return true;
    if (seen.has(v)) return false;
    seen.add(v);
    return edges.some((e) => !e.related && e.from === v && reaches(e.to));
  }
  return reaches(to);
}
export const key = "prepmap-data-v1";
export function read(data: string): State {
  const a: State = JSON.parse(data);
  function check(ok: boolean) {
    if (!ok) throw Error("Invalid backup");
  }
  function strings(...fields: unknown[]) {
    check(fields.every((f) => typeof f === "string"));
  }
  function point(p: Point) {
    check(Number.isFinite(p.x) && Number.isFinite(p.y));
  }
  check(
    a.version === 1 &&
      Array.isArray(a.custom) &&
      Array.isArray(a.notes) &&
      Array.isArray(a.reviews),
  );
  strings(a.name, a.subject);
  // Previous backups did not include videos or chapter notebooks.
  a.clips ??= [];
  a.journals ??= {};
  a.lastLesson ??= {};
  a.studied ??= {};
  check(typeof a.studied === "object" && !Array.isArray(a.studied));
  for (const flag of Object.values(a.studied)) check(typeof flag === "boolean");
  check(Array.isArray(a.clips));
  for (const o of [a.journals, a.lastLesson])
    check(typeof o === "object" && !Array.isArray(o));
  for (const text of Object.values(a.journals)) strings(text);
  for (const index of Object.values(a.lastLesson))
    check(Number.isInteger(index) && index >= -1);

  for (const o of [a.maps, a.progress, a.views, a.attempts, a.last])
    check(o !== null && typeof o === "object" && !Array.isArray(o));
  for (const v of Object.values(a.views))
    check(
      [v.zoom, v.dx, v.dy].every(Number.isFinite) &&
        v.zoom >= 0.1 &&
        v.zoom <= 3,
    );
  for (const item of a.custom)
    check(item.topics.length === 0 && item.edges.length === 0);
  for (const m of Object.values(a.maps)) {
    check(Array.isArray(m.nodes) && Array.isArray(m.edges));
    Object.values(m.positions).forEach((p) => {
      point(p);
      check(Object.keys(p).every((k) => k === "x" || k === "y"));
    });
  }
  const all = getSubjects(a);
  check(all.some((s) => s.id === a.subject));
  const ids = new Set<string>();
  function unique(id: string) {
    check(/^[a-z\d_-]+$/i.test(id) && !(id in {}) && !ids.has(id));
    ids.add(id);
  }
  for (const s of all) {
    strings(s.id, s.title);
    unique(s.id);
    for (const t of s.topics) {
      strings(t.id, t.color, t.title, t.art ?? "");
      unique(t.id);
      point(t);
      for (const rows of [t.lessons, t.problems]) {
        check(Array.isArray(rows));
        rows.forEach((r) => {
          check(Array.isArray(r));
          strings(...r);
        });
      }
    }
    for (const e of s.edges) {
      strings(e.from, e.to, e.id, e.label);
      check([e.from, e.to].every((id) => s.topics.some((t) => t.id === id)));
      check(!!e.related || !cyclic(s.edges, e.from, e.to));
    }
  }
  for (const c of a.clips) {
    strings(c.id, c.subject, c.topic, c.title, c.url);
    unique(c.id);
    check(
      !!youtube(c.url) &&
        typeof c.watched === "boolean" &&
        Number.isInteger(c.lesson) &&
        c.lesson >= -1,
    );
    check(all.some((s) => s.id === c.subject));
  }
  for (const n of a.notes) {
    strings(n.id, n.subject, n.topic, n.color, n.text, n.title);
    point(n);
    unique(n.id);
  }
  for (const r of a.reviews) {
    strings(r.id, r.subject, r.topic, r.question, r.answer);
    check(Number.isFinite(r.due));
  }
  for (const p of Object.values(a.progress)) strings(p);
  for (const p of Object.values(a.attempts))
    strings(p.answer ?? "", p.result ?? "");
  return a;
}
export function load() {
  try {
    return read(localStorage.getItem(key) || "");
  } catch {
    return initial();
  }
}
