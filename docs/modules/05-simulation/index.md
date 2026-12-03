# Module 05 — Simulation & Management

> Simulation games turn a slice of the world — a household, an aircraft, a city, a farm — into a
> **system you can play with**. This module shows you how they decide what to model, what to leave
> out, and how their economies and feedback loops keep you coming back.

## What you will learn

- What it means to **model a system for play**, and the central tension of the whole family:
  **fidelity vs fun**.
- The difference between a **software toy** (no fixed goal, you play *with* it) and a
  goal-driven game (you play *against* it).
- How economies work: **sources, sinks and converters**, and how **positive and negative feedback
  loops** make systems grow, stall or balance.
- Why simulations are such strong engines of **emergent stories**.
- How **comfort, routine and low stakes** became a design philosophy of their own: the cozy game.

## Why this family matters

Have you ever lost an evening fixing a traffic jam in a city that does not exist, or kept a
virtual family's lives going just to see what would happen next? Simulation games are proof that
people will happily play without enemies, levels or a final boss — as long as there is a system
that responds interestingly to what they do.

For designers, this family is where you learn to think in **systems**: resources flowing in and
out, loops that amplify or dampen, and the choices about what to simulate in detail and what to
abstract away. Those skills apply to every genre with an economy, from RPG crafting to free-to-play
monetization (more in [Business models & genre](/modules/12-genre-design/03-business-models)).

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [Life & social simulation](/modules/05-simulation/01-life-social-sims) | Needs, moods and relationships: the dollhouse as a game |
| 2 | [Vehicle & flight simulation](/modules/05-simulation/02-vehicle-sims) | The fidelity spectrum, and why driving a truck for an hour can be relaxing |
| 3 | [City builders, tycoons & automation](/modules/05-simulation/03-builders-tycoons) | Throughput, bottlenecks and the joy of a system that runs itself |
| 4 | [Cozy games & farming sims](/modules/05-simulation/04-cozy-farming) | Low stakes, abundance and the calendar: designing for comfort |
| Lab | [Play Lab: trace the economy](/modules/05-simulation/lab) | Map every source, sink and converter in a sim |

## The family at a glance

<GenreRadar title="The simulation family" :genres="[
  { name: 'Life sim', values: [0, 2, 3, 2, 3, 1] },
  { name: 'Vehicle sim', values: [3, 2, 0, 2, 1, 1] },
  { name: 'City builder', values: [0, 5, 0, 2, 3, 0] },
  { name: 'Farming/cozy', values: [1, 2, 2, 3, 4, 1] },
]" />

Unlike the strategy family, simulation games do not share a single spike. City builders are as
strategic as any 4X. Vehicle sims are the only members with real reflex demands. Life sims carry
the most story — mostly stories the player invents. Farming and cozy games lean on **progression**:
a farm, a house and relationships that grow day by day.

| Genre | What is simulated | Goal structure | Typical feeling |
| --- | --- | --- | --- |
| Life & social sim | People, needs, relationships | Mostly self-directed (a software toy) | Curiosity, storytelling, care |
| Vehicle sim | A machine and its physics or procedures | Missions, routes, jobs | Competence, calm focus, immersion |
| City builder / tycoon / automation | An economy, a city, a business, a factory | Self-directed or scenario goals | Optimization, growth, control |
| Cozy / farming | A small, gentle world and its routines | Soft goals on a calendar | Comfort, routine, abundance |

## Prerequisites

[Module 00 — Start Here](/start/), especially
[Anatomy of a game: loops & MDA](/start/anatomy-of-a-game). The ideas of economy and snowballing
from [Module 04 — Strategy](/modules/04-strategy/) help but are not required.

## Play Lab teaser

In [Play Lab: trace the economy](/modules/05-simulation/lab) you play a free sim or management game
(OpenTTD, Mindustry, Simutrans, Universal Paperclips, The Sims 4 base game, or anything you own)
for thirty minutes and **diagram every resource**: where it comes from, where it goes, and what
turns one into another. Then you find the loop that makes the game snowball and design a loop to
balance it.
