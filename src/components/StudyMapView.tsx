import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  ChevronDown,
  List,
  Map as MapIcon,
  Hand,
  MousePointer2,
  GitFork,
  Plus,
  StickyNote,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  CheckCircle2,
  Clock,
  Settings,
  Sun,
  Moon,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "../context/Store.tsx";
import {
  colors,
  H,
  W,
  type Edge,
  type Point,
  type Topic,
} from "../core/content.ts";
import { cyclic, nextPos, uid } from "../core/state.ts";
import { Art } from "../core/Art.tsx";

type Tool = "select" | "hand" | "connect";
type ListFilter = "all" | "remaining" | "done" | "novideo";

const CARD_TINT: Record<string, string> = {
  lilac:
    "bg-[#F5F2FF] dark:bg-[#1E1A33] border-[#DDD3FF] dark:border-[#392F6B]",
  yellow:
    "bg-[#FEFBEA] dark:bg-[#232013] border-[#F3E6A8] dark:border-[#4F4420]",
  blue:
    "bg-[#EFF6FF] dark:bg-[#142033] border-[#CCE0FF] dark:border-[#243D66]",
  rose:
    "bg-[#FFF1F3] dark:bg-[#28161C] border-[#FFD0D8] dark:border-[#552633]",
  mint:
    "bg-[#ECFDF5] dark:bg-[#11241E] border-[#BDEFD9] dark:border-[#1E4B3B]",
  peach:
    "bg-[#FFF6EE] dark:bg-[#271C14] border-[#FFD9BA] dark:border-[#543721]",
};

function computeEdgePath(from: Topic, to: Topic) {
  const x1 = from.x + W / 2;
  const y1 = from.y + H;
  const x2 = to.x + W / 2;
  const y2 = to.y;
  const dy = y2 - y1;

  if (Math.abs(dy) < 28) {
    // Horizontal side connection
    const leftToRight = from.x < to.x;
    const sx = leftToRight ? from.x + W : from.x;
    const sy = from.y + H / 2;
    const ex = leftToRight ? to.x : to.x + W;
    const ey = to.y + H / 2;
    const mx = (sx + ex) / 2;
    return {
      d: `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`,
      lx: mx,
      ly: (sy + ey) / 2,
    };
  }

  const cy = Math.max(46, Math.abs(dy) * 0.45);
  const startY = dy >= 0 ? y1 : from.y;
  const endY = dy >= 0 ? y2 : to.y + H;
  const dir = dy >= 0 ? 1 : -1;
  return {
    d: `M ${x1} ${startY} C ${x1} ${startY + dir * cy}, ${x2} ${endY - dir * cy}, ${x2} ${endY}`,
    lx: (x1 + x2) / 2,
    ly: (startY + endY) / 2,
  };
}

