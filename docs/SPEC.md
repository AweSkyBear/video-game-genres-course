# SPEC — Course site, platform & authoring guide

Scope: everything under `docs/` (the VitePress site) and how lessons are written.
Parent spec: [../SPEC.md](../SPEC.md).

## 1. Platform

* **VitePress 1.6**, `cleanUrls: true`, local search, `srcExclude: ['**/SPEC.md', '**/README.md']`.
* `docs/.vitepress/course.ts` is the **single source of truth** for modules and lessons. Sidebar,
  lesson header (module / position / minutes), "mark complete", "up next" and the progress dashboard
  are generated from it. Adding a lesson = add it to `course.ts` + create the `.md` file.
* `DOCS_BASE` env var sets the base path (GitHub Pages project site → `/<repo>/`).
* Progress is stored in `localStorage` (`vgg-progress-v1`); worksheet notes in `vgg-worksheet-<id>`.
  No accounts, no backend, works offline.

### Global components (registered in `theme/index.ts`)

| Component | Purpose |
| --- | --- |
| `<CoreLoop title center :steps />` | Animated, narrated core-loop diagram — the course's built-in "video" |
| `<GenreRadar title :genres />` | Genre DNA radar chart on six axes; overlay up to 4 genres |
| `<Quiz :questions />` | Multiple-choice quiz with explanations |
| `<Worksheet id title :prompts />` | Play Lab notes, saved in the browser, copyable as Markdown |
| `<VideoEmbed id title author :start />` | Click-to-load YouTube (youtube-nocookie). Verified IDs only |
| `<CourseProgress />` | Module dashboard with progress bars |

`LessonMeta` (top) and `LessonFooter` (bottom) are injected automatically via layout slots — **don't
add them in markdown**.

## 2. Lesson template (copy this)

Lesson files live at `docs/modules/NN-slug/NN-lesson-slug.md`.

````md
# Platformers

> One-sentence promise: what the learner will be able to see, explain or design after this lesson.

## Why it matters

Start from a moment every player has felt ("You miss a jump by a pixel and immediately hit retry…").
Then say why the genre matters: what it teaches designers, where it shows up today.

## Defining traits

What makes a game *this* genre: the verbs, the camera, the challenge, the core loop. A short
"Must have / Often has / Rarely has" table works well.

## <Concept sections>

Prose + tables. History in brief (key milestones, not trivia), sub-genres, the design levers
(e.g. jump arc, coyote time, input buffering), and how the genre creates its feeling.
Use `::: tip 🎮 Player's lens` callouts to connect to what the learner has felt as a player,
and `::: info 🛠️ Designer's note` for the craft behind it.

## ▶ Core loop

<CoreLoop
  title="The platformer loop"
  center="Platformer"
  :steps="[
    { label: 'Read the level', icon: '👀', say: 'The player scans ahead: gaps, enemies, moving platforms.' },
    { label: 'Commit to a jump', icon: '🦘', say: '...' },
    { label: 'Land or fail', icon: '💥', say: '...' },
    { label: 'Retry instantly', icon: '🔁', say: '...' },
    { label: 'Master & advance', icon: '🏁', say: '...' },
  ]"
/>

## Genre DNA

<GenreRadar title="Platformer vs puzzle-platformer" :genres="[
  { name: 'Platformer', values: [5, 1, 1, 2, 2, 1] },
  { name: 'Puzzle-platformer', values: [3, 4, 2, 2, 1, 1] },
]" />

One short paragraph interpreting the chart.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |

## 🎬 Watch (optional)

<VideoEmbed id="VERIFIED_ID" title="Exact title from YouTube" author="Channel" />

## Common misconceptions

`::: warning` blocks: myths about the genre, or design traps.

## Quiz

<Quiz :questions="[
  { q: 'Question?', options: ['A', 'B', 'C'], answer: 1, explain: 'Why B is right.' },
]" />

## Key takeaways

- 4–6 bullets.
````

### CoreLoop data format

```ts
title: string        // shown in the header
center: string       // short kicker shown in the middle of the ring (≤ 18 chars), e.g. 'Roguelike run'
steps: {
  label: string      // node text, ≤ 16 chars (it must fit a 150px box with the icon)
  icon?: string      // one emoji
  say: string        // caption + narration: 1–3 sentences, plain text, spoken aloud
}[]
```

Rules: **4–7 steps** (the ring gets crowded beyond 7). The last step loops back to the first, so
write it that way: the loop is the point. `say` must be **plain text** (no markdown/HTML — it is read
aloud). Each lesson has **at least one** `<CoreLoop>`; a lesson may add a second one for a
*meta loop* (the longer loop around sessions: unlock → upgrade → new run).

### GenreRadar data format

```ts
genres: { name: string; values: [reflexes, strategy, story, exploration, progression, social] }[]
// values 0–5. 1–4 genres per chart.
```

Axis meanings (be consistent across the whole course):

| Axis | 0 | 5 |
| --- | --- | --- |
| Reflexes | no time pressure at all | split-second execution decides everything |
| Strategy | no planning | deep long-term planning, many interacting systems |
| Story | no narrative | narrative is the main reason to play |
| Exploration | linear, nothing to discover | a world built to be explored and mapped |
| Progression | nothing carries over | long-term character/account growth is central |
| Social | strictly single-player | other players are the core of the experience |

