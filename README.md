# The Soft Skills Lab

Interactive companion site for a soft skills mentorship practice, organized by cohort. Pure static HTML/CSS/JS — no backend, no build step, works directly on GitHub Pages.

## Structure

```
/
├── index.html              → TRUE homepage: lists all cohorts + "Talks & Links" sidebar
├── assets/
│   └── archana.jpg         → mentor headshot, used by every page's footer
├── cohort-2/
│   ├── index.html          → Cohort 2's own page: lists its sessions
│   ├── session-1/index.html
│   ├── session-2/index.html
│   ├── session-3/index.html
│   └── session-4/index.html
├── marathon-cohort-1/
│   ├── index.html          → GeeksForGeeks Placement Readiness Marathon: lists its sessions
│   ├── session-1/index.html
│   ├── session-2/index.html
│   ├── session-3/index.html
│   └── session-4/index.html
├── cohort-3/
│   ├── index.html          → Cohort 3's own page: lists its sessions
│   ├── assets/
│   │   ├── engine.css      → shared styles for every Cohort 3 session
│   │   └── engine.js       → shared renderer + all widget logic for every Cohort 3 session
│   ├── session-1/
│   │   ├── index.html      → thin shell — no content, just loads engine.css/js + data.js
│   │   └── data.js         → ALL of session 1's content lives here
│   ├── session-2/ ... session-6/   → same two-file pattern
└── cohort-N/                → add new cohorts the same way
    ├── index.html
    └── session-1/index.html
```

Three levels: **Home → Cohort → Session**. The root homepage never lists individual sessions — it only lists cohorts. Each cohort has its own page listing that cohort's sessions.

### Two session architectures in this repo

Cohorts 1 and 2 (`marathon-cohort-1/`, `cohort-2/`) use the **original pattern**: every session is one fully self-contained `index.html` file with its own embedded `<style>` and `<script>` — content, layout, and widget logic all duplicated per file. That's simple to read in isolation but means a layout tweak has to be copy-pasted across every session file.

Cohort 3 uses a **data-driven engine** instead (see below) — content lives in small `data.js` files, and the HTML/CSS/widget logic lives once, shared by all six sessions. This is the pattern to follow for any future cohort.

## Cohort 3's engine architecture (the data-driven pattern)

Each Cohort 3 session folder has exactly two files:

- **`index.html`** — a thin shell (~40 lines). It has no content at all: just empty containers (`#hubStrip`, `#eyebrow`, `#main`, etc.), a `<link>` to `../assets/engine.css`, and two `<script>` tags: `../assets/engine.js` then `data.js`. It is identical across all six sessions, byte-for-byte except nothing — don't edit it per session.
- **`data.js`** — a single `SESSION_DATA` object. This is 100% of that session's content: title, eyebrow text, and a `modules` array. Each module is a tab, and each module's `blocks` array is an ordered list of content pieces (a lede paragraph, a rule card, a good/bad example pair, a comparison table, a tiered "beginner vs. experienced" callout, an accordion, a filterable vault, a live builder tool with data-driven pass/fail checks, a countdown timer, a dilemma poll, a kanban roadmap, or a homework checklist).

`cohort-3/assets/engine.js` reads a session's `SESSION_DATA` and renders the entire page from it — tabs, panels, and every interactive widget. **To change what a session says, edit its `data.js` — never `index.html` or the engine.** To change how something *looks or behaves* everywhere at once (e.g. restyle every example card, or change how the timer counts down), edit `engine.css` / `engine.js` once and all six sessions update together.

### Block types available in `data.js`

