import { createRoot } from "react-dom/client";
import { useState, useRef, useEffect, createContext, useContext } from "react";
import {
  LibraryBig,
  Map as MapIcon,
  CodeXml,
  Layers,
  NotebookPen,
  Search,
  ChevronDown,
  Plus,
  List,
  GitFork,
  Check,
  Database,
  Settings,
  Film,
  CirclePlay,
  Network,
  Monitor,
  BookOpen,
  Boxes,
  Server,
  Terminal,
  Globe,
  GitBranch,
  MessagesSquare,
  Layers3,
} from "lucide-react";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/manrope";
import "@fontsource/caveat/600.css";
import "./style.css";
import "./study.css";
import "./sheets.css";
import { Sheets } from "./MasterSheets";
import { entries, byLesson } from "./sheets";
import { MapBoard, Meta, Status } from "./Map";
import { Art } from "./Art";
import {
  getSubjects,
  load,
  key,
  empty,
  type MapChanges,
  type Note,
  type State,
  type View,
} from "./state";
import type { Point, Topic } from "./content";
import { Dialogs, Pages } from "./Pages";
const subjectIcons: Record<string, typeof CodeXml> = {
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
function SubjectIcon({ id }: { id: string }) {
  const Icon = subjectIcons[id] || BookOpen;
  return <Icon />;
}
const nav = [
  { name: "Study map", Icon: MapIcon },
  { name: "Practice", Icon: CodeXml },
  { name: "Review", Icon: Layers },
  { name: "My notes", Icon: NotebookPen },
  { name: "Videos", Icon: Film },
  { name: "Sheets", Icon: LibraryBig },
];
type Panel = {
  id: string;
  t?: Topic;
  n?: Note;
  pos?: Point;
  problem?: number;
  tab?: number;
  lesson?: number;
  clip?: string;
  prompt?: string;
  answer?: string;
};
type Snapshot = Pick<State, "maps" | "notes">;
function useWorkspace() {
  const [s, set] = useState(load);
  const [page, setPage] = useState(0),
    [list, setList] = useState(window.innerWidth < 720),
    [full, setFull] = useState(false),
    [menu, setMenu] = useState(false);
  const [sheetEntry, setSheetEntry] = useState("dp:0");
  const [sheetVisit, visit] = useState(0);
  function viewSheet(topic = "dp", lesson = -1) {
    const target = entries.find(
      (r) => r.topic === topic && (lesson < 0 || r.lesson === lesson),
    );
    setSheetEntry(target ? target.topic + ":" + target.lesson : "dp:0");
    visit((n) => n + 1);
    go(5);
  }
  const [panel, show] = useState<Panel>({ id: "" });
  const [warning, warn] = useState(""),
    [now, tick] = useState(Date.now());
  const history = useRef<{ undo: Snapshot[]; redo: Snapshot[] }>({
    undo: [],
    redo: [],
  });
  const subjects = getSubjects(s),
    sub = subjects.find((v) => v.id === s.subject)!;
  const m = s.maps[sub.id] || empty();
  const done = sub.topics.filter((t) => s.progress[t.id] === "done").length;
  const due = s.reviews.filter((r) => r.subject === s.subject && r.due <= now);
  function update(change: Partial<State>) {
    set((old) => ({ ...old, ...change }));
  }
  function edit(change: Partial<Snapshot>) {
    history.current.undo.push({ maps: s.maps, notes: s.notes });
    history.current.undo = history.current.undo.slice(-35);
    history.current.redo = [];
    update(change);
  }
  function changeMap(diff: Partial<MapChanges>) {
    edit({ maps: { ...s.maps, [sub.id]: { ...m, ...diff } } });
  }
  function open(t: Topic, tab = 0, lesson?: number, clip?: string) {
    const owner =
      subjects.find((b) => b.topics.some((item) => item.id === t.id)) || sub;
    if (owner.id !== sub.id) subject(owner.id);
    const i = lesson ?? s.lastLesson[t.id] ?? -1;
    update({
      progress: { ...s.progress, [t.id]: s.progress[t.id] || "started" },
      last: { ...s.last, [owner.id]: t.id },
      lastLesson: { ...s.lastLesson, [t.id]: i },
    });
    show({ id: "lesson", t, tab, lesson: i, clip });
  }
  function close() {
    show({ id: "" });
  }
  function go(i: number) {
    if (i === 5) update({ subject: "dsa" });
    close();
    setMenu(false);
    setPage(i);
    setFull(false);
    tick(Date.now());
  }
  function action(id: string) {
    setMenu(false);
    if (id === "full") {
      setFull(!full);
      return;
    }
    if (id === "resetView") {
      const views = { ...s.views };
      delete views[sub.id];
      update({ views });
      return;
    }
    if (id === "undo" || id === "redo") {
      const saved = history.current[id].pop();
      if (saved) {
        history.current[id === "undo" ? "redo" : "undo"].push({
          maps: s.maps,
          notes: s.notes,
        });
        update(saved);
      }
      return;
    }
    show({ id });
  }
  function setView(v: View) {
    update({ views: { ...s.views, [sub.id]: v } });
  }
  function center(p: Point) {
    setView({ zoom: 1, dx: -p.x, dy: 64 - p.y });
    setList(false);
    go(0);
  }
  function editNote(n?: Note, pos?: Point) {
    show({ id: "note", n, pos });
  }
  function move(id: string, p: Point) {
    if (s.notes.some((n) => n.id === id))
      edit({ notes: s.notes.map((n) => (n.id === id ? { ...n, ...p } : n)) });
    else changeMap({ positions: { ...m.positions, [id]: p } });
  }
  function subject(id: string) {
    update({ subject: id });
    go(0);
    setList(window.innerWidth < 720);
  }
  useEffect(() => {
    const id = setInterval(() => tick(Date.now()), 15000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(s));
      warn("");
    } catch {
      warn("Storage is full. Export your data from settings before closing.");
    }
  }, [s]);
  useEffect(() => {
    const route = () => {
      const [, subject, id, sheet, index] = location.hash.split("/");
      if (
        subject === "dsa" &&
        sheet === "sheet" &&
        byLesson.has(id + ":" + (index || 0))
      ) {
        viewSheet(id, Number(index || 0));
        return;
      }
      const target = subjects
        .find((t) => t.id === subject)
        ?.topics.find((t) => t.id === id);
      if (target) {
        update({ subject });
        open(target);
      }
    };
    route();
  }, []);
  useEffect(() => {
    if (page === 5) {
      const [topic, lesson] = sheetEntry.split(":");
      window.history.replaceState(
        null,
        "",
        "#/dsa/" + topic + "/sheet" + (lesson === "0" ? "" : "/" + lesson),
      );
    } else if (panel.id === "lesson")
      window.history.replaceState(
        null,
        "",
        "#/" + s.subject + "/" + panel.t!.id,
      );
    else if (location.hash.startsWith("#/"))
      window.history.replaceState(
        null,
        "",
        location.pathname + location.search,
      );
  }, [panel.id, panel.t, s.subject, page, sheetEntry]);
  return {
    s,
    set,
    sub,
    subjects,
    subject,
    done,
    update,
    edit,
    changeMap,
    m,
    page,
    go,
    viewSheet,
    sheetEntry,
    setSheetEntry,
    sheetVisit,
    panel,
    show,
    action,
    close,
    open,
    editNote,
    full,
    move,
    setView,
    list,
    setList,
    menu,
    setMenu,
    history: history.current,
    center,
    warning,
    due,
    tick,
  };
}
export const Workspace = createContext<ReturnType<typeof useWorkspace>>(null!);
export const useApp = () => useContext(Workspace);