Use these reference values so charts agree across lessons (adjust ±1 for a specific sub-genre and
say why): Platformer `[5,1,1,2,2,1]` · FPS campaign `[5,2,3,2,2,1]` · Competitive FPS `[5,3,0,1,3,5]` ·
Fighting `[5,4,1,0,1,4]` · Action-adventure `[4,2,4,4,3,1]` · Point-and-click `[0,3,5,3,1,0]` ·
Visual novel `[0,1,5,1,1,0]` · Walking sim `[0,0,5,4,0,0]` · Western RPG `[2,4,5,5,5,1]` ·
JRPG `[1,4,5,3,5,0]` · Action RPG/looter `[4,3,2,3,5,2]` · MMORPG `[3,3,3,4,5,5]` · RTS `[4,5,1,2,2,4]` ·
4X `[0,5,2,4,3,2]` · Tactics `[0,5,3,1,4,0]` · Tower defense `[2,4,0,0,2,0]` · Deckbuilder `[0,5,1,1,3,0]` ·
Life sim `[0,2,3,2,3,1]` · Vehicle sim `[3,2,0,2,1,1]` · City builder `[0,5,0,2,3,0]` · Farming/cozy `[1,2,2,3,4,1]` ·
Sports `[4,3,1,0,3,4]` · Arcade racing `[5,1,1,1,2,3]` · Sim racing `[5,3,0,0,2,3]` · Rhythm `[5,0,1,0,2,2]` ·
Logic puzzle `[0,4,1,1,1,0]` · Match-3 `[1,2,1,0,4,1]` · Idle `[0,2,0,1,5,0]` · Survival-crafting `[3,3,1,5,4,3]` ·
Survival horror `[3,2,4,3,2,0]` · Sandbox `[2,3,0,5,3,3]` · Roguelike `[3,4,1,3,4,0]` · Metroidvania `[4,2,2,5,4,0]` ·
Soulslike `[5,3,2,4,3,2]` · MOBA `[4,5,0,0,2,5]` · Battle royale `[5,3,0,3,2,5]` · Hero shooter `[5,4,1,0,2,5]` ·
Party/social deduction `[2,2,1,0,0,5]`.

### Quiz format

`{ q, options, answer (0-based index), explain }`. 4–5 questions per lesson. `q`, `options`
and `explain` may contain simple inline HTML (`<em>`, `<code>`). Prefer questions that test
**understanding** ("Which design lever would most reduce frustration here?") over trivia
("What year did X release?").

### Quoting rules (all components)

Inside `:steps`, `:genres`, `:questions` and `:prompts` attributes, strings use **single quotes**;
**escape apostrophes as `\'`** or avoid them ("it is" not "it's"). **Never use double quotes inside
the attribute.** **No blank lines inside a component tag** (markdown-it ends the HTML block at a
blank line). Avoid `{{ }}` in prose outside code blocks (Vue would interpolate it).

## 3. Curated videos (`<VideoEmbed>`)

* Optional, 0–1 per lesson. Only real, embeddable videos. **Every ID must pass**
  `node scripts/verify-videos.mjs <id>` (YouTube oEmbed). Use the exact title/author returned.
* Prefer high-signal design analysis (Game Maker's Toolkit, GDC talks, Design Doc, Extra Credits,
  Noclip documentaries). If no verified video fits, omit the section — the CoreLoop is the lesson's video.

## 4. Writing style

* Audience: curious players, aspiring designers, students and developers who want a vocabulary
  for games. No prior game-design knowledge assumed. Bridge every idea from **something the learner
  has felt while playing**.
* Second person, direct, concrete. Short paragraphs. Name real games as examples (discussing
  published games is the point of the course), but stay factual and avoid spoilers beyond premise.
* Lesson length: ~1,000–1,800 words of prose (excluding component data).
* Show trade-offs; avoid gatekeeping ("real gamers…") and genre snobbery. Genres are tools, not ranks.
* Be careful with facts: release years, studios and "firsts" must be correct. When the history is
  disputed (who invented a genre), say so rather than pick a side.
* Headings: `#` title once, then `##` sections. No emojis in headings except the `▶ Core loop`,
  `🎬 Watch` conventions.
* Links between lessons use absolute site paths without `.md`: `/modules/09-named-genres/01-roguelikes`.

## 5. Module pages

* `index.md` — overview: what you'll learn (bullets), why this family of genres matters, lesson
  table with one-liners, a family-comparison table or `<GenreRadar>` overlaying the module's genres,
  prerequisites, and the Play Lab teaser.
* `lab.md` — the **Play Lab**: a guided play-and-analyze session. Goal, what to play (always offer
  **free** options: free-to-play games, browser games, demos, or "any game from this genre you
  own"), timed steps ("play 10 minutes, then…"), a `<Worksheet>` with 5–8 prompts, a design exercise
  done on paper, stretch goals, and a "what you practiced" recap. No code required.

## 6. Acceptance

`npm run verify:lessons` and `npm run verify:videos` pass; `npm run docs:build` succeeds.
