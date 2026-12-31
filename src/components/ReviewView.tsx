import { useEffect, useMemo, useState } from "react";
import { Plus, Trash2, CheckCircle2, RotateCcw } from "lucide-react";
import { useStore } from "../context/Store.tsx";

const INTERVALS = [
  { label: "Again", hint: "10m", days: 0 },
  { label: "Hard", hint: "1d", days: 1 },
  { label: "Good", hint: "3d", days: 3 },
  { label: "Easy", hint: "7d", days: 7 },
];

export function ReviewView() {
  const {
    state,
    subjects,
    addReview,
    gradeReview,
    deleteReview,
    now,
    notify,
  } = useStore();

  const [subjectFilter, setSubjectFilter] = useState("all");
  const [revealed, setRevealed] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newSub, setNewSub] = useState(subjects[0]?.id || "dsa");
  const [newQ, setNewQ] = useState("");
  const [newA, setNewA] = useState("");

  const filtered = useMemo(
    () =>
      state.reviews.filter(
        (r) => subjectFilter === "all" || r.subject === subjectFilter,
      ),
    [state.reviews, subjectFilter],
  );

  const dueCards = useMemo(
    () => filtered.filter((r) => r.due <= now),
    [filtered, now],
  );

  const currentCard = dueCards[0];

  useEffect(() => {
    setRevealed(false);
  }, [currentCard?.id]);

  // Keyboard shortcuts: Space reveals, 1-4 grades
  useEffect(() => {
    if (creating || !currentCard) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        document.activeElement?.tagName === "SELECT"
      )
        return;
      if (e.code === "Space" && !revealed) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && ["1", "2", "3", "4"].includes(e.key)) {
        const item = INTERVALS[Number(e.key) - 1];
        if (item) gradeReview(currentCard.id, item.days);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [creating, currentCard, revealed, gradeReview]);

  const handleCreate = () => {
    if (!newQ.trim() || !newA.trim()) return;
    addReview({
      subject: newSub,
      topic: "",
      question: newQ.trim(),
      answer: newA.trim(),
      due: Date.now(),
    });
    setNewQ("");
    setNewA("");
    setCreating(false);
  };

  const subjectTitle = (id: string) =>
    subjects.find((s) => s.id === id)?.title || id;

  return (
    <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Spaced Review
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Recall answers aloud before revealing, then schedule the next interval.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="Filter review deck by subject"
            className="px-3 py-2 text-xs font-medium bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:border-violet-500 cursor-pointer"
          >
            <option value="all">All subjects ({state.reviews.length})</option>
            {subjects.map((s) => {
              const count = state.reviews.filter((r) => r.subject === s.id).length;
              if (count === 0) return null;
              return (
                <option key={s.id} value={s.id}>
                  {s.title} ({count})
                </option>
              );
            })}
          </select>

          <button
            type="button"
            onClick={() => setCreating((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-lg whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New card</span>
          </button>
        </div>
      </div>

      {/* Create Flashcard Panel */}
      {creating && (
        <div className="p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl space-y-4 animate-fade-in">
          <h2 className="font-display text-base font-bold text-slate-950 dark:text-white">
            Create review card
          </h2>
          <div className="grid grid-cols-1 gap-3">
            <select
              value={newSub}
              onChange={(e) => setNewSub(e.target.value)}
              className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg w-fit"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
            <textarea
              value={newQ}
              onChange={(e) => setNewQ(e.target.value)}
              rows={2}
              placeholder="Question or prompt..."
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-violet-500"
            />
            <textarea
              value={newA}
              onChange={(e) => setNewA(e.target.value)}
              rows={3}
              placeholder="Concise answer, invariant, or complexity..."
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-violet-500"
            />
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setCreating(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreate}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-violet-600 rounded-lg cursor-pointer"
            >
              Add card
            </button>
          </div>
        </div>
      )}

      {/* Active Review Stage */}
      {currentCard ? (
        <div className="p-8 sm:p-10 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>{subjectTitle(currentCard.subject)}</span>
            <span>{dueCards.length} due now</span>
          </div>

          <div className="text-xl sm:text-2xl font-display font-bold text-slate-950 dark:text-white leading-snug">
            {currentCard.question}
          </div>

          {revealed ? (
            <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800 animate-fade-in">
              <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                {currentCard.answer}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                {INTERVALS.map((item, i) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      gradeReview(currentCard.id, item.days);
                      notify(`Scheduled in ${item.hint}`);
                    }}
                    className="py-3 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-violet-500 dark:hover:border-violet-400 bg-slate-50 dark:bg-slate-900 text-center transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {item.hint} · press {i + 1}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="pt-4">
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="px-6 py-3 text-sm font-semibold text-white bg-slate-900 dark:bg-violet-600 hover:bg-slate-800 dark:hover:bg-violet-500 rounded-lg cursor-pointer"
              >
                Reveal answer <span className="ml-2 font-mono text-xs opacity-70">Space</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="p-12 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl text-center space-y-3">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {filtered.length === 0 ? "Your review deck is empty" : "All caught up for now"}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            {filtered.length === 0
              ? "Add cards directly from any Practice problem or click New card above to build your spaced-repetition queue."
              : "Every card in this filter is scheduled for a future session."}
          </p>
        </div>
      )}

      {/* Full Card Queue */}
      {filtered.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
            All cards ({filtered.length})
          </h3>
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden">
            {filtered.map((card) => {
              const isDue = card.due <= now;
              return (
                <div
                  key={card.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      {card.question}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {subjectTitle(card.subject)} ·{" "}
                      {isDue
                        ? "Due now"
                        : `Due ${new Date(card.due).toLocaleDateString()}`}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {!isDue && (
                      <button
                        type="button"
                        onClick={() => gradeReview(card.id, 0)}
                        title="Review now"
                        className="p-1.5 text-slate-400 hover:text-violet-700 dark:hover:text-violet-400 rounded-md cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteReview(card.id)}
                      title="Delete card"
                      className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded-md cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
