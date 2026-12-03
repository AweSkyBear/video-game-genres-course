# Play Lab: trace the economy

> Goal: play thirty minutes of a simulation or management game and draw a map of its economy —
> every **source**, **sink** and **converter** — then find the loop that makes it snowball and
> design a loop to balance it.

## Why this lab

Simulation games hide their machinery behind charming visuals: smiling citizens, ripening crops,
humming conveyor belts. But underneath, almost all of them are **economies**: resources flowing in,
being transformed, and flowing out. Once you can draw that flow, you can explain why a game feels
generous or stingy, why it gets easier (or harder) over time, and where its designers put the
brakes.

## What to play (pick one)

All of these are free. Any sim or management game you already own works too.

| Game | Genre | Where | Notes |
| --- | --- | --- | --- |
| **OpenTTD** | Transport tycoon | Free, open source (Windows, macOS, Linux) | A Transport Tycoon descendant; build a few profitable bus or train routes |
| **Simutrans** | Transport sim | Free, open source | Similar idea with more detailed passenger and freight flows |
| **Mindustry** | Automation + tower defense | Free, open source on desktop | Short, clear production chains; great for spotting bottlenecks |
| **Universal Paperclips** | Incremental / management | Free, in the browser | A tiny economy that grows in surprising directions; text only |
| **The Sims 4** (base game) | Life sim | Free-to-play base game (PC, consoles) | Trace needs, money, skills and time as resources |
| **Palia** | Cozy life sim | Free-to-play | Farming, gathering and crafting economy |
| **Any sim or management game you own** | Any | — | Stardew Valley, Cities: Skylines, RimWorld, Factorio... all work |

::: tip Choosing well
If you have never played a management game, start with **OpenTTD** or **Universal Paperclips**:
both have small, visible economies. Colony sims and big city builders are great but have so many
resources that thirty minutes may only cover a corner.
:::

## Steps (about 60 minutes)

### 1. Set up (5 minutes)

Take a large sheet of paper (or open a drawing tool). Write the name of the game in the middle.
Keep the worksheet below open for notes.

### 2. Play and list resources (15 minutes)

Play normally. Every time you notice something that can **increase or decrease**, write it down:
money, wood, crops, passengers, happiness, energy, time, reputation, research. Include invisible
resources like **time** and **space** — they are often the most important ones.

### 3. Play and draw the flows (15 minutes)

Keep playing, and now draw the economy:

- Draw each resource as a **box**.
- Draw a **tap** (or a circle with an arrow in) for each **source** that creates a resource.
- Draw a **drain** (or a circle with an arrow out) for each **sink** that removes one.
- Draw a **converter** (a small triangle or gear) wherever one resource turns into another, with
  arrows in and out.

By the end you should have a diagram like a plumbing system. It will be messy. That is fine.

### 4. Find the loops (10 minutes)

Look for arrows that eventually lead back to where they started.

- A **positive loop** is one where more of something eventually produces even more of it (more
  money → more vehicles → more money). Mark it with a **+**.
- A **negative loop** is one where more of something eventually produces a counterforce (more
  vehicles → more congestion → less profit per vehicle). Mark it with a **−**.

Circle the **dominant positive loop**: the one that drives most of the game's growth.

### 5. Paper design exercise (15 minutes)

See below.

## Worksheet

<Worksheet id="05-simulation" title="Play Lab: trace the economy" :prompts="[
  { q: 'Which game did you play, for how long, and from what starting point (new game, scenario, existing save)?', hint: 'Early game and late game economies can look very different.' },
  { q: 'List the main resources you found. Which ones were invisible or easy to overlook?', hint: 'Time, space, attention and happiness count as resources.' },
  { q: 'List the sources, sinks and converters. Which sink does the most work to keep the economy from overflowing?', hint: 'Upkeep, consumption, decay, taxes, research costs.' },
  { q: 'What was the bottleneck at the end of your session, and how did you know?', hint: 'The slowest step limits everything downstream.' },
  { q: 'Describe the dominant positive feedback loop in one sentence: more A leads to more B leads to more A.', hint: 'This is usually what makes the game feel like it is growing.' },
  { q: 'Which negative feedback loops push back? Do they feel like fair problems to solve or like arbitrary limits?', hint: 'Think about legibility: could you see why the limit happened?' },
  { q: 'Did any resource pile up with nothing useful to spend it on, or run out constantly? What does that say about sources versus sinks?', hint: 'Pile-ups mean weak sinks; constant shortages mean weak sources or a bottleneck.' },
  { q: 'If you were the designer, what one change would make this economy more interesting after a few hours of play?', hint: 'A new sink, a new converter, a soft cap, a choice between two uses of the same resource.' },
]" />

## Paper exercise: balance the snowball

Take the dominant positive loop you circled.

1. **Describe the snowball (3 minutes).** In two sentences, explain what happens if that loop runs
   unchecked for ten hours of play. Does the game become trivial? Does money stop mattering?
2. **Design a negative loop (7 minutes).** Invent one new rule that pushes back as the player grows.
   Draw it onto your diagram with a **−**. Good balancing loops are **legible** (the player can see
   them coming) and **solvable** (the player can do something about them). Examples of shapes: upkeep
   that grows with size, demand that saturates, pollution that lowers productivity, a wear-and-tear
   sink.
3. **Stress-test it (5 minutes).** Answer: does your rule punish the player for playing well? Does
   it create a new decision, or just a new tax? Can a player avoid it entirely by a trick? Revise once.

::: info 🛠️ Designer's note
The best balancing loops create **new problems to solve** rather than simply slowing the player
down. Traffic in a city builder is a negative loop, but it is also a puzzle, which is why players
enjoy fixing it. A flat tax that grows with size is a negative loop too, but it only feels like a
penalty.
:::

## Stretch goals

- Play the same game for another thirty minutes, later in a session or save. Redraw the diagram.
  Which loops became more important?
- Compare your diagram with one from a different sub-genre (for example, a farming sim versus a
  transport tycoon). Which has more converters? Which relies more on time as a resource?
- Look for a **cozy** design choice in your game: where does it remove scarcity or punishment, and
  what does that do to the economy?

## What you practiced

- Seeing a simulation as an **economy of sources, sinks and converters**.
- Finding **bottlenecks** and naming **positive and negative feedback loops**.
- Designing a **balancing loop** that is legible, solvable and creates a decision rather than a
  penalty.

Next: [Module 06 — Sports, Racing & Rhythm](/modules/06-sports-racing-rhythm/).
