# Module 04 — Strategy

> Strategy games are machines for producing **interesting decisions**. This module shows you how
> RTS, 4X, tactics, tower defense and card games each build those decisions out of the same small
> set of levers — and why they feel so different anyway.

## What you will learn

- Why the designer Sid Meier's often-quoted idea of a game as "a series of interesting decisions"
  is the best lens for the whole strategy family — and what makes a decision *interesting* rather
  than obvious or random.
- The shared levers: **information** (fog of war vs perfect information), **economy**, **tempo**,
  **counters and asymmetry**, **randomness** (input vs output), and **snowballing vs catch-up**.
- How real-time pressure (RTS), the long arc of a civilization (4X), a handful of soldiers on a grid
  (tactics), a maze of towers (tower defense) and a shuffled deck (deckbuilders) express those levers.
- How strategy genres keep splitting and recombining: the RTS gave birth to the MOBA, the
  auto-battler and a great deal of tower defense.

## Why this family matters

Action games ask *can you do it?* Strategy games ask *what should you do?* That shift — from
execution to judgment — is one of the biggest dials in game design. Even if you never play a
4X game, the vocabulary from this module shows up everywhere: the skill tree in an RPG is an
economy decision, the build in a roguelike is a deck, the upgrade choice in a shooter is a counter.

Strategy is also where you can see a game's **systems** most clearly. Units, costs, timers and
probabilities are usually on screen as numbers, so you can reason about the design while you play.
That makes this module the best place to practise the "play like a designer" habits from
[Module 00](/start/play-like-a-designer).

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Real-time strategy](/modules/04-strategy/01-rts) | Economy and armies under a ticking clock: macro, micro, scouting and counters |
| 2 | [4X & grand strategy](/modules/04-strategy/02-4x-grand-strategy) | Explore, expand, exploit, exterminate — and the pull of "one more turn" |
| 3 | [Turn-based tactics](/modules/04-strategy/03-tactics) | A small squad on a grid, where every move and every percentage matters |
| 4 | [Tower defense & auto-battlers](/modules/04-strategy/04-tower-defense-autobattlers) | Plan, then watch: strategy without direct control |
| 5 | [Card games & deckbuilders](/modules/04-strategy/05-card-deckbuilders) | Strategy you shuffle: curves, synergies and the art of the draft |
| Lab | [Play Lab: count the decisions](/modules/04-strategy/lab) | Log every decision you make in 20 minutes of play |

## The family at a glance

<GenreRadar title="The strategy family" :genres="[
  { name: 'RTS', values: [4, 5, 1, 2, 2, 4] },
  { name: '4X', values: [0, 5, 2, 4, 3, 2] },
  { name: 'Tactics', values: [0, 5, 3, 1, 4, 0] },
  { name: 'Deckbuilder', values: [0, 5, 1, 1, 3, 0] },
]" />

Every member of the family maxes out **Strategy** — that is what makes them a family. What
separates them is everything else. RTS is the only one with real reflex pressure and a strong
competitive scene. 4X spreads into exploration across a huge map. Tactics games carry the most
story and lean on a squad you grow attached to. Deckbuilders strip almost everything away except
the decision in front of you.

| Genre | Time model | Scale | Information | Main source of uncertainty |
| --- | --- | --- | --- | --- |
| RTS | Real time | Base and army | Hidden (fog of war) | The opponent's choices |
| 4X / grand strategy | Turns (or pausable real time) | Empire or nation | Mostly hidden | Rivals, the map, events |
| Tactics | Turns | A squad of units | Partial or perfect | Hit chances, enemy intent |
| Tower defense | Real time, in waves | A map and a maze | Usually known in advance | Wave composition, your own planning |
| Card games / deckbuilders | Turns | A hand of cards | Hidden (the shuffle) | The draw |

## Prerequisites

[Module 00 — Start Here](/start/), especially
[Anatomy of a game: loops & MDA](/start/anatomy-of-a-game). No strategy experience is needed;
each lesson starts from moments you are likely to have felt in any game with choices.

## Play Lab teaser

In [Play Lab: count the decisions](/modules/04-strategy/lab) you play a free strategy game
(0 A.D., Freeciv, Battle for Wesnoth, Super Auto Pets or anything you already own) for twenty
minutes and log **every decision**: what options you saw, what you knew, and what you chose. Then,
on paper, you design a three-unit counter triangle and a catch-up mechanic for a game that
snowballs too hard.
