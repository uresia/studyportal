import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Map as MapIcon,
  LibraryBig,
  CodeXml,
  Layers,
  Film,
  Sun,
  Moon,
  Settings,
  X,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { useStore } from "../context/Store.tsx";
import { entries, videosFor } from "../core/sheets.ts";

type SearchHit = {
  id: string;
  title: string;
  subtitle: string;
  group: string;
  action: () => void;
};

export function CommandPalette() {
  const {
    commandOpen,
    setCommandOpen,
    subjects,
    setSubject,
    navigate,
    openDrawer,
    openSheetEntry,
    toggleTheme,
    theme,
    setSettingsOpen,
    setPracticeMode,
    setPracticeTopicId,
    state,
  } = useStore();

  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [commandOpen]);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();

    if (!q) {
      return [
        {
          id: "nav-map",
          title: "Open Study Map",
          subtitle: "Interactive pan & zoom topic graph",
          group: "Quick Actions",
          action: () => navigate("map"),
        },
        {
          id: "nav-sheets",
          title: "Browse Master Sheets",
          subtitle: "Dynamic Programming & DSA Essentials",
          group: "Quick Actions",
          action: () => navigate("sheets"),
        },
        {
          id: "nav-viz",
          title: "Algorithm Trace Visualizer",
          subtitle: "Step through Python code with custom inputs",
          group: "Quick Actions",
          action: () => {
            setPracticeMode("visualize");
            setPracticeTopicId("arrays");
            navigate("practice");
          },
        },
        {
          id: "nav-sql",
          title: "Local SQL Sandbox",
          subtitle: "Run real WebAssembly SQLite queries",
          group: "Quick Actions",
          action: () => {
            setPracticeMode("sql");
            navigate("practice");
          },
        },
        {
          id: "toggle-theme",
          title: theme === "dark" ? "Switch to Light mode" : "Switch to Dark mode",
          subtitle: "Change workspace appearance",
          group: "Preferences",
          action: () => toggleTheme(),
        },
        {
          id: "open-settings",
          title: "Settings & Backup",
          subtitle: "Export or restore workspace JSON",
          group: "Preferences",
          action: () => setSettingsOpen(true),
        },
      ];
    }

    const hits: SearchHit[] = [];

    // Subjects
    for (const s of subjects) {
      if (s.title.toLowerCase().includes(q)) {
        hits.push({
          id: "sub-" + s.id,
          title: s.title,
          subtitle: `${s.topics.length} topics`,
          group: "Subjects",
          action: () => {
            setSubject(s.id);
            navigate("map");
          },
        });
      }
      for (const t of s.topics) {
        if (
          t.title.toLowerCase().includes(q) ||
          t.lessons.some((l) => l[0]?.toLowerCase().includes(q))
        ) {
          hits.push({
            id: "topic-" + t.id,
            title: t.title,
            subtitle: `${s.title} · ${t.lessons.length} lessons`,
            group: "Topics",
            action: () => {
              setSubject(s.id);
              openDrawer({ topic: t, subjectId: s.id, tab: "lessons" });
            },
          });
        }
      }
    }

    // Master Sheet lessons (255 lessons, 439 videos across instructors)
    let sheetCount = 0;
    for (const e of entries) {
      if (sheetCount >= 18) break;
      const creators = videosFor(e)
        .map((v) => v.creator)
        .join(" ");
      if (
        e.title.toLowerCase().includes(q) ||
        e.state.toLowerCase().includes(q) ||
        creators.toLowerCase().includes(q)
      ) {
        hits.push({
          id: "sheet-" + e.topic + "-" + e.lesson,
          title: e.title,
          subtitle: [e.creator, e.time && `Time ${e.time}`]
            .filter(Boolean)
            .join(" · ") || "Master sheet lesson",
          group: "Master Sheets",
          action: () => openSheetEntry(e.topic, e.lesson),
        });
        sheetCount++;
      }
    }

    // Saved videos
    for (const c of state.clips) {
      if (c.title.toLowerCase().includes(q)) {
        hits.push({
          id: "clip-" + c.id,
          title: c.title,
          subtitle: c.watched ? "Saved video · Watched" : "Saved video",
          group: "Saved Videos",
          action: () => navigate("library"),
        });
      }
    }

    return hits.slice(0, 24);
  }, [
    query,
    subjects,
    theme,
    state.clips,
    navigate,
    openDrawer,
    openSheetEntry,
    setPracticeMode,
    setPracticeTopicId,
    setSettingsOpen,
    setSubject,
    toggleTheme,
  ]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!commandOpen) return null;

  const runHit = (hit: SearchHit) => {
    setCommandOpen(false);
    hit.action();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-slate-950/45 dark:bg-slate-950/70 backdrop-blur-xs"
      onClick={() => setCommandOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 h-14 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIdx((i) => Math.min(results.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIdx((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && results[activeIdx]) {
                e.preventDefault();
                runHit(results[activeIdx]);
              }
            }}
            placeholder="Search topics, Dijkstra, Striver, SQL, DP patterns..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[56vh] overflow-y-auto py-2">
          {results.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No matches for “{query}”. Try searching for a topic, instructor, or algorithm.
            </div>
          ) : (
            results.map((hit, idx) => {
              const showGroup = idx === 0 || results[idx - 1].group !== hit.group;
              const isSelected = idx === activeIdx;
              return (
                <div key={hit.id}>
                  {showGroup && (
                    <div className="px-4 pt-3 pb-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {hit.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => runHit(hit)}
                    className={`w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-violet-50 dark:bg-violet-500/15 text-slate-950 dark:text-white"
                        : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {hit.group === "Subjects" ? (
                        <BookOpen className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
                      ) : hit.group === "Topics" ? (
                        <MapIcon className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : hit.group === "Master Sheets" ? (
                        <LibraryBig className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : hit.group === "Saved Videos" ? (
                        <Film className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : hit.id === "toggle-theme" ? (
                        theme === "dark" ? (
                          <Sun className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <Moon className="w-4 h-4 text-slate-400 shrink-0" />
                        )
                      ) : hit.id === "open-settings" ? (
                        <Settings className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : hit.id === "nav-sql" ? (
                        <CodeXml className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <Layers className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate">
                          {hit.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {hit.subtitle}
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <ArrowRight className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span>Use ↑ ↓ to navigate · Enter to open · Esc to close</span>
          <span>11 subjects · 255 lessons</span>
        </div>
      </div>
    </div>
  );
}