| `type` | What it renders | Key fields |
|---|---|---|
| `lede` | Intro paragraph | `text` |
| `tierCallout` | Side-by-side "new to this / already experienced" boxes | `beginner`, `experienced` |
| `ruleCard` | Numbered/lettered rule with a title + body | `letter`, `title`, `body`, `quote` (optional) |
| `examplePair` | Side-by-side bad/good example bubbles | `badLabel`, `badBubble`, `badWhy`, `goodLabel`, `goodBubble`, `goodWhy` |
| `infoCard` | Freeform card (raw HTML body) | `title` (optional), `html` |
| `table` | Comparison table | `headers`, `rows` |
| `accordion` | Expandable Q&A / scenario list | `items: [{tag, q, a}]` |
| `vault` | Accordion with category filter chips | `items: [{category, q, a}]` |
| `builder` | Live text-input tool with a preview + pass/fail checks — fully data-driven, no bespoke JS needed | `fields`, `previewTemplate` (`{{field\|fallback}}` syntax), `checks` (see below) |
| `timer` | Countdown with one or more stages, start/pause/reset/skip | `stages: [{label, seconds}]` |
| `dilemma` | Low-pressure self-select poll with instant good/warn/bad reveal | `scenario`, `options: [{text, verdict, reveal}]` |
| `flashcards` | Click-to-flip concept cards (analogy on one side, technical reality on the other) | `title`, `cards: [{name, analogy, tech}]` |
| `ratioBar` | Proportional coloured bar with a legend | `segments: [{label, pct, color, legend}]`, `note` |
| `readMore` | Link cards to articles for further reading (opens in a new tab) | `items: [{title, url, blurb, source}]` |
| `kanban` | Multi-column checklist board with add/remove (used for the 90-Day Roadmap) | `columns: [{label, range, items}]` |
| `checklist` | Homework / self-audit list with a progress bar | `tasks: [{title, body}]` |

**Builder checks** are themselves data, interpreted by a small rule engine in `engine.js` (`runCheck`) — no JavaScript needs to be written per session. Supported test types: `notEmpty`, `minLength`, `maxWords`, `includesAny`, `excludesAny`, `allFieldsFilled`, `hasNumber`. Example:
```js
{label:'Under 75 words', test:{type:'maxWords', field:'msg', value:75}, passText:'...', failText:'...', neutralText:'Start typing to check.'}
```

### Adding a 7th Cohort 3 session (or a brand new cohort using this pattern)

1. `mkdir cohort-3/session-7`
2. Copy any existing session's `index.html` into it unchanged (it's generic).
3. Write a new `data.js` with a `SESSION_DATA` object following the shape above.
4. Add the session to the `SESSIONS` array in `cohort-3/index.html`.

No build step — this is still pure static HTML/CSS/JS, just organized so content and presentation don't have to be copy-pasted together.

## Adding a new cohort

