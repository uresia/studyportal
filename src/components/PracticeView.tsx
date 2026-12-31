import { useEffect, useMemo, useRef, useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Copy,
  Check,
  Database,
  Lightbulb,
  Layers,
  Star,
} from "lucide-react";
import { useStore, type PracticeMode } from "../context/Store.tsx";
import { algorithms, trace } from "../core/trace.ts";

const ALGO_KEYS = Object.keys(algorithms);

const SQL_PRESETS = [
  {
    label: "All orders with customer names",
    sql: `SELECT c.name, o.id AS order_id\nFROM customers c\nINNER JOIN orders o ON c.id = o.customer_id\nORDER BY o.id;`,
  },
  {
    label: "Customers with zero orders",
    sql: `SELECT c.name\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nWHERE o.id IS NULL;`,
  },
  {
    label: "Order count per customer",
    sql: `SELECT c.name, COUNT(o.id) AS total_orders\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nGROUP BY c.id, c.name\nORDER BY total_orders DESC;`,
  },
  {
    label: "Rank customers with window function",
    sql: `SELECT\n  c.name,\n  COUNT(o.id) AS orders,\n  DENSE_RANK() OVER (ORDER BY COUNT(o.id) DESC) AS rank\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nGROUP BY c.id, c.name;`,
  },
];

