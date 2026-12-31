import { SheetLink, Recommendation } from "./MasterSheets";
import {
  Finder,
  VideoPicker,
  Library,
  VideoPanel,
  NotesPanel,
  WrittenNotes,
  YT,
  journalKey,
} from "./Study";
import { useEffect, useState, useRef, type ReactNode } from "react";
import {
  X,
  ArrowRight,
  Plus,
  Check,
  Trash2,
  Bookmark,
  Clock,
  NotebookPen,
  Play,
  Download,
  GitBranch,
  Maximize2,
  Minimize2,
  PencilLine,
  StickyNote,
  MapPin,
  BookOpen,
} from "lucide-react";
import Markdown from "./Markdown";
import { useApp } from "./main";
import { Art } from "./Art";
import { Status } from "./Map";
import { algorithms } from "./trace";
import { Lab, SqlLab } from "./Lab";
import { type Topic, colors } from "./content";
import { cyclic, nextPos, read, uid, type Note, type Review } from "./state";

export function Dialogs() {
  const { panel, close } = useApp();
  const dialog = useRef<HTMLDialogElement>(null);
  const [wide, expand] = useState(false);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  const drawer = ["lesson", "problem"].includes(panel.id);
  const screens: Record<string, ReactNode> = {
    lesson: <Lesson />,
    pickVideo: <VideoPicker />,
    problem: <Problem />,
    note: <NoteEditor />,
    newTopic: <TopicEditor />,
    newSubject: <NewSubject />,
    search: <Finder />,
    settings: <Settings />,
    connect: <Connect />,
    review: <NewReview />,
  };
  return (
    <dialog
      ref={dialog}
      aria-label={panel.t?.title || panel.id}
      className={drawer ? "drawer " + (wide ? "wide" : "") : "modal"}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onMouseDown={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div className="dialoginside">
        <div className="dialogbuttons">
          {drawer && (
            <button
              title="Toggle reading width"
              className="icon"
              onClick={() => expand(!wide)}
            >
              {wide ? <Minimize2 /> : <Maximize2 />}
            </button>
          )}
          <button className="icon" title="Close" onClick={close}>
            <X />
          </button>
        </div>
        {screens[panel.id]}
      </div>
    </dialog>
  );
}

function Lesson() {
  const { sub, s, show, panel, open, update, close } = useApp();
  const t = panel.t!,
    hasLab = !!algorithms[t.id] || sub.id === "sql";
  const [tab, pick] = useState(panel.tab || 0);
  const [index, setIndex] = useState(
    t.lessons[panel.lesson ?? -1] ? panel.lesson! : -1,
  );
  function scope(i: number) {
    setIndex(i);
    setExpanded(i < 0 ? 0 : i);
    update({ lastLesson: { ...s.lastLesson, [t.id]: i } });
  }
  const videos = s.clips.filter((c) => c.topic === t.id);
  const titles = [
    "Learn",
    hasLab ? "Visualize" : "",
    "Practice",
    "Notes",
    "Videos",
  ];
  const [selected, setExpanded] = useState(index < 0 ? 0 : index);
  const completed = t.lessons.filter(
    (_, n) => s.studied[journalKey(t, n)],
  ).length;
  function study(n: number) {
    const key = journalKey(t, n);
    update({ studied: { ...s.studied, [key]: !s.studied[key] } });
  }
  const focus = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (tab === 0 && selected > 0)
      focus.current?.scrollIntoView({ block: "nearest" });
  }, [tab]);

  const tabs = [0, 4, 3, 1, 2];
  const done = s.progress[t.id] === "done";
  const outgoing = sub.edges.filter((e) => e.from === t.id);
  return (
    <>
      <div className={"banner " + t.color}>
        <Art id={t.art || t.id} />
        <h1>{t.title}</h1>
        {t.custom && (
          <button onClick={() => show({ id: "newTopic", t })}>
            <PencilLine />
            Edit topic
          </button>
        )}
      </div>
      <div className="tabs">
        {tabs.map(
          (i) =>
            titles[i] &&
            (i !== 2 || t.problems.length > 0) && (
              <button
                key={i}
                className={tab === i ? "on" : ""}
                onClick={() => pick(i)}
              >
                {titles[i]}
              </button>
            ),
        )}
      </div>
      <div className="reader stack" key={tab}>
        {tab === 0 && (
          <>
            <SheetLink t={t} i={index} />
            <div className="lessonresources">
              <button
                onClick={() => {
                  scope(-1);
                  pick(4);
                }}
              >
                <YT />
                {videos.length
                  ? videos.length +
                    " saved video" +
                    (videos.length === 1 ? "" : "s")
                  : "Add YouTube link"}
              </button>
              <button
                onClick={() => {
                  scope(-1);
                  pick(3);
                }}
              >
                <NotebookPen />
                Topic notes
              </button>
            </div>
            {hasLab && (
              <button className="demo" onClick={() => pick(1)}>
                <span>
                  <Play size={18} fill="currentColor" />
                </span>
                {algorithms[t.id]?.name || "Open SQL playground"}
                <ArrowRight />
              </button>
            )}
            <div className="row between lessoncount">
              <h3>Lessons</h3>
              <small>
                {completed} of {t.lessons.length} studied
              </small>
            </div>
            {t.lessons.map(([title, text, example], i) => (
              <details
                key={i}
                open={selected === i}
                ref={selected === i ? focus : undefined}
              >
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    scope(i === selected ? -1 : i);
                    setExpanded(i === selected ? -1 : i);
                  }}
                >
                  <small>
                    {s.studied[journalKey(t, i)] ? (
                      <Check color="#158352" size={16} />
                    ) : (
                      String(i + 1).padStart(2, "0")
                    )}
                  </small>
                  {title}
                </summary>
                <div className="stack">
                  <p>{text}</p>
                  {example && <div className="example">{example}</div>}
                  <Recommendation
                    t={t}
                    i={i}
                    choose={(clip) => {
                      scope(clip.lesson);
                      show({ ...panel, clip: clip.id });
                      pick(4);
                    }}
                  />
                  <div className="row lessonlinks">
                    <button
                      className="learned"
                      aria-pressed={!!s.studied[journalKey(t, i)]}
                      onClick={() => study(i)}
                    >
                      <Check />
                      {s.studied[journalKey(t, i)] ? "Studied" : "Mark studied"}
                    </button>
                    <button
                      onClick={() => {
                        scope(i);
                        pick(4);
                      }}
                    >
                      <YT />
                      {videos.some((c) => c.lesson === i)
                        ? "Lesson videos"
                        : "Add video"}
                    </button>
                    <button
                      onClick={() => {
                        scope(i);
                        pick(3);
                      }}
                    >
                      <NotebookPen />
                      {s.journals[journalKey(t, i)]
                        ? "Read notes"
                        : "Write notes"}
                    </button>
                  </div>
                </div>
              </details>
            ))}
            {t.problems.length > 0 && (
              <button className="secondary" onClick={() => pick(2)}>
                Try a practice problem <ArrowRight />
              </button>
            )}
            {outgoing.length > 0 && (
              <>
                <h3>Up next</h3>
                {outgoing.map((e) => {
                  const next = sub.topics.find((v) => v.id === e.to)!;
                  return (
                    <button
                      key={e.id}
                      className="linkrow"
                      onClick={() => open(next)}
                    >
                      <div className={"thumb " + next.color}>
                        <Art id={next.art || next.id} />
                      </div>
                      <div>
                        <strong>{next.title}</strong>
                        <p>{e.label}</p>
                      </div>
                      <ArrowRight />
                    </button>
                  );
                })}
              </>
            )}
            {sub.edges
              .filter((e) => e.to === t.id)
              .map((e) => {
                const prev = sub.topics.find((v) => v.id === e.from)!;
                return (
                  <button
                    key={e.id}
                    className="quiet"
                    onClick={() => open(prev)}
                  >
                    ← {prev.title}
                  </button>
                );
              })}
          </>
        )}
        {tab === 1 && (sub.id === "sql" ? <SqlLab t={t} /> : <Lab t={t} />)}
        {tab === 2 && (
          <>
            <h3>Explain your approach aloud</h3>
            {t.problems.map((p, i) => (
              <ProblemRow key={i} t={t} i={i} />
            ))}
          </>
        )}
        {tab === 4 && <VideoPanel t={t} i={index} set={scope} />}
        {tab === 3 && (
          <>
            <NotesPanel t={t} i={index} set={scope} />
            <hr />
            <button
              className="secondary"
              onClick={() => show({ id: "note", t })}
            >
              <Plus />
              Pin a sticky note to the map
            </button>
            {s.notes
              .filter((n) => n.topic === t.id)
              .map((n) => (
                <NoteCard key={n.id} n={n} />
              ))}
          </>
        )}
      </div>
      <footer>
        <button className="secondary" onClick={() => show({ id: "note", t })}>
          <StickyNote />
          Sticky note
        </button>
        <button
          className={done ? "secondary" : "primary"}
          onClick={() => {
            update({
              progress: { ...s.progress, [t.id]: done ? "started" : "done" },
            });
            close();
          }}
        >
          <Check />
          {done ? "Undo completion" : "Mark complete"}
        </button>
      </footer>
    </>
  );
}
function ProblemRow({ t, i }: { t: Topic; i: number }) {
  const { s, show, update } = useApp();
  const a = t.id + i,
    attempt = s.attempts[a];
  return (
    <div className="problemrow">
      <button
        className="grow"
        onClick={() => show({ id: "problem", t, problem: i })}
      >
        <div className={"thumb " + t.color}>
          <Art id={t.art || t.id} />
        </div>
        <div>
          <strong>{t.problems[i][0]}</strong>
          <small>
            {t.title} · {attempt?.result || "Unattempted"}
          </small>
        </div>
      </button>
      <button
        className="icon"
        title="Bookmark problem"
        onClick={() =>
          update({
            attempts: {
              ...s.attempts,
              [a]: { ...attempt, star: !attempt?.star },
            },
          })
        }
      >
        <Bookmark
          fill={attempt?.star ? "#7552e8" : "none"}
          color={attempt?.star ? "#7552e8" : "currentColor"}
        />
      </button>
    </div>
  );
}
function Problem() {
  const { s, sub, panel, update, open, show } = useApp();
  const t = panel.t!,
    i = panel.problem!,
    a = t.id + i,
    attempt = s.attempts[a] || {};
  const [title, question, hint, answer] = t.problems[i];
  const patch = (part: typeof attempt) =>
    update({ attempts: { ...s.attempts, [a]: { ...attempt, ...part } } });
  const [reveal, toggle] = useState(false);
  return (
    <>
      <div className={"banner " + t.color}>
        <Art id={t.art || t.id} />
        <h1>{title}</h1>
        <button onClick={() => open(t)}>
          <BookOpen />
          {t.title}
        </button>
      </div>
      <div className="reader stack">
        <h3>{question}</h3>
        <label>
          Your scratchpad
          <textarea
            placeholder="Write your solution or talk through the steps…"
            rows={6}
            value={attempt.answer || ""}
            onChange={(e) => patch({ answer: e.target.value })}
          />
        </label>
        <small>Draft saved in this browser</small>
        <details>
          <summary>Show a hint</summary>
          <p>{hint}</p>
        </details>
        <button className="secondary" onClick={() => toggle(!reveal)}>
          {reveal ? "Hide solution" : "Reveal solution"}
        </button>
        {reveal && <div className="example">{answer}</div>}
        <h3>How did you do?</h3>
        <div className="row wraprow">
          {["Solved", "Needed help", "Retry"].map((v) => (
            <button
              className={attempt.result === v ? "primary" : "secondary"}
              onClick={() => patch({ result: v })}
              key={v}
            >
              {v}
            </button>
          ))}
        </div>
        {attempt.result && (
          <small>Self-assessment saved · {attempt.result}</small>
        )}
        <button
          className="secondary"
          onClick={() => show({ id: "review", t, problem: i })}
        >
          <Clock />
          Make a review card
        </button>
        {(algorithms[t.id] || sub.id === "sql") && (
          <details>
            <summary>Try an example</summary>
            {sub.id === "sql" ? <SqlLab t={t} /> : <Lab t={t} />}
          </details>
        )}
      </div>
    </>
  );
}

