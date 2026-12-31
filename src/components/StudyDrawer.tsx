import { useEffect, useState } from "react";
import {
  X,
  CheckCircle2,
  Clock,
  Play,
  ExternalLink,
  Bookmark,
  Layers,
  CodeXml,
  Plus,
  Trash2,
  Download,
  Pencil,
} from "lucide-react";
import { useStore } from "../context/Store.tsx";
import { byLesson, practiceUrl, videosFor, videoUrl } from "../core/sheets.ts";
import { youtube } from "../core/youtube.ts";
import { algorithms } from "../core/trace.ts";
import { MarkdownView } from "./MarkdownView.tsx";

export function StudyDrawer() {
  const {
    drawer,
    closeDrawer,
    state,
    setProgress,
    toggleStudied,
    isStudied,
    getJournal,
    setJournal,
    saveClip,
    addReview,
    updateCustomTopic,
    deleteCustomTopic,
    navigate,
    setPracticeMode,
    setPracticeTopicId,
    notify,
  } = useStore();

  const [tab, setTab] = useState<"lessons" | "practice" | "videos" | "notes">(
    "lessons",
  );
  const [lessonIdx, setLessonIdx] = useState(0);
  const [seekAt, setSeekAt] = useState<number | null>(null);
  const [embedActive, setEmbedActive] = useState(false);
  const [newVidUrl, setNewVidUrl] = useState("");
  const [newVidTitle, setNewVidTitle] = useState("");
  const [vidError, setVidError] = useState("");
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");
  const [newLessonHeading, setNewLessonHeading] = useState("");

  useEffect(() => {
    if (!drawer) return;
    setTab(
      drawer.tab === "lab"
        ? "lessons"
        : drawer.tab || "lessons",
    );
    setLessonIdx(drawer.lesson !== undefined && drawer.lesson >= 0 ? drawer.lesson : 0);
    setSeekAt(null);
    setEmbedActive(false);
  }, [drawer]);

  if (!drawer) return null;

  const { topic, subjectId } = drawer;
  const status = state.progress[topic.id] || "";
  const noteText = getJournal(topic.id, lessonIdx);
  const sheetRow = byLesson.get(topic.id + ":" + lessonIdx);
  const curatedVids = sheetRow ? videosFor(sheetRow) : [];
  const savedClips = state.clips.filter((c) => c.topic === topic.id);
  const hasVisualizer = topic.id in algorithms;
  const isSql = topic.id === "joins" || subjectId === "sql";

  const activeClip =
    (drawer.clipId && savedClips.find((c) => c.id === drawer.clipId)) ||
    savedClips[0] ||
    null;
  const activeParsed = activeClip ? youtube(activeClip.url) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-[1px]"
      onClick={closeDrawer}
    >
      <aside
        className="w-full max-w-2xl h-full bg-white dark:bg-[#111827] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={topic.title}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-2 min-w-0 flex-1">
            {editingTitle && topic.custom ? (
              <div className="flex items-center gap-2">
                <input
                  autoFocus
                  type="text"
                  value={titleDraft}
                  onChange={(e) => setTitleDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && titleDraft.trim()) {
                      updateCustomTopic(subjectId, topic.id, {
                        title: titleDraft.trim(),
                      });
                      setEditingTitle(false);
                    }
                  }}
                  className="flex-1 min-w-0 px-2.5 py-1 text-lg font-display font-bold bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:border-violet-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (titleDraft.trim()) {
                      updateCustomTopic(subjectId, topic.id, {
                        title: titleDraft.trim(),
                      });
                    }
                    setEditingTitle(false);
                  }}
                  className="px-3 py-1 text-xs font-semibold bg-violet-600 text-white rounded-md cursor-pointer"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 min-w-0">
                <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white leading-tight truncate">
                  {topic.title}
                </h2>
                {topic.custom && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setTitleDraft(topic.title);
                        setEditingTitle(true);
                      }}
                      title="Rename custom topic"
                      className="p-1 text-slate-400 hover:text-violet-700 dark:hover:text-violet-400 rounded cursor-pointer shrink-0"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCustomTopic(subjectId, topic.id)}
                      title="Delete custom topic"
                      className="p-1 text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setProgress(topic.id, status === "done" ? "" : "done")
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                  status === "done"
                    ? "bg-emerald-600 border-emerald-600 text-white"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{status === "done" ? "Completed" : "Mark done"}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setProgress(
                    topic.id,
                    status === "learning" ? "" : "learning",
                  )
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                  status === "learning"
                    ? "bg-amber-500 border-amber-500 text-white"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-500"
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{status === "learning" ? "Studying" : "Studying"}</span>
              </button>
              {(hasVisualizer || isSql) && (
                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    if (hasVisualizer) {
                      setPracticeMode("visualize");
                      setPracticeTopicId(topic.id);
                    } else {
                      setPracticeMode("sql");
                    }
                    navigate("practice");
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 hover:bg-violet-100 cursor-pointer"
                >
                  <CodeXml className="w-3.5 h-3.5" />
                  <span>{hasVisualizer ? "Visualize" : "Open SQL Lab"}</span>
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg cursor-pointer shrink-0"
            aria-label="Close panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="px-6 border-b border-slate-200 dark:border-slate-800 flex items-center gap-6 shrink-0 overflow-x-auto">
          {(
            [
              ["lessons", `Lessons (${topic.lessons.length})`],
              ["practice", `Practice (${topic.problems.length})`],
              ["videos", `Videos (${curatedVids.length + savedClips.length})`],
              ["notes", "Notes"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`relative py-3 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                tab === id
                  ? "text-violet-700 dark:text-violet-400"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {label}
              {tab === id && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-violet-600 dark:bg-violet-400" />
              )}
            </button>
          ))}
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {tab === "lessons" && (
            <div className="space-y-4">
              {topic.lessons.map(([heading, body, example], idx) => {
                const studied = isStudied(topic.id, idx);
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                        {String(idx + 1).padStart(2, "0")}. {heading}
                      </h3>
                      <button
                        type="button"
                        onClick={() => toggleStudied(topic.id, idx)}
                        className={`text-xs font-semibold shrink-0 cursor-pointer ${
                          studied
                            ? "text-emerald-700 dark:text-emerald-400"
                            : "text-slate-400 hover:text-violet-700"
                        }`}
                      >
                        {studied ? "Studied" : "Mark studied"}
                      </button>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {body}
                    </p>
                    {example && (
                      <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          Example:{" "}
                        </span>
                        {example}
                      </div>
                    )}
                    <div className="pt-1 flex items-center gap-4 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setLessonIdx(idx);
                          setTab("notes");
                        }}
                        className="font-semibold text-violet-700 dark:text-violet-400 hover:underline cursor-pointer"
                      >
                        Open lesson notes
                      </button>
                      {byLesson.get(topic.id + ":" + idx)?.problem && (
                        <a
                          href={practiceUrl(
                            byLesson.get(topic.id + ":" + idx)!.problem!,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-600 dark:text-slate-400 hover:underline"
                        >
                          Practice on LeetCode
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}

              {topic.custom && (
                <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 flex items-center gap-2">
                  <input
                    type="text"
                    value={newLessonHeading}
                    onChange={(e) => setNewLessonHeading(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && newLessonHeading.trim()) {
                        updateCustomTopic(subjectId, topic.id, {
                          lessons: [
                            ...topic.lessons,
                            [
                              newLessonHeading.trim(),
                              "Add your explanation and invariants in the Notes tab.",
                              "Add a concise example or edge case.",
                            ],
                          ],
                        });
                        setNewLessonHeading("");
                      }
                    }}
                    placeholder="Add a new lesson heading..."
                    className="flex-1 min-w-0 px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newLessonHeading.trim()) return;
                      updateCustomTopic(subjectId, topic.id, {
                        lessons: [
                          ...topic.lessons,
                          [
                            newLessonHeading.trim(),
                            "Add your explanation and invariants in the Notes tab.",
                            "Add a concise example or edge case.",
                          ],
                        ],
                      });
                      setNewLessonHeading("");
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-slate-900 dark:bg-violet-600 text-white rounded-md whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add lesson</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {tab === "practice" && (
            <div className="space-y-4">
              {topic.problems.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No practice prompts attached to this topic yet.
                </p>
              ) : (
                topic.problems.map(([title, question, hint, solution], idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {title}
                    </h3>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {question}
                    </p>
                    <details className="text-xs text-slate-600 dark:text-slate-400">
                      <summary className="cursor-pointer font-semibold text-slate-800 dark:text-slate-200">
                        Show hint
                      </summary>
                      <p className="mt-1.5 leading-relaxed">{hint}</p>
                    </details>
                    <details className="text-xs text-slate-600 dark:text-slate-400">
                      <summary className="cursor-pointer font-semibold text-emerald-700 dark:text-emerald-400">
                        Reveal solution
                      </summary>
                      <p className="mt-1.5 leading-relaxed">{solution}</p>
                    </details>
                    <button
                      type="button"
                      onClick={() =>
                        addReview({
                          subject: subjectId,
                          topic: topic.id,
                          question,
                          answer: solution,
                          due: Date.now(),
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-400 hover:underline cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Add to review deck</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === "videos" && (
            <div className="space-y-5">
              {activeClip && activeParsed && (
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <div className="aspect-video bg-slate-950 flex items-center justify-center">
                    {embedActive ? (
                      <iframe
                        key={`${activeClip.id}-${seekAt ?? activeParsed.start}`}
                        src={activeParsed.embed(seekAt ?? activeParsed.start)}
                        title={activeClip.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setEmbedActive(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        <span>Play saved video</span>
                      </button>
                    )}
                  </div>
                  <div className="p-3 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-900 dark:text-white truncate">
                      {activeClip.title}
                    </span>
                    <a
                      href={activeParsed.href(seekAt ?? activeParsed.start)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-violet-700 dark:text-violet-400 shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>YouTube</span>
                    </a>
                  </div>
                </div>
              )}

              {curatedVids.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Recommended for lesson {lessonIdx + 1}
                  </h3>
                  {curatedVids.map((v) => {
                    const u = videoUrl(v);
                    return (
                      <div
                        key={u}
                        className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            {v.creator}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {v.label}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            saveClip({
                              subject: subjectId,
                              topic: topic.id,
                              lesson: lessonIdx,
                              title: `${v.creator} · ${v.label}`,
                              url: u,
                              watched: false,
                            });
                            setEmbedActive(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-violet-50 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 rounded-md shrink-0 cursor-pointer"
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          <span>Save</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Inline Add YouTube Link Form */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 space-y-2.5">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Add a YouTube link to this topic
                </div>
                <input
                  type="text"
                  value={newVidUrl}
                  onChange={(e) => {
                    setNewVidUrl(e.target.value);
                    setVidError("");
                  }}
                  placeholder="https://youtube.com/watch?v=... or playlist URL"
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-violet-500"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newVidTitle}
                    onChange={(e) => setNewVidTitle(e.target.value)}
                    placeholder="Video title (optional)"
                    className="flex-1 min-w-0 px-3 py-2 text-xs bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!youtube(newVidUrl)) {
                        setVidError("Enter a valid YouTube video, Short, or playlist URL.");
                        return;
                      }
                      saveClip({
                        subject: subjectId,
                        topic: topic.id,
                        lesson: lessonIdx,
                        title: newVidTitle.trim() || `${topic.title} lecture`,
                        url: newVidUrl.trim(),
                        watched: false,
                      });
                      setNewVidUrl("");
                      setNewVidTitle("");
                      setVidError("");
                      setEmbedActive(false);
                    }}
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold bg-violet-600 hover:bg-violet-700 text-white rounded-lg whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add video</span>
                  </button>
                </div>
                {vidError && (
                  <p className="text-xs text-red-600 dark:text-red-400">
                    {vidError}
                  </p>
                )}
              </div>
            </div>
          )}

          {tab === "notes" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {topic.lessons.length > 0 ? (
                  <select
                    value={lessonIdx}
                    onChange={(e) => setLessonIdx(Number(e.target.value))}
                    aria-label="Select lesson notebook"
                    className="px-3 py-2 text-xs font-medium bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
                  >
                    {topic.lessons.map(([heading], i) => (
                      <option key={i} value={i}>
                        Lesson {i + 1}: {heading}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      const tpl = `## Core idea\n\n## Edge cases\n- \n\n## Complexity\n- Time: \n- Space: \n\n## Timestamps\n- 0:00 Overview\n`;
                      setJournal(
                        topic.id,
                        lessonIdx,
                        noteText ? noteText + "\n\n" + tpl : tpl,
                      );
                    }}
                    className="font-semibold text-violet-700 dark:text-violet-400 hover:underline cursor-pointer"
                  >
                    Insert template
                  </button>
                  {noteText.trim() && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          addReview({
                            subject: subjectId,
                            topic: topic.id,
                            question: `${topic.title} — ${topic.lessons[lessonIdx]?.[0] || "Key takeaway"}`,
                            answer: noteText.trim(),
                            due: Date.now(),
                          })
                        }
                        className="font-semibold text-slate-700 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-400 cursor-pointer"
                      >
                        Make card
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const blob = new Blob([noteText], {
                            type: "text/markdown;charset=utf-8",
                          });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement("a");
                          a.href = url;
                          a.download =
                            topic.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") +
                            "-notes.md";
                          a.click();
                          URL.revokeObjectURL(url);
                          notify("Exported note as Markdown");
                        }}
                        className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              <textarea
                value={noteText}
                onChange={(e) => setJournal(topic.id, lessonIdx, e.target.value)}
                rows={10}
                placeholder="Write Markdown notes for this lesson. Type timestamps like 2:14 to jump in the video player..."
                className="w-full p-4 text-sm font-mono bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-violet-500 resize-y"
              />

              {noteText && (
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    Preview
                  </div>
                  <MarkdownView
                    content={noteText}
                    onSeek={(sec) => {
                      setSeekAt(sec);
                      setTab("videos");
                      setEmbedActive(true);
                      notify("Jumped to timestamp");
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