function AlgorithmVisualizer() {
  const { practiceTopicId, setPracticeTopicId, notify } = useStore();
  const activeId = ALGO_KEYS.includes(practiceTopicId)
    ? practiceTopicId
    : "arrays";
  const spec = algorithms[activeId];

  const [rawInput, setRawInput] = useState(spec.input);
  const [target, setTarget] = useState(spec.target ?? 0);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setRawInput(spec.input);
    setTarget(spec.target ?? 0);
    setStepIdx(0);
    setPlaying(false);
  }, [activeId, spec.input, spec.target]);

  const computed = useMemo(() => {
    try {
      return { ok: true as const, data: trace(activeId, rawInput, target) };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }, [activeId, rawInput, target]);

  const steps = computed.ok ? computed.data.steps : [];
  const cells = computed.ok ? computed.data.cells : [];
  const clampedStep = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const current = steps[clampedStep];

  useEffect(() => {
    if (!playing || !steps.length) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, Math.round(950 / speed));
    return () => window.clearInterval(id);
  }, [playing, steps.length, speed]);

  const copyCode = () => {
    navigator.clipboard?.writeText(spec.code);
    setCopied(true);
    notify("Copied Python code");
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="space-y-6">
      {/* Algorithm selector */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg w-fit">
        {ALGO_KEYS.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setPracticeTopicId(id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md capitalize whitespace-nowrap transition-colors cursor-pointer ${
              activeId === id
                ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
            }`}
          >
            {id === "arrays"
              ? "Hash Map"
              : id === "pointers"
                ? "Two Pointers"
                : id === "binary"
                  ? "Binary Search"
                  : id === "window"
                    ? "Sliding Window"
                    : "Stacks"}
          </button>
        ))}
      </div>

      {/* 2-Zone Sandbox Layout (60% Interactive Stage / 40% Code & Controls) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Stage */}
        <div className="lg:col-span-7 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {spec.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Edit the input below to test edge cases, empty arrays, or duplicate values.
            </p>
          </div>

          {/* Live Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className={spec.target !== undefined ? "sm:col-span-8" : "sm:col-span-12"}>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                {activeId === "stack" ? "Bracket string" : "Array values (comma-separated)"}
              </label>
              <input
                type="text"
                value={rawInput}
                onChange={(e) => {
                  setRawInput(e.target.value);
                  setStepIdx(0);
                  setPlaying(false);
                }}
                className="w-full px-3 py-2 text-sm font-mono bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-violet-500"
              />
            </div>
            {spec.target !== undefined && (
              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                  {activeId === "window" ? "Window width (k)" : "Target"}
                </label>
                <input
                  type="number"
                  value={Number.isNaN(target) ? "" : target}
                  onChange={(e) => {
                    setTarget(Number(e.target.value));
                    setStepIdx(0);
                    setPlaying(false);
                  }}
                  className="w-full px-3 py-2 text-sm font-mono bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-violet-500 tabular-nums"
                />
              </div>
            )}
          </div>

          {/* Error or Visual Array Stage */}
          {!computed.ok ? (
            <div className="p-4 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 text-sm text-red-800 dark:text-red-300">
              {computed.error}
            </div>
          ) : (
            <>
              <div className="min-h-[150px] flex flex-wrap items-center justify-center gap-3 p-6 rounded-xl dot-canvas border border-slate-200/80 dark:border-slate-800">
                {cells.length === 0 ? (
                  <span className="text-xs text-slate-500">Empty input</span>
                ) : (
                  cells.map((val, idx) => {
                    const mark = current?.marks[idx];
                    const isHighlighted = Boolean(mark);
                    const isMatch =
                      mark === "match" || mark === "first" || current?.end && isHighlighted;
                    return (
                      <div key={idx} className="flex flex-col items-center gap-1.5">
                        <span
                          className={`text-[11px] font-mono font-semibold h-4 ${
                            isMatch
                              ? "text-emerald-700 dark:text-emerald-400"
                              : "text-violet-700 dark:text-violet-400"
                          }`}
                        >
                          {mark || ""}
                        </span>
                        <div
                          className={`w-12 h-12 rounded-lg flex items-center justify-center font-mono text-base font-semibold tabular-nums border transition-all duration-200 ${
                            isMatch
                              ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 scale-105"
                              : isHighlighted
                                ? "bg-violet-50 dark:bg-violet-950/50 border-violet-500 text-violet-900 dark:text-violet-200 scale-105"
                                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                          }`}
                        >
                          {val}
                        </div>
                        <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                          {idx}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Current Step Readout */}
              {current && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-4">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      State
                    </div>
                    <div className="mt-1 text-sm text-slate-900 dark:text-white font-medium">
                      {current.detail}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Check
                    </div>
                    <div className="mt-1 text-sm font-mono text-slate-800 dark:text-slate-200">
                      {current.test}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Action
                    </div>
                    <div className="mt-1 text-sm font-mono font-semibold text-violet-700 dark:text-violet-400">
                      {current.action}
                    </div>
                  </div>
                </div>
              )}

              {/* Playback Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setStepIdx(0);
                    }}
                    title="Reset"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setStepIdx((i) => Math.max(0, i - 1));
                    }}
                    disabled={clampedStep <= 0}
                    title="Previous step"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (clampedStep >= steps.length - 1) setStepIdx(0);
                      setPlaying((p) => !p);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-lg cursor-pointer"
                  >
                    {playing ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setStepIdx((i) => Math.min(steps.length - 1, i + 1));
                    }}
                    disabled={clampedStep >= steps.length - 1}
                    title="Next step"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center gap-0.5 p-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 text-[11px] font-mono">
                    {[0.5, 1, 1.5, 2].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setSpeed(rate)}
                        className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                          speed === rate
                            ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white font-semibold"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        {rate}×
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    Step {steps.length ? clampedStep + 1 : 0} of {steps.length}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right: Synchronized Python Code */}
        <div className="lg:col-span-5 bg-[#0F172A] border border-slate-800 rounded-xl overflow-hidden text-slate-200">
          <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">
              python · {activeId}.py
            </span>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="py-3 text-xs sm:text-[13px] font-mono leading-7 overflow-x-auto">
            {spec.code.split("\n").map((line, i) => {
              const lineNum = i + 1;
              const isActive = current?.line === lineNum;
              return (
                <div
                  key={i}
                  className={`px-4 flex gap-4 ${
                    isActive
                      ? "bg-violet-500/25 text-white font-medium"
                      : "text-slate-300"
                  }`}
                >
                  <span className="text-slate-500 select-none w-4 text-right tabular-nums shrink-0">
                    {lineNum}
                  </span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              );
            })}
          </pre>
        </div>
      </div>
    </div>
  );
}

function SqlSandbox() {
  const [query, setQuery] = useState(SQL_PRESETS[0].sql);
  const [includeBen, setIncludeBen] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{
    columns?: string[];
    values?: (string | number | null | Uint8Array)[][];
    total?: number;
    message?: string;
  } | null>(null);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    const worker = new Worker(
      new URL("../core/sql.worker.ts", import.meta.url),
      { type: "module" },
    );
    worker.onmessage = (e) => {
      setResult(e.data);
      setRunning(false);
    };
    workerRef.current = worker;
    return () => worker.terminate();
  }, []);

  const runQuery = () => {
    if (!workerRef.current || !query.trim()) return;
    setRunning(true);
    workerRef.current.postMessage({ q: query, ben: includeBen });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 space-y-4">
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Database className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <span>Local SQLite Sandbox (runs in WebAssembly)</span>
            </div>
            <button
              type="button"
              onClick={runQuery}
              disabled={running}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-lg cursor-pointer disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{running ? "Running..." : "Run query"}</span>
            </button>
          </div>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                e.preventDefault();
                runQuery();
              }
            }}
            rows={7}
            spellCheck={false}
            className="w-full p-4 font-mono text-sm bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 focus:outline-none resize-y"
          />
          <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={includeBen}
                onChange={(e) => setIncludeBen(e.target.checked)}
                className="accent-violet-600 rounded"
              />
              <span>Include order #104 for Ben</span>
            </label>
            <span>Press ⌘/Ctrl + Enter to run</span>
          </div>
        </div>

        {/* Query Output */}
        {result && (
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            {result.columns && result.values ? (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
                      <tr>
                        {result.columns.map((col) => (
                          <th key={col} className="px-4 py-2.5 font-mono">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono text-xs tabular-nums">
                      {result.values.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                        >
                          {row.map((val, cIdx) => (
                            <td
                              key={cIdx}
                              className="px-4 py-2.5 text-slate-800 dark:text-slate-200"
                            >
                              {val === null ? (
                                <span className="text-slate-400 italic">NULL</span>
                              ) : (
                                String(val)
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {result.total} {result.total === 1 ? "row" : "rows"} returned
                </div>
              </>
            ) : (
              <div className="p-4 text-sm font-mono text-slate-700 dark:text-slate-300">
                {result.message}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right: Schema & Presets */}
      <div className="lg:col-span-4 space-y-4">
        <div className="p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl space-y-4">
          <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
            Sample Schema
          </h3>
          <div className="space-y-3 text-xs font-mono">
            <div>
              <div className="font-semibold text-violet-700 dark:text-violet-400">
                customers
              </div>
              <div className="text-slate-600 dark:text-slate-400 mt-1 space-y-0.5">
                <div>id · INTEGER PRIMARY KEY</div>
                <div>name · TEXT (Asha, Ben, Chen)</div>
              </div>
            </div>
            <div>
              <div className="font-semibold text-violet-700 dark:text-violet-400">
                orders
              </div>
              <div className="text-slate-600 dark:text-slate-400 mt-1 space-y-0.5">
                <div>id · INTEGER PRIMARY KEY</div>
                <div>customer_id · INTEGER</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl space-y-2.5">
          <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white mb-2">
            Quick Queries
          </h3>
          {SQL_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setQuery(p.sql)}
              className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function TopicProblems() {
  const { subjects, state, saveAttempt, addReview, notify } = useStore();
  const [subId, setSubId] = useState(subjects[0]?.id || "dsa");
  const subject = subjects.find((s) => s.id === subId) || subjects[0];
  const topicsWithProblems = subject.topics.filter((t) => t.problems.length > 0);
  const [topicId, setTopicId] = useState(topicsWithProblems[0]?.id || "");
  const topic =
    topicsWithProblems.find((t) => t.id === topicId) || topicsWithProblems[0];

  const [showHint, setShowHint] = useState<Record<string, boolean>>({});
  const [showSol, setShowSol] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (topicsWithProblems[0] && !topicsWithProblems.some((t) => t.id === topicId)) {
      setTopicId(topicsWithProblems[0].id);
    }
  }, [subId, topicsWithProblems, topicId]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <select
          value={subId}
          onChange={(e) => setSubId(e.target.value)}
          className="px-3 py-2 text-sm font-medium bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-violet-500 cursor-pointer"
        >
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
        <select
          value={topic?.id || ""}
          onChange={(e) => setTopicId(e.target.value)}
          className="px-3 py-2 text-sm font-medium bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-violet-500 cursor-pointer"
        >
          {topicsWithProblems.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title} ({t.problems.length})
            </option>
          ))}
        </select>
      </div>

      {!topic ? (
        <div className="p-10 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl text-center text-sm text-slate-500">
          No practice problems in this subject yet.
        </div>
      ) : (
        <div className="space-y-4">
          {topic.problems.map(([title, question, hint, solution], idx) => {
            const key = topic.id + ":" + idx;
            const attempt = state.attempts[key] || {};
            return (
              <div
                key={key}
                className="p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-slate-400 tabular-nums">
                      Problem {String(idx + 1).padStart(2, "0")}
                      {attempt.result ? ` · ${attempt.result}` : ""}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                      {title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      saveAttempt(topic.id, idx, { star: !attempt.star })
                    }
                    className={`p-1.5 rounded-md cursor-pointer ${
                      attempt.star
                        ? "text-amber-500"
                        : "text-slate-400 hover:text-amber-500"
                    }`}
                    aria-label="Star problem"
                  >
                    <Star
                      className={`w-4 h-4 ${attempt.star ? "fill-amber-500" : ""}`}
                    />
                  </button>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {question}
                </p>

                <textarea
                  value={attempt.answer || ""}
                  onChange={(e) =>
                    saveAttempt(topic.id, idx, { answer: e.target.value })
                  }
                  placeholder="Sketch your approach, complexity, or edge cases..."
                  rows={2}
                  className="w-full p-3 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-violet-500"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setShowHint((h) => ({ ...h, [key]: !h[key] }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>{showHint[key] ? "Hide hint" : "Show hint"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setShowSol((s) => ({ ...s, [key]: !s[key] }))
                    }
                    className="px-3 py-1.5 text-xs font-semibold bg-slate-900 dark:bg-violet-600 text-white rounded-lg hover:bg-slate-800 dark:hover:bg-violet-500 cursor-pointer"
                  >
                    {showSol[key] ? "Hide solution" : "Reveal solution"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      saveAttempt(topic.id, idx, { result: "Solved" });
                      notify("Marked as solved");
                    }}
                    className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    Mark solved
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      addReview({
                        subject: subject.id,
                        topic: topic.id,
                        question,
                        answer: solution,
                        due: Date.now(),
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-400 hover:underline cursor-pointer ml-auto"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Add to review</span>
                  </button>
                </div>

                {showHint[key] && (
                  <div className="p-3.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200">
                    <span className="font-semibold">Hint: </span>
                    {hint}
                  </div>
                )}
                {showSol[key] && (
                  <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    <span className="font-semibold">Solution: </span>
                    {solution}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function PracticeView() {
  const { practiceMode, setPracticeMode } = useStore();

  const modes: { id: PracticeMode; label: string }[] = [
    { id: "visualize", label: "Algorithm Visualizer" },
    { id: "sql", label: "SQL Sandbox" },
    { id: "problems", label: "Topic Problems" },
  ];

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Practice Lab
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Step through core algorithm invariants, run SQL locally, and self-assess interview prompts.
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 w-fit">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setPracticeMode(m.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                practiceMode === m.id
                  ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {practiceMode === "visualize" && <AlgorithmVisualizer />}
      {practiceMode === "sql" && <SqlSandbox />}
      {practiceMode === "problems" && <TopicProblems />}
    </div>
  );
}