function Swatches({
  color,
  set,
}: {
  color: string;
  set: (color: string) => void;
}) {
  return (
    <div className="row">
      {colors.map((c) => (
        <button
          key={c}
          type="button"
          title={c}
          className={"swatch " + c}
          onClick={() => set(c)}
        >
          {color === c && <Check />}
        </button>
      ))}
    </div>
  );
}
function NoteEditor() {
  const { panel, s, sub, edit, close, show, center } = useApp();
  const [preview, setPreview] = useState(false);
  const [sample, setSample] = useState("yellow");
  const [initial] = useState<Note>(() => {
    const topic = panel.t;
    let pos = panel.pos || {
      x: topic ? topic.x + 295 : 292,
      y: topic ? topic.y : 8,
    };
    while (
      !panel.pos &&
      [...sub.topics, ...s.notes.filter((n) => n.subject === sub.id)].some(
        (p) => Math.abs(p.x - pos.x) < 252 && Math.abs(p.y - pos.y) < 155,
      )
    )
      pos = { x: pos.x + 278, y: pos.y };
    return (
      panel.n || {
        ...pos,
        id: uid(),
        title: "",
        text: "",
        topic: topic?.id || "",
        subject: sub.id,
        color: "yellow",
      }
    );
  });
  const current = s.notes.find((n) => n.id === initial.id),
    n = current || initial;
  function patch(diff: Partial<Note>) {
    const next = { ...n, ...diff };
    if (current)
      edit({ notes: s.notes.map((v) => (v.id === n.id ? next : v)) });
    else edit({ notes: [...s.notes, { ...next, color: sample }] });
  }
  return (
    <div className="stack">
      <h2>{panel.n ? "Edit note" : "Add note"}</h2>
      <Swatches
        color={current?.color || sample}
        set={(color) => (current ? patch({ color }) : setSample(color))}
      />
      <div className={"notepad " + (current?.color || sample)}>
        <input
          placeholder="Note title"
          aria-label="Note title"
          value={n.title}
          maxLength={70}
          onChange={(e) => patch({ title: e.target.value })}
        />
        {preview ? (
          <div className="markdown">
            <Markdown skipHtml components={{ img: () => null }}>
              {n.text || "Your preview will appear here."}
            </Markdown>
          </div>
        ) : (
          <textarea
            placeholder="Write a note… Markdown is supported."
            aria-label="Note body"
            rows={7}
            value={n.text}
            onChange={(e) => patch({ text: e.target.value })}
          />
        )}
      </div>
      <div className="row between">
        <button className="quiet" onClick={() => setPreview(!preview)}>
          {preview ? "Edit text" : "Preview Markdown"}
        </button>
        <small>{current ? "Saved in this browser" : "Saves as you type"}</small>
      </div>
      <select
        aria-label="Linked topic"
        value={n.topic}
        onChange={(e) => patch({ topic: e.target.value })}
      >
        <option value="">No linked topic</option>
        {sub.topics.map((t) => (
          <option key={t.id} value={t.id}>
            {t.title}
          </option>
        ))}
      </select>
      <div className="row between wraprow">
        {current && (
          <>
            <button
              className="icon"
              title="Delete note"
              onClick={() => {
                if (confirm("Delete this note?")) {
                  edit({ notes: s.notes.filter((v) => v.id !== n.id) });
                  close();
                }
              }}
            >
              <Trash2 />
            </button>
            <button
              className="icon"
              title="Show on map"
              onClick={() => center(n)}
            >
              <MapPin />
            </button>
            <button className="quiet" onClick={() => show({ id: "review", n })}>
              Make review card
            </button>
          </>
        )}
        <button
          className="primary"
          onClick={() => {
            if (!panel.n && current) center(n);
            else close();
          }}
        >
          Done
        </button>
      </div>
    </div>
  );
}

