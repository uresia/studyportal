
# PrepMap

An engineering interview portal with interactive study maps, a personal YouTube library, typed lesson notebooks and review cards. The [curriculum](design/PrepMap-curriculum.md) covers 11 subjects, 116 topics, 417 lessons and 125 practice questions. DSA has 40 chapters with 255 lessons. Start with **Two Pointers → Visualize** to try the algorithm player or **SQL & Databases → Joins → Visualize** for the SQLite playground.

![PrepMap desktop](design/prepmap-desktop.png)

## Master sheets

Choose **Sheets → DP Series** or use the route `#/dsa/dp/sheet` on the running site. The 82 lessons span 12 patterns. Each has a worked example, base cases, transition, complexity, interview advice and a video. For 63 lessons you can open a related LeetCode problem. **DSA Essentials** covers the other 173 lessons. Every DSA lesson has a video recommendation. A few related concepts share a lecture, and some advanced lessons link to an application or prerequisite.

The sheets include 439 video links across 255 lessons. In 122 lessons you can choose among multiple explanations. Chapters of a long recording count as separate links. **Courses** opens four DP resources or five DSA resources, including playlists and longer videos.

- Use **All teachers** to choose an instructor, or type a name in the search box. The lesson's YouTube link will point to the matching teacher. Try **freeCodeCamp** on the first Fibonacci lesson to save the memoization and tabulation chapters separately. Expand a row for other explanations. Selecting an instructor who offers only a full course shows the matching course.
- Select a lesson title to expand its notes. Search across the active sheet or filter by study status and saved videos.
- The YouTube icon opens the external video. The bookmark saves it in **Videos** and opens the saved player on the next click. Playback begins on request. Access depends on the uploader, region and network.
- Use **Write notes** to open the same notebook as the study map. Check a lesson off in either view. **Download** exports the entire current sheet as Markdown. Personal notebook text is excluded.
- The [DP series](src/dp.ts) and [other DSA recommendations](src/recommendations.ts) store YouTube IDs. [Instructor options and courses](src/instructors.ts) store additional links, labels and chapter offsets in seconds. Keep topic IDs and lesson numbers stable when editing links or reordering the sheet. The sheet combines the five DP map chapters, including the original 20 notebook slots.

