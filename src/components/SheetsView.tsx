import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Download,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  NotebookPen,
  ChevronDown,
  ChevronRight,
  Check,
  Play,
  BookOpen,
} from "lucide-react";
import { useStore } from "../context/Store.tsx";
import {
  coursesFor,
  keyOf,
  practiceUrl,
  sheetMarkdown,
  sheets,
  videosFor,
  videoUrl,
  type Entry,
} from "../core/sheets.ts";

type StatusFilter = "all" | "studied" | "remaining" | "saved";

export function SheetsView() {
  const {
    selectedSheetIdx,
    setSelectedSheetIdx,
    sheetFocusKey,
    isStudied,
    toggleStudied,
    saveClip,
    state,
    openDrawer,
    findTopic,
    notify,
    navigate,
  } = useStore();

  const [tab, setTab] = useState<"lessons" | "courses">("lessons");
  const [query, setQuery] = useState("");
  const [teacher, setTeacher] = useState("All teachers");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [expanded, setExpanded] = useState<string | null>(sheetFocusKey);

  useEffect(() => {
    if (sheetFocusKey) {
      setExpanded(sheetFocusKey);
      setTab("lessons");
    }
  }, [sheetFocusKey]);

  const sheet = sheets[selectedSheetIdx] || sheets[0];
  const sheetCourses = useMemo(() => coursesFor(sheet), [sheet]);

  const allEntries = useMemo(
    () => sheet.sections.flatMap((s) => s.rows),
    [sheet],
  );

  const teacherCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of allEntries) {
      const seen = new Set<string>();
      for (const v of videosFor(r)) {
        if (!seen.has(v.creator)) {
          seen.add(v.creator);
          map.set(v.creator, (map.get(v.creator) || 0) + 1);
        }
      }
    }
    return map;
  }, [allEntries]);

  const teachers = useMemo(
    () => ["All teachers", ...Array.from(teacherCounts.keys()).sort()],
    [teacherCounts],
  );

  useEffect(() => {
    if (!teachers.includes(teacher)) setTeacher("All teachers");
  }, [teachers, teacher]);

  const studiedCount = allEntries.filter((r) =>
    isStudied(r.topic, r.lesson),
  ).length;
  const pct =
    allEntries.length > 0
      ? Math.round((studiedCount / allEntries.length) * 100)
      : 0;

  const isSavedUrl = (url: string) => state.clips.some((c) => c.url === url);

  const pickVideo = (row: Entry) => {
    const list = videosFor(row);
    if (teacher !== "All teachers") {
      const match = list.find((v) => v.creator === teacher);
      if (match) return match;
    }
    return list[0];
  };

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sheet.sections
      .map((sec) => {
        const rows = sec.rows.filter((r) => {
          const studied = isStudied(r.topic, r.lesson);
          const vids = videosFor(r);
          const saved = vids.some((v) => isSavedUrl(videoUrl(v)));
          if (statusFilter === "studied" && !studied) return false;
          if (statusFilter === "remaining" && studied) return false;
          if (statusFilter === "saved" && !saved) return false;
          if (
            teacher !== "All teachers" &&
            !vids.some((v) => v.creator === teacher)
          )
            return false;
          if (q) {
            const hay = [
              r.title,
              r.state,
              r.example,
              sec.name,
              ...vids.map((v) => v.creator + " " + v.label),
            ]
              .join(" ")
              .toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        return { ...sec, rows };
      })
      .filter((sec) => sec.rows.length > 0);
  }, [sheet, query, teacher, statusFilter, state.studied, state.clips]);

  const handleDownload = () => {
    const md = sheetMarkdown(sheet);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download =
      sheet.title.toLowerCase().replace(/\s+/g, "-") + "-master-sheet.md";
    a.click();
    URL.revokeObjectURL(url);
    notify("Downloaded Markdown sheet");
  };

  const handleOpenNotes = (row: Entry) => {
    const found = findTopic(row.topic);
    if (!found) return;
    openDrawer({
      topic: found.topic,
      subjectId: found.subject.id,
      tab: "notes",
      lesson: row.lesson,
    });
  };

  const handleSaveVideo = (row: Entry, url: string, label: string) => {
    const found = findTopic(row.topic);
    if (!found) return;
    const saved = saveClip({
      subject: found.subject.id,
      topic: row.topic,
      lesson: row.lesson,
      title: label,
      url,
      watched: false,
    });
    if (saved) {
      openDrawer({
        topic: found.topic,
        subjectId: found.subject.id,
        tab: "videos",
        lesson: row.lesson,
        clipId: saved.id,
      });
    }
  };

  let runningIndex = 0;

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10 space-y-8">
      {/* Header & Sheet Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
              {sheets.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => {
                    setSelectedSheetIdx(idx);
                    setExpanded(null);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    selectedSheetIdx === idx
                      ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {sheet.title} Master Sheet
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Worked examples, recurrence rules, complexity trade-offs, and
            multi-instructor video lectures synced with your personal notebook.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 shrink-0">
          <div className="min-w-[160px] space-y-1.5">
            <div className="flex items-center justify-between text-xs tabular-nums">
              <span className="text-slate-500 dark:text-slate-400">
                Progress
              </span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">
                {studiedCount}/{allEntries.length} ({pct}%)
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-violet-600 dark:bg-violet-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export .md</span>
          </button>
        </div>
      </div>

      {/* Toolbar: Lessons / Courses + Search + Instructor + Status */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
            <button
              type="button"
              onClick={() => setTab("lessons")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                tab === "lessons"
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              Lessons ({allEntries.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("courses")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                tab === "courses"
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              Full Courses ({sheetCourses.length})
            </button>
          </div>

          {tab === "lessons" && (
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 overflow-x-auto">
              {(
                [
                  ["all", "All"],
                  ["remaining", "Remaining"],
                  ["studied", "Studied"],
                  ["saved", "Saved"],
                ] as [StatusFilter, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setStatusFilter(id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                    statusFilter === id
                      ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {tab === "lessons" && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pattern, lesson, teacher..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-violet-500"
              />
            </div>

            <select
              value={teacher}
              onChange={(e) => setTeacher(e.target.value)}
              aria-label="Filter by instructor"
              className="px-3 py-2 text-xs font-medium bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-violet-500 cursor-pointer"
            >
              {teachers.map((t) => (
                <option key={t} value={t}>
                  {t === "All teachers"
                    ? `All teachers (${allEntries.length})`
                    : `${t} (${teacherCounts.get(t) || 0})`}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Main Body */}
      {tab === "courses" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sheetCourses.map((c) => {
            const url = videoUrl(c);
            const saved = isSavedUrl(url);
            return (
              <div
                key={url}
                className="p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-violet-700 dark:text-violet-400">
                    {c.creator}
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    {c.label}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-violet-700 dark:hover:text-violet-400"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open on YouTube</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const found = findTopic(c.topic);
                      saveClip({
                        subject: found?.subject.id || "dsa",
                        topic: c.topic,
                        lesson: -1,
                        title: `${c.creator} · ${c.label}`,
                        url,
                        watched: false,
                      });
                      navigate("library");
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-400 hover:underline cursor-pointer"
                  >
                    {saved ? (
                      <BookmarkCheck className="w-3.5 h-3.5" />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5" />
                    )}
                    <span>{saved ? "Saved in Library" : "Save course"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : filteredSections.length === 0 ? (
        <div className="p-12 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No lessons match your current search and filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTeacher("All teachers");
              setStatusFilter("all");
            }}
            className="px-4 py-2 text-xs font-semibold bg-slate-900 dark:bg-violet-600 text-white rounded-lg cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredSections.map((sec) => (
            <section key={sec.name} className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 px-1">
                <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  {sec.name}
                </h2>
                {sec.guide && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
                    {sec.guide}
                  </p>
                )}
              </div>

              <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden">
                {sec.rows.map((row) => {
                  const id = keyOf(row);
                  const studied = isStudied(row.topic, row.lesson);
                  const isOpen = expanded === id;
                  const vids = videosFor(row);
                  const primaryVid = pickVideo(row);
                  const primaryUrl = primaryVid ? videoUrl(primaryVid) : "";
                  const savedPrimary = primaryUrl
                    ? isSavedUrl(primaryUrl)
                    : false;
                  const num = ++runningIndex;

                  return (
                    <div key={id}>
                      <div className="px-4 sm:px-5 py-3.5 flex items-center gap-3 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                        {/* Checkmark toggle */}
                        <button
                          type="button"
                          onClick={() => toggleStudied(row.topic, row.lesson)}
                          aria-label={`Mark ${row.title} studied`}
                          className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            studied
                              ? "bg-emerald-600 border-emerald-600 text-white"
                              : "border-slate-300 dark:border-slate-600 hover:border-violet-500"
                          }`}
                        >
                          {studied && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </button>

                        {/* Index */}
                        <span className="hidden sm:inline font-mono text-xs text-slate-400 w-7 tabular-nums shrink-0">
                          {String(num).padStart(2, "0")}
                        </span>

                        {/* Title expand button */}
                        <button
                          type="button"
                          onClick={() => setExpanded(isOpen ? null : id)}
                          className="flex-1 min-w-0 flex items-center gap-2 text-left cursor-pointer"
                        >
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <div
                              className={`text-sm font-semibold truncate ${
                                studied
                                  ? "text-slate-500 dark:text-slate-400 line-through"
                                  : "text-slate-900 dark:text-white"
                              }`}
                            >
                              {row.title}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 truncate tabular-nums">
                              {[
                                primaryVid?.creator,
                                row.time && `Time ${row.time}`,
                                row.space && `Space ${row.space}`,
                                vids.length > 1 && `${vids.length} teachers`,
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </div>
                          </div>
                        </button>

                        {/* Row Actions */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          {row.problem && (
                            <a
                              href={practiceUrl(row.problem)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Practice on LeetCode"
                              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-400 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Problem</span>
                            </a>
                          )}

                          {primaryVid && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  handleSaveVideo(
                                    row,
                                    primaryUrl,
                                    `${primaryVid.creator} · ${row.title}`,
                                  )
                                }
                                title={
                                  savedPrimary
                                    ? "Open saved video"
                                    : "Save to Library & watch"
                                }
                                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                  savedPrimary
                                    ? "text-violet-700 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/15"
                                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                                }`}
                              >
                                {savedPrimary ? (
                                  <BookmarkCheck className="w-4 h-4" />
                                ) : (
                                  <Bookmark className="w-4 h-4" />
                                )}
                              </button>
                              <a
                                href={primaryUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`Watch ${primaryVid.creator} on YouTube`}
                                className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                              >
                                <Play className="w-4 h-4" />
                              </a>
                            </>
                          )}

                          <button
                            type="button"
                            onClick={() => handleOpenNotes(row)}
                            title="Write notes"
                            className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-violet-700 dark:hover:text-violet-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer"
                          >
                            <NotebookPen className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Expanded Worked Notes */}
                      {isOpen && (
                        <div className="px-5 sm:px-14 pb-6 pt-3 bg-slate-50/70 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800/80 space-y-4 animate-fade-in">
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <div>
                                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                                  Core idea
                                </div>
                                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                                  {row.state}
                                </p>
                              </div>
                              {row.rule && (
                                <div>
                                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                                    Transition &amp; base cases
                                  </div>
                                  <p className="text-sm font-mono text-violet-900 dark:text-violet-200 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg p-3 leading-relaxed">
                                    {row.rule}
                                  </p>
                                </div>
                              )}
                            </div>

                            <div className="space-y-3">
                              <div>
                                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                                  Worked example
                                </div>
                                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                  {row.example}
                                </p>
                              </div>
                              {row.tip && (
                                <div>
                                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                                    Interview tip
                                  </div>
                                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                    {row.tip}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Alternative Video Explanations */}
                          {vids.length > 0 && (
                            <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
                              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                Available video explanations
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {vids.map((v) => {
                                  const u = videoUrl(v);
                                  return (
                                    <div
                                      key={u}
                                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg text-xs"
                                    >
                                      <a
                                        href={u}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold text-slate-800 dark:text-slate-200 hover:text-violet-700 dark:hover:text-violet-400"
                                      >
                                        {v.creator}
                                      </a>
                                      <span className="text-slate-400">·</span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSaveVideo(
                                            row,
                                            u,
                                            `${v.creator} · ${v.label}`,
                                          )
                                        }
                                        className="text-violet-700 dark:text-violet-400 hover:underline font-medium cursor-pointer"
                                      >
                                        Save &amp; play
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
