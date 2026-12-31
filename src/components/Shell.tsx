import type { ReactNode } from "react";
import {
  Map as MapIcon,
  LibraryBig,
  CodeXml,
  Layers,
  Film,
  Search,
  Home,
} from "lucide-react";
import { useStore, type Route } from "../context/Store.tsx";

const NAV_ITEMS: { id: Route; label: string; Icon: typeof MapIcon }[] = [
  { id: "map", label: "Study Map", Icon: MapIcon },
  { id: "sheets", label: "Sheets", Icon: LibraryBig },
  { id: "practice", label: "Practice", Icon: CodeXml },
  { id: "review", label: "Review", Icon: Layers },
  { id: "library", label: "Library", Icon: Film },
];

export function Shell({ children }: { children: ReactNode }) {
  const {
    route,
    navigate,
    setCommandOpen,
    setSettingsOpen,
    toggleTheme,
    theme,
    toast,
  } = useStore();

  const isMapFullHeight = route === "map";

  return (
    <div className="min-h-dvh flex flex-col bg-[#F8F9FC] dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Strict 3-zone Top Bar Contract: [Brand title] — [5 single-line nav links] — [1 primary action] */}
      <header className="sticky top-0 z-40 h-16 shrink-0 bg-white/90 dark:bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1380px] h-full mx-auto flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigate("hub")}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-violet-500 rounded-md"
            aria-label="PrepMap home"
          >
            <img
              src="/brand.svg"
              alt=""
              className="w-7 h-7 shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-lg font-extrabold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0">
              PrepMap
            </span>
          </button>

          {/* Zone 2: 5 clean single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map(({ id, label }) => {
              const active = route === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigate(id)}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-violet-500 rounded-sm ${
                    active
                      ? "text-slate-950 dark:text-white font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  {label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-violet-600 dark:bg-violet-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="inline-flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-violet-600 hover:bg-slate-800 dark:hover:bg-violet-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span>Search</span>
            <kbd className="hidden sm:inline-block font-mono text-[11px] font-medium text-slate-300 dark:text-violet-100">
              ⌘K
            </kbd>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 ${
          isMapFullHeight ? "flex flex-col min-h-0" : "pb-20 md:pb-0"
        }`}
      >
        {children}
      </main>

      {/* Quiet Editorial Footer (hidden on full-height interactive map canvas) */}
      {!isMapFullHeight && (
        <footer className="hidden md:block border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0B0F19] px-6 lg:px-10 py-8 mt-auto">
          <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-6 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-3">
              <span className="font-display font-bold text-slate-900 dark:text-slate-100">
                PrepMap
              </span>
              <span aria-hidden="true">·</span>
              <span>Local-first engineering interview study portal</span>
            </div>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={toggleTheme}
                className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {theme === "dark" ? "Light appearance" : "Dark appearance"}
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Settings &amp; backup
              </button>
              <button
                type="button"
                onClick={() => navigate("sheets")}
                className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Master sheets
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile Bottom Navigation (compact, well under 15% viewport height) */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-6"
        aria-label="Mobile navigation"
      >
        <button
          type="button"
          onClick={() => navigate("hub")}
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
            route === "hub"
              ? "text-violet-700 dark:text-violet-400"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const active = route === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => navigate(id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium cursor-pointer ${
                active
                  ? "text-violet-700 dark:text-violet-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label === "Study Map" ? "Map" : label}</span>
            </button>
          );
        })}
      </nav>

      {/* Non-intrusive Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-18 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold shadow-lg animate-fade-in whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