function TopicEditor() {
  const { panel, sub, m, s, edit, center, close } = useApp();
  const t = panel.t;
  const [title, setTitle] = useState(t?.title || ""),
    [text, setText] = useState(t?.lessons[0][1] || ""),
    [color, setColor] = useState(t?.color || "lilac");
  function remove() {
    if (
      t &&
      (s.clips.some((c) => c.topic === t.id) ||
        Object.entries(s.journals).some(
          ([k, v]) => k.startsWith(t.id + ":") && v.trim(),
        ))
    ) {
      alert(
        "This topic contains videos or notebook entries. Save a copy and remove those resources before deleting the topic.",
      );
      return;
    }
    if (
      !t ||
      !confirm(
        "Delete this topic and its connections? Pinned notes and review cards will be kept.",
      )
    )
      return;
    edit({
      maps: {
        ...s.maps,
        [sub.id]: {
          ...m,
          nodes: m.nodes.filter((v) => v.id !== t.id),
          edges: m.edges.filter((e) => e.from !== t.id && e.to !== t.id),
        },
      },
      notes: s.notes.map((n) => (n.topic === t.id ? { ...n, topic: "" } : n)),
    });
    close();
  }
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        const topic: Topic = {
          ...(t || nextPos(sub)),
          id: t?.id || uid(),
          title: title.trim(),
          color,
          lessons: [
            [
              "Study note",
              text || "Edit this topic to add an explanation.",
              "",
            ],
          ],
          problems: [],
          custom: true,
        };
        edit({
          maps: {
            ...s.maps,
            [sub.id]: {
              ...m,
              nodes: t
                ? m.nodes.map((v) => (v.id === t.id ? topic : v))
                : [...m.nodes, topic],
            },
          },
        });
        center(topic);
      }}
    >
      <h2>{t ? "Edit topic" : "New topic"}</h2>
      <label>
        Topic name
        <input
          required
          value={title}
          maxLength={50}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Sorting algorithms"
        />
      </label>
      <label>
        Study note
        <textarea
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What do you want to remember?"
        />
      </label>
      <Swatches color={color} set={setColor} />
      <button disabled={!title.trim()} className="primary">
        {t ? "Save changes" : "Add to map"}
      </button>
      {t && (
        <button type="button" onClick={remove}>
          Delete topic
        </button>
      )}
    </form>
  );
}
function NewSubject() {
  const { s, update, go, setList } = useApp();
  const [title, setTitle] = useState("");
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        const id = uid();
        update({
          custom: [
            ...s.custom,
            { title: title.trim(), id, topics: [], edges: [] },
          ],
          subject: id,
        });
        go(0);
        setList(false);
      }}
    >
      <h2>New subject</h2>
      <label>
        Subject name
        <input
          maxLength={45}
          placeholder="e.g. System design"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>
      <button disabled={!title.trim()} className="primary">
        Create study map
      </button>
    </form>
  );
}
function Connect() {
  const { sub, m, changeMap, close } = useApp();
  const [from, F] = useState(sub.topics[0].id),
    [to, T] = useState(sub.topics[1].id),
    [label, L] = useState(""),
    [related, R] = useState(false);
  const options = sub.topics.map((t) => (
    <option value={t.id} key={t.id}>
      {t.title}
    </option>
  ));
  const reason =
    from === to
      ? "Select different topics."
      : sub.edges.some((e) => e.from === from && e.to === to)
        ? "These topics are already connected."
        : !related && cyclic(sub.edges, from, to)
          ? "This would create a prerequisite cycle."
          : "";
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        if (reason) return;
        changeMap({
          edges: [
            ...m.edges,
            {
              id: uid(),
              from,
              to,
              related,
              label:
                label ||
                (related
                  ? "Explore a related idea."
                  : "Study this topic next."),
            },
          ],
        });
        close();
      }}
    >
      <h2>Connect topics</h2>
      <label>
        From
        <select value={from} onChange={(e) => F(e.target.value)}>
          {options}
        </select>
      </label>
      <label>
        To
        <select value={to} onChange={(e) => T(e.target.value)}>
          {options}
        </select>
      </label>
      <label>
        Arrow type
        <select value={+related} onChange={(e) => R(!!+e.target.value)}>
          <option value={0}>Solid · Study next</option>
          <option value={1}>Dashed · Related topic</option>
        </select>
      </label>
      <label>
        Why are they connected?
        <input value={label} onChange={(e) => L(e.target.value)} />
      </label>
      {reason && <p className="error">{reason}</p>}
      <button className="primary" disabled={!!reason}>
        <GitBranch />
        Connect
      </button>
    </form>
  );
}
function Settings() {
  const { s, update, close, changeMap, set, history, go } = useApp();
  const [error, E] = useState("");
  return (
    <div className="stack">
      <h2>Workspace settings</h2>
      <p>
        Progress, videos, notes and maps live in this browser. Download a backup
        before changing devices or clearing site data.
      </p>
      <button
        className="secondary"
        onClick={() => {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(
            new Blob([JSON.stringify(s)], { type: "application/json" }),
          );
          a.download = "prepmap-backup.json";
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }}
      >
        <Download />
        Export backup
      </button>
      <label>
        Restore a backup
        <input
          type="file"
          accept=".json"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            try {
              const data = read(await f.text());
              if (confirm("Replace all current study data with this backup?")) {
                set(data);
                history.undo = [];
                history.redo = [];
                go(0);
              }
            } catch {
              E("Invalid PrepMap backup. Your current data is unchanged.");
            }
          }}
        />
      </label>
      {error && <p className="error">{error}</p>}
      <hr />
      <p>
        Restore topic positions on the current map. Your notes and progress will
        stay in place.
      </p>
      <button
        className="secondary"
        onClick={() => {
          changeMap({ positions: {} });
          const views = { ...s.views };
          delete views[s.subject];
          update({ views });
          close();
        }}
      >
        Reset layout
      </button>
    </div>
  );
}
function NewReview() {
  const { panel, s, sub, go, update } = useApp();
  const problem = panel.t?.problems[panel.problem!];
  const [question, Q] = useState(
      panel.prompt || panel.n?.title || problem?.[1] || "",
    ),
    [answer, A] = useState(panel.answer || panel.n?.text || problem?.[3] || "");
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        const card = {
          id: uid(),
          subject: sub.id,
          topic: panel.n?.topic || panel.t?.id || "",
          question,
          answer,
          due: Date.now(),
        };
        update({ reviews: [...s.reviews, card] });
        go(2);
      }}
    >
      <h2>New review card</h2>
      <label>
        Question
        <textarea
          rows={3}
          value={question}
          onChange={(e) => Q(e.target.value)}
        />
      </label>
      <label>
        Answer
        <textarea rows={5} value={answer} onChange={(e) => A(e.target.value)} />
      </label>
      <button className="primary" disabled={!question.trim() || !answer.trim()}>
        Add to review
      </button>
    </form>
  );
}

