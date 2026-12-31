import { useMemo, useState } from "react";
import {
  ArrowRight,
  CodeXml,
  Database,
  Server,
  Monitor,
  Network,
  Boxes,
  Layers3,
  Terminal,
  Globe,
  GitBranch,
  MessagesSquare,
  BookOpen,
} from "lucide-react";
import { useStore } from "../context/Store.tsx";
import { entries, sheets, videosFor } from "../core/sheets.ts";

const SUBJECT_ICONS: Record<string, typeof CodeXml> = {
  dsa: CodeXml,
  sql: Database,
  dbms: Server,
  os: Monitor,
  networks: Network,
  oop: Boxes,
  system: Layers3,
  languages: Terminal,
  web: Globe,
  engineering: GitBranch,
  interview: MessagesSquare,
};

const HERO_IMG = "/src/assets/images/hero_study_architecture_1798739902729.jpg";
const LAB_IMG = "/src/assets/images/feature_algorithm_lab_1798739901197.jpg";
const SHEETS_IMG = "/src/assets/images/feature_master_sheets_1798739901266.jpg";

function SafeImage({
  src,
  alt,
  className = "",
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-slate-100 via-violet-50 to-slate-200 dark:from-slate-800 dark:via-violet-950/40 dark:to-slate-900 text-slate-600 dark:text-slate-300 text-sm font-medium px-6 text-center ${className}`}
      >
        <span>{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function HubView() {
  const {
    subjects,
    state,
    navigate,
    setSubject,
    setPracticeMode,
    setPracticeTopicId,
    setSelectedSheetIdx,
    totalTopics,
    completedTopics,
    totalSheetLessons,
    studiedSheetLessons,
    dueReviewsCount,
    openDrawer,
  } = useStore();

  const totalVideoLinks = useMemo(
    () => entries.reduce((sum, e) => sum + videosFor(e).length, 0),
    [],
  );

  const dpCount = sheets[0].sections.reduce((acc, s) => acc + s.rows.length, 0);
  const dsaCount = sheets[1].sections.reduce((acc, s) => acc + s.rows.length, 0);

  const resumeTopic = useMemo(() => {
    for (const s of subjects) {
      const inProgress = s.topics.find(
        (t) => state.progress[t.id] === "learning",
      );
      if (inProgress) return { subject: s, topic: inProgress };
    }
    const firstSub = subjects[0];
    return firstSub?.topics[0]
      ? { subject: firstSub, topic: firstSub.topics[0] }
      : null;
  }, [subjects, state.progress]);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-16 lg:space-y-20">
      {/* 2-Column Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div className="text-xs font-semibold text-violet-700 dark:text-violet-400">
            Engineering Interview Curriculum · 11 Core Subjects
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08] text-slate-950 dark:text-white text-balance">
            Master the whole interview map in one calm workspace.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
            Visual prerequisite maps, 255 DP and DSA master-sheet lessons with
            curated multi-instructor explanations, live Python algorithm traces,
            a local WebAssembly SQL lab, and timestamped video notebooks.
          </p>
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <button
              type="button"
              onClick={() => navigate("map")}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
            >
              <span>Open Study Map</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => navigate("sheets")}
              className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-violet-700 dark:hover:text-violet-400 underline underline-offset-4 decoration-slate-300 dark:decoration-slate-700 hover:decoration-violet-500 transition-colors whitespace-nowrap cursor-pointer"
            >
              Explore master sheets
            </button>
          </div>
          {resumeTopic && (
            <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
              Continue next:{" "}
              <button
                type="button"
                onClick={() => {
                  setSubject(resumeTopic.subject.id);
                  openDrawer({
                    topic: resumeTopic.topic,
                    subjectId: resumeTopic.subject.id,
                    tab: "lessons",
                  });
                }}
                className="font-semibold text-slate-800 dark:text-slate-200 hover:text-violet-700 dark:hover:text-violet-400 underline underline-offset-2 cursor-pointer"
              >
                {resumeTopic.topic.title}
              </button>
              <span aria-hidden="true"> · </span>
              <span>{resumeTopic.subject.title}</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <SafeImage
              src={HERO_IMG}
              alt="Interconnected architectural study graph model"
              fallbackTitle="Visual Study Map Architecture"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Real Workspace Stats Strip */}
      <section
        className="grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800"
        aria-label="Study workspace summary"
      >
        <div className="py-6 pr-6 lg:px-6 lg:first:pl-0">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Topics completed
          </div>
          <div className="mt-1.5 font-display text-3xl font-bold text-slate-950 dark:text-white tabular-nums">
            {completedTopics}
            <span className="text-lg font-medium text-slate-400 dark:text-slate-500">
              /{totalTopics}
            </span>
          </div>
        </div>
        <div className="py-6 pl-6 lg:px-6">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Master sheet progress
          </div>
          <div className="mt-1.5 font-display text-3xl font-bold text-slate-950 dark:text-white tabular-nums">
            {studiedSheetLessons}
            <span className="text-lg font-medium text-slate-400 dark:text-slate-500">
              /{totalSheetLessons}
            </span>
          </div>
        </div>
        <div className="py-6 pr-6 lg:px-6">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Curated video lectures
          </div>
          <div className="mt-1.5 font-display text-3xl font-bold text-slate-950 dark:text-white tabular-nums">
            {totalVideoLinks}
          </div>
        </div>
        <div className="py-6 pl-6 lg:px-6 lg:last:pr-0">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Review cards due
          </div>
          <div className="mt-1.5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-slate-950 dark:text-white tabular-nums">
              {dueReviewsCount}
            </span>
            {dueReviewsCount > 0 && (
              <button
                type="button"
                onClick={() => navigate("review")}
                className="text-xs font-semibold text-violet-700 dark:text-violet-400 hover:underline cursor-pointer"
              >
                Start review
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Two Featured Interactive Workspaces */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Interactive Study Workspaces
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Practice hands-on directly in your browser without switching tools.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Algorithm Trace & SQL Lab */}
          <article className="group flex flex-col bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700">
            <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900">
              <SafeImage
                src={LAB_IMG}
                alt="Geometric array tiles with violet pointer markers"
                fallbackTitle="Algorithm Trace Visualizer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Python Trace · WebAssembly SQL · Self-Assessed Problems
                </div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Algorithm Visualizer &amp; SQL Sandbox
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Edit live inputs and step through Arrays, Two Pointers, Stacks,
                  Binary Search, and Sliding Window line by line—or run multi-statement
                  SQL queries locally on a fresh sample database.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setPracticeMode("visualize");
                    setPracticeTopicId("arrays");
                    navigate("practice");
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-violet-400 hover:text-violet-900 dark:hover:text-violet-300 cursor-pointer"
                >
                  <span>Open visualizer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPracticeMode("sql");
                    navigate("practice");
                  }}
                  className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                >
                  Launch SQL lab
                </button>
              </div>
            </div>
          </article>

          {/* Card 2: Master Sheets */}
          <article className="group flex flex-col bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700">
            <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900">
              <SafeImage
                src={SHEETS_IMG}
                alt="Minimalist stacked study index cards and slate notebook"
                fallbackTitle="Dynamic Programming and DSA Master Sheets"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {dpCount} DP lessons · {dsaCount} DSA lessons · 12 patterns
                </div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  DP &amp; DSA Master Sheets
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Structured worked examples with base cases, transitions, complexity
                  notes, LeetCode links, and an instructor switcher spanning Striver,
                  NeetCode, freeCodeCamp, William Fiset, and more.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSheetIdx(0);
                    navigate("sheets");
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-violet-400 hover:text-violet-900 dark:hover:text-violet-300 cursor-pointer"
                >
                  <span>Dynamic Programming</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSheetIdx(1);
                    navigate("sheets");
                  }}
                  className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                >
                  DSA Essentials
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* All 11 CS & Interview Subjects Grid */}
      <section className="space-y-6 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              All Subject Maps
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Select any subject to open its draggable prerequisite graph, lessons, and practice set.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("map")}
            className="text-sm font-semibold text-violet-700 dark:text-violet-400 hover:underline whitespace-nowrap cursor-pointer self-start sm:self-auto"
          >
            View full map canvas
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {subjects.map((sub) => {
            const Icon = SUBJECT_ICONS[sub.id] || BookOpen;
            const total = sub.topics.length;
            const done = sub.topics.filter(
              (t) => state.progress[t.id] === "done",
            ).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  setSubject(sub.id);
                  navigate("map");
                }}
                className="group text-left p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl hover:border-violet-400 dark:hover:border-violet-500/60 transition-colors flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-violet-500"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-violet-50 dark:group-hover:bg-violet-500/15 group-hover:text-violet-700 dark:group-hover:text-violet-400 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {done}/{total}
                  </span>
                </div>
                <div className="space-y-2.5">
                  <h3 className="font-display text-base font-bold text-slate-950 dark:text-white group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors leading-snug">
                    {sub.title}
                  </h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {total} {total === 1 ? "topic" : "topics"} · {sub.edges.length} links
                  </div>
                  <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-violet-600 dark:bg-violet-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
