import { useRef, useState, useEffect } from "react";
import {
  Plus,
  ChevronRight,
  NotebookPen,
  Pencil,
  Link2,
  ExternalLink,
  Play,
  Trash2,
  Clock,
  Download,
  CircleCheck,
  Circle,
  ArrowRight,
  Bookmark,
  Check,
  FileText,
} from "lucide-react";
import Markdown from "./Markdown";
import { Recommendation } from "./MasterSheets";
import { useApp } from "./main";
import { type Topic } from "./content";
import { type Clip, seconds, stamp, youtube } from "./youtube";
import { uid } from "./state";
import { Art } from "./Art";

export function YT() {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 22" width="25" height="20">
      <rect x="1" y="2" width="26" height="18" rx="5" fill="#e93b46" />
      <path d="m11.6 7 7 4-7 4Z" fill="white" />
    </svg>
  );
}
export const journalKey = (t: Topic, i: number) => t.id + ":" + i;
export const section = (t: Topic, i: number) => t.lessons[i]?.[0] || t.title;
type Scope = { t: Topic; i: number; set: (i: number) => void };
function SelectLesson({ t, i, set }: Scope) {
  return (
    <select
      aria-label="Choose a lesson"
      value={i}
      onChange={(e) => set(Number(e.target.value))}
    >
      <option value={-1}>Whole topic · {t.title}</option>
      {t.lessons.map(([title], n) => (
        <option key={n} value={n}>
          {title}
        </option>
      ))}
    </select>
  );
}
export function saveText(name: string, content: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([content], { type: "text/markdown;charset=utf-8" }),
  );
  a.download = name.replace(/[^\p{L}\p{N}\- ]/gu, "") + ".md";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function Notebook({
  t,
  i,
  active,
  jump,
}: {
  t: Topic;
  i: number;
  active?: Clip;
  jump?: (at: number) => void;
}) {
  const { s, update, show, warning } = useApp();
  const key = journalKey(t, i),
    text = s.journals[key] || "";
  const [preview, P] = useState(false);
  function save(value: string) {
    const journals = { ...s.journals };
    if (!value) delete journals[key];
    else journals[key] = value;
    update({ journals });
  }
  const templates: Record<string, string> = {
    "Key idea":
      "## Key idea\n\n\n## Worked example\n\n\n## Explain it in 30 seconds\n\n",
    Algorithm:
      "## Approach\n\n\n## Time and space\n\n\n## Edge cases\n\n\n```python\n\n```\n",
    "Mistake log":
      "## What went wrong\n\n\n## Failing input\n\n\n## Fix and retest\n\n",
    "Video notes":
      "## Takeaways\n\n- \n\n## Timestamps\n\n- 0:00 — \n\n## Questions\n\n",
  };
  const times = [
    ...new Set(text.match(/\b(?:\d{1,2}:)?\d{1,3}:[0-5]\d\b/g) || []),
  ];
  return (
    <div className="journal stack">
      <div className="row between">
        <h3>
          <NotebookPen size={18} /> My notebook
        </h3>
        <button className="quiet" onClick={() => P(!preview)}>
          {preview ? "Edit notes" : "Preview"}
        </button>
      </div>
      {preview ? (
        <div className="markdown mdpreview">
          <Markdown
            skipHtml
            components={{
              img: () => null,
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noreferrer">
                  {children}
                </a>
              ),
            }}
          >
            {text || "Type something to preview your notes."}
          </Markdown>
        </div>
      ) : (
        <>
          <textarea
            className="ruled"
            aria-label="Typed lesson notes"
            rows={8}
            value={text}
            onChange={(e) => save(e.target.value)}
            placeholder={
              "What clicked for you? Write your own explanation, paste code or record a mistake…"
            }
          />
          <div className="row between">
            <select
              aria-label="Insert note template"
              value=""
              className="insert"
              onChange={(e) =>
                save((text ? text + "\n\n" : "") + templates[e.target.value])
              }
            >
              <option value="" disabled>
                + Insert template
              </option>
              {Object.keys(templates).map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
            <small>
              {warning
                ? "Save failed"
                : text
                  ? "Saved on this device"
                  : "Autosaves as you type"}
            </small>
          </div>
        </>
      )}
      {active && youtube(active.url)?.id && jump && (
        <div className="jump row wraprow">
          {times.length ? (
            times.map((time) => (
              <button key={time} onClick={() => jump(seconds(time))}>
                <Clock />
                {time}
              </button>
            ))
          ) : (
            <small>
              Type a time like 3:25 to jump back to that point in this video.
            </small>
          )}
        </div>
      )}
      {text.trim() && (
        <div className="row between">
          <button
            className="quiet"
            onClick={() =>
              show({
                id: "review",
                t,
                prompt: "What do you remember about " + section(t, i) + "?",
                answer: text,
              })
            }
          >
            <Bookmark size={15} />
            Make review card
          </button>
          <button
            title="Download Markdown"
            className="icon"
            onClick={() =>
              saveText(
                section(t, i),
                "# " +
                  section(t, i) +
                  "\n\n" +
                  text +
                  "\n\n" +
                  s.clips
                    .filter((c) => c.topic === t.id && c.lesson === i)
                    .map((c) => "- [" + c.title + "](" + c.url + ")")
                    .join("\n"),
              )
            }
          >
            <Download />
          </button>
        </div>
      )}
    </div>
  );
}

