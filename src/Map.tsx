import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  MousePointer2,
  Hand,
  StickyNote,
  Maximize2 as Maximize,
  Minimize2 as Minimize,
  Minus,
  Plus,
  Scan,
  SquarePlus,
  Undo2,
  Redo2,
  GitBranch,
  BookOpen,
  CodeXml,
  Film,
  Check,
  ChevronRight,
  ArrowRight,
  RotateCcw,
  X,
} from "lucide-react";
import { Art } from "./Art";
import {
  H,
  W,
  type Point,
  type Topic,
  type Subject,
  type Edge,
} from "./content";
import { type State, type View, type Note } from "./state";

export function Meta({ t, videos }: { t: Topic; videos: number }) {
  return (
    <div className="meta">
      <BookOpen />
      {t.lessons.length} lesson{t.lessons.length !== 1 ? "s" : ""}
      {videos > 0 ? (
        <>
          <b>·</b>
          <Film />
          {videos} video{videos === 1 ? "" : "s"}
        </>
      ) : (
        t.problems.length > 0 && (
          <>
            <b>·</b>
            <CodeXml />
            {t.problems.length} problem{t.problems.length !== 1 ? "s" : ""}
          </>
        )
      )}
    </div>
  );
}
export function Status({ value }: { value?: string }) {
  return (
    <span
      className={"status " + (value || "")}
      title={
        value === "done"
          ? "Completed"
          : value === "started"
            ? "In progress"
            : "Not started"
      }
    >
      {value === "done" && <Check size={14} strokeWidth={3.5} />}
    </span>
  );
}
function connector(a: Topic, b: Topic) {
  let dx = b.x - a.x,
    dy = b.y - a.y;
  if (Math.abs(dy) > H + 12) {
    const dir = Math.sign(dy),
      y1 = a.y + (dir > 0 ? H : 0),
      y2 = b.y + (dir > 0 ? -5 : H + 5);
    const r = Math.min(18, Math.abs(dx) / 2, Math.abs(y2 - y1) / 2),
      ym = (y1 + y2) / 2,
      xr = Math.sign(dx) * r;
    return `M ${a.x} ${y1} V ${ym - dir * r} q 0 ${dir * r} ${xr} ${dir * r} H ${b.x - xr} q ${xr} 0 ${xr} ${dir * r} V ${y2}`;
  }
  const dir = Math.sign(dx) || 1,
    x1 = a.x + (dir * W) / 2,
    x2 = b.x - dir * (W / 2 + 5),
    ym = a.y + H / 2,
    yn = b.y + H / 2;
  return `M${x1} ${ym} C${(x1 + x2) / 2} ${ym} ${(x1 + x2) / 2} ${yn} ${x2} ${yn}`;
}
type Props = {
  sub: Subject;
  state: State;
  open: (t: Topic) => void;
  editNote: (n?: Note, pos?: Point) => void;
  setView: (v: View) => void;
  move: (id: string, p: Point) => void;
  action: (id: string) => void;
  full: boolean;
  undo: boolean;
  redo: boolean;
  removeEdge: (e: Edge) => void;
};
export function MapBoard({
  sub,
  state,
  open,
  editNote,
  setView,
  move,
  action,
  full,
  undo,
  redo,
  removeEdge,
}: Props) {
  const board = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({
    w: window.innerWidth,
    h: window.innerHeight - 184,
  });
  const [tool, setTool] = useState("select"),
    [focus, setFocus] = useState(""),
    [edge, setEdge] = useState<Edge>();
  const [drag, setDrag] = useState<{ id: string; p: Point }>();
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef<{
    id: string;
    start: Point;
    origin: Point;
    view: View;
    dist?: number;
    moving: boolean;
  }>(null);
  const ignore = useRef(false);
  const [panning, setPanning] = useState(false);
  const { w, h } = size;
  const mobile = w < 720;
  const view = state.views[sub.id] || {
    zoom: mobile
      ? Math.min(0.86, Math.max(0.67, (h - 142) / 560))
      : Math.min(
          1.12,
          Math.max(0.59, (w - (w < 966 ? 150 : 288)) / 948),
          Math.max(0.84, (h - 78) / 560),
        ),
    dx: 0,
    dy: 0,
  };
  const { zoom: z, dx, dy } = view,
    ox = w / 2 + dx,
    oy = (mobile ? 66 : Math.min(65, Math.max(37, h * 0.078))) + dy;
  const topics = sub.topics.map((t) =>
    drag?.id === t.id ? { ...t, ...drag.p } : t,
  );
  const notes = state.notes
    .filter((n) => n.subject === sub.id)
    .map((n) => (drag?.id === n.id ? { ...n, ...drag.p } : n));
  const items = [...topics, ...notes];
  const left = Math.min(0, ...items.map((t) => t.x - W / 2)),
    right = Math.max(0, ...items.map((t) => t.x + W / 2));
  const top = Math.min(0, ...items.map((t) => t.y)),
    bottom = Math.max(H, ...items.map((t) => t.y + H));
  const mini = Math.min(122 / (right - left), 78 / (bottom - top));
  const miniX = Math.min(93 / (right - left), mini * 2.6);
  const byId = (id: string) => topics.find((t) => t.id === id)!;
  const at = (x: number, y: number) => ({ x: (x - ox) / z, y: (y - oy) / z });
  const zoomAt = (
    v: number,
    x = w / 2,
    y = h / 2,
    base = view,
    start = { x, y },
  ) => {
    const q = Math.min(2.2, Math.max(0.16, v));
    setView({
      zoom: q,
      dx: x - w / 2 - ((start.x - w / 2 - base.dx) * q) / base.zoom,
      dy: y - (oy - dy) - ((start.y - (oy - dy) - base.dy) * q) / base.zoom,
    });
  };
  function fit() {
    const q = Math.max(
      0.16,
      Math.min(
        1.2,
        (w - (mobile ? 35 : 185)) / (right - left),
        (h - 110) / (bottom - top),
      ),
    );
    setView({
      zoom: q,
      dx: (-(left + right) * q) / 2,
      dy: h / 2 - (oy - dy) - ((top + bottom) * q) / 2,
    });
  }
  const wheel = useRef<(e: WheelEvent) => void>(null);
  wheel.current = (e) => {
    if ((e.target as Element).closest(".floatbox")) return;
    e.preventDefault();
    const r = board.current!.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey)
      zoomAt(
        z * Math.exp(-e.deltaY * 0.008),
        e.clientX - r.left,
        e.clientY - r.top,
      );
    else
      setView({
        ...view,
        dy: dy - (e.shiftKey ? 0 : e.deltaY),
        dx: dx - (e.shiftKey ? e.deltaY : e.deltaX),
      });
  };
  useEffect(() => {
    const el = board.current!;
    const resize = new ResizeObserver(() =>
      setSize({ w: el.clientWidth, h: el.clientHeight }),
    );
    resize.observe(el);
    const onwheel = (e: WheelEvent) => wheel.current?.(e);
    el.addEventListener("wheel", onwheel, { passive: false });
    return () => {
      resize.disconnect();
      el.removeEventListener("wheel", onwheel);
    };
  }, []);
  function coords(e: PointerEvent) {
    const r = board.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function pinch() {
    const [a, b] = [...pointers.current.values()];
    return {
      center: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
      d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
    };
  }
  function start(e: PointerEvent) {
    const el = e.target as Element;
    if (e.button !== 0 || el.closest(".floatbox")) return;
    ignore.current = false;
    const p = coords(e);
    pointers.current.set(e.pointerId, p);
    if (pointers.current.size > 1) {
      const { center, d } = pinch();
      gesture.current = {
        id: "",
        start: center,
        origin: p,
        view,
        dist: d,
        moving: true,
      };
      setDrag(undefined);
      return;
    }
    const id =
      tool === "select"
        ? el.closest<HTMLElement>("[data-card]")?.dataset.card || ""
        : "";
    const item = items.find((t) => t.id === id);
    gesture.current = {
      id,
      start: p,
      origin: item || { x: dx, y: dy },
      view,
      moving: false,
    };
  }
  function onMove(e: PointerEvent) {
    const g = gesture.current;
    if (!g || !pointers.current.has(e.pointerId)) return;
    const p = coords(e);
    pointers.current.set(e.pointerId, p);
    const x = p.x - g.start.x,
      y = p.y - g.start.y;
    if (!g.moving && Math.hypot(x, y) < 5) return;
    if (!g.moving) board.current?.setPointerCapture(e.pointerId);
    g.moving = true;
    ignore.current = true;
    if (g.dist) {
      if (pointers.current.size > 1) {
        const { center, d } = pinch();
        zoomAt((g.view.zoom * d) / g.dist, center.x, center.y, g.view, g.start);
      }
      return;
    }
    if (g.id)
      setDrag({
        id: g.id,
        p: { x: g.origin.x + x / z, y: g.origin.y + y / z },
      });
    else {
      setPanning(true);
      setView({ zoom: z, dx: g.origin.x + x, dy: g.origin.y + y });
    }
  }
  function finish(e: PointerEvent) {
    pointers.current.delete(e.pointerId);
    if (drag) move(drag.id, drag.p);
    if (gesture.current?.moving) ignore.current = true;
    if (!pointers.current.size) gesture.current = null;
    setDrag(undefined);
    setPanning(false);
  }
  const root = topics[0];
  const longTitle = (title: string) =>
    title.length > 18 ? { fontSize: Math.max(14, 375 / title.length) } : {};
  return (
    <div
      ref={board}
      className={`board ${panning ? "panning" : tool}`}
      style={{
        backgroundPosition: `${ox}px ${oy}px`,
        backgroundSize: `${Math.max(17, 22 * z)}px ${Math.max(17, 22 * z)}px`,
      }}
      onPointerDown={start}
      onPointerLeave={(e) => {
        if (!e.buttons) finish(e);
      }}
      onPointerMove={onMove}
      onPointerUp={finish}
      onPointerCancel={finish}
      onClickCapture={(e) => {
        if ((e.target as Element).closest(".floatbox")) return;
        if (ignore.current && e.detail) {
          e.stopPropagation();
          ignore.current = false;
          return;
        }
        setEdge(undefined);
        if (tool === "note") {
          const r = board.current!.getBoundingClientRect();
          editNote(undefined, at(e.clientX - r.left, e.clientY - r.top));
          setTool("select");
          e.stopPropagation();
        } else if (tool === "hand" && e.detail) e.stopPropagation();
      }}
    >
      <div
        className="world"
        style={{ transform: `translate(${ox}px,${oy}px) scale(${z})` }}
      >
        <svg className="paths" width="1" height="1" overflow="visible">
          <defs>
            {["#3f4f6a", "#5431d8"].map((s, i) => (
              <marker
                key={s}
                id={"end" + i}
                viewBox="0 0 12 12"
                refX="9.5"
                refY="6"
                markerWidth="12"
                markerHeight="12"
                markerUnits="userSpaceOnUse"
                orient="auto"
              >
                <path
                  d="M2 2L7 6 2 10"
                  fill="none"
                  stroke={s}
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </marker>
            ))}
          </defs>
          {sub.edges.map((e) => {
            const bold =
              edge === e ||
              focus === e.id ||
              focus === e.from ||
              focus === e.to;
            const d = connector(byId(e.from), byId(e.to));
            return (
              <g
                key={e.id}
                role="button"
                tabIndex={0}
                aria-label={byId(e.from).title + " to " + byId(e.to).title}
                className={bold ? "hot" : ""}
                onMouseEnter={() => setFocus(e.id)}
                onMouseLeave={() => setFocus("")}
                onFocus={() => setFocus(e.id)}
                onBlur={() => setFocus("")}
                onClick={() => setEdge(e)}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter") setEdge(e);
                }}
              >
                <path d={d} stroke="transparent" strokeWidth="20" fill="none" />
                <path
                  d={d}
                  stroke={bold ? "#5431d8" : "#53627c"}
                  fill="none"
                  strokeWidth={bold ? 2.7 : 2.1}
                  strokeDasharray={e.related ? "6 6" : undefined}
                  markerEnd={`url(#end${+bold})`}
                />
                {bold && (
                  <circle r={3.6} fill="#4424cf">
                    <animateMotion
                      path={d}
                      dur="1.6s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>
        {root && !root.custom && !state.last[sub.id] && !mobile && (
          <div
            className="start-here"
            style={{ left: root.x - W / 2 - 183, top: root.y + 10 }}
          >
            <span>Start here!</span>
            <svg
              width="146"
              height="58"
              viewBox="0 0 146 58"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M26 7c23 39 68 34 61 12-5-15-28-2-13 15 14 15 45 5 62-12m-14 3 15-4-4 14" />
            </svg>
          </div>
        )}
        {topics.map((t) => (
          <button
            type="button"
            key={t.id}
            className={`topic ${t.color} ${drag?.id === t.id ? "moving" : ""}`}
            style={{ left: t.x - W / 2, top: t.y, width: W, height: H }}
            data-card={t.id}
            onMouseEnter={() => setFocus(t.id)}
            onMouseLeave={() => setFocus("")}
            onFocus={() => setFocus(t.id)}
            onBlur={() => setFocus("")}
            onClick={() => open(t)}
          >
            <Art id={t.art || t.id} />
            <Status value={state.progress[t.id]} />
            <strong style={longTitle(t.title)}>{t.title}</strong>
            <Meta
              t={t}
              videos={state.clips.filter((c) => c.topic === t.id).length}
            />
          </button>
        ))}
        {notes.map((n) => (
          <button
            key={n.id}
            data-card={n.id}
            className={"paper " + n.color}
            style={{ left: n.x - W / 2, top: n.y }}
            onClick={() => editNote(n)}
          >
            <strong>{n.title || "Untitled"}</strong>
            <span>{n.text || "Write a note…"}</span>
          </button>
        ))}
      </div>
      {!topics.length && (
        <div className="emptyboard floatbox">
          <GitBranch size={38} />
          <h2>Start your study map</h2>
          <button className="primary" onClick={() => action("newTopic")}>
            <Plus />
            Add first topic
          </button>
        </div>
      )}
      <div className="tools floatbox">
        <button
          title="Select and move cards"
          className={tool === "select" ? "chosen" : ""}
          onClick={() => setTool("select")}
        >
          <MousePointer2 fill={tool === "select" ? "currentColor" : "none"} />
        </button>
        <button
          title="Pan map"
          className={tool === "hand" ? "chosen" : ""}
          onClick={() => setTool("hand")}
        >
          <Hand />
        </button>
        <i />
        <button title="Add topic" onClick={() => action("newTopic")}>
          <SquarePlus />
        </button>
        <button
          title="Place a sticky note"
          className={tool === "note" ? "chosen" : ""}
          onClick={() => setTool(tool === "note" ? "select" : "note")}
        >
          <StickyNote />
        </button>
        <button
          title="Connect topics"
          onClick={() => action("connect")}
          disabled={topics.length < 2}
        >
          <GitBranch />
        </button>
        <i />
        <button title="Undo" onClick={() => action("undo")} disabled={!undo}>
          <Undo2 />
        </button>
        <button title="Redo" onClick={() => action("redo")} disabled={!redo}>
          <Redo2 />
        </button>
      </div>
      <div className="zoom floatbox">
        <button title="Zoom out" onClick={() => zoomAt(z / 1.15)}>
          <Minus />
        </button>
        <button
          className="scale"
          title="Reset zoom to 100%"
          onClick={() => setView({ dx: 0, dy: 0, zoom: 1 })}
        >
          {Math.round(z * 100)}%
        </button>
        <button title="Zoom in" onClick={() => zoomAt(z * 1.15)}>
          <Plus />
        </button>
        <i />
        <button title="Fit map" onClick={fit}>
          <Scan />
        </button>
      </div>
      <div className="corner floatbox">
        <button className="extra-fit" title="Fit whole map" onClick={fit}>
          <Scan />
        </button>
        <button
          title="Return to first topic"
          onClick={() => action("resetView")}
        >
          <RotateCcw />
        </button>
        <button
          title={full ? "Exit focus mode" : "Focus mode"}
          onClick={() => action("full")}
        >
          {full ? <Minimize /> : <Maximize />}
        </button>
      </div>
      {topics.length > 1 && (
        <button
          className="minimap floatbox"
          title="Jump on map"
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setView({
              zoom: z,
              dx:
                -(
                  ((e.clientX - r.left - r.width / 2) / miniX) *
                    (144 / r.width) +
                  (left + right) / 2
                ) * z,
              dy:
                h / 2 -
                (oy - dy) -
                (((e.clientY - r.top - r.height / 2) / mini) *
                  (104 / r.height) +
                  (top + bottom) / 2) *
                  z,
            });
          }}
        >
          <div
            style={{
              transform: `translate(${(-(right + left) * miniX) / 2}px,${(-(bottom + top) * mini) / 2}px)`,
            }}
          >
            {items.map((t) => (
              <i
                key={t.id}
                className={t.color}
                style={{
                  left: (t.x - W / 2) * miniX,
                  top: t.y * mini,
                  width: W * miniX,
                  height: H * mini,
                }}
              />
            ))}
            <div
              className="viewport"
              style={{
                left: (-ox * miniX) / z,
                top: (-oy * mini) / z,
                width: (w * miniX) / z,
                height: (h * mini) / z,
              }}
            />
          </div>
        </button>
      )}
      {edge && byId(edge.from) && byId(edge.to) && (
        <div className="connection floatbox">
          <button className="icon close" onClick={() => setEdge(undefined)}>
            <X />
          </button>
          <strong>
            {byId(edge.from).title} <ArrowRight size={15} />{" "}
            {byId(edge.to).title}
          </strong>
          <p>{edge.label}</p>
          <div className="row">
            <button className="primary" onClick={() => open(byId(edge.to))}>
              Open topic <ChevronRight />
            </button>
            {state.maps[sub.id]?.edges.some((e) => e.id === edge.id) && (
              <button
                onClick={() => {
                  removeEdge(edge);
                  setEdge(undefined);
                }}
              >
                Disconnect
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