function NoteCard({ n }: { n: Note }) {
  const { editNote, sub } = useApp();
  return (
    <button onClick={() => editNote(n)} className={"notetile " + n.color}>
      <strong>{n.title || "Untitled note"}</strong>
      <span>{n.text}</span>
      <small>
        {sub.topics.find((t) => t.id === n.topic)?.title || sub.title}
      </small>
    </button>
  );
}
function Practice() {
  const { s, sub } = useApp();
  const [topic, T] = useState(""),
    [status, S] = useState("");
  const items = sub.topics
    .filter((t) => !topic || topic === t.id)
    .flatMap((t) =>
      t.problems.map((p, i) => ({ t, i, a: s.attempts[t.id + i] })),
    )
    .filter(
      ({ a }) =>
        !status ||
        (status === "Bookmarked"
          ? a?.star
          : (a?.result || "Unattempted") === status),
    );
  return (
    <>
      <h1>Practice</h1>
      <div className="row filters">
        <select
          aria-label="Filter topic"
          value={topic}
          onChange={(e) => T(e.target.value)}
        >
          <option value="">All topics</option>
          {sub.topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter status"
          value={status}
          onChange={(e) => S(e.target.value)}
        >
          <option value="">All problems</option>
          {["Bookmarked", "Unattempted", "Solved", "Needed help", "Retry"].map(
            (v) => (
              <option key={v}>{v}</option>
            ),
          )}
        </select>
      </div>
      {items.length ? (
        items.map(({ t, i }) => <ProblemRow key={t.id + i} t={t} i={i} />)
      ) : (
        <p>No problems in this selection.</p>
      )}
    </>
  );
}
function ReviewPanel({ card }: { card: Review }) {
  const { s, sub, update, open, tick } = useApp();
  const [shown, reveal] = useState(false);
  const t = sub.topics.find((v) => v.id === card.topic);
  return (
    <div className="review stack">
      <div className="row between">
        {t ? (
          <button className="quiet" onClick={() => open(t)}>
            {t.title} <ArrowRight />
          </button>
        ) : (
          <small>{sub.title}</small>
        )}
        <button
          title="Delete card"
          className="icon"
          onClick={() => {
            if (confirm("Delete review card?"))
              update({ reviews: s.reviews.filter((r) => r.id !== card.id) });
          }}
        >
          <Trash2 />
        </button>
      </div>
      <h2>{card.question}</h2>
      {shown ? (
        <>
          <p>{card.answer}</p>
          <div className="ratings">
            {["Again", "Hard", "Good", "Easy"].map((v, i) => (
              <button
                key={v}
                className="secondary"
                onClick={() => {
                  const due = Date.now() + [10, 1440, 4320, 10080][i] * 60000;
                  update({
                    reviews: s.reviews.map((r) =>
                      card.id === r.id ? { ...card, due } : r,
                    ),
                  });
                  tick(Date.now());
                }}
              >
                {v}
                <small>{["10 min", "1 day", "3 days", "7 days"][i]}</small>
              </button>
            ))}
          </div>
        </>
      ) : (
        <button className="primary" onClick={() => reveal(true)}>
          Reveal answer
        </button>
      )}
    </div>
  );
}
export function Pages() {
  const { s, page, sub, due, action, open, editNote, go } = useApp();
  const [q, Q] = useState("");
  const notes = s.notes.filter(
    (n) =>
      n.subject === sub.id &&
      (n.title + " " + n.text).toLowerCase().includes(q.toLowerCase()),
  );
  const upcoming = s.reviews
    .filter((r) => r.subject === sub.id)
    .sort((a, b) => a.due - b.due);
  const resume = sub.topics.find((t) => t.id === s.last[sub.id]);
  return (
    <section className="page" key={page}>
      <div className="wrap">
        {page === 1 && <Practice />}
        {page === 4 && <Library />}
        {page === 2 && (
          <>
            <div className="row between">
              <h1>Review</h1>
              <button className="secondary" onClick={() => action("review")}>
                <Plus />
                New card
              </button>
            </div>
            {due.length ? (
              <>
                <p>{due.length} due now</p>
                <ReviewPanel key={due[0].id} card={due[0]} />
              </>
            ) : (
              <div className="blank stack">
                <Clock size={30} />
                <h2>
                  {upcoming.length ? "All caught up" : "Review what you learn"}
                </h2>
                <p>
                  {upcoming.length
                    ? "Next review on " +
                      new Date(upcoming[0].due).toLocaleString()
                    : "Make a card from a practice problem or a note to quiz yourself here."}
                </p>
                <button
                  className="primary"
                  onClick={() => (resume ? open(resume) : go(0))}
                >
                  {resume ? "Resume " + resume.title : "Back to study map"}
                </button>
              </div>
            )}
          </>
        )}
        {page === 3 && (
          <>
            <h1>My notes</h1>
            <input
              placeholder="Search your notes…"
              value={q}
              onChange={(e) => Q(e.target.value)}
            />
            <WrittenNotes q={q} />
            {notes.length ? (
              <div className="tiles">
                {notes.map((n) => (
                  <NoteCard key={n.id} n={n} />
                ))}
              </div>
            ) : (
              <div className="blank stack noteempty">
                <StickyNote size={34} />
                <h2>{q ? "No matching notes" : "Capture your first idea"}</h2>
                <p>
                  Pin a thought to the map or save a mistake as a review card.
                </p>
                <button className="secondary" onClick={() => editNote()}>
                  <Plus />
                  Add note
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
