# Module 09 — Genres Named After Games

> Roguelikes, metroidvanias and soulslikes: three of the most influential genres of the modern era,
> each named after the game that defined it — and the story of how a single game becomes a whole
> genre.

## What you'll learn

- What makes a **roguelike** (and a **roguelite**): runs, permadeath, procedural generation, and
  the meta loop behind "one more run".
- How a **metroidvania** turns a map into a puzzle with ability gates, backtracking and sequence
  breaking.
- The systems behind a **soulslike** — stamina, checkpoints, corpse runs, interconnected worlds —
  and the difficulty debate, from both sides.
- How genre labels are **born, named and drift**, and how to tell a lasting genre from a passing
  trend.

## Why these genres matter

Most genre names describe content or mood: horror, sports, strategy. The genres in this module are
different. They are named after *specific games* — Rogue, Metroid and Castlevania, Demon's Souls
and Dark Souls — because each of those games invented a combination of systems that had no name
yet. That makes them the perfect case studies for how genres actually form.

They also share something deeper: all three are about **learning through repetition**. A roguelike
makes you replay with a shuffled deck, a metroidvania makes you revisit places with new eyes, and a
soulslike makes you retry a challenge until you understand it. Each one has a different answer to
the same question: *how do you make failure and repetition feel like progress?*

These ideas have spread far beyond their origins. Today you will find roguelike runs in
deckbuilders, metroidvania maps in horror games, and soulslike combat in shooters. Once you know the
core loops, you will spot them everywhere.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Roguelikes & roguelites](/modules/09-named-genres/01-roguelikes) | Runs, permadeath, procedural generation, and the meta loop |
| 2 | [Metroidvanias](/modules/09-named-genres/02-metroidvanias) | A connected world where new abilities are keys |
| 3 | [Soulslikes](/modules/09-named-genres/03-soulslikes) | Hard-but-fair combat, corpse runs, and who difficulty is for |
| 4 | [How a game becomes a genre](/modules/09-named-genres/04-how-genres-are-born) | Breakthroughs, clones, labels, drift, and trends |
| Lab | [Play Lab: one run, three times](/modules/09-named-genres/lab) | Play three runs of a free roguelike and log what changed |

## Family comparison

<GenreRadar title="The named genres side by side" :genres="[
  { name: 'Roguelike', values: [3, 4, 1, 3, 4, 0] },
  { name: 'Metroidvania', values: [4, 2, 2, 5, 4, 0] },
  { name: 'Soulslike', values: [5, 3, 2, 4, 3, 2] },
]" />

All three are mostly solo experiences with strong **Progression**. The differences are telling:
roguelikes lean on **Strategy** (adapting to a shuffled run), metroidvanias max out
**Exploration** (the map is the puzzle), and soulslikes push **Reflexes** to the top while adding
a light **Social** layer through messages and summons.

| | Roguelike | Metroidvania | Soulslike |
| --- | --- | --- | --- |
| Named after | Rogue (1980) | Metroid (1986) + Castlevania: Symphony of the Night (1997) | Demon's Souls (2009) / Dark Souls (2011) |
| What repeats | The whole run, freshly generated | Rooms you revisit with new abilities | A stretch of level or a boss fight |
| What you keep | Knowledge (plus unlocks, in roguelites) | Abilities and map knowledge | Levels, gear, shortcuts — and knowledge |
| Cost of failure | The run | Usually small: back to a save point | Your carried currency, if you die again |

## Prerequisites

- [Module 00 — Start Here](/start/), especially [Anatomy of a game: loops & MDA](/start/anatomy-of-a-game).
- [Module 01 — Action](/modules/01-action/) for game feel and the platformer loop.
- [Module 03 — Role-Playing Games](/modules/03-rpg/) for progression systems, stats and builds.

## Play Lab teaser

In [Play Lab: one run, three times](/modules/09-named-genres/lab) you will play **three runs** of a
free roguelike or roguelite and log exactly what changed between them: what you *learned* versus
what you *unlocked*. Then, on paper, you will design a meta-progression system that rewards skill
without making runs trivial.
