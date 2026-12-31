import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  ChevronDown,
  CircleCheck,
  CodeXml,
  Download,
  ExternalLink,
  FileText,
  Layers,
  LibraryBig,
  GraduationCap,
  ListVideo,
  NotebookPen,
  Search,
  Lightbulb,
  Timer,
  Database,
  PencilLine,
} from "lucide-react";
import { useApp } from "./main";
import { uid } from "./state";
import { type VideoChoice, type Course } from "./instructors";
import { YT, saveText } from "./Study";
import { type Topic } from "./content";
import { type Clip, youtube } from "./youtube";
import {
  sheets,
  keyOf,
  type Entry,
  type Section,
  recommended,
  byLesson,
  dpNotes,
  practiceUrl,
  sheetMarkdown,
  videoUrl,
  videosFor,
  coursesFor,
} from "./sheets";

type Target = Pick<Entry, "topic" | "lesson">;
function savedClip(clips: Clip[], r: Target, video: VideoChoice) {
  return clips.find((c) => {
    if (c.topic !== r.topic || c.lesson !== r.lesson) return false;
    const link = youtube(c.url);
    if (!link) return false;
    if (video.playlist) return !link.id && link.list === video.playlist;
    return (
      link.id === video.video && (!video.start || video.start === link.start)
    );
  });
}
const shortName = (v: VideoChoice) => v.creator.split(" · ")[0];
function SaveVideo({
  r,
  video,
  choose,
  compact,
}: {
  r: Target;
  video: VideoChoice;
  choose?: (c: Clip) => void;
  compact?: boolean;
}) {
  const { s, update, open, subjects } = useApp();
  const saved = savedClip(s.clips, r, video);
  function save() {
    if (saved) {
      if (choose) choose(saved);
      else
        open(
          subjects
            .find((x) => x.id === "dsa")!
            .topics.find((t) => t.id === r.topic)!,
          4,
          r.lesson,
          saved.id,
        );
      return;
    }
    const clip: Clip = {
      topic: r.topic,
      lesson: r.lesson,
      subject: "dsa",
      id: uid(),
      url: videoUrl(video),
      title: video.label + " · " + video.creator,
      watched: false,
    };
    update({ clips: [clip, ...s.clips] });
    choose?.(clip);
  }
  const label = saved ? "Open saved video" : "Save to Videos";
  return (
    <button
      className={"sheet-save " + (saved ? "is-saved" : "")}
      type="button"
      onClick={save}
      title={label}
      aria-label={[label, video.creator, video.label].join(" · ")}
    >
      {saved ? <BookmarkCheck /> : <Bookmark />}
      {!compact && (saved ? "Saved" : "Save")}
    </button>
  );
}

function VideoLink({
  video,
  r,
  choose,
}: {
  video: VideoChoice;
  r: Target;
  choose?: (c: Clip) => void;
}) {
  return (
    <div className="suggested">
      <a href={videoUrl(video)} target="_blank" rel="noreferrer">
        <YT />
        <span>
          {video.creator}
          <small>{video.label}</small>
        </span>
      </a>
      <SaveVideo r={r} video={video} choose={choose} compact={!choose} />
    </div>
  );
}

function CourseShelf({ courses }: { courses: Course[] }) {
  return (
    <div className="teacher-shelf">
      <h3>
        <ListVideo /> Full courses
      </h3>
      <div>
        {courses.map((c) => (
          <VideoLink
            key={videoUrl(c)}
            video={c}
            r={{ topic: c.topic, lesson: -1 }}
          />
        ))}
      </div>
    </div>
  );
}

