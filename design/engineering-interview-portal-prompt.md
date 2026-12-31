# Build my engineering interview study portal

Act as a product designer, frontend engineer, and engineering interview tutor. Build a working personal study website called **PrepMap**. Keep the name configurable. I want to open a white canvas, see colorful study notes connected by live arrows, and know what to study next. I also want to create my own maps as I learn.

Start with **Data Structures and Algorithms (DSA)**. Add **SQL** once the DSA study experience works end to end. Make it easy to add other interview subjects later. Follow the build order below and deliver working software. Use this brief as the implementation prompt.

## 1. Design around one study session

Imagine I have 25 minutes before an interview. I open the site, pick up where I left off, watch an algorithm run, solve a short question, and save a mistake to review tomorrow. Make this journey the center of the product.

On my first visit, open the DSA map directly. Give **Arrays & Hashing** the top position. Point to it with a small, handwritten “Start here!” and a curled arrow. Hide that annotation after I open a lesson. On later visits, restore my last subject, location, and selected lesson. Let me jump straight to today’s reviews.

Borrow useful interaction ideas from [roadmap.sh](https://roadmap.sh/) for learning paths, [Excalidraw](https://excalidraw.com/) for moving around a canvas, [VisuAlgo](https://visualgo.net/) for stepping through an algorithm, and [Anki](https://apps.ankiweb.net/) for recall. Create original layouts, examples, explanations, and artwork.

## 2. Make the first screen feel like a beautifully organized notebook

If the attached reference screenshots or the existing PrepMap source are available, use them as the visual baseline. Preserve working interactions and the local data format. Build missing features in stages. The screenshots illustrate the intended desktop, lesson and phone layouts. All controls and diagrams should be live UI.

![Desktop study map with illustrated topic cards](prepmap-desktop.png)

### Compose the desktop view

At 1440 × 900, use a high-contrast 72 px navy navigation bar, a white subject header about 110 px tall and a canvas that fills the remaining height. Leave roughly 4% horizontal padding in the headers. Use the remaining space for the map. The top three rows should be readable together on a typical laptop.

1. Draw a small violet stack of offset sheets beside the **PrepMap** wordmark. Put Study map, Practice, Review, My notes and Videos in the center. Indicate the active tab with a violet underline. At the right, place a search field with a keyboard shortcut and a gear icon that opens settings and backup tools.
2. Put **Data Structures & Algorithms** at the left of the subject header. Attach a downward chevron to the heading so I can switch subjects. Below, show a short progress bar and a plain count such as “0 of 40 topics completed”. Align a Map / List switch and a violet **+ Add note** button to the right.
3. On the canvas, place a lavender Arrays & Hashing card above a three-way fork. Send one arrow to a yellow Two Pointers card, one to a blue Stacks & Queues card and one to a pink Binary Search card. Below these, place mint Sliding Window, peach Linked Lists and lavender Trees & BSTs. Let the next arrows continue below the fold.
4. Float a slim white editing toolbar on the left. Keep zoom controls at the bottom left. Put a small, clickable map overview with a viewport rectangle at the bottom right when there is room. Keep focus mode and recenter actions within reach. Give icon buttons tooltips and accessible names.
5. Draw the connector layer behind the cards. Use rounded elbows, a 2 px gray stroke, open arrowheads, and a transparent hit area about 20 px wide. End each tip a few pixels before its destination. Maintain a clear gap between parallel paths. Avoid lines through text.

### Use one visual system

| Element | Direction |
| --- | --- |
| Surface | White with faint gray-violet dots on a 22 px grid. Use `#101931` for the top navigation, white for the subject header and `#53627C` for map arrows. |
| Ink and actions | Deep navy `#101830` for titles, `#364158` for supporting text and `#5434D7` for primary actions. |
| Paper colors | Lavender `#DFD5FF`, yellow `#FFE997`, blue `#C5E6FF`, rose `#FFD4E3`, mint `#D7F7E9` and peach `#FFDBBC`. Use a slightly stronger border in the same hue. |
| Type | Manrope ExtraBold for headings, DM Sans for reading, monospace for code. Use Caveat sparingly for a personal note or a short handwritten cue. |
| Topic card | About 248 × 142 px at 100% zoom. Use 14 px corners, 20 px horizontal padding, a colored lower edge and a soft shadow. Keep a 60–75 px gap between rows. |
| Personal note | A paper rectangle with a small strip of translucent tape, a subtle tilt, and a few lines of handwritten preview text. Open the full note in a readable editor. |
| Motion | Use 150–200 ms for selection feedback. Move a single dot along a highlighted edge. Let learners pause algorithm playback. Respect reduced motion. |

Design original vector illustrations for each topic. Use a dark, slightly irregular outline, one paper-white fill, and one saturated accent. Draw a numbered array for hashing, inward-facing arrows for pointers, stacked tiles for stacks, a magnifying glass over cells for search, linked circles for lists, and a branching tree for BSTs. Keep them visually consistent around 82 × 48 px. Ordinary navigation icons can use a standard line icon library.

The card hierarchy is illustration at top left, progress ring at top right, bold 20 px title, then lesson and problem counts with book and code icons. Compute all counts from real content. Use an empty ring, half-filled ring and checkmark to distinguish unstarted, learning and complete. Keep long titles readable in the lesson and list view.

### Make the lesson and phone views equally deliberate

![Step-by-step algorithm in the desktop lesson drawer](prepmap-lesson.png)

Open a 540 px reading panel on the right with an expand action, a tinted topic header, and tabs for Learn, Videos, Notes, Visualize and Practice as applicable. Start with one expanded idea and let me reveal the rest. Put the visualization above the code. Keep Sticky note and Mark complete visible at the bottom. Preserve the original viewport when I close the panel.

![Mobile reading path](prepmap-mobile.png)

Below 720 px, start in List view with large illustrated cards in one column, connected by small downward arrows showing the suggested reading order. Keep the subject switcher and Add note near the top. Move the five navigation actions to a fixed bottom row. Let me opt into the pannable map, with a horizontal toolbar. Open lessons full screen. At 390 px, I should be able to read an example, step through it, and complete it with one thumb.

### Check the details before accepting the design

- Compare real screenshots at 390 × 844, 768 × 1024, 1366 × 768 and 1440 × 900. Look for clipped labels, controls covering cards, missing arrowheads, and layout shifts while fonts load.
- Test a long user-created title, empty subjects, no reviews due, an invalid input, a saved note and a fully completed map. Each state needs a clear next action.
- Keep decoration purposeful. Skip a marketing hero, generic dashboards, reward popups, animated backgrounds and placeholder charts. The map is the first thing I came to use.

### Give each DSA lesson a master sheet entry

Put **Sheets** directly after **Study map** in the main navigation. Organize the DP series by 12 patterns, beginning with one-dimensional states and working through grids, subsets, knapsack, strings, stocks, increasing subsequences, partitions, rectangles, trees and bitmasks, digit and game problems, and advanced counting. Give every DP lesson a state definition, initialization, transition, numerical example, time and space cost, interview tip and direct YouTube link. Cover the 56-part Striver sequence and extend it with 26 focused lessons. Include relevant practice links. Keep the examples and notes original.

Use a section index, search, study and saved-video filters, visible progress, and expandable rows. Use dark ink on white with lavender section markers and warm yellow worked examples. Each lesson should open the same personal notebook from either view. Support saving recommendations to Videos, making review cards, marking study progress and downloading the complete sheet as Markdown. In **DSA Essentials**, include the other 35 chapters with worked notes and video recommendations. Keep completion and notes intact across upgrades.

Let me choose a teacher or search by name. Put the selected teacher’s explanation on each matching lesson. Keep Striver’s 56 DP videos in order and offer other explanations when there is a good match, including Shradha Khapra at Apna College, Nikhil Lohia, CS50, GeeksforGeeks and freeCodeCamp. List full courses separately so I can also find playlists by Vivek Gupta, CodeWithHarry and Gate Smashers. Link to the exact chapter when possible. I should be able to bookmark memoization and tabulation from one recording separately, reopen each at the right timestamp and use the same lesson notes. Include the public resources in the Markdown download. Keep private subscription data out of the app.

### Make it easy to build my own YouTube library

![Example of a saved video and a typed lesson notebook](prepmap-notebook.png)

Curate DSA video recommendations for me and let me add personal resources. Every topic and individual lesson needs a place for my links. Keep my personal video library empty until I save something. Do not include video uploads, demonstration links or invented progress. The screenshot shows a sample session only.

- Make **Add YouTube link** visible on each topic. Also offer **Add video** inside each lesson and a shortcut to search YouTube for that lesson.
- Accept standard, short, mobile, playlist and timestamped YouTube URLs. Derive a safe player address from validated video and playlist IDs. Preserve time offsets. Reject unsupported hosts and duplicate links within a lesson.
- Let me set a title, save multiple resources, edit them and delete them without losing notes. Track watched status separately from topic completion. Each saved playlist is a single resource.
- Load the privacy-enhanced player on request only. Provide **Open on YouTube** in case the owner restricts embedding.
- Add a searchable video library with subject and watched filters. List view should offer **No saved video**, **Unwatched**, **Has notes**, **Learning** and **Complete** filters. Include a **Resume** shortcut to the last topic in the active subject.

### Make each lesson a notebook

Store one typed notebook for each topic and one for each lesson. The notes and video tabs should share the same entry for the selected lesson. In expanded desktop view, put the video on the left and the notebook on the right. Stack them on mobile. Let me switch between writing and a safe Markdown preview. Show an honest save indicator and provide a Markdown download.

Let me insert a template for a key idea, algorithm, mistake log or video summary. Recognize timestamps such as `2:14` in the text and show clickable time chips for the selected video. Let me convert any notebook into an editable review question with an answer. Keep pinned sticky notes available as a separate way to annotate the map.

Use a stable topic and lesson key, migrate older backups, and test restoring a saved library. Keep personal notes, user video links and study history in the current browser. Never put them in a source repository or the published sample data. Explain that switching browser or domain requires exporting and importing a backup.

## 3. Give arrows a purpose

Build two related interactive views. Use real graph nodes and connectors for the interface. The diagrams in this brief describe behavior.

### Study map

- Draw directional arrows with visible arrowheads anchored to card edges. Solid arrows mean “suggested next lesson.” Dashed arrows mean “related idea.” Give both a legend. Route lines around cards and keep labels readable.
- On hover or keyboard focus, emphasize one connection. On selection, highlight the incoming prerequisites and outgoing choices. Dim unrelated paths without hiding them. Show a one-sentence explanation when I select an arrow, such as “A sliding window moves two boundaries while keeping a running result.”
- Let me follow an arrow to its destination and return with Back. Recommend a next lesson after completion, while leaving every topic accessible.
- Support drag-to-pan on empty space, pinch zoom, zoom buttons, fit view, center on selection, and search by title or alias. A list view must expose the same lessons, relationships, and actions.
- With the map toolbar, let me add, rename, reposition, recolor, and connect my own cards. Let me attach a note to a topic, choose the connection type, and write an arrow label. Connectors update continuously as cards move. Include undo, redo, and reset layout. Resetting positions must preserve my notes and progress.
- Prevent duplicate prerequisite edges, self-links, and prerequisite cycles. Related ideas can link across branches. Confirm deletion of a card with linked notes and offer to keep those notes in My notes.

### Live lesson flowchart

Show the current step, a moving indicator on the chosen arrow, and a synchronized view of the data. Animate only the active transition. Provide **Play**, **Pause**, **Previous**, **Next**, **Restart**, speed selection, and editable example input. Keep every step readable while paused. When reduced motion is enabled, use a static highlighted path.

Build this first working example for **Pair sum in a sorted array**.

```mermaid
flowchart TD
    A["Set L = 0 and R = n − 1"] --> B{"L < R?"}
    B -->|No| C["No pair"]
    B -->|Yes| D["Read a[L] + a[R]"]
    D --> E{"Equal to target?"}
    E -->|Yes| F["Return indices L and R"]
    E -->|No| G{"Below target?"}
    G -->|Yes| H["Move L right"]
    G -->|No| I["Move R left"]
    H --> B
    I --> B
```

Use `[1, 3, 4, 6, 10]` with target `9`. Show numbered array cells, pointer labels, the running sum, the active code line, and a short explanation of each decision.

| Step | L | R | Sum | Decision |
| --- | ---: | ---: | ---: | --- |
| 1 | 0 | 4 | 11 | Too large. Even the smallest remaining value cannot pair with 10. Move R left. |
| 2 | 0 | 3 | 7 | Too small. Even the largest remaining value cannot pair with 1. Move L right. |
| 3 | 1 | 3 | 9 | Return zero-based indices 1 and 3. |

Generate the trace from the actual algorithm so changing input changes the arrows, values, and outcome. Explain why sorted order matters. Flag unsorted input inline. Handle duplicates, negative numbers, empty input, one element, and no solution. Stepping backward must restore the exact earlier state.

## 4. Populate the DSA map first

Build the 40 DSA topics in the [curriculum checklist](PrepMap-curriculum.md). Begin with these 16 study cards, then continue into the remaining 24 topics. Keep all 193 DSA lessons directly searchable. Use the following suggested relationships as a starting layout. Keep **Big O & memory** available as a quick reference while studying arrays.

```mermaid
flowchart TD
    A["Arrays & Hashing"] --> B["Two Pointers"]
    A --> C["Stacks & Queues"]
    A --> D["Binary Search"]
    B --> E["Sliding Window"]
    C --> F["Linked Lists"]
    D --> G["Trees & BSTs"]
    E --> H["Prefix Sums"]
    F --> I["Recursion"]
    G --> J["Heaps & Priority Queues"]
    H --> K["Greedy & Intervals"]
    I --> L["Backtracking"]
    J --> M["Tries"]
    K --> N["Big O & Memory"]
    L --> O["Dynamic Programming"]
    M --> P["Graphs, BFS & DFS"]
```

Give every card a useful study note, an original worked example, and at least one recall question with an answer. For the first release, build full interactive lessons for **Arrays & hashing**, **Two pointers**, **Sliding window**, **Binary search**, and **Stacks & queues**. Clearly distinguish short notes from full lessons. Expand the other cards using the same lesson format over time.

Each full lesson should include the following.

1. Explain the idea in plain English and give two clues that suggest using it in an interview.
2. Compare a straightforward solution with an improved one. State assumptions, time complexity, and auxiliary space. Explain what stays true at every step.
3. Include a live flowchart, a worked trace, and readable Python 3 code with copy support.
4. Show a common mistake, a failing input, and the correction.
5. Give two practice problems with examples, progressive hints, and an initially hidden solution.
6. End with a short “Explain it aloud” question, a personal note field, and **Mark complete**.

Use these concrete examples for the first five lessons.

| Lesson | First visualization | Interview takeaway |
| --- | --- | --- |
| Arrays & hashing | Find two prices totaling 12 in `[5, 2, 7, 4]` as a lookup table fills | Check for the complement before inserting the current index. |
| Two pointers | Run the sorted pair-sum example above | Explain why one endpoint can be discarded. |
| Sliding window | Find the largest sum of three consecutive values in `[4, -1, 2, 7, 0]` | Subtract the outgoing value and add the incoming one. |
| Binary search | Find the first 4 in `[1, 4, 4, 4, 8]` | Use a half-open search interval and explain how it shrinks. |
| Stacks & queues | Validate `([])` and `([)]` with a visible stack | The most recent unmatched opener must close first. |

## 5. Help me practice and remember

**Practice.** Let me filter by topic, difficulty, bookmark, and attempt status. Open a distraction-free question with a scratchpad and hints. Save my draft and let me record Solved, Needed help, or Retry. Label these as self-assessments. Only show automated pass or fail when the app actually checks an answer.

**My notes.** Support Markdown, code blocks, tags, bookmarks, and search across lesson titles and personal notes. Autosave and show save status. Let me turn any mistake into a review card with a question on the front, an answer on the back, and a link to its map position.

**Review.** Hide the answer until I reveal it. Offer Again, Hard, Good, and Easy. Start with simple intervals of 10 minutes, 1 day, 3 days, and 7 days respectively. Show the next due time before I choose. Store the due timestamp and calculate the review count from actual due cards.

**Progress.** Show Unstarted, Learning, and Complete. Opening a lesson starts it. I control completion and can undo it. Derive subject progress from completed study topics only. Personal notes and examples do not change the denominator. If nothing is due, offer to resume the last lesson.

## 6. Add SQL as the second subject

Reuse the same map, notes, search, practice, and review features. Give SQL its own progress and saved map position. Use the following seven foundations and extend them to all 13 SQL chapters in the checklist, including schema changes, data modification, functions, set operations, analytics and query tuning.

1. Tables, keys, SELECT, WHERE, ORDER BY, and LIMIT
2. NULL handling, CASE, and aggregate functions
3. GROUP BY and HAVING
4. INNER JOIN, LEFT JOIN, and self joins
5. Subqueries and common table expressions
6. Window functions, ranking, and running totals
7. Indexes, query plans, and transactions

Make the first interactive SQL lesson **Which customers have never ordered?** Show two tiny tables side by side. Animate matching rows with arrows, keep unmatched customers visible, then show what the filter retains.

```text
customers(id, name)        orders(id, customer_id)
1  Asha                    101  1
2  Ben                     102  1
3  Chen                    103  3
```

```sql
SELECT c.id, c.name
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
WHERE o.id IS NULL
ORDER BY c.id;
```

The result must be `2, Ben`. Explain why an inner join would lose Ben and why the test uses a non-nullable order ID. Show the duplicate rows for Asha before filtering. Let me change the query, run it against a resettable local SQLite dataset, and inspect results or a useful error. Keep the guided animation tied to the original example and label it separately from edited query results.

## 7. Make it easy to add subjects

Include a **New subject** action. I should be able to create an empty map, add a first topic, write a note, and connect a second topic without changing code. Include all 11 subjects in the checklist, with 116 topic cards, 355 short written lessons and 125 recall or practice questions. Include SQL, DBMS, operating systems, computer networks, OOP and low-level design, system design, programming languages, web and APIs, Git and DevOps, and interview and project preparation. Keep unbuilt subjects out of the active navigation.

Keep content separate from UI components. Give subjects, topics, lessons, connections, questions, notes, and review cards stable IDs. Store each connection’s source, target, type, and explanation. Separate built-in content from personal edits so a content update preserves my work. Document how to add a lesson and register a new visualization.

## 8. Build and verify

Use React, TypeScript and Vite. Keep the custom SVG connectors and CSS design system in the existing project. For a new project you may also use React Flow if it preserves the interactions above. Local storage is enough for a small personal notebook. When expanding to large attachments or thousands of notes, migrate to IndexedDB with a tested backup and recovery path. For SQL, run SQLite in a web worker with a time limit and a reset action. Keep the first version usable without an account, paid API, or backend.

- Save progress, notes, custom maps, review dates, and viewport locally. Make it clear that local data stays in this browser. Provide versioned JSON export and import, validate before applying, and warn before replacing existing data.
- Give each lesson a shareable route that opens the right subject and topic on refresh. Keep private notes out of the URL. Sanitize rendered Markdown.
- On phones, default to a readable vertical path with a map toggle. Open lessons full screen. Keep visualizer controls within reach and allow horizontal scrolling inside code blocks.
- Support keyboard navigation, visible focus, descriptive controls, touch targets of at least 44 px, and a text equivalent for each animated step. Include useful empty states and recovery actions for invalid input or failed saves.

Build in this order. First complete the DSA map and the sorted pair-sum lesson as one working journey. Then finish the remaining DSA content, practice, personal editing, and reviews. Next add SQL. Finally test creating another subject from scratch. If work spans multiple sessions, preserve a runnable version and record the next unfinished step in the README.

### Acceptance checks

- [ ] Search for Dijkstra, save a YouTube link to its lesson and type a timestamped note. Refresh, filter the video library, reopen the note and create a review card.
- [ ] Test valid and invalid video links, edit and delete a link, and verify the notebook stays intact.
- [ ] Restore a pre-video backup without losing notes or progress.
- [ ] A first visit opens a readable white DSA map with colorful cards, connected arrows, and a clear first action.
- [ ] Moving a card keeps its arrows attached. Selecting a connection explains it. Following it opens the right topic.
- [ ] The pair-sum trace produces sums 11, 7, and 9. Target 30 correctly ends with no pair. Previous, Pause, and Restart work.
- [ ] Completing one built-in DSA topic shows 1 of 40 complete. Adding a personal note leaves that count unchanged.
- [ ] A saved mistake appears in Review when due. Refreshing preserves the note, progress, review time, and map position.
- [ ] The SQL example returns Ben. Adding an order for Ben to the sample data removes him from the result. Reset restores the example.
- [ ] A new subject with two connected topics survives export and import. Invalid imports leave existing work intact.
- [ ] The main study journey works at 390 px and 1440 px widths, with a keyboard and with reduced motion enabled.

Deliver the working project, setup and run instructions, and a short guide to authoring content. Run the production build, test the algorithm traces and review scheduling, and check the main journey in a browser. Report which checks passed, what remains unfinished, and how to open the portal.
