# Video Game Genres

A free course on how video game genres work: what defines each genre, where it came from, why it
feels the way it does, how platforms and storefronts shape it, and how to design with it.

**14 modules · ~55 lessons · 12 Play Labs · an A–Z atlas of ~90 genres · a genre-remix capstone.**
Every lesson combines **text**, an **animated, narrated core-loop walkthrough** (the course's
built-in video), a **Genre DNA radar chart**, a **quiz** and progress tracking.

| # | Module | Play Lab |
| --- | --- | --- |
| 00 | Start Here — genre as a contract, core loops & MDA, playing like a designer | — |
| 01 | Action — platformers, shooters, fighting games, action-adventure & stealth | feel the controls |
| 02 | Adventure & Narrative — point-and-click, interactive fiction & visual novels, walking sims | map the branches |
| 03 | Role-Playing Games — western RPGs, JRPGs, action RPGs & looters, MMORPGs | break down a progression system |
| 04 | Strategy — RTS, 4X & grand strategy, tactics, tower defense & auto-battlers, deckbuilders | count the decisions |
| 05 | Simulation & Management — life sims, vehicle sims, builders & tycoons, cozy farming | trace the economy |
| 06 | Sports, Racing & Rhythm | arcade vs sim |
| 07 | Puzzle & Casual — logic, physics, match-3 & hypercasual, idle | design a puzzle on paper |
| 08 | Survival, Horror & Sandbox | tension curves |
| 09 | Genres Named After Games — roguelikes, metroidvanias, soulslikes | one run, three times |
| 10 | Multiplayer & Competitive — MOBAs, battle royale & extraction, hero shooters, party games | watch the meta |
| 11 | Platforms & Storefronts — Steam tags & micro-genres, itch.io & jams, consoles & handhelds, mobile, VR & web | store safari |
| 12 | Genre Design & Evolution — hybrids, player motivation, business models, history | genre collision |
| 13 | Capstone — **Genre Remix**: research, concept doc, paper prototype & pitch | — |

Plus a **Reference** section: genre map & decision guide, genre cheat sheets, an A–Z **genre atlas**
(including niche and micro-genres such as creature collectors, immersive sims, survivors-likes,
boomer shooters, FMV and hidden-object games), a glossary and further resources.

## For learners

Open the published site (see *Deploy* below) and start at **Start Here**. Play Labs only need a
browser and a game; free options are listed in every lab. Your progress and worksheet notes are
stored in your browser — no account needed.

## Run the site locally

```bash
npm install
npm run docs:dev        # http://localhost:5173
```

Other scripts: `npm run docs:build`, `npm run docs:preview`, `npm run verify:lessons`
(checks every lesson exists and has its core loop, genre chart, quiz and takeaways),
`npm run verify:videos` (checks every embedded YouTube ID still exists).

## Deploy for free

### GitHub Pages (already wired up)

1. Push this folder to a **public** GitHub repository (branch `main`).
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. [`.github/workflows/deploy-docs.yml`](.github/workflows/deploy-docs.yml) builds
   with the correct base path and publishes to `https://<user>.github.io/<repo>/`.

### Alternatives

* **Cloudflare Pages / Vercel**: build command `npm run docs:build`, output `docs/.vitepress/dist`,
  env `NODE_VERSION=24`.
* **Netlify**: [`netlify.toml`](netlify.toml) is included.

## Specs & contributing

The course is spec-driven. Start with [SPEC.md](SPEC.md) (master spec & curriculum); the site and
authoring guide is [docs/SPEC.md](docs/SPEC.md), and every module has its own `SPEC.md`.

The curriculum's single source of truth is [`docs/.vitepress/course.ts`](docs/.vitepress/course.ts).
Interactive components (`<CoreLoop>`, `<GenreRadar>`, `<Quiz>`, `<Worksheet>`, `<VideoEmbed>`,
`<CourseProgress>`) live in `docs/.vitepress/theme/components/`.

## License

Course text: CC BY 4.0 · Code: MIT. (Adjust to taste before publishing.)
