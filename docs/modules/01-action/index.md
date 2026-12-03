# Module 01 — Action

> Games of timing, aim and nerve. In this module you learn why some controls feel *tight* and others
> *mushy*, and how four big genre families turn split-second execution into very different
> experiences.

## What you'll learn

- Recognize action games as genres of **execution under time pressure**: timing, aim and spacing.
- Name the **game feel** levers designers tune: input latency, animation priority, coyote time,
  input buffering, hit-stop, screen shake, i-frames, recoil and aim assist.
- Distinguish platformers, shooters, fighting games, beat 'em ups and action-adventures by their
  **core verbs and core loops**.
- Explain how forgiveness systems make hard games feel fair rather than cruel.

## Why this family matters

Action is where most players first fell in love with games, and where the industry learned to make
interaction feel good *in itself*. Before story, before progression, before other players, there is
the question: does pressing this button feel right? Every genre later in the course borrows from the
answers found here. Soulslikes inherit fighting-game frame timing, battle royales inherit shooter
gunfeel, and metroidvanias inherit the platformer's jump.

Action games are also the clearest place to practise the core skill of this course: noticing the
invisible design choices behind a feeling. In [Play like a designer](/start/play-like-a-designer)
you learned to observe; here you put that to work on the most physical genres of all.

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Platformers](/modules/01-action/01-platformers) | The jump as a bundle of tunable levers, and levels that teach without words |
| 2 | [Shooters (FPS, TPS & shmups)](/modules/01-action/02-shooters) | Aim as the core verb: gunfeel, time-to-kill, and three camera traditions |
| 3 | [Fighting games & beat 'em ups](/modules/01-action/03-fighting-brawlers) | Frames, spacing and mind games, from 1v1 duels to co-op brawlers |
| 4 | [Action-adventure, hack-and-slash & stealth](/modules/01-action/04-action-adventure) | Combat plus exploration, puzzles and story, held together by lock-and-key design |
| Lab | [Play Lab: feel the controls](/modules/01-action/lab) | Play two action games and dissect their controls like a designer |

## The family at a glance

<GenreRadar title="The action family" :genres="[
  { name: 'Platformer', values: [5, 1, 1, 2, 2, 1] },
  { name: 'FPS campaign', values: [5, 2, 3, 2, 2, 1] },
  { name: 'Fighting', values: [5, 4, 1, 0, 1, 4] },
  { name: 'Action-adventure', values: [4, 2, 4, 4, 3, 1] },
]" />

Every action genre spikes on **Reflexes**; that is what makes them a family. What separates them is
everything else. Fighting games add deep **Strategy** and are built around another human.
Action-adventures soften the reflex demand and add **Story** and **Exploration**. Platformers and
campaign shooters stay closest to pure execution.

| Genre | Core verb | Main threat | Signature feel lever |
| --- | --- | --- | --- |
| Platformer | Jump | Falling, hazards | Jump arc, coyote time |
| Shooter | Aim | Being shot first | Time-to-kill, hit feedback |
| Fighting | Strike, block, throw | A thinking opponent | Frame data, hit-stop |
| Action-adventure | Explore and fight | Enemies, puzzles, getting lost | Lock-and-key items, lock-on |

## Prerequisites

Module 00, especially [Anatomy of a game: loops & MDA](/start/anatomy-of-a-game). No special
skills or equipment needed; a controller helps for the Play Lab but a keyboard works too.

## Play Lab teaser

In [Play Lab: feel the controls](/modules/01-action/lab) you play two free action games for ten
minutes each, then take their controls apart: how fast they respond, how forgiving they are, and how
they sell impact. You finish by redesigning a jump or an attack on paper to feel heavier or snappier
by changing three named parameters.
