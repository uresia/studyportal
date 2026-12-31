import { useState, useEffect, useRef } from "react";
import {
  Copy,
  Play,
  Pause,
  RotateCcw,
  StepForward,
  StepBack,
  ArrowRight,
  Check,
} from "lucide-react";
import { trace, algorithms } from "./trace";
import type { Topic } from "./content";

export function Lab({ t }: { t: Topic }) {
  const algo = algorithms[t.id];
  const [input, setInput] = useState(algo.input),
    [target, setTarget] = useState(String(algo.target ?? "")),
    [i, setI] = useState(0),
    [speed, setSpeed] = useState(1),
    [playing, play] = useState(false),
    [copied, copy] = useState(false);
  let error = "",
    data;
  try {
    data = trace(t.id, input, target.trim() ? Number(target) : NaN);
  } catch (e) {
    error = (e as Error).message;
  }
  const step = data?.steps[i],
    last = (data?.steps.length || 1) - 1;
  function jump(n: number) {
    play(false);
    setI(n);
  }
  useEffect(() => {
    if (!playing) return;
    if (i >= last) {
      play(false);
      return;
    }
    const timer = setTimeout(() => setI(i + 1), 1600 / speed);
    return () => clearTimeout(timer);
  }, [i, playing, speed, last]);
  return (
    <div className="lab stack">
      <h3>{algo.name}</h3>
      <div className="row">
        <label style={{ flex: 1 }}>
          {t.id === "stack" ? "Brackets" : "Input array"}
          <input
            value={input}
            onChange={(e) => {
              jump(0);
              setInput(e.target.value);
            }}
          />
        </label>
        {algo.target !== undefined && (
          <label style={{ width: 86 }}>
            {t.id === "window" ? "Width" : "Target"}
            <input
              type="number"
              value={target}
              onChange={(e) => {
                jump(0);
                setTarget(e.target.value);
              }}
            />
          </label>
        )}
      </div>
      {error ? (
        <p className="error">{error}</p>
      ) : (
        step && (
          <>
            <div className="visual" aria-live="polite">
              <div className="cells">
                {data?.cells.map((v, j) => (
                  <span className={step.marks[j] ? "lit" : ""} key={j}>
                    {v}
                    <small>{step.marks[j] || j}</small>
                  </span>
                ))}
              </div>
              <p>{step.detail}</p>
              <div className="flow" key={i}>
                <span>{step.test}</span>
                <div>
                  <ArrowRight />
                </div>
                <span>{step.action}</span>
              </div>
            </div>
            <div className="row controls">
              <button title="Restart" onClick={() => jump(0)}>
                <RotateCcw />
              </button>
              <button
                title="Previous step"
                disabled={!i}
                onClick={() => jump(i - 1)}
              >
                <StepBack />
              </button>
              <button
                className="primary"
                title={playing ? "Pause" : "Play"}
                onClick={() => {
                  if (i === last) setI(0);
                  play(!playing);
                }}
              >
                {playing ? <Pause /> : <Play />}
              </button>
              <button
                title="Next step"
                disabled={i === last}
                onClick={() => jump(i + 1)}
              >
                <StepForward />
              </button>
              <span>
                {i + 1} / {last + 1}
              </span>
              <select
                aria-label="Animation speed"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              >
                {[0.5, 1, 1.5, 2].map((k) => (
                  <option key={k} value={k}>
                    {k}×
                  </option>
                ))}
              </select>
            </div>
          </>
        )
      )}
      <div className="code">
        <div className="row between">
          Python 3
          <button
            title="Copy code"
            onClick={async () => {
              await navigator.clipboard.writeText(algo.code);
              copy(true);
              setTimeout(() => copy(false), 1600);
            }}
          >
            {copied ? <Check /> : <Copy />}
          </button>
        </div>
        <pre>
          {algo.code.split("\n").map((line, j) => (
            <div className={j + 1 === step?.line ? "line" : ""} key={j}>
              {line}
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
const joinQuery = `SELECT c.id, c.name
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
WHERE o.id IS NULL
ORDER BY c.id;`;
type Output = {
  message?: string;
  columns?: string[];
  values?: unknown[][];
  total?: number;
};
export function SqlLab({ t }: { t: Topic }) {
  const initial =
    t.id === "join"
      ? joinQuery
      : t.lessons
          .find((l) => /^(SELECT|WITH|EXPLAIN)/.test(l[2]))?.[2]
          .split(" returns ")[0] || "SELECT * FROM customers;";
  const [query, setQuery] = useState(initial),
    [out, result] = useState<Output>({}),
    [ben, setBen] = useState(false),
    [stage, setStage] = useState(0);
  const worker = useRef<Worker | null>(null),
    timer = useRef<number>(0);
  function cancel() {
    clearTimeout(timer.current);
    worker.current?.terminate();
  }
  useEffect(() => cancel, []);
  function run() {
    cancel();
    const task = new Worker(new URL("./sql.worker.ts", import.meta.url), {
      type: "module",
    });
    worker.current = task;
    result({ message: "Running…" });
    function finish(o: Output) {
      cancel();
      result(o);
    }
    timer.current = window.setTimeout(
      () => finish({ message: "Time limit reached. Try a smaller query." }),
      5000,
    );
    task.onmessage = (e) => finish(e.data);
    task.onerror = () =>
      finish({ message: "SQLite could not start. Try reloading." });
    task.postMessage({ q: query, ben });
  }
  return (
    <div className="stack">
      {t.id === "join" && (
        <>
          <h3>Who has never ordered?</h3>
          <div className="visual">
            <div className="matches">
              {[
                ["Asha", "101"],
                ["Asha", "102"],
                ["Ben", "NULL"],
                ["Chen", "103"],
              ].map(([c, o], i) => (
                <div key={i} className={stage === 2 && i !== 2 ? "faded" : ""}>
                  <span>{c}</span>
                  <ArrowRight style={{ animationDelay: i * 0.1 + "s" }} />
                  <span>{o}</span>
                </div>
              ))}
            </div>
            <p>
              {
                [
                  "Match order IDs to customers. Asha appears twice.",
                  "LEFT JOIN also preserves Ben with a NULL order ID.",
                  "IS NULL keeps Ben. An inner join would have dropped him.",
                ][stage]
              }
            </p>
            <style>
              {stage === 0 ? ".matches>div:nth-child(3){display:none}" : ""}
            </style>
            <button
              className="secondary"
              onClick={() => setStage((stage + 1) % 3)}
            >
              {["Left join", "Filter unmatched", "Replay"][stage]}{" "}
              <ArrowRight />
            </button>
          </div>
        </>
      )}
      <h3>SQLite playground</h3>
      <p>
        customers (id, name) · 1 Asha, 2 Ben, 3 Chen
        <br />
        orders (id, customer_id) · (101, 1), (102, 1), (103, 3)
        {ben ? ", (104, 2)" : ""}
      </p>
      <textarea
        aria-label="SQL query"
        className="query"
        rows={7}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <label className="row">
        <input
          type="checkbox"
          checked={ben}
          onChange={(e) => setBen(e.target.checked)}
        />
        Include an order from Ben
      </label>
      <div className="row">
        <button className="primary" onClick={run}>
          <Play />
          Run query
        </button>
        <button
          className="secondary"
          onClick={() => {
            cancel();
            setQuery(initial);
            result({});
            setBen(false);
            setStage(0);
          }}
        >
          Reset
        </button>
      </div>
      {out.message && <p>{out.message}</p>}
      {out.columns && (
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                {out.columns.map((c, i) => (
                  <th key={i}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {out.values?.map((r, i) => (
                <tr key={i}>
                  {r.map((v, j) => (
                    <td key={j}>{v === null ? "NULL" : String(v)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <small>{out.total} rows · up to 100 shown</small>
        </div>
      )}
      <small>
        Each run starts with fresh sample data. The guided example always uses
        the original data.
      </small>
    </div>
  );
}