export function SheetLink({ t, i }: { t: Topic; i: number }) {
  const { viewSheet } = useApp();
  if (!byLesson.has(t.id + ":0")) return null;
  return (
    <button className="sheet-intro" onClick={() => viewSheet(t.id, i)}>
      <LibraryBig />{" "}
      {dpNotes.has(t.id + ":0")
        ? "DP master sheet · " + dpNotes.size + " lessons"
        : "Open DSA master sheet"}{" "}
      <ArrowRight />
    </button>
  );
}
export function Recommendation({
  t,
  i,
  choose,
}: {
  t: Topic;
  i: number;
  choose?: (c: Clip) => void;
}) {
  const r = recommended(t.id, i);
  if (!r?.video) return null;
  const [main, ...others] = videosFor(r);
  return (
    <div className="teacher-list">
      <VideoLink video={main} r={r} choose={choose} />
      {others.length > 0 && (
        <MoreVideos key={keyOf(r)} r={r} choices={others} choose={choose} />
      )}
    </div>
  );
}

function MoreVideos({
  r,
  choices,
  choose,
}: {
  r: Target;
  choices: VideoChoice[];
  choose?: (c: Clip) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <button
        className="other-teachers"
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        <GraduationCap />
        {expanded
          ? "Hide extra videos"
          : "More explanations (" + choices.length + ")"}{" "}
        <ChevronDown />
      </button>
      {expanded &&
        choices.map((v) => (
          <VideoLink key={videoUrl(v)} video={v} r={r} choose={choose} />
        ))}
    </>
  );
}
function Paper({ dp }: { dp: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="sheet-paper"
      viewBox="0 0 254 126"
      fill="none"
      stroke="#131d37"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M24 53l10 5M28 44l8 8M39 41l3 9M225 87l8 4m-9-11 11-1" />
      <path fill="#b6a1ff" d="M85 34 204 11l16 79-120 23z" />
      <g transform="rotate(5 124 68)">
        <rect x="52" y="25" width="140" height="84" rx="5" fill="#172139" />
        <rect x="50" y="21" width="140" height="84" rx="5" fill="#fffdf5" />
        <path
          d="M51 40h138M51 56h138M51 72h138M51 88h138"
          stroke="#c2d1ed"
          strokeWidth="1.2"
        />
        <path
          d="M94 10h49l-3 4 3 4-3 4 3 6H93l3-5-3-4 4-5z"
          fill="#ffce53"
          strokeWidth="1.6"
          transform="rotate(-8 118 19)"
        />
        <text
          x="120"
          y="52"
          textAnchor="middle"
          fill="#111d3b"
          stroke="none"
          fontFamily="Caveat, cursive"
          fontSize="17"
          fontWeight="600"
          textLength="123"
          lengthAdjust="spacingAndGlyphs"
        >
          {dp ? "F(n) = F(n−1) + F(n−2)" : "left + right = target"}
        </text>
        {Array.from(dp ? "112358" : "124579").map((v, i) => (
          <g key={i} transform={"translate(" + (62 + i * 19.3) + " 65)"}>
            <rect
              width="19"
              height="20"
              rx="2"
              strokeWidth="1.7"
              fill={i === 5 ? "#76e4c2" : i > 2 ? "#ffd360" : "#fff"}
            />
            <text
              x="9.5"
              y="15"
              textAnchor="middle"
              fill="#111d3b"
              stroke="none"
              fontFamily="DM Sans Variable"
              fontWeight="800"
              fontSize="14"
            >
              {v}
            </text>
          </g>
        ))}
        <path
          d="M126 90q14 19 39 0m-8 1 9-1-3 7"
          stroke="#6d48e2"
          strokeWidth="2"
        />
      </g>
      <path
        fill="#ffce53"
        d="M215 25q0 14 13 15-13 2-13 15-3-13-14-15 13-1 14-15Z"
      />
      <path fill="#ffc0cf" d="M41 81q1 10 9 11-8 2-9 11-2-9-10-11 8-1 10-11Z" />
      <path d="M192 105q20 15 37-3m-8 0 9-1-1 8" />
    </svg>
  );
}
const pad = (n: number) => String(n).padStart(2, "0");
function LessonRow({
  r,
  choices,
  expanded,
  toggle,
}: {
  r: Entry;
  choices: VideoChoice[];
  expanded: boolean;
  toggle: () => void;
}) {
  const { s, update, open, sub, show } = useApp();
  const [main, ...others] = choices;
  const key = keyOf(r);
  const done = !!s.studied[key];
  const t = sub.topics.find((t) => t.id === r.topic)!;
  function mark() {
    update({ studied: { ...s.studied, [key]: !done } });
  }
  return (
    <article className={"sheet-row" + (expanded ? " expanded" : "")}>
      <div className="sheet-row-title">
        <button
          className={"sheet-tick" + (done ? " done" : "")}
          onClick={mark}
          title={done ? "Mark to study" : "Mark studied"}
          aria-pressed={done}
          aria-label={"Studied · " + r.title}
        >
          <Check />
        </button>
        <button
          aria-expanded={expanded}
          className="sheet-expand"
          onClick={toggle}
        >
          {r.title}
        </button>
        <a
          className="sheet-video"
          href={videoUrl(main)}
          target="_blank"
          rel="noreferrer"
          title={"Watch " + main.creator + " · " + main.label}
          aria-label={
            "Watch " + main.label + " with " + main.creator + " on YouTube"
          }
        >
          <YT />
          <span>{shortName(main)}</span>
        </a>
        <SaveVideo r={r} video={main} compact />
        <button
          className="sheet-chevron"
          aria-label={"Notes · " + r.title}
          aria-expanded={expanded}
          onClick={toggle}
        >
          <ChevronDown />
        </button>
      </div>
      {expanded && (
        <div className="sheet-note">
          <div className="sheet-body">
            <div className="sheet-explain">
              <h4>
                <BookOpen />
                {r.rule ? "State & base case" : "Key idea"}
              </h4>
              <p>{r.state}</p>
              {r.rule && (
                <>
                  <h4>
                    <Layers />
                    Transition
                  </h4>
                  <p>{r.rule}</p>
                </>
              )}
              {r.time && (
                <div className="sheet-cost">
                  <span>
                    <Timer />
                    Time <b>{r.time}</b>
                  </span>
                  <span>
                    <Database />
                    Space <b>{r.space}</b>
                  </span>
                </div>
              )}
            </div>
            <div className="worked">
              <h4>
                <PencilLine />
                Worked example
              </h4>
              <p>{r.example}</p>
              {r.tip && (
                <>
                  <h4>
                    <Lightbulb />
                    Interview tip
                  </h4>
                  <p>{r.tip}</p>
                </>
              )}
            </div>
          </div>
          <div className="sheet-buttons">
            {r.problem && (
              <a href={practiceUrl(r.problem)} target="_blank" rel="noreferrer">
                <CodeXml />
                Practice <ExternalLink size={13} />
              </a>
            )}
            <button onClick={() => open(t, 3, r.lesson)}>
              <NotebookPen />
              {s.journals[key] ? "My notes" : "Write notes"}
            </button>
            <button
              onClick={() =>
                show({
                  id: "review",
                  t,
                  prompt: "How would you solve " + r.title + "?",
                  answer: [r.state, r.rule, r.example, r.tip]
                    .filter(Boolean)
                    .join("\n\n"),
                })
              }
            >
              <Layers />
              Review card
            </button>
            <button className="sheet-study" onClick={mark} aria-pressed={done}>
              <CircleCheck />
              {done ? "Studied" : "Mark studied"}
            </button>
          </div>
          {others.length > 0 && (
            <div className="extra-lessons">
              <h4>
                <GraduationCap />
                More explanations
              </h4>
              <div>
                {others.map((v) => (
                  <VideoLink r={r} video={v} key={videoUrl(v)} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export function Sheets() {
  const { s, sheetEntry, setSheetEntry } = useApp();
  const mode = dpNotes.has(sheetEntry) ? 0 : 1;
  const sheet = sheets[mode];
  const { sections } = sheet;
  const current = sections.findIndex((g) =>
    g.rows.some((r) => keyOf(r) === sheetEntry),
  );
  const [query, Q] = useState("");
  const [filter, F] = useState("");
  const [teacher, setTeacher] = useState("");
  const [coursesOpen, showCourses] = useState(false);
  const [expanded, E] = useState(sheetEntry);
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (keyOf(sections[current].rows[0]) !== sheetEntry)
      content.current
        ?.querySelector(".sheet-row.expanded")
        ?.scrollIntoView({ block: "start" });
    document
      .querySelector(".sheet-index [aria-current]")
      ?.scrollIntoView({ block: "nearest" });
  }, [sheetEntry]);
  const all = sections.flatMap((g) => g.rows);
  const done = (r: Entry) => !!s.studied[keyOf(r)];
  const progress = all.filter(done).length;
  const search = query.trim().toLowerCase();
  const courses = coursesFor(sheet);
  const teachers = [
    ...new Set(
      [...all.flatMap(videosFor), ...courses]
        .map((v) => v.creator)
        .filter(
          (name) => !name.startsWith("Tutorial") && name !== "USACO Guide pick",
        ),
    ),
  ].sort();
  const matchingCourses =
    (search || teacher || filter === "saved") &&
    filter !== "pending" &&
    filter !== "done"
      ? courses.filter(
          (c) =>
            (!teacher || teacher === c.creator) &&
            (c.creator + " " + c.label).toLowerCase().includes(search) &&
            (filter !== "saved" ||
              savedClip(s.clips, { topic: c.topic, lesson: -1 }, c)),
        )
      : [];
  const shownCourses = coursesOpen ? courses : matchingCourses;
  const filtering = !!search || !!filter || !!teacher;
  const visible = sections.flatMap((g, i) => {
    if (!filtering && i !== current) return [];
    const rows = g.rows.flatMap((r) => {
      if ((filter === "pending" && done(r)) || (filter === "done" && !done(r)))
        return [];
      const options = videosFor(r);
      const matches = options.filter(
        (v) =>
          (!teacher || v.creator === teacher) &&
          (filter !== "saved" || savedClip(s.clips, r, v)),
      );
      if (!matches.length) return [];
      const common = [
        g.name,
        r.title,
        r.state,
        r.rule,
        r.example,
        r.tip,
        r.episode ? "DP " + r.episode : "",
      ]
        .join(" ")
        .toLowerCase();
      const match = matches.find((v) =>
        (v.creator + " " + v.label).toLowerCase().includes(search),
      );
      if (!match && !common.includes(search)) return [];
      const main = match || matches[0];
      return [{ r, choices: [main, ...options.filter((v) => v !== main)] }];
    });
    return rows.length ? [{ g, i, rows }] : [];
  });
  function display(g: Section) {
    const k = keyOf(g.rows[0]);
    Q("");
    F("");
    setTeacher("");
    showCourses(false);
    E(k);
    setSheetEntry(k);
    content.current?.scrollTo(0, 0);
  }
  const count = visible.reduce((n, g) => n + g.rows.length, 0);
  const reset = () => display(sections[current]);
  return (
    <div className="sheet-page">
      <div className="sheet-rail">
        <div className="sheet-heading">
          <LibraryBig /> Master sheets
        </div>
        <div className="sheet-modes">
          {sheets.map((sh, i) => (
            <button
              key={i}
              aria-pressed={mode === i}
              onClick={() => display(sh.sections[0])}
            >
              {i ? "DSA Essentials" : "DP Series"}
            </button>
          ))}
        </div>
        <small className="sheet-index-label">
          {mode ? "Chapters" : "Patterns"}
          <span>{sections.length}</span>
        </small>
        <div className="sheet-index" key={mode}>
          {sections.map((g, i) => {
            const complete = g.rows.filter(done).length;
            return (
              <button
                key={g.name}
                aria-current={current === i ? "step" : undefined}
                onClick={() => display(g)}
              >
                <span>
                  {complete === g.rows.length ? <CircleCheck /> : pad(i + 1)}
                </span>
                {g.name}
                <small>
                  {complete}/{g.rows.length}
                </small>
              </button>
            );
          })}
        </div>
        <select
          aria-label="Choose section"
          value={current}
          onChange={(e) => display(sections[Number(e.target.value)])}
        >
          {sections.map((g, i) => (
            <option key={i} value={i}>
              {pad(i + 1)} · {g.name} ({g.rows.filter(done).length}/
              {g.rows.length})
            </option>
          ))}
        </select>
      </div>
      <div className="sheet-scroll" ref={content}>
        <div className="sheet-wrap">
          <div className="sheet-head">
            <div>
              <div className="sheet-kicker">
                <FileText />
                DSA master sheet
              </div>
              <h1>{sheet.title}</h1>
              <div className="sheet-meter">
                <div>
                  <i style={{ width: (100 * progress) / all.length + "%" }} />
                </div>
                <span>
                  <b>
                    {progress} / {all.length}
                  </b>{" "}
                  studied
                </span>
              </div>
            </div>
            <Paper dp={!mode} />
          </div>
          <div className="sheet-tools">
            <label>
              <Search size={18} />
              <input
                type="search"
                placeholder={
                  mode ? "Search all DSA essentials…" : "Search all DP lessons…"
                }
                aria-label="Search this sheet"
                value={query}
                onChange={(e) => {
                  Q(e.target.value);
                  showCourses(false);
                }}
              />
            </label>
            <select
              aria-label="Filter sheet"
              value={filter}
              onChange={(e) => {
                F(e.target.value);
                showCourses(false);
              }}
            >
              <option value="">All lessons</option>
              <option value="pending">To study</option>
              <option value="done">Studied</option>
              <option value="saved">Saved videos</option>
            </select>
            <select
              aria-label="Filter by teacher"
              className="teacher-choice"
              value={teacher}
              title={teacher || "All teachers"}
              onChange={(e) => {
                setTeacher(e.target.value);
                showCourses(false);
              }}
            >
              <option value="">All teachers</option>
              {teachers.map((name) => (
                <option value={name} key={name}>
                  {name}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="secondary course-trigger"
              title="Show all courses"
              aria-label="Full courses"
              aria-pressed={coursesOpen}
              onClick={() => showCourses(!coursesOpen)}
            >
              <ListVideo />
              <span>Courses</span>
            </button>
            <button
              className="secondary sheet-download"
              aria-label="Download master sheet"
              title="Download Markdown"
              onClick={() =>
                saveText(sheet.title + " - PrepMap", sheetMarkdown(sheet))
              }
            >
              <Download />
              <span>Download</span>
            </button>
          </div>
          {shownCourses.length > 0 && <CourseShelf courses={shownCourses} />}
          {filtering && (
            <div className="sheet-hits">
              {count
                ? count + " matching " + (count === 1 ? "lesson" : "lessons")
                : matchingCourses.length
                  ? matchingCourses.length +
                    (matchingCourses.length === 1
                      ? " matching course"
                      : " matching courses")
                  : "No lessons match those filters."}
              <button className="quiet" onClick={reset}>
                Clear filters
              </button>
            </div>
          )}
          {visible.map(({ g, i, rows }) => (
            <section key={i} className="sheet-group">
              <div className="sheet-pattern">
                <span className={"swatch swatch-" + (i % 5)}>{pad(i + 1)}</span>
                <div>
                  <h2>{g.name}</h2>
                  {g.guide && <p>{g.guide}</p>}
                </div>
              </div>
              <div className="sheet-rows">
                {rows.map(({ r, choices }) => (
                  <LessonRow
                    r={r}
                    choices={choices}
                    key={keyOf(r)}
                    expanded={expanded === keyOf(r)}
                    toggle={() => {
                      const key = keyOf(r);
                      E(expanded === key ? "" : key);
                      if (!filtering && expanded !== key) setSheetEntry(key);
                    }}
                  />
                ))}
              </div>
            </section>
          ))}
          {!filtering && (
            <div className="sheet-steps">
              {current > 0 && (
                <button
                  className="quiet"
                  onClick={() => display(sections[current - 1])}
                >
                  <ArrowLeft />
                  Previous
                </button>
              )}
              {current + 1 < sections.length && (
                <button
                  className="primary"
                  onClick={() => display(sections[current + 1])}
                >
                  Next section <ArrowRight />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
