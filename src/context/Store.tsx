import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  empty,
  getSubjects,
  initial,
  key as STORAGE_KEY,
  load,
  read,
  uid,
  type MapChanges,
  type Note,
  type Review,
  type State,
  type View,
} from "../core/state.ts";
import type { Point, Subject, Topic } from "../core/content.ts";
import type { Clip } from "../core/youtube.ts";
import { entries, sheets } from "../core/sheets.ts";

export type Route = "hub" | "map" | "sheets" | "practice" | "review" | "library";
export type Theme = "light" | "dark";
export type PracticeMode = "visualize" | "sql" | "problems";
export type LibraryTab = "videos" | "notes";

export type DrawerTarget = {
  topic: Topic;
  subjectId: string;
  tab?: "lessons" | "practice" | "lab" | "videos" | "notes";
  lesson?: number;
  clipId?: string;
  problem?: number;
} | null;

type Snapshot = Pick<State, "maps" | "notes">;

const THEME_KEY = "prepmap-theme-v1";

function loadTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage failures
  }
  return "light";
}

function journalKey(topicId: string, lessonIndex: number) {
  return topicId + ":" + lessonIndex;
}

type StoreValue = {
  state: State;
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
  route: Route;
  navigate: (r: Route) => void;
  subjects: Subject[];
  currentSubject: Subject;
  setSubject: (id: string) => void;
  currentMap: MapChanges;
  practiceMode: PracticeMode;
  setPracticeMode: (m: PracticeMode) => void;
  practiceTopicId: string;
  setPracticeTopicId: (id: string) => void;
  libraryTab: LibraryTab;
  setLibraryTab: (t: LibraryTab) => void;
  selectedSheetIdx: number;
  setSelectedSheetIdx: (idx: number) => void;
  sheetFocusKey: string | null;
  openSheetEntry: (topicId: string, lesson?: number) => void;
  drawer: DrawerTarget;
  openDrawer: (target: NonNullable<DrawerTarget>) => void;
  closeDrawer: () => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  activeVideoSeek: number | null;
  setActiveVideoSeek: (sec: number | null) => void;
  toast: string | null;
  notify: (msg: string) => void;
  now: number;
  // State mutators
  setProgress: (topicId: string, status: "" | "learning" | "done") => void;
  toggleStudied: (topicId: string, lesson: number) => void;
  isStudied: (topicId: string, lesson: number) => boolean;
  setJournal: (topicId: string, lesson: number, text: string) => void;
  getJournal: (topicId: string, lesson: number) => string;
  saveClip: (clip: Omit<Clip, "id">) => Clip;
  toggleClipWatched: (id: string) => void;
  deleteClip: (id: string) => void;
  addReview: (review: Omit<Review, "id">) => void;
  gradeReview: (id: string, days: number) => void;
  deleteReview: (id: string) => void;
  saveAttempt: (
    topicId: string,
    problemIndex: number,
    data: { answer?: string; result?: string; star?: boolean },
  ) => void;
  updateMap: (
    subjectId: string,
    fn: (m: MapChanges) => MapChanges,
    recordUndo?: boolean,
  ) => void;
  updateView: (subjectId: string, view: View) => void;
  resetPositions: (subjectId: string) => void;
  updateCustomTopic: (
    subjectId: string,
    topicId: string,
    patch: Partial<Pick<Topic, "title" | "color" | "lessons" | "problems">>,
  ) => void;
  deleteCustomTopic: (subjectId: string, topicId: string) => void;
  deleteEdge: (subjectId: string, edgeId: string) => void;
  addNote: (note: Omit<Note, "id">) => Note;
  updateNote: (id: string, patch: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  createSubject: (title: string) => Subject;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  exportBackup: () => string;
  importBackup: (json: string) => void;
  resetWorkspace: () => void;
  // Derived metrics
  totalTopics: number;
  completedTopics: number;
  totalSheetLessons: number;
  studiedSheetLessons: number;
  dueReviewsCount: number;
  allDueReviews: Review[];
  savedVideosCount: number;
  notesCount: number;
  findTopic: (topicId: string) => { topic: Topic; subject: Subject } | null;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(() => load());
  const [theme, setThemeState] = useState<Theme>(loadTheme);
  const [route, setRoute] = useState<Route>("hub");
  const [practiceMode, setPracticeMode] = useState<PracticeMode>("visualize");
  const [practiceTopicId, setPracticeTopicId] = useState<string>("arrays");
  const [libraryTab, setLibraryTab] = useState<LibraryTab>("videos");
  const [selectedSheetIdx, setSelectedSheetIdx] = useState<number>(0);
  const [sheetFocusKey, setSheetFocusKey] = useState<string | null>(null);
  const [drawer, setDrawer] = useState<DrawerTarget>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [activeVideoSeek, setActiveVideoSeek] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const toastTimer = useRef<number | null>(null);
  const history = useRef<{ undo: Snapshot[]; redo: Snapshot[] }>({
    undo: [],
    redo: [],
  });
  const [historyTick, setHistoryTick] = useState(0);

  // Persist workspace to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota issues
    }
  }, [state]);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Refresh due review timer every minute
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  // Global keyboard shortcut Cmd/Ctrl + K for Command Palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        if (commandOpen) setCommandOpen(false);
        else if (settingsOpen) setSettingsOpen(false);
        else if (drawer) setDrawer(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commandOpen, settingsOpen, drawer]);

  const notify = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  const setTheme = (t: Theme) => setThemeState(t);
  const toggleTheme = () =>
    setThemeState((t) => (t === "dark" ? "light" : "dark"));

  const navigate = (r: Route) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const subjects = useMemo(() => getSubjects(state), [state]);
  const currentSubject = useMemo(
    () => subjects.find((s) => s.id === state.subject) || subjects[0],
    [subjects, state.subject],
  );
  const currentMap = state.maps[currentSubject.id] || empty();

  const findTopic = (topicId: string) => {
    for (const subject of subjects) {
      const topic = subject.topics.find((t) => t.id === topicId);
      if (topic) return { topic, subject };
    }
    return null;
  };

  const setSubject = (id: string) => {
    setState((s) => ({ ...s, subject: id }));
  };

  const openSheetEntry = (topicId: string, lesson = -1) => {
    const match = entries.find(
      (r) => r.topic === topicId && (lesson < 0 || r.lesson === lesson),
    );
    if (match) {
      const sIdx = sheets.findIndex((sh) =>
        sh.sections.some((sec) =>
          sec.rows.some(
            (row) => row.topic === match.topic && row.lesson === match.lesson,
          ),
        ),
      );
      if (sIdx >= 0) setSelectedSheetIdx(sIdx);
      setSheetFocusKey(match.topic + ":" + match.lesson);
    } else {
      setSheetFocusKey(null);
    }
    navigate("sheets");
  };

  const openDrawer = (target: NonNullable<DrawerTarget>) => {
    setActiveVideoSeek(null);
    setDrawer(target);
  };
  const closeDrawer = () => setDrawer(null);

  const setProgress = (topicId: string, status: "" | "learning" | "done") => {
    setState((s) => {
      const next = { ...s.progress };
      if (!status) delete next[topicId];
      else next[topicId] = status;
      return { ...s, progress: next };
    });
  };

  const toggleStudied = (topicId: string, lesson: number) => {
    const k = journalKey(topicId, lesson);
    setState((s) => ({
      ...s,
      studied: { ...s.studied, [k]: !s.studied[k] },
    }));
  };

  const isStudied = (topicId: string, lesson: number) =>
    Boolean(state.studied[journalKey(topicId, lesson)]);

  const setJournal = (topicId: string, lesson: number, text: string) => {
    const k = journalKey(topicId, lesson);
    setState((s) => {
      const next = { ...s.journals };
      if (!text.trim()) delete next[k];
      else next[k] = text;
      return { ...s, journals: next };
    });
  };

  const getJournal = (topicId: string, lesson: number) =>
    state.journals[journalKey(topicId, lesson)] || "";

  const saveClip = (clip: Omit<Clip, "id">) => {
    const existing = state.clips.find(
      (c) =>
        c.topic === clip.topic &&
        c.lesson === clip.lesson &&
        c.url === clip.url,
    );
    if (existing) {
      notify("Video already saved");
      return existing;
    }
    const created: Clip = { ...clip, id: uid() };
    setState((s) => ({ ...s, clips: [created, ...s.clips] }));
    notify("Saved to video library");
    return created;
  };

  const toggleClipWatched = (id: string) => {
    setState((s) => ({
      ...s,
      clips: s.clips.map((c) =>
        c.id === id ? { ...c, watched: !c.watched } : c,
      ),
    }));
  };

  const deleteClip = (id: string) => {
    setState((s) => ({ ...s, clips: s.clips.filter((c) => c.id !== id) }));
    notify("Removed video");
  };

  const addReview = (review: Omit<Review, "id">) => {
    const created: Review = { ...review, id: uid() };
    setState((s) => ({ ...s, reviews: [created, ...s.reviews] }));
    notify("Added to review deck");
  };

  const gradeReview = (id: string, days: number) => {
    const nextDue =
      days === 0
        ? Date.now() + 60_000 * 10
        : Date.now() + days * 24 * 60 * 60 * 1000;
    setState((s) => ({
      ...s,
      reviews: s.reviews.map((r) => (r.id === id ? { ...r, due: nextDue } : r)),
    }));
  };

  const deleteReview = (id: string) => {
    setState((s) => ({
      ...s,
      reviews: s.reviews.filter((r) => r.id !== id),
    }));
    notify("Card deleted");
  };

  const saveAttempt = (
    topicId: string,
    problemIndex: number,
    data: { answer?: string; result?: string; star?: boolean },
  ) => {
    const k = topicId + ":" + problemIndex;
    setState((s) => ({
      ...s,
      attempts: {
        ...s.attempts,
        [k]: { ...s.attempts[k], ...data },
      },
    }));
  };

  const snapshot = (s: State): Snapshot => ({
    maps: structuredClone(s.maps),
    notes: structuredClone(s.notes),
  });

  const updateMap = (
    subjectId: string,
    fn: (m: MapChanges) => MapChanges,
    recordUndo = true,
  ) => {
    setState((s) => {
      if (recordUndo) {
        history.current.undo.push(snapshot(s));
        if (history.current.undo.length > 40) history.current.undo.shift();
        history.current.redo = [];
        setHistoryTick((n) => n + 1);
      }
      const prev = s.maps[subjectId] || empty();
      return {
        ...s,
        maps: {
          ...s.maps,
          [subjectId]: fn(prev),
        },
      };
    });
  };

  const updateView = (subjectId: string, view: View) => {
    setState((s) => ({
      ...s,
      views: { ...s.views, [subjectId]: view },
    }));
  };

  const resetPositions = (subjectId: string) => {
    updateMap(subjectId, (m) => ({ ...m, positions: {} }), true);
    notify("Topic positions restored");
  };

  const updateCustomTopic = (
    subjectId: string,
    topicId: string,
    patch: Partial<Pick<Topic, "title" | "color" | "lessons" | "problems">>,
  ) => {
    updateMap(
      subjectId,
      (m) => ({
        ...m,
        nodes: m.nodes.map((n) => (n.id === topicId ? { ...n, ...patch } : n)),
      }),
      true,
    );
    setDrawer((prev) =>
      prev && prev.topic.id === topicId
        ? { ...prev, topic: { ...prev.topic, ...patch } }
        : prev,
    );
    notify("Topic updated");
  };

  const deleteCustomTopic = (subjectId: string, topicId: string) => {
    updateMap(
      subjectId,
      (m) => ({
        ...m,
        nodes: m.nodes.filter((n) => n.id !== topicId),
        edges: m.edges.filter((e) => e.from !== topicId && e.to !== topicId),
      }),
      true,
    );
    setDrawer((prev) => (prev?.topic.id === topicId ? null : prev));
    notify("Custom topic deleted");
  };

  const deleteEdge = (subjectId: string, edgeId: string) => {
    updateMap(
      subjectId,
      (m) => ({
        ...m,
        edges: m.edges.filter((e) => e.id !== edgeId),
      }),
      true,
    );
    notify("Connection removed");
  };

  const addNote = (note: Omit<Note, "id">) => {
    const created: Note = { ...note, id: uid() };
    setState((s) => {
      history.current.undo.push(snapshot(s));
      history.current.redo = [];
      setHistoryTick((n) => n + 1);
      return { ...s, notes: [...s.notes, created] };
    });
    return created;
  };

  const updateNote = (id: string, patch: Partial<Note>) => {
    setState((s) => ({
      ...s,
      notes: s.notes.map((n) => (n.id === id ? { ...n, ...patch } : n)),
    }));
  };

  const deleteNote = (id: string) => {
    setState((s) => {
      history.current.undo.push(snapshot(s));
      history.current.redo = [];
      setHistoryTick((n) => n + 1);
      return { ...s, notes: s.notes.filter((n) => n.id !== id) };
    });
  };

  const createSubject = (title: string) => {
    const created: Subject = {
      id: "sub_" + uid().slice(0, 8),
      title: title.trim() || "Untitled subject",
      topics: [],
      edges: [],
    };
    setState((s) => ({
      ...s,
      custom: [...s.custom, created],
      subject: created.id,
    }));
    notify(`Created "${created.title}"`);
    return created;
  };

  const undo = () => {
    const snap = history.current.undo.pop();
    if (!snap) return;
    setState((s) => {
      history.current.redo.push(snapshot(s));
      setHistoryTick((n) => n + 1);
      return { ...s, maps: snap.maps, notes: snap.notes };
    });
    notify("Undid last change");
  };

  const redo = () => {
    const snap = history.current.redo.pop();
    if (!snap) return;
    setState((s) => {
      history.current.undo.push(snapshot(s));
      setHistoryTick((n) => n + 1);
      return { ...s, maps: snap.maps, notes: snap.notes };
    });
    notify("Redid change");
  };

  const exportBackup = () => JSON.stringify(state, null, 2);

  const importBackup = (json: string) => {
    const parsed = read(json);
    setState(parsed);
    history.current = { undo: [], redo: [] };
    setHistoryTick((n) => n + 1);
    notify("Workspace restored from backup");
  };

  const resetWorkspace = () => {
    setState(initial());
    history.current = { undo: [], redo: [] };
    setHistoryTick((n) => n + 1);
    notify("Workspace reset");
  };

  // Derived real metrics
  const totalTopics = useMemo(
    () => subjects.reduce((acc, s) => acc + s.topics.length, 0),
    [subjects],
  );
  const completedTopics = useMemo(
    () =>
      subjects.reduce(
        (acc, s) =>
          acc +
          s.topics.filter((t) => state.progress[t.id] === "done").length,
        0,
      ),
    [subjects, state.progress],
  );
  const totalSheetLessons = entries.length;
  const studiedSheetLessons = useMemo(
    () => entries.filter((e) => state.studied[e.topic + ":" + e.lesson]).length,
    [state.studied],
  );
  const allDueReviews = useMemo(
    () => state.reviews.filter((r) => r.due <= now),
    [state.reviews, now],
  );
  const notesCount = useMemo(
    () =>
      Object.values(state.journals).filter((v) => v.trim().length > 0).length +
      state.notes.length,
    [state.journals, state.notes],
  );

  // Trigger unused historyTick read cleanly
  const canUndo = historyTick >= 0 && history.current.undo.length > 0;
  const canRedo = historyTick >= 0 && history.current.redo.length > 0;

  return (
    <StoreContext.Provider
      value={{
        state,
        theme,
        toggleTheme,
        setTheme,
        route,
        navigate,
        subjects,
        currentSubject,
        setSubject,
        currentMap,
        practiceMode,
        setPracticeMode,
        practiceTopicId,
        setPracticeTopicId,
        libraryTab,
        setLibraryTab,
        selectedSheetIdx,
        setSelectedSheetIdx,
        sheetFocusKey,
        openSheetEntry,
        drawer,
        openDrawer,
        closeDrawer,
        commandOpen,
        setCommandOpen,
        settingsOpen,
        setSettingsOpen,
        activeVideoSeek,
        setActiveVideoSeek,
        toast,
        notify,
        now,
        setProgress,
        toggleStudied,
        isStudied,
        setJournal,
        getJournal,
        saveClip,
        toggleClipWatched,
        deleteClip,
        addReview,
        gradeReview,
        deleteReview,
        saveAttempt,
        updateMap,
        updateView,
        resetPositions,
        updateCustomTopic,
        deleteCustomTopic,
        deleteEdge,
        addNote,
        updateNote,
        deleteNote,
        createSubject,
        undo,
        redo,
        canUndo,
        canRedo,
        exportBackup,
        importBackup,
        resetWorkspace,
        totalTopics,
        completedTopics,
        totalSheetLessons,
        studiedSheetLessons,
        dueReviewsCount: allDueReviews.length,
        allDueReviews,
        savedVideosCount: state.clips.length,
        notesCount,
        findTopic,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