export function StudyMapView() {
  const {
    subjects,
    currentSubject,
    setSubject,
    state,
    openDrawer,
    updateMap,
    deleteEdge,
    addNote,
    updateNote,
    deleteNote,
    undo,
    redo,
    canUndo,
    canRedo,
    setSettingsOpen,
    toggleTheme,
    theme,
    createSubject,
    notify,
  } = useStore();

  const [viewMode, setViewMode] = useState<"map" | "list">("map");
  const [tool, setTool] = useState<Tool>("select");
  const [subjectMenuOpen, setSubjectMenuOpen] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState("");
  const [connectFrom, setConnectFrom] = useState<string | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<Edge | null>(null);
  const [addTopicOpen, setAddTopicOpen] = useState(false);
  const [newTopicTitle, setNewTopicTitle] = useState("");
  const [newTopicColor, setNewTopicColor] = useState("lilac");
  const [listFilter, setListFilter] = useState<ListFilter>("all");
  const [listQuery, setListQuery] = useState("");
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  // Camera pan & zoom state
  const canvasRef = useRef<HTMLDivElement>(null);
  const [camera, setCamera] = useState({ dx: 0, dy: 0, zoom: 0.85 });
  const dragRef = useRef<{
    kind: "pan" | "topic" | "note";
    id?: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  const subjectNotes = useMemo(
    () => state.notes.filter((n) => n.subject === currentSubject.id),
    [state.notes, currentSubject.id],
  );

  const doneCount = currentSubject.topics.filter(
    (t) => state.progress[t.id] === "done",
  ).length;

  const fitToScreen = () => {
    const el = canvasRef.current;
    if (!el || currentSubject.topics.length === 0) {
      setCamera({ dx: el ? el.clientWidth / 2 : 400, dy: 120, zoom: 0.9 });
      return;
    }
    let minX = Infinity,
      minY = Infinity,
      maxX = -Infinity,
      maxY = -Infinity;
    for (const t of currentSubject.topics) {
      minX = Math.min(minX, t.x);
      minY = Math.min(minY, t.y);
      maxX = Math.max(maxX, t.x + W);
      maxY = Math.max(maxY, t.y + H);
    }
    const contentW = Math.max(300, maxX - minX);
    const contentH = Math.max(200, maxY - minY);
    const pad = 72;
    const zoom = Math.min(
      1.05,
      Math.max(
        0.38,
        Math.min(
          (el.clientWidth - pad * 2) / contentW,
          (el.clientHeight - pad * 2) / contentH,
        ),
      ),
    );
    const dx = el.clientWidth / 2 - ((minX + maxX) / 2) * zoom;
    const dy = el.clientHeight / 2 - ((minY + maxY) / 2) * zoom;
    setCamera({ dx, dy, zoom });
  };

  useEffect(() => {
    if (viewMode === "map") {
      const id = window.requestAnimationFrame(fitToScreen);
      return () => window.cancelAnimationFrame(id);
    }
  }, [currentSubject.id, viewMode]);

  const handleCanvasPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (
      (e.target as HTMLElement).closest("[data-node]") ||
      (e.target as HTMLElement).closest("[data-edge]")
    )
      return;
    setSelectedEdge(null);
    dragRef.current = {
      kind: "pan",
      startX: e.clientX,
      startY: e.clientY,
      origX: camera.dx,
      origY: camera.dy,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCanvasPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) drag.moved = true;

    if (drag.kind === "pan") {
      setCamera((c) => ({ ...c, dx: drag.origX + dx, dy: drag.origY + dy }));
    } else if (drag.kind === "topic" && drag.id) {
      const nx = Math.round(drag.origX + dx / camera.zoom);
      const ny = Math.round(drag.origY + dy / camera.zoom);
      updateMap(
        currentSubject.id,
        (m) => ({
          ...m,
          positions: { ...m.positions, [drag.id!]: { x: nx, y: ny } },
        }),
        false,
      );
    } else if (drag.kind === "note" && drag.id) {
      const nx = Math.round(drag.origX + dx / camera.zoom);
      const ny = Math.round(drag.origY + dy / camera.zoom);
      updateNote(drag.id, { x: nx, y: ny });
    }
  };

  const handleCanvasPointerUp = () => {
    dragRef.current = null;
  };

  const handleTopicPointerDown = (
    e: ReactPointerEvent<HTMLDivElement>,
    t: Topic,
  ) => {
    if (tool === "hand") return; // Let canvas pan
    e.stopPropagation();
    dragRef.current = {
      kind: "topic",
      id: t.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: t.x,
      origY: t.y,
      moved: false,
    };
  };

  const handleTopicClick = (e: ReactMouseEvent, t: Topic) => {
    e.stopPropagation();
    if (dragRef.current?.moved) return;

    if (tool === "connect") {
      if (!connectFrom) {
        setConnectFrom(t.id);
        notify(`Select destination topic to link from "${t.title}"`);
      } else if (connectFrom === t.id) {
        setConnectFrom(null);
      } else {
        const exists = currentSubject.edges.some(
          (edge) => edge.from === connectFrom && edge.to === t.id,
        );
        if (exists) {
          notify("Topics are already connected");
        } else if (cyclic(currentSubject.edges, connectFrom, t.id)) {
          notify("Cannot create a prerequisite cycle");
        } else {
          const fromTopic = currentSubject.topics.find(
            (x) => x.id === connectFrom,
          );
          updateMap(currentSubject.id, (m) => ({
            ...m,
            edges: [
              ...m.edges,
              {
                id: `${connectFrom}-${t.id}-${uid().slice(0, 4)}`,
                from: connectFrom,
                to: t.id,
                label: `${fromTopic?.title || "Prerequisite"} prepares the foundation for ${t.title}.`,
              },
            ],
          }));
          notify("Connected topics");
        }
        setConnectFrom(null);
        setTool("select");
      }
      return;
    }

    openDrawer({ topic: t, subjectId: currentSubject.id, tab: "lessons" });
  };

  const handleAddTopic = () => {
    if (!newTopicTitle.trim()) return;
    const pos: Point = nextPos(currentSubject);
    const created: Topic = {
      id: "topic_" + uid().slice(0, 8),
      title: newTopicTitle.trim(),
      color: newTopicColor,
      x: pos.x,
      y: pos.y,
      custom: true,
      art: "arrays",
      lessons: [
        [
          "Overview",
          "Write your key mental model, invariants, and trade-offs here.",
          "Add a concise worked example or edge case.",
        ],
      ],
      problems: [],
    };
    updateMap(currentSubject.id, (m) => ({
      ...m,
      nodes: [...m.nodes, created],
    }));
    setNewTopicTitle("");
    setAddTopicOpen(false);
    notify(`Added "${created.title}"`);
  };

  const handleAddSticky = () => {
    const pos = nextPos(currentSubject);
    const created = addNote({
      subject: currentSubject.id,
      topic: "",
      title: "Study note",
      text: "Double-click to jot down an insight or reminder.",
      color: "yellow",
      x: pos.x,
      y: pos.y + 40,
    });
    setEditingNoteId(created.id);
    notify("Placed sticky note on map");
  };

  const videoCountForTopic = (topicId: string) =>
    state.clips.filter((c) => c.topic === topicId).length;

  const filteredTopics = useMemo(() => {
    const q = listQuery.trim().toLowerCase();
    return currentSubject.topics.filter((t) => {
      const status = state.progress[t.id];
      if (listFilter === "done" && status !== "done") return false;
      if (listFilter === "remaining" && status === "done") return false;
      if (listFilter === "novideo" && videoCountForTopic(t.id) > 0) return false;
      if (q) {
        return (
          t.title.toLowerCase().includes(q) ||
          t.lessons.some((l) => l[0]?.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [currentSubject.topics, listFilter, listQuery, state.progress, state.clips]);

  return (
    <div className="flex flex-col h-[calc(100dvh-64px)] md:h-[calc(100dvh-64px)] overflow-hidden">
      {/* Workspace Sub-Toolbar */}
      <div className="shrink-0 bg-white dark:bg-[#111827] border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Subject Switcher & Real Progress */}
        <div className="flex items-center gap-4 min-w-0">
          <div className="relative">
            <button
              type="button"
              onClick={() => setSubjectMenuOpen((v) => !v)}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-display font-bold text-slate-950 dark:text-white hover:text-violet-700 dark:hover:text-violet-400 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="truncate max-w-[180px] sm:max-w-xs">
                {currentSubject.title}
              </span>
              <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" />
            </button>

            {subjectMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setSubjectMenuOpen(false)}
                />
                <div className="absolute left-0 top-full mt-2 z-40 w-72 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden py-1.5">
                  <div className="max-h-72 overflow-y-auto">
                    {subjects.map((s) => {
                      const d = s.topics.filter(
                        (t) => state.progress[t.id] === "done",
                      ).length;
                      const active = s.id === currentSubject.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setSubject(s.id);
                            setSubjectMenuOpen(false);
                          }}
                          className={`w-full px-4 py-2 flex items-center justify-between text-left text-sm transition-colors cursor-pointer ${
                            active
                              ? "bg-violet-50 dark:bg-violet-500/15 text-violet-800 dark:text-violet-200 font-semibold"
                              : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                          }`}
                        >
                          <span className="truncate">{s.title}</span>
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0 ml-2">
                            {d}/{s.topics.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-1 pt-2 px-3 pb-1 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                    <input
                      type="text"
                      value={newSubjectName}
                      onChange={(e) => setNewSubjectName(e.target.value)}
                      placeholder="New blank map..."
                      className="flex-1 min-w-0 px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md focus:outline-none focus:border-violet-500"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newSubjectName.trim()) return;
                        createSubject(newSubjectName);
                        setNewSubjectName("");
                        setSubjectMenuOpen(false);
                      }}
                      className="px-2.5 py-1.5 text-xs font-semibold bg-slate-900 dark:bg-violet-600 text-white rounded-md whitespace-nowrap cursor-pointer"
                    >
                      Create
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          <span className="hidden sm:inline text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
            {doneCount} of {currentSubject.topics.length} completed
          </span>
        </div>

        {/* Right: Mode Switch + Map Tools + Utility Controls */}
        <div className="flex items-center gap-2 overflow-x-auto">
          <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("map")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === "map"
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Map</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === "list"
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
          </div>

          {viewMode === "map" && (
            <>
              <div className="hidden lg:flex items-center gap-1 pl-2 border-l border-slate-200 dark:border-slate-800 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setTool("select");
                    setConnectFrom(null);
                  }}
                  title="Select & drag cards"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    tool === "select"
                      ? "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <MousePointer2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTool("hand");
                    setConnectFrom(null);
                  }}
                  title="Pan canvas"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    tool === "hand"
                      ? "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <Hand className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTool(tool === "connect" ? "select" : "connect");
                    setConnectFrom(null);
                  }}
                  title="Connect two topics"
                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                    tool === "connect"
                      ? "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <GitFork className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1 pl-2 border-l border-slate-200 dark:border-slate-800 shrink-0">
                <button
                  type="button"
                  onClick={() => setAddTopicOpen(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Topic</span>
                </button>
                <button
                  type="button"
                  onClick={handleAddSticky}
                  title="Place sticky note"
                  className="p-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer"
                >
                  <StickyNote className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={undo}
                  disabled={!canUndo}
                  title="Undo"
                  className="p-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md disabled:opacity-35 cursor-pointer"
                >
                  <Undo2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={redo}
                  disabled={!canRedo}
                  title="Redo"
                  className="p-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md disabled:opacity-35 cursor-pointer"
                >
                  <Redo2 className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

          <div className="flex items-center gap-1 pl-2 border-l border-slate-200 dark:border-slate-800 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              title="Toggle theme"
              className="p-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              title="Settings & backup"
              className="p-1.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Map Canvas or List View */}
      {viewMode === "map" ? (
        <div
          ref={canvasRef}
          className={`relative flex-1 overflow-hidden dot-canvas select-none ${
            tool === "hand"
              ? "cursor-grab active:cursor-grabbing"
              : tool === "connect"
                ? "cursor-crosshair"
                : "cursor-default"
          }`}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={handleCanvasPointerUp}
          onWheel={(e) => {
            if (e.ctrlKey || e.metaKey) {
              e.preventDefault();
              const factor = e.deltaY < 0 ? 1.08 : 0.92;
              setCamera((c) => ({
                ...c,
                zoom: Math.min(1.6, Math.max(0.35, c.zoom * factor)),
              }));
            } else {
              setCamera((c) => ({
                ...c,
                dx: c.dx - e.deltaX,
                dy: c.dy - e.deltaY,
              }));
            }
          }}
        >
          {/* Connect mode inline notice */}
          {tool === "connect" && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-lg bg-violet-700 text-white text-xs font-semibold shadow-md">
              {connectFrom
                ? "Click a second topic to finish the prerequisite link"
                : "Click a starting topic, then its next topic"}
            </div>
          )}

          {/* World Transform Layer */}
          <div
            className="absolute top-0 left-0 origin-top-left"
            style={{
              transform: `translate3d(${camera.dx}px, ${camera.dy}px, 0) scale(${camera.zoom})`,
            }}
          >
            {/* Prerequisite Edges SVG */}
            <svg
              className="absolute overflow-visible pointer-events-none"
              style={{ left: 0, top: 0, width: 1, height: 1 }}
            >
              <defs>
                <marker
                  id="arrow-head"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 1.5 L 8.5 5 L 0 8.5 z"
                    className="fill-slate-400 dark:fill-slate-500"
                  />
                </marker>
                <marker
                  id="arrow-head-active"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 0 1.5 L 8.5 5 L 0 8.5 z"
                    className="fill-violet-600 dark:fill-violet-400"
                  />
                </marker>
              </defs>
              {currentSubject.edges.map((edge) => {
                const from = currentSubject.topics.find(
                  (t) => t.id === edge.from,
                );
                const to = currentSubject.topics.find((t) => t.id === edge.to);
                if (!from || !to) return null;
                const { d } = computeEdgePath(from, to);
                const active = selectedEdge?.id === edge.id;
                return (
                  <g
                    key={edge.id}
                    data-edge
                    className="pointer-events-auto cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedEdge(edge);
                    }}
                  >
                    <path
                      d={d}
                      fill="none"
                      stroke="transparent"
                      strokeWidth={18}
                    />
                    <path
                      d={d}
                      fill="none"
                      strokeWidth={active ? 2.5 : 1.75}
                      strokeDasharray={edge.related ? "5 5" : undefined}
                      markerEnd={
                        active
                          ? "url(#arrow-head-active)"
                          : "url(#arrow-head)"
                      }
                      className={
                        active
                          ? "stroke-violet-600 dark:stroke-violet-400"
                          : "stroke-slate-300 dark:stroke-slate-700 hover:stroke-violet-500 transition-colors"
                      }
                    />
                  </g>
                );
              })}
            </svg>

            {/* Draggable Topic Cards */}
            {currentSubject.topics.map((t) => {
              const status = state.progress[t.id];
              const isConnecting = connectFrom === t.id;
              const tint = CARD_TINT[t.color] || CARD_TINT.lilac;
              const vids = videoCountForTopic(t.id);

              return (
                <div
                  key={t.id}
                  data-node
                  onPointerDown={(e) => handleTopicPointerDown(e, t)}
                  onClick={(e) => handleTopicClick(e, t)}
                  style={{
                    transform: `translate3d(${t.x}px, ${t.y}px, 0)`,
                    width: W,
                    height: H,
                  }}
                  className={`absolute rounded-xl border p-4 flex flex-col justify-between transition-shadow cursor-pointer ${tint} ${
                    isConnecting
                      ? "ring-2 ring-violet-600 dark:ring-violet-400 shadow-lg"
                      : "hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-[15px] font-bold text-slate-950 dark:text-white leading-snug line-clamp-2">
                      {t.title}
                    </h3>
                    <div className="topic-art w-12 h-9 shrink-0 rounded-md p-0.5 bg-transparent dark:bg-white/92 dark:shadow-xs transition-colors">
                      <Art id={t.art || t.id} />
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                    <span className="truncate">
                      {t.lessons.length} lessons · {t.problems.length} problems
                      {vids > 0 ? ` · ${vids} vid` : ""}
                    </span>
                    {status === "done" && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Done</span>
                      </span>
                    )}
                    {status === "learning" && (
                      <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold shrink-0">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Studying</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Draggable Sticky Notes */}
            {subjectNotes.map((n) => (
              <div
                key={n.id}
                data-node
                onPointerDown={(e) => {
                  if (tool === "hand") return;
                  e.stopPropagation();
                  dragRef.current = {
                    kind: "note",
                    id: n.id,
                    startX: e.clientX,
                    startY: e.clientY,
                    origX: n.x,
                    origY: n.y,
                    moved: false,
                  };
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setEditingNoteId(n.id);
                }}
                style={{
                  transform: `translate3d(${n.x}px, ${n.y}px, 0)`,
                  width: 210,
                }}
                className="absolute rounded-lg border border-amber-300/80 dark:border-amber-700/60 bg-amber-50 dark:bg-[#2a2311] p-3.5 shadow-xs cursor-move"
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-amber-900 dark:text-amber-200 truncate">
                    {n.title || "Note"}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNote(n.id);
                    }}
                    className="text-amber-700/60 hover:text-amber-900 dark:text-amber-400/60 dark:hover:text-amber-200 cursor-pointer"
                    aria-label="Delete note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                {editingNoteId === n.id ? (
                  <textarea
                    autoFocus
                    value={n.text}
                    onChange={(e) =>
                      updateNote(n.id, { text: e.target.value })
                    }
                    onBlur={() => setEditingNoteId(null)}
                    rows={4}
                    className="w-full text-xs bg-transparent text-amber-950 dark:text-amber-100 focus:outline-none resize-none"
                  />
                ) : (
                  <p className="text-xs leading-relaxed text-amber-900/90 dark:text-amber-100/90 whitespace-pre-wrap">
                    {n.text}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Empty state for blank custom map */}
          {currentSubject.topics.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="pointer-events-auto text-center p-8 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl max-w-sm">
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  Blank study map
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  Add your first topic node to start organizing {currentSubject.title}.
                </p>
                <button
                  type="button"
                  onClick={() => setAddTopicOpen(true)}
                  className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-lg cursor-pointer"
                >
                  Add first topic
                </button>
              </div>
            </div>
          )}

          {/* Edge Explanation Popover */}
          {selectedEdge && (
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 w-[min(92vw,440px)] bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg p-4 flex items-start justify-between gap-4 animate-fade-in">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-violet-700 dark:text-violet-400">
                  Prerequisite link
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedEdge.label}
                </p>
                {state.maps[currentSubject.id]?.edges.some(
                  (e) => e.id === selectedEdge.id,
                ) && (
                  <button
                    type="button"
                    onClick={() => {
                      deleteEdge(currentSubject.id, selectedEdge.id);
                      setSelectedEdge(null);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove link</span>
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedEdge(null)}
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer shrink-0"
                aria-label="Close explanation"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Floating Zoom Controls */}
          <div className="absolute bottom-5 right-5 z-20 flex items-center gap-1 p-1 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg shadow-sm">
            <button
              type="button"
              onClick={() =>
                setCamera((c) => ({ ...c, zoom: Math.max(0.35, c.zoom * 0.85) }))
              }
              title="Zoom out"
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums min-w-[44px] text-center">
              {Math.round(camera.zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() =>
                setCamera((c) => ({ ...c, zoom: Math.min(1.6, c.zoom * 1.15) }))
              }
              title="Zoom in"
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={fitToScreen}
              title="Fit map to screen"
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded cursor-pointer border-l border-slate-200 dark:border-slate-800 ml-0.5 pl-2"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Clean Filterable List View */
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-10 py-8">
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={listQuery}
                  onChange={(e) => setListQuery(e.target.value)}
                  placeholder="Filter topics or lessons..."
                  className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-violet-500"
                />
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg overflow-x-auto">
                {(
                  [
                    ["all", "All"],
                    ["remaining", "Remaining"],
                    ["done", "Completed"],
                    ["novideo", "No saved video"],
                  ] as [ListFilter, string][]
                ).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setListFilter(k)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                      listFilter === k
                        ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden">
              {filteredTopics.length === 0 ? (
                <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No topics match this filter.
                </div>
              ) : (
                filteredTopics.map((t, idx) => {
                  const status = state.progress[t.id];
                  const vids = videoCountForTopic(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() =>
                        openDrawer({
                          topic: t,
                          subjectId: currentSubject.id,
                          tab: "lessons",
                        })
                      }
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="font-mono text-xs text-slate-400 w-6 tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <div className="font-display text-sm font-bold text-slate-950 dark:text-white truncate">
                            {t.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {t.lessons.length} lessons · {t.problems.length} problems ·{" "}
                            {vids} saved {vids === 1 ? "video" : "videos"}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          status === "done"
                            ? "text-emerald-700 dark:text-emerald-400"
                            : status === "learning"
                              ? "text-amber-700 dark:text-amber-400"
                              : "text-slate-400"
                        }`}
                      >
                        {status === "done"
                          ? "Completed"
                          : status === "learning"
                            ? "Studying"
                            : "Not started"}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Topic Modal */}
      {addTopicOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-slate-950/45 backdrop-blur-xs"
          onClick={() => setAddTopicOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Add topic to {currentSubject.title}
            </h3>
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Topic title
              </label>
              <input
                autoFocus
                type="text"
                value={newTopicTitle}
                onChange={(e) => setNewTopicTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddTopic()}
                placeholder="e.g., Segment Trees"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-violet-500"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Card tint
              </label>
              <div className="flex items-center gap-2">
                {colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setNewTopicColor(c)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border capitalize cursor-pointer ${
                      CARD_TINT[c]
                    } ${
                      newTopicColor === c
                        ? "ring-2 ring-violet-600 dark:ring-violet-400"
                        : ""
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setAddTopicOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddTopic}
                className="px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-lg cursor-pointer"
              >
                Add topic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