export function NotesPanel(scope: Scope) {
  const { t, i, set } = scope,
    { s } = useApp();
  const written = [-1, ...t.lessons.map((_, index) => index)].filter((n) =>
    s.journals[journalKey(t, n)]?.trim(),
  );
  return (
    <>
      <SelectLesson {...scope} />
      <Notebook key={i} t={t} i={i} />
      {written.some((n) => n !== i) && (
        <>
          <h3>Other notes in this topic</h3>
          {written
            .filter((n) => n !== i)
            .map((n) => (
              <button
                key={n}
                className="linkrow sublink"
                onClick={() => set(n)}
              >
                <FileText />
                {section(t, n)}
                <ChevronRight />
              </button>
            ))}
        </>
      )}
    </>
  );
}

function ClipForm({
  t,
  i,
  set,
  existing,
  finish,
}: { existing?: Clip; finish: (v?: Clip) => void } & Scope) {
  const { sub, s, update } = useApp();
  const [title, name] = useState(existing?.title || ""),
    [url, U] = useState(existing?.url || ""),
    [error, E] = useState("");
  function add(e: React.FormEvent) {
    e.preventDefault();
    const parsed = youtube(url);
    if (!parsed) {
      E("Paste a valid YouTube video or playlist link.");
      return;
    }
    const canonical = parsed.href();
    if (
      s.clips.some(
        (v) =>
          v.topic === t.id &&
          v.lesson === i &&
          v.url === canonical &&
          v.id !== existing?.id,
      )
    ) {
      E("This link is already saved to this lesson.");
      return;
    }
    const next: Clip = {
      id: existing?.id || uid(),
      topic: t.id,
      subject: sub.id,
      lesson: i,
      title: title.trim() || section(t, i),
      url: canonical,
      watched: existing?.url === canonical && existing.watched,
    };
    update({
      clips: existing
        ? s.clips.map((v) => (v.id === next.id ? next : v))
        : [next, ...s.clips],
    });
    finish(next);
  }
  return (
    <form className="clipform stack" onSubmit={add}>
      <h3>
        <YT />
        {existing ? "Edit YouTube link" : "Add YouTube link"}
      </h3>
      <label>
        YouTube URL
        <input
          placeholder="Paste a video or playlist link"
          required
          value={url}
          onChange={(e) => {
            U(e.target.value);
            E("");
          }}
        />
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <label>
        Title (optional)
        <input
          placeholder={section(t, i)}
          maxLength={110}
          value={title}
          onChange={(e) => name(e.target.value)}
        />
      </label>
      <label>
        Save to
        <SelectLesson t={t} i={i} set={set} />
      </label>
      <div className="row">
        <button className="primary">
          <Link2 />
          {existing ? "Save changes" : "Save link"}
        </button>
        <button className="secondary" type="button" onClick={() => finish()}>
          Cancel
        </button>
      </div>
    </form>
  );
}
function Watched({ v }: { v: Clip }) {
  const { s, update } = useApp();
  return (
    <button
      title={v.watched ? "Mark unwatched" : "Mark watched"}
      className={"icon watched " + (v.watched ? "yes" : "")}
      onClick={() =>
        update({
          clips: s.clips.map((c) =>
            c.id === v.id ? { ...c, watched: !c.watched } : c,
          ),
        })
      }
    >
      {v.watched ? <CircleCheck /> : <Circle />}
    </button>
  );
}
export function VideoPanel({ t, i, set }: Scope) {
  const { s, sub, panel, update, show } = useApp();
  const videos = s.clips.filter((c) => c.topic === t.id);
  const [selected, pick] = useState(
    panel.clip ||
      videos.find((c) => c.lesson === i && !c.watched)?.id ||
      videos.find((c) => c.lesson === i)?.id ||
      (i === -1 ? videos[0]?.id : "") ||
      "",
  );
  const active = videos.find((c) => c.id === selected);
  const parsed = active && youtube(active.url);
  const [form, F] = useState<Clip | "new" | undefined>(
    panel.clip === "new" || !videos.length || (i >= 0 && !active)
      ? "new"
      : undefined,
  );
  const [watch, W] = useState<number>();
  const player = useRef<HTMLDivElement>(null);
  function choose(clip?: Clip) {
    show({ ...panel, clip: clip?.id });
    pick(clip?.id || "");
    if (clip) set(clip.lesson);
    W(undefined);
    F(undefined);
    player.current?.closest(".reader")?.scrollTo(0, 0);
  }
  function jump(at: number) {
    W(at);
    requestAnimationFrame(() =>
      player.current?.scrollIntoView({ block: "nearest" }),
    );
  }
  useEffect(() => {
    if (active && active.lesson !== i && !form) set(active.lesson);
  }, [selected, form]);
  const name = section(t, i);
  const search =
    "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(
      [
        sub.id === "dsa" ? "DSA" : sub.title,
        t.title,
        i < 0 ? "" : name,
        "interview",
      ].join(" "),
    );
  return (
    <div className="stack videopanel">
      <div ref={player} className="row between">
        <h3>
          {videos.length
            ? `${videos.filter((c) => c.watched).length} of ${videos.length} watched`
            : "Your videos"}
        </h3>
        {!form && (
          <button
            className="quiet"
            onClick={() => {
              F("new");
              W(undefined);
            }}
          >
            <Plus />
            Add link
          </button>
        )}
        <a className="ytsearch" href={search} target="_blank" rel="noreferrer">
          Search YouTube <ExternalLink size={14} />
        </a>
      </div>
      {form === "new" && <Recommendation t={t} i={i} choose={choose} />}
      {form ? (
        <ClipForm
          existing={form === "new" ? undefined : form}
          t={t}
          i={i}
          set={set}
          finish={(v) => {
            if (v) choose(v);
            else {
              if (active) set(active.lesson);
              F(undefined);
            }
          }}
        />
      ) : (
        <>
          {active && parsed ? (
            <div className="stack activeclip">
              {watch === undefined ? (
                <button
                  className="previewclip"
                  onClick={() => jump(parsed.start)}
                >
                  <span className="playtile">
                    <Play fill="currentColor" size={24} />
                  </span>
                  <strong>{active.title}</strong>
                  <small>
                    {parsed.id ? "Load YouTube video" : "Load YouTube playlist"}
                    {parsed.start ? " · " + stamp(parsed.start) : ""}
                  </small>
                </button>
              ) : (
                <iframe
                  title={active.title}
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  src={parsed.embed(watch)}
                />
              )}
              <div className="row between">
                <a
                  href={parsed.href(watch)}
                  target="_blank"
                  rel="noreferrer"
                  className="ytsearch"
                >
                  Open on YouTube <ExternalLink size={15} />
                </a>
                <div className="row">
                  <button
                    className="icon"
                    title="Edit link"
                    onClick={() => {
                      F(active);
                      W(undefined);
                    }}
                  >
                    <Pencil />
                  </button>
                  <button
                    title="Delete link"
                    className="icon"
                    onClick={() => {
                      if (
                        confirm(
                          "Delete this link? Typed notes will stay in this lesson.",
                        )
                      ) {
                        update({
                          clips: s.clips.filter((c) => c.id !== active.id),
                        });
                        choose(videos.find((c) => c.id !== active.id));
                      }
                    }}
                  >
                    <Trash2 />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button className="secondary" onClick={() => F("new")}>
              <YT />
              Add YouTube link
            </button>
          )}
          {videos.length > 0 && (
            <div className="playlist">
              {videos.map((c) => (
                <div
                  key={c.id}
                  className={"cliprow " + (selected === c.id ? "current" : "")}
                >
                  <button className="grow" onClick={() => choose(c)}>
                    <YT />
                    <div>
                      <strong>{c.title}</strong>
                      <small>
                        {section(t, c.lesson)}
                        {c.watched ? " · Watched" : ""}
                      </small>
                    </div>
                  </button>
                  <Watched v={c} />
                </div>
              ))}
            </div>
          )}
          <Notebook t={t} i={i} active={active} key={i} jump={jump} />
        </>
      )}
    </div>
  );
}

