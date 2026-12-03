# SPEC — Video Game Genres

> Master specification for the whole course. Every part of the course has its own `SPEC.md`
> (see [Spec index](#spec-index)). When a part's SPEC conflicts with this file, **this file wins**.

## 1. Goal

Take someone who plays games (or wants to make them) and give them a **working vocabulary and
mental model of video game genres**: what defines each genre, where it came from, what feeling it is
built to create, which design levers make it work, and how genres blend and evolve — so they can
analyze any game they play and pitch an original concept of their own.

## 2. Audience & assumptions

| They already know | They probably don't know (yet) |
| --- | --- |
| What it feels like to play games, at least a few genres | Why a genre feels the way it does: loops, verbs, feedback |
| Popular game names and labels ("it's a roguelike") | Where genre labels come from and why they're fuzzy |
| That some games are "hard" or "cozy" or "addictive" | The design levers behind difficulty, flow, tension and reward |
| | How business models and platforms shape genres |

Every concept is introduced by **bridging from something the learner has felt as a player**
(e.g. "that 'one more run' itch is a meta loop paying out").

## 3. Learning format (per lesson)

1. **Why it matters** — a moment every player recognizes.
2. **Defining traits & concepts** — clear prose, tables, examples from real games.
3. **▶ Core loop** — an animated, narrated loop diagram rendered by `<CoreLoop>` (captions +
   optional voice narration via the browser's Speech API). The course's built-in "video".
4. **🧬 Genre DNA** — a `<GenreRadar>` chart comparing the genre with its neighbours on six
   consistent axes (reflexes, strategy, story, exploration, progression, social).
5. **Landmark games** — a short table of milestones and why each matters.
6. **🎬 Watch** — optional curated video (`<VideoEmbed>`), **only** with a verified YouTube ID.
7. **Common misconceptions**.
8. **Quiz** — 4–5 questions via `<Quiz>`, with explanations.
9. **Key takeaways** + mark complete (progress stored in `localStorage`).

Each module ends with a **Play Lab** (`lab.md`): a guided play-and-analyze session with a
`<Worksheet>` and a paper design exercise. No code, no purchases required (free options listed).

## 4. Curriculum (progression)

The order is deliberate: **vocabulary → genres by family (from most "physical" to most
"systemic" to most "social") → the genres named after games → where genres live (platforms & stores) → how genres blend and evolve →
capstone.**

| # | Module | Play Lab | Depends on |
| --- | --- | --- | --- |
| 00 | Start Here — genre as a contract, core loops & MDA, playing like a designer | — | — |
| 01 | Action — platformers, shooters, fighting, action-adventure | feel the controls | 00 |
| 02 | Adventure & Narrative — point-and-click, IF & visual novels, walking sims | map the branches | 00 |
| 03 | Role-Playing Games — WRPG, JRPG, action RPG & looters, MMORPG | break down a progression system | 00 |
| 04 | Strategy — RTS, 4X & grand strategy, tactics, tower defense, deckbuilders | count the decisions | 00 |
| 05 | Simulation & Management — life, vehicle, builders/tycoons, cozy farming | trace the economy | 00 |
| 06 | Sports, Racing & Rhythm | arcade vs sim | 01 |
| 07 | Puzzle & Casual — logic, physics, match-3, idle | design a puzzle on paper | 00 |
| 08 | Survival, Horror & Sandbox | tension curves | 01, 03 |
| 09 | Genres Named After Games — roguelikes, metroidvanias, soulslikes | one run, three times | 01, 03 |
| 10 | Multiplayer & Competitive — MOBA, BR & extraction, hero shooters, party | watch the meta | 01, 04 |
| 11 | Platforms & Storefronts — Steam tags & micro-genres, itch.io & jams, consoles & handhelds, mobile, VR & web | store safari | 00 |
| 12 | Genre Design & Evolution — hybrids, motivation, business models, history | genre collision | all genre modules |
| 13 | Capstone: Genre Remix — research, concept doc, paper prototype & pitch | (the capstone) | all |

Plus **Reference**: glossary, genre map & decision guide, one-page genre cheat sheets, an **A–Z genre atlas**
(~90 genres including niche and micro-genres without a full lesson), further resources.

Estimated effort: ~28–33 hours total (≈ 1.5–2.5 h per module including the Play Lab, capstone ≈ 5 h).

## 5. Tech choices (and why)

| Concern | Choice | Reason |
| --- | --- | --- |
| Course site | **VitePress 1.6** | Markdown + Vue components, fast, static → free hosting |
| "Video" | `<CoreLoop>` animated SVG + Web Speech narration | Never goes stale, no hosting, accessible transcript |
| Data viz | `<GenreRadar>` inline SVG | Same six axes everywhere, so genres are comparable |
| Labs | `<Worksheet>` (localStorage) | Play-and-analyze needs notes, not code |
| Progress | `localStorage` | No accounts, no backend |

What this course deliberately does **not** have (compared to a programming course): code labs,
dev containers, CI for labs. Making games is touched on in the capstone as paper prototyping only.

## 6. Free hosting

* **Course site** → GitHub Pages (workflow in `.github/workflows/deploy-docs.yml`).
  Alternatives: Cloudflare Pages, Netlify (`netlify.toml` included), Vercel.

## 7. Repository layout

```
SPEC.md                    ← this file (master spec)
README.md                  ← quick start for learners & maintainers
package.json               ← site scripts
docs/
  SPEC.md                  ← site/platform spec + authoring guide
  .vitepress/              ← config, course manifest, theme & components
  index.md                 ← landing page
  start/                   ← module 00 (+ SPEC.md)
  modules/NN-slug/         ← one folder per module: SPEC.md, index.md, lessons, lab.md
  reference/               ← glossary, genre map, cheat sheets (+ SPEC.md)
scripts/                   ← verify-lessons, verify-videos
.github/workflows/         ← docs deploy
```

`SPEC.md` files inside `docs/` are excluded from the published site.

## 8. Definition of done (course level)

- [ ] Every lesson listed in `docs/.vitepress/course.ts` exists and follows the lesson template.
- [ ] Every module has a `SPEC.md`, `index.md` (overview), lessons, and `lab.md` (except the capstone).
- [ ] Every `<VideoEmbed>` ID is verified to exist.
- [ ] `npm run verify:lessons` passes and `npm run docs:build` succeeds with no dead links.

## Spec index

| Part | Spec |
| --- | --- |
| Site / platform / authoring | [docs/SPEC.md](docs/SPEC.md) |
| 00 Start Here | [docs/start/SPEC.md](docs/start/SPEC.md) |
| 01 Action | [docs/modules/01-action/SPEC.md](docs/modules/01-action/SPEC.md) |
| 02 Adventure & Narrative | [docs/modules/02-adventure-narrative/SPEC.md](docs/modules/02-adventure-narrative/SPEC.md) |
| 03 Role-Playing Games | [docs/modules/03-rpg/SPEC.md](docs/modules/03-rpg/SPEC.md) |
| 04 Strategy | [docs/modules/04-strategy/SPEC.md](docs/modules/04-strategy/SPEC.md) |
| 05 Simulation & Management | [docs/modules/05-simulation/SPEC.md](docs/modules/05-simulation/SPEC.md) |
| 06 Sports, Racing & Rhythm | [docs/modules/06-sports-racing-rhythm/SPEC.md](docs/modules/06-sports-racing-rhythm/SPEC.md) |
| 07 Puzzle & Casual | [docs/modules/07-puzzle-casual/SPEC.md](docs/modules/07-puzzle-casual/SPEC.md) |
| 08 Survival, Horror & Sandbox | [docs/modules/08-survival-horror-sandbox/SPEC.md](docs/modules/08-survival-horror-sandbox/SPEC.md) |
| 09 Genres Named After Games | [docs/modules/09-named-genres/SPEC.md](docs/modules/09-named-genres/SPEC.md) |
| 10 Multiplayer & Competitive | [docs/modules/10-multiplayer/SPEC.md](docs/modules/10-multiplayer/SPEC.md) |
| 11 Platforms & Storefronts | [docs/modules/11-platforms/SPEC.md](docs/modules/11-platforms/SPEC.md) |
| 12 Genre Design & Evolution | [docs/modules/12-genre-design/SPEC.md](docs/modules/12-genre-design/SPEC.md) |
| 13 Capstone | [docs/modules/13-capstone/SPEC.md](docs/modules/13-capstone/SPEC.md) |
| Reference | [docs/reference/SPEC.md](docs/reference/SPEC.md) |
