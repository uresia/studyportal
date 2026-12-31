import { useMemo, useState } from "react";
import {
  Plus,
  ExternalLink,
  Trash2,
  Check,
  Play,
  Download,
  Film,
  NotebookPen,
} from "lucide-react";
import { useStore } from "../context/Store.tsx";
import { youtube } from "../core/youtube.ts";
import { MarkdownView } from "./MarkdownView.tsx";

const NOTE_TEMPLATE = `## Key idea\n\n## Edge cases\n- \n\n## Complexity\n- Time: \n- Space: \n\n## Timestamps\n- 0:00 Introduction\n`;

export function LibraryView() {
  const {
    state,
    subjects,
    libraryTab,
    setLibraryTab,
    saveClip,
    toggleClipWatched,
    deleteClip,
    getJournal,
    setJournal,
    findTopic,
    openDrawer,
    notify,
  } = useStore();

  const [selectedClipId, setSelectedClipId] = useState<string | null>(
    state.clips[0]?.id || null,
  );
  const [seekAt, setSeekAt] = useState<number | null>(null);
  const [playEmbed, setPlayEmbed] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newUrl, setNewUrl] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newSubId, setNewSubId] = useState(subjects[0]?.id || "dsa");
  const [urlError, setUrlError] = useState("");
  const [noteQuery, setNoteQuery] = useState("");

  const activeClip =
    state.clips.find((c) => c.id === selectedClipId) || state.clips[0] || null;
  const parsed = activeClip ? youtube(activeClip.url) : null;

  const activeNoteText = activeClip
    ? getJournal(activeClip.topic, activeClip.lesson)
    : "";

  const handleAddClip = () => {
    const info = youtube(newUrl);
    if (!info) {
      setUrlError("Enter a valid YouTube video, Short, or playlist URL.");
      return;
    }
    const sub = subjects.find((s) => s.id === newSubId) || subjects[0];
    const topicId = sub.topics[0]?.id || "";
    const created = saveClip({
      subject: sub.id,
      topic: topicId,
      lesson: -1,
      title: newTitle.trim() || "Saved YouTube resource",
      url: newUrl.trim(),
      watched: false,
    });
    setSelectedClipId(created.id);
    setPlayEmbed(false);
    setSeekAt(null);
    setNewUrl("");
    setNewTitle("");
    setUrlError("");
    setAdding(false);
  };

  const journalEntries = useMemo(() => {
    const q = noteQuery.trim().toLowerCase();
    return Object.entries(state.journals)
      .filter(([, text]) => text.trim().length > 0)
      .map(([k, text]) => {
        const [topicId, lessonStr] = k.split(":");
        const lesson = Number(lessonStr);
        const found = findTopic(topicId);
        const title = found
          ? lesson >= 0 && found.topic.lessons[lesson]
            ? `${found.topic.title} · ${found.topic.lessons[lesson][0]}`
            : found.topic.title
          : topicId;
        return {
          key: k,
          topicId,
          lesson,
          title,
          subjectTitle: found?.subject.title || "General",
          text,
          found,
        };
      })
      .filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.text.toLowerCase().includes(q),
      );
  }, [state.journals, noteQuery, findTopic]);

  const downloadNote = (name: string, text: string) => {
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".md";
    a.click();
    URL.revokeObjectURL(url);
    notify("Downloaded note");
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Study Library
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Watch saved YouTube lectures alongside timestamped Markdown notes. Click any timestamp like{" "}
            <span className="font-mono text-violet-700 dark:text-violet-400">2:14</span>{" "}
            to jump right to it.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
            <button
              type="button"
              onClick={() => setLibraryTab("videos")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                libraryTab === "videos"
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Videos ({state.clips.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setLibraryTab("notes")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                libraryTab === "notes"
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              <NotebookPen className="w-3.5 h-3.5" />
              <span>Notes ({journalEntries.length})</span>
            </button>
          </div>

          {libraryTab === "videos" && (
            <button
              type="button"
              onClick={() => setAdding((v) => !v)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-lg whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add link</span>
            </button>
          )}
        </div>
      </div>

      {/* Add YouTube Link Form */}
      {adding && libraryTab === "videos" && (
        <div className="p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl space-y-3 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              value={newUrl}
              onChange={(e) => {
                setNewUrl(e.target.value);
                setUrlError("");
              }}
              placeholder="Paste YouTube URL (video, Short, or playlist)"
              className="md:col-span-2 px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-violet-500"
            />
            <select
              value={newSubId}
              onChange={(e) => setNewSubId(e.target.value)}
              className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Optional title (e.g., Dijkstra visual walkthrough)"
              className="flex-1 px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-violet-500"
            />
            <button
              type="button"
              onClick={handleAddClip}
              className="px-5 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-violet-600 rounded-lg cursor-pointer"
            >
              Save video
            </button>
          </div>
          {urlError && (
            <p className="text-xs text-red-600 dark:text-red-400">{urlError}</p>
          )}
        </div>
      )}

      {/* VIDEOS TAB */}
      {libraryTab === "videos" ? (
        state.clips.length === 0 ? (
          <div className="p-12 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl text-center space-y-3">
            <Film className="w-8 h-8 text-slate-400 mx-auto" />
            <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              No saved videos yet
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              Bookmark any explanation from the Master Sheets or paste your own YouTube lecture URL above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Video List */}
            <div className="lg:col-span-4 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden">
              {state.clips.map((clip) => {
                const active = activeClip?.id === clip.id;
                return (
                  <div
                    key={clip.id}
                    className={`p-4 flex items-start gap-3 transition-colors ${
                      active
                        ? "bg-violet-50/70 dark:bg-violet-500/10"
                        : "hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleClipWatched(clip.id)}
                      title={clip.watched ? "Mark unwatched" : "Mark watched"}
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 cursor-pointer ${
                        clip.watched
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "border-slate-300 dark:border-slate-600"
                      }`}
                    >
                      {clip.watched && <Check className="w-3 h-3" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedClipId(clip.id);
                        setPlayEmbed(false);
                        setSeekAt(null);
                      }}
                      className="flex-1 min-w-0 text-left cursor-pointer"
                    >
                      <div className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">
                        {clip.title}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {clip.watched ? "Watched" : "Unwatched"}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteClip(clip.id)}
                      className="p-1 text-slate-400 hover:text-red-600 cursor-pointer shrink-0"
                      aria-label="Remove video"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Player + Side-by-side Notebook */}
            {activeClip && parsed && (
              <div className="lg:col-span-8 space-y-5">
                <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <div className="aspect-video bg-slate-950 flex items-center justify-center relative">
                    {playEmbed ? (
                      <iframe
                        key={`${activeClip.id}-${seekAt ?? parsed.start}`}
                        src={parsed.embed(seekAt ?? parsed.start)}
                        title={activeClip.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayEmbed(true)}
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold shadow-lg cursor-pointer transition-colors"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        <span>Load YouTube player</span>
                      </button>
                    )}
                  </div>
                  <div className="p-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800">
                    <h2 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {activeClip.title}
                    </h2>
                    <a
                      href={parsed.href(seekAt ?? parsed.start)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-400 hover:underline whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open on YouTube</span>
                    </a>
                  </div>
                </div>

                {/* Shared Timestamped Notebook */}
                <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      Lesson Notebook
                    </h3>
                    <div className="flex items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setJournal(
                            activeClip.topic,
                            activeClip.lesson,
                            activeNoteText
                              ? activeNoteText + "\n\n" + NOTE_TEMPLATE
                              : NOTE_TEMPLATE,
                          )
                        }
                        className="font-semibold text-violet-700 dark:text-violet-400 hover:underline cursor-pointer"
                      >
                        Insert template
                      </button>
                      {activeNoteText && (
                        <button
                          type="button"
                          onClick={() =>
                            downloadNote(activeClip.title, activeNoteText)
                          }
                          className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Export</span>
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <textarea
                      value={activeNoteText}
                      onChange={(e) =>
                        setJournal(
                          activeClip.topic,
                          activeClip.lesson,
                          e.target.value,
                        )
                      }
                      rows={8}
                      placeholder="Write Markdown notes. Type a timestamp like 2:14 to jump in the video..."
                      className="w-full p-3 text-sm font-mono bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-violet-500 resize-y"
                    />
                    <div className="p-3 bg-slate-50/60 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-lg overflow-y-auto max-h-[260px]">
                      {activeNoteText ? (
                        <MarkdownView
                          content={activeNoteText}
                          onSeek={(sec) => {
                            setSeekAt(sec);
                            setPlayEmbed(true);
                          }}
                        />
                      ) : (
                        <p className="text-xs text-slate-400">
                          Markdown preview with clickable timestamps will appear here.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )
      ) : (
        /* NOTES TAB */
        <div className="space-y-6">
          <input
            type="text"
            value={noteQuery}
            onChange={(e) => setNoteQuery(e.target.value)}
            placeholder="Search your lesson notes..."
            className="w-full max-w-md px-4 py-2 text-sm bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-violet-500"
          />

          {journalEntries.length === 0 ? (
            <div className="p-12 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl text-center text-sm text-slate-500 dark:text-slate-400">
              No written notes yet. Open any topic on the Study Map or Master Sheets and write your first note.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {journalEntries.map((item) => (
                <article
                  key={item.key}
                  className="p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {item.subjectTitle}
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <div className="max-h-36 overflow-hidden">
                      <MarkdownView content={item.text} />
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                    {item.found && (
                      <button
                        type="button"
                        onClick={() =>
                          openDrawer({
                            topic: item.found!.topic,
                            subjectId: item.found!.subject.id,
                            tab: "notes",
                            lesson: item.lesson,
                          })
                        }
                        className="font-semibold text-violet-700 dark:text-violet-400 hover:underline cursor-pointer"
                      >
                        Edit note
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => downloadNote(item.title, item.text)}
                      className="text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                    >
                      Export .md
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