export function Library() {
  const { s, subjects, open, action, viewSheet } = useApp();
  const [q, Q] = useState(""),
    [filter, setFilter] = useState(""),
    [watch, setWatch] = useState("");
  const rows = s.clips.flatMap((c) => {
    const subject = subjects.find((x) => x.id === c.subject),
      t = subject?.topics.find((v) => v.id === c.topic);
    if (
      (filter && filter !== c.subject) ||
      (watch && c.watched !== (watch === "watched"))
    )
      return [];
    if (
      !(
        c.title +
        " " +
        t?.title +
        " " +
        subject?.title +
        " " +
        (t ? section(t, c.lesson) : "")
      )
        .toLowerCase()
        .includes(q.toLowerCase().trim())
    )
      return [];
    return [{ c, t, subject }];
  });
  return (
    <>
      <div className="row between">
        <h1>Video library</h1>
        <button className="secondary" onClick={() => action("pickVideo")}>
          <Plus />
          Add link
        </button>
      </div>
      <button className="sheet-intro" onClick={() => viewSheet()}>
        <YT />
        Browse recommended DSA videos <ArrowRight />
      </button>
      <div className="row libfilters">
        <input
          aria-label="Search videos"
          value={q}
          onChange={(e) => Q(e.target.value)}
          placeholder="Search videos…"
        />
        <select
          aria-label="Video subject"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All subjects</option>
          {subjects.map((m) => (
            <option key={m.id} value={m.id}>
              {m.title}
            </option>
          ))}
        </select>
        <select
          aria-label="Watched status"
          value={watch}
          onChange={(e) => setWatch(e.target.value)}
        >
          <option value="">All videos</option>
          <option value="new">Unwatched</option>
          <option value="watched">Watched</option>
        </select>
      </div>
      {rows.length ? (
        rows.map(({ c, t, subject }) => (
          <div className="problemrow videoitem" key={c.id}>
            {t ? (
              <button
                className="grow"
                onClick={() => open(t, 4, c.lesson, c.id)}
              >
                <div className={"thumb " + t.color}>
                  <Art id={t.art || t.id} />
                </div>
                <div>
                  <strong>{c.title}</strong>
                  <small>
                    {subject?.title} · {t.title}
                    {c.lesson >= 0 ? " / " + section(t, c.lesson) : ""}
                    {c.watched ? " · Watched" : ""}
                  </small>
                </div>
              </button>
            ) : (
              <span>{c.title} · Removed topic</span>
            )}
            <a
              className="direct"
              title="Open on YouTube"
              href={youtube(c.url)!.href()}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={17} />
            </a>
            <Watched v={c} />
          </div>
        ))
      ) : (
        <div className="blank stack">
          <YT />
          <h2>
            {s.clips.length ? "No matching videos" : "Build your own playlist"}
          </h2>
          <p>
            {s.clips.length
              ? "Change the filters to see more videos."
              : "Choose a topic, paste a YouTube link and write notes as you watch."}
          </p>
          {!s.clips.length && (
            <button className="primary" onClick={() => action("pickVideo")}>
              Choose a topic
              <ArrowRight />
            </button>
          )}
        </div>
      )}
    </>
  );
}
export function VideoPicker() {
  const { subjects, s, open } = useApp();
  const [subId, S] = useState(s.subject);
  const current = subjects.find((v) => v.id === subId)!;
  const [topic, T] = useState(s.last[subId] || current.topics[0]?.id);
  const t = current.topics.find((v) => v.id === topic) || current.topics[0];
  return (
    <div className="stack">
      <h2>Choose a topic</h2>
      <label>
        Subject
        <select
          aria-label="Subject"
          value={subId}
          onChange={(e) => {
            S(e.target.value);
            T("");
          }}
        >
          {subjects.map((m) => (
            <option value={m.id} key={m.id}>
              {m.title}
            </option>
          ))}
        </select>
      </label>
      {t ? (
        <>
          <label>
            Topic
            <select
              aria-label="Topic"
              value={t.id}
              onChange={(e) => T(e.target.value)}
            >
              {current.topics.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.title}
                </option>
              ))}
            </select>
          </label>
          <button className="primary" onClick={() => open(t, 4, -1, "new")}>
            Add YouTube link
            <ArrowRight />
          </button>
        </>
      ) : (
        <p>Create a topic on this map first.</p>
      )}
    </div>
  );
}