The notes and examples are original. The video selection draws on [Striver’s A2Z index](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet), [the DP series](https://www.youtube.com/playlist?list=PLgUwDviBIf0qUlt5H_kiKYaNSqJ81PMMY), [NeetCode](https://github.com/neetcode-gh/leetcode/blob/main/.problemSiteData.json), [William Fiset](https://github.com/williamfiset/algorithms), [USACO Guide](https://usaco.guide/gold/digit-dp), [Coding Interview University](https://github.com/jwasham/coding-interview-university), [The Coding Train](https://thecodingtrain.com/challenges/145-ray-casting-2d) and additional topic tutorials. Course and video rights remain with their creators.

To check or update the instructor links, consult the [Apna College C++ index](https://github.com/kunal-raj-dev/complete-resources/blob/9d76e321b9ec0b9ea972aa24371abc701ed897f3/C%2B%2B%20Notes/00_course_master_index.md), [Nikhil Lohia’s Study Algorithms](https://studyalgorithms.com/), [CS50 Shorts](https://cs50.harvard.edu/x/2025/shorts/), [freeCodeCamp’s DP course](https://www.freecodecamp.org/news/learn-dynamic-programing-to-solve-coding-challenges/), [chapter times](https://github.com/JAKimball/coding-challenges-in-ts/blob/63e3d2eb5c22748d6afbd74b229c25c46c5ad7d5/src/dp/README.md), [Python course](https://www.freecodecamp.org/news/learn-algorithms-and-data-structures-in-python/), [Hindi course directory](https://github.com/EbookFoundation/free-programming-books/blob/main/courses/free-courses-hi.md) and [algorithm video references](https://github.com/nejcm/js-algorithms).

## Run locally

Use Node.js 24 and npm. From the project folder, run the following commands.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. For a production build, run `npm run build` followed by `npm run preview`. Serve the generated `dist` directory over HTTP on localhost or HTTPS on another host. The Vite build uses relative asset URLs so the site can run under a project path such as `/studyportal/`. Serve the complete `dist` directory with its assets together. Static hosting must serve the WebAssembly file with its proper MIME type.

## Build your study library

1. Choose a subject from the heading. Use **List → No saved video** to find topics without personal links, or search for a lesson such as Dijkstra.
2. Choose **Add YouTube link** for the topic or **Add video** within a lesson. Paste your own link and choose a title. Videos, Shorts and playlists are supported. A playlist counts as one saved resource.
3. Open **Videos** to see saved and unwatched resources. YouTube loads when you request playback. If a video cannot be embedded, open it directly on YouTube.
4. Type Markdown in **Notes** or the notebook under a video. Expand the drawer for side-by-side study. Type a timestamp such as `2:14` to jump to that point in the selected video. All videos saved to a lesson share its notebook.
5. Insert a template, download the note as Markdown or make a review card. Mark watched, studied and topic completion independently.

![Example video and notebook session using test data](design/prepmap-notebook.png)

## Study and personalize

- Select a card for lessons. Open Visualize on Arrays & Hashing, Two Pointers, Stacks & Queues, Binary Search and Sliding Window. Enter new inputs, then step through the trace or press Play. Python is shown for reading and copying.
- Select an arrow for its explanation. Drag the dotted background to pan, move a card to reposition it, or use the hand tool to pan from a card. Use the zoom buttons or pinch to change scale.
- Choose the subject title to change subjects or make a blank study map. Use the map toolbar to add a topic, place a note and connect two topics. Select a custom topic to edit its content. Use the settings menu to restore the original topic positions.
- Practice answers are self-assessed. SQL runs locally against a fresh sample database on each run. You can run multiple statements together. Make a review card from a problem or a note, reveal the answer and choose the next interval.
- Progress, notes, video links and custom subjects are stored in local storage, scoped to the browser and site address. Select **Settings → Export backup** before changing devices, switching domains or clearing site data. You can restore that file in the same menu. Restoring replaces the current workspace.

## Authoring

`src/content.ts` defines the original DSA and SQL maps. `src/curriculum.ts` supplies the additional lessons and subject maps. Append new lessons to the end of each array to keep existing notebook indexes stable. Run `node tests/checklist.mjs` to regenerate the checklist. Use a permanent unique ID for each topic. Each lesson row has a heading, explanation and example separated by vertical bars. Each problem row has a title, question, hint and solution. The order of problems within a topic determines the saved attempt key, so append new problems at the end. Grid positions use column and row units. Each edge has a source ID, destination ID and explanatory text.

For a new DSA demonstration, add the default inputs and Python snippet in `src/trace.ts`. Implement the corresponding case in `trace`. Emit one step per decision with highlighted positions, an explanation, the test, the action and the one-based Python line number. Add boundary cases in `tests/core.test.mjs`. The player in `src/Lab.tsx` consumes these steps. Add a matching SVG to `src/Art.tsx`.

## Checks

Run `npm test` for algorithm examples, curriculum structure and data validation. Run `npm run build` to check TypeScript and produce static assets. With a local server running, use `npm run check:browser` for the Playwright study session. Run `npm run check:study` for the video and notes flow, including timestamps, subject filters, mobile layouts and backup round-trips. The video test intercepts requests to YouTube and verifies the player addresses without streaming external media. Run `npm run check:sheets` to test progress, video saving, notes, links, downloads and small screens. All three suites default to `http://localhost:5173` and `/usr/bin/chromium`. Set `TEST_URL` and `CHROME_PATH` to override them. Screenshots are written to `test-results`.

The [design prompt](design/engineering-interview-portal-prompt.md) includes the reference images and longer-term goals. Remaining refinements include multi-step hints, difficulty filters, custom review intervals and automatic routing around cards in complex user-drawn maps. The current diagrams use a lightweight SVG layer and manual positioning. User-created topics support a written study note and links. Rich algorithm demonstrations are authored in code.