1. Create a new folder, e.g. `cohort-3/`
2. Copy `cohort-2/index.html` into it as a starting point, then:
   - Update the `<div class="hub-strip">` link text/back-link (keep `href="../index.html"` — that's always correct, one level up from any cohort page)
   - Update the eyebrow, title, and tagline in the hero to describe the new cohort
   - Clear out the `SESSIONS` array at the bottom and rebuild it as you add sessions (see below)
   - Fix the mentor photo path: it should read `src="../assets/archana.jpg"`
3. Open the root `index.html`, find the `COHORTS` array, and add an entry:
   ```js
   {title:"Your Cohort Name", desc:"One-line description.", status:"live", href:"cohort-3/index.html", sessions:0, icon:"group"},
   ```

## Adding a new session to a cohort

1. Inside the cohort folder (e.g. `cohort-2/`), create a new folder like `session-5/`
2. Drop the session's `index.html` inside it
3. In that file's `<body>`, add the "back to cohort" strip:
   ```html
   <div class="hub-strip"><a href="../index.html">&larr; [Cohort Name]</a><span>Session 5 of 10</span></div>
   ```
4. Add the mentor footer strip before the closing `<footer>` tag (copy it from any existing session page — look for the `.about-strip` block, its CSS, and the `aboutToggle` JS). It references `../../assets/archana.jpg` (two levels up, since sessions are nested inside a cohort folder).
5. Include the copyright line in the footer: `<div class="copyright">© 2026 The Soft Skills Lab. All rights reserved.</div>`
6. Open that cohort's `index.html` and find its `SESSIONS` array. Update the entry:
   ```js
   {n:5, title:"Your Session Title", desc:"One-line description.", status:"live", href:"session-5/index.html", icon:"soon"},
   ```
7. If the cohort's card count on the root homepage should update, edit `sessions:N` on that cohort's entry in the root `COHORTS` array.

That's it — no rebuild step, just edit and push.

## Adding a talk, video, or link to the homepage sidebar

Open the root `index.html`, find the `RESOURCES` array near the top of the `<script>` section, and add an entry:
```js
{title:"Your Talk Title", meta:"YouTube", url:"https://youtube.com/watch?v=...", icon:"play"},
```
`icon` can be `play` (video), `article` (blog post/doc/FAQ page), or `link` (anything else). Newest entries should go last in the array — they render top to bottom. This sidebar only lives on the root homepage, not on individual cohort pages.

Links can point anywhere — an external URL (opens in a new tab automatically) or a page inside this repo, like `career-faq.html`.

## Adding a standalone FAQ-style page (accordion)

`career-faq.html` at the repo root is a template for this: a single page with expandable question/answer cards, not tied to any specific cohort or session. To make a new one:

1. Copy `career-faq.html` to a new filename (e.g. `salary-faq.html`)
2. Update the `<title>`, the eyebrow, and the `<h1>` text
3. Replace the `FAQ` array in the `<script>` section — each entry needs `tag` (e.g. "Q1"), `q` (the question), `reality`, and `takeaway`. Add `realityList: [...]` for a bulleted sub-list instead of a plain paragraph, or `equation: "..."` for a highlighted formula box
4. Add it to the `RESOURCES` array on the root homepage so it's discoverable, same as any other link

## Locking a session (or a whole cohort) ahead of delivery

You can build sessions well in advance and check them into the repo without making them visible yet. Every session and cohort card supports an `unlocked` flag, separate from `status`:

```js
{n:9, title:"...", status:"live", unlocked:false, href:"session-9/index.html", icon:"..."},
```

- `unlocked` **missing entirely**, or set to `true` → behaves exactly like a normal live session.
- `unlocked:false` → the card renders as a greyed-out "Coming Soon" tile, same as a session that hasn't been built yet — no clickable link, no "Open session" text. The page itself, the file, and all its content stay fully checked into the repo untouched.

**On the day you're ready to deliver it:** delete `unlocked:false` (or flip it to `true`) from that one session's line, save, and push. That's the only change needed — the "Sessions Live" / "Coming Soon" counts on that cohort's homepage recalculate automatically from the data, so you don't need to touch any numbers by hand.

The same `unlocked` flag works on cohort entries in the root `index.html`'s `COHORTS` array, if you want to hide an entire upcoming cohort until its first session is ready.

**Important limitation:** this only hides a session from the grid — it does not restrict direct access. Since there's no login system, anyone with the exact URL (e.g. `cohort-2/session-9/index.html`) can still open it directly, locked or not. This is a "don't advertise it yet" toggle, not real access control. The access-gated version is a separate future build (see Notes below).

**Note for the root homepage specifically:** the "Sessions Live" number there is a manually maintained rollup across all cohorts (a static site can't automatically total up numbers living in separate cohort files without a build step). If you lock or unlock a session inside a cohort, update that root-level number by hand to match. The "Active Cohorts" number on the root page *does* auto-compute, since that data lives directly in the root file.

## Deploying to GitHub Pages

**Option A — dedicated repo (recommended), URL: `<your-username>.github.io/soft-skills-lab/`**
```bash
cd path/to/this/folder
git init
git add .
git commit -m "Initial commit: The Soft Skills Lab"
git branch -M main
git remote add origin https://github.com/<your-username>/soft-skills-lab.git
git push -u origin main
```
Then on GitHub: repo → **Settings → Pages** → Source: `main` branch, `/ (root)` folder → Save.
Your site goes live at `https://<your-username>.github.io/soft-skills-lab/` within a minute or two.

**Option B — your personal GitHub Pages root site, URL: `<your-username>.github.io/`**
Only works if you name the repo *exactly* `<your-username>.github.io`. Same steps as above, just with that repo name — this becomes your root site instead of a project subpage.

## Notes
- No login, no database — anyone with the link can view any cohort or session. That's intentional for now; the access-gated version is the "proper" build for another weekend.
- Every page keeps the same visual identity (same fonts/colors) so the whole thing feels like one product even as new cohorts and sessions get added independently.