function App() {
  const app = useWorkspace();
  const {
    s,
    sub,
    subject,
    done,
    subjects,
    page,
    go,
    action,
    close,
    open,
    editNote,
    full,
    move,
    setView,
    list,
    setList,
    menu,
    setMenu,
    panel,
    history,
    due,
  } = app;
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (panel.id) close();
        else if (menu) setMenu(false);
        else if (full) action("full");
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        action("search");
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  });
  const [query, queryChange] = useState(""),
    [filter, changeFilter] = useState("");
  useEffect(() => {
    queryChange("");
    changeFilter("");
  }, [sub.id, list, page]);
  const findLesson = (t: Topic) =>
    t.lessons.findIndex(([name]) =>
      name.toLowerCase().includes(query.trim().toLowerCase()),
    );
  const topics = sub.topics.filter((t) => {
    if (
      query.trim() &&
      !t.title.toLowerCase().includes(query.trim().toLowerCase()) &&
      findLesson(t) === -1
    )
      return false;
    switch (filter) {
      case "empty":
        return !s.clips.some((c) => c.topic === t.id);
      case "watch":
        return s.clips.some((c) => c.topic === t.id && !c.watched);
      case "notes":
        return (
          s.notes.some((n) => n.topic === t.id) ||
          Object.keys(s.journals).some(
            (k) => k.startsWith(t.id + ":") && s.journals[k].trim(),
          )
        );
      case "started":
      case "done":
        return s.progress[t.id] === filter;
      default:
        return true;
    }
  });
  const lastTopic = sub.topics.find((t) => t.id === s.last[sub.id]);
  return (
    <Workspace.Provider value={app}>
      <main className={full ? "fullscreen" : ""}>
        {!full && (
          <>
            <header>
              <button className="brand" onClick={() => go(0)}>
                <img
                  width="36"
                  alt=""
                  src={import.meta.env.BASE_URL + "brand.svg"}
                />
                PrepMap
              </button>
              <nav>
                {[0, 5, 1, 2, 3, 4].map((i) => {
                  const { name, Icon } = nav[i];
                  return (
                    <button
                      key={name}
                      className={page === i ? "active" : ""}
                      onClick={() => go(i)}
                    >
                      <Icon />
                      {name}
                      {i === 2 && due.length > 0 && <small>{due.length}</small>}
                    </button>
                  );
                })}
              </nav>
              <div className="right">
                <button
                  aria-label="Search all subjects"
                  className="search"
                  onClick={() => action("search")}
                >
                  <Search />
                  <span>Search</span>
                  <kbd>
                    {navigator.platform.includes("Mac") ? "⌘ K" : "Ctrl K"}
                  </kbd>
                </button>
                <button
                  title="Workspace settings"
                  className="avatar"
                  onClick={() => action("settings")}
                >
                  <Settings />
                </button>
              </div>
            </header>
            {page !== 5 && (
              <section className="bar">
                <div>
                  <button
                    className="subject"
                    onClick={() => setMenu(!menu)}
                    aria-expanded={menu}
                  >
                    {sub.title}
                    <ChevronDown />
                  </button>
                  <div className="progress">
                    <div>
                      <i
                        style={{
                          width: (100 * done) / (sub.topics.length || 1) + "%",
                        }}
                      />
                    </div>
                    <span>
                      {done} of {sub.topics.length} topics completed
                    </span>
                  </div>
                </div>
                {menu && (
                  <>
                    <div className="dismiss" onClick={() => setMenu(false)} />
                    <div className="dropdown floatbox">
                      <small>Study subjects</small>
                      {subjects.map((v) => (
                        <button key={v.id} onClick={() => subject(v.id)}>
                          <SubjectIcon id={v.id} />
                          <span>{v.title}</span>
                          <small>
                            {
                              v.topics.filter(
                                (t) => s.progress[t.id] === "done",
                              ).length
                            }
                            /{v.topics.length}
                          </small>
                          {v.id === sub.id && <Check />}
                        </button>
                      ))}
                      <hr />
                      <button onClick={() => action("newSubject")}>
                        <Plus />
                        New subject
                      </button>
                    </div>
                  </>
                )}
                <div className="actions">
                  {page === 0 && lastTopic && (
                    <button
                      className="quiet resume"
                      title={"Resume " + lastTopic.title}
                      onClick={() => open(lastTopic)}
                    >
                      <CirclePlay />
                      <span>Resume</span>
                    </button>
                  )}
                  {page === 0 && (
                    <div className="switch">
                      <button
                        className={!list ? "active" : ""}
                        onClick={() => setList(false)}
                      >
                        <GitFork style={{ transform: "rotate(180deg)" }} />
                        Map
                      </button>
                      <button
                        className={list ? "active" : ""}
                        onClick={() => setList(true)}
                      >
                        <List />
                        List
                      </button>
                    </div>
                  )}
                  <button className="primary" onClick={() => editNote()}>
                    <Plus size={20} /> Add note
                  </button>
                </div>
              </section>
            )}
          </>
        )}
        {page === 5 ? (
          <Sheets key={app.sheetVisit} />
        ) : page === 0 && !list ? (
          <MapBoard
            key={sub.id}
            sub={sub}
            state={s}
            open={open}
            editNote={editNote}
            setView={setView}
            move={move}
            action={action}
            full={full}
            undo={!!history.undo.length}
            redo={!!history.redo.length}
            removeEdge={(e) =>
              app.changeMap({ edges: app.m.edges.filter((v) => v.id !== e.id) })
            }
          />
        ) : page === 0 ? (
          <section className="page topiclist">
            <div className="wrap">
              <div className="row between">
                <h1>Topics</h1>
                <button
                  className="secondary"
                  onClick={() => action("newTopic")}
                >
                  <Plus />
                  Add topic
                </button>
              </div>
              <div className="topicfilters">
                <input
                  type="search"
                  aria-label="Filter topics"
                  value={query}
                  onChange={(e) => queryChange(e.target.value)}
                  placeholder="Find a topic or lesson…"
                />
                <select
                  aria-label="Resource filter"
                  value={filter}
                  onChange={(e) => changeFilter(e.target.value)}
                >
                  <option value="">All topics</option>
                  <option value="empty">No saved video</option>
                  <option value="watch">Unwatched</option>
                  <option value="notes">Has notes</option>
                  <option value="started">Learning</option>
                  <option value="done">Complete</option>
                </select>
              </div>
              {!topics.length && sub.topics.length > 0 && (
                <p>No matches. Try another search or filter.</p>
              )}
              {topics.map((t) => (
                <button
                  className={"listrow " + t.color}
                  key={t.id}
                  onClick={() =>
                    open(t, 0, query.trim() ? findLesson(t) : undefined)
                  }
                >
                  <div className={"thumb " + t.color}>
                    <Art id={t.art || t.id} />
                  </div>
                  <div>
                    <strong>{t.title}</strong>
                    {query.trim() && findLesson(t) >= 0 && (
                      <small>{t.lessons[findLesson(t)][0]}</small>
                    )}
                    <Meta
                      t={t}
                      videos={s.clips.filter((c) => c.topic === t.id).length}
                    />
                  </div>
                  <Status value={s.progress[t.id]} />
                </button>
              ))}
            </div>
          </section>
        ) : (
          <Pages />
        )}
        {panel.id && (
          <Dialogs key={panel.id + (panel.t?.id || "") + (panel.n?.id || "")} />
        )}
        {app.warning && <aside>{app.warning}</aside>}
      </main>
    </Workspace.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