export function WrittenNotes({ q }: { q: string }) {
  const { s, sub, open } = useApp();
  const rows = sub.topics
    .flatMap((t) =>
      [-1, ...t.lessons.map((_, i) => i)].map((i) => ({
        t,
        i,
        text: s.journals[journalKey(t, i)],
      })),
    )
    .filter(
      ({ t, i, text }) =>
        text?.trim() &&
        (t.title + " " + section(t, i) + " " + text)
          .toLowerCase()
          .includes(q.toLowerCase()),
    );
  if (!rows.length) return null;
  return (
    <div className="tiles journaltiles">
      {rows.map(({ t, i, text }) => (
        <button
          key={journalKey(t, i)}
          className={"notetile " + t.color}
          onClick={() => open(t, 3, i)}
        >
          <strong>{section(t, i)}</strong>
          <span>{text}</span>
          <small>{t.title} · Notebook</small>
        </button>
      ))}
    </div>
  );
}

export function Finder() {
  const { s, sub, subjects, open, subject, editNote } = useApp();
  const [search, type] = useState("");
  const lower = (v: string) => v.toLowerCase().replaceAll("’", "'").trim();
  const needle = lower(search);
  const results: React.ReactNode[] = [];
  function match(v: string) {
    return lower(v).includes(needle);
  }
  for (const sectionSubject of [
    sub,
    ...subjects.filter((ss) => ss.id !== sub.id),
  ]) {
    if (!needle && sectionSubject !== sub) continue;
    for (const t of sectionSubject.topics) {
      const exact =
        match(t.title) ||
        match(sectionSubject.title) ||
        match(sectionSubject.id + " " + t.title);
      const index = t.lessons.findIndex(
        (l) => match(l[0]) || match(sectionSubject.id + " " + l[0]),
      );
      const body = t.lessons.findIndex((l) => match(l.join(" ")));
      const i = exact ? -1 : index < 0 ? body : index;
      const written = [-1, ...t.lessons.map((_, n) => n)].find(
        (n) => needle && match(s.journals[journalKey(t, n)] || ""),
      );
      if (written !== undefined)
        results.push(
          <button
            key={t.id + "journal"}
            className="linkrow"
            onClick={() => open(t, 3, written)}
          >
            <NotebookPen />
            Notes · {section(t, written)}
          </button>,
        );
      if (exact || i >= 0)
        results.push(
          <button key={t.id} className="linkrow" onClick={() => open(t, 0, i)}>
            <div className={"thumb " + t.color}>
              <Art id={t.art || t.id} />
            </div>
            <div>
              {section(t, i)}
              <small className="locator">
                {sectionSubject.title}
                {i >= 0 ? " · " + t.title : ""}
              </small>
            </div>
          </button>,
        );
    }
  }
  if (needle) {
    for (const n of s.notes.filter((n) => match(n.title + " " + n.text)))
      results.unshift(
        <button
          key={n.id}
          className="linkrow"
          onClick={() => {
            subject(n.subject);
            editNote(n);
          }}
        >
          <NotebookPen />
          {n.title || n.text.slice(0, 30)}
        </button>,
      );
    for (const v of s.clips.filter((c) => match(c.title))) {
      const t = subjects
        .find((m) => m.id === v.subject)
        ?.topics.find((t) => t.id === v.topic);
      if (t)
        results.unshift(
          <button
            key={v.id}
            className="linkrow"
            onClick={() => open(t, 4, v.lesson, v.id)}
          >
            <YT />
            {v.title}
          </button>,
        );
    }
  }
  return (
    <div className="stack searchresults">
      <h2>Search all subjects</h2>
      <input
        autoFocus
        placeholder="Try Dijkstra, SQL joins or a note…"
        value={search}
        onChange={(e) => type(e.target.value)}
      />
      {!results.length ? <p>No matches. Try a shorter topic name.</p> : results}
    </div>
  );
}
