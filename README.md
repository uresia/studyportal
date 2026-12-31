# PrepMap — Engineering Interview Study Portal

A local-first engineering interview study portal built with React, TypeScript, Vite, and Tailwind CSS.

## What's included

- **Editorial Study Hub** — Live progress across all 11 subjects, quick resume, and instant access to every study workspace.
- **Interactive Study Map** — Pan/zoom prerequisite canvas across 11 CS and interview subjects (DSA, SQL, DBMS, Operating Systems, Computer Networks, OOP, System Design, Languages, Web Engineering, Engineering Practices, Behavioral Interviews), with draggable topic cards, curved prerequisite links, custom nodes, sticky notes, undo/redo, and a filterable list view.
- **Master Sheets** — Dynamic Programming (12 patterns) and DSA Essentials (173 lessons) with worked examples, transitions, complexity notes, interview tips, LeetCode links, multi-instructor video switcher, course directory, progress tracking, and Markdown export.
- **Practice Lab**
  - **Algorithm Visualizer** — Editable live inputs with step-by-step Python execution traces for Arrays & Hashing, Two Pointers, Stacks & Queues, Binary Search, and Sliding Window.
  - **SQL Sandbox** — Local WebAssembly SQLite (`sql.js`) runner with sample schema, presets, and multi-statement support.
  - **Topic Problems** — Self-assessed interview prompts with progressive hints, solution reveals, attempt notes, stars, and one-click flashcard creation.
- **Spaced Review** — Flashcard review queue with keyboard shortcuts (`Space` to reveal, `1–4` to schedule intervals), subject filtering, and custom card creation.
- **Study Library** — Saved YouTube videos with privacy-enhanced playback (`youtube-nocookie.com`) alongside shared Markdown notebooks supporting clickable timestamps (e.g., `2:14`).
- **Global Quick Search (`⌘K` / `Ctrl+K`)** — Search across subjects, topics, master sheet lessons, instructors, and saved videos.
- **Light & Dark Mode + Backup** — Full dual-theme support and JSON backup export/restore stored locally in `localStorage`.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Type-check:

```bash
npm run lint
```

## Deploy globally (Vercel & Render)

- **Vercel**: [vercel.json](vercel.json) configures Vite builds (`dist`), immutable `/assets/` caching, `application/wasm` MIME headers for SQLite, security headers, and SPA rewrites across Vercel's global edge network.
- **Render**: [render.yaml](render.yaml) defines a Render Static Site Blueprint (`npm install && npm run build`, publish `dist`) with global CDN caching, `application/wasm` headers, pull request previews, and SPA rewrites.
