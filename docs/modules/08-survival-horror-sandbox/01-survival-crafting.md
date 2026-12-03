# Survival & crafting

> After this lesson you can explain how scarcity, needs meters and crafting trees turn "stay alive"
> into a compelling goal, describe the rhythm of a survival day, and analyse why survival games become
> so different when other players share the world.

## Why it matters

The sun is setting. You have a stone axe, a few pieces of wood, and an empty stomach. You know that
when night falls, things will come out of the dark, and you have nowhere to hide. So you dig into a
hillside, wall yourself in with dirt, and spend your first night listening to sounds outside your
crude little shelter. The next morning you step out, and the world feels different: you survived it.

That first night is one of the defining experiences of modern gaming, and the survival-crafting
genre is built to give it to you. It turns the most basic goal there is, **stay alive**, into a
long arc of growing competence: from scrabbling for berries to running a fortified base with farms,
furnaces and tools you forged yourself.

For designers, survival games are a masterclass in **scarcity** and **self-directed goals**. Nobody
tells you to build a house. The world makes you want one. That shift, from goals given to goals felt,
is the thread running through this whole module.

## Defining traits

A survival-crafting game drops you into a hostile world with little or nothing, and asks you to
**gather resources, craft tools and shelter, and manage your needs** to stay alive and push further.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Gathering resources from the world | Hunger, thirst, temperature or sanity meters | A fixed linear story path |
| Crafting tools and items from those resources | A day-night cycle with a more dangerous night | Hand-designed levels |
| A real threat of death or loss | Base building | Fast, twitch-only combat as the main focus |
| A world large enough to explore | Procedurally generated maps | Clearly marked objectives for everything |

The genre overlaps heavily with the [sandbox](/modules/08-survival-horror-sandbox/03-sandbox-open-world)
(Minecraft is both) and with [horror](/modules/08-survival-horror-sandbox/02-horror) (scarcity and
vulnerability create dread). What sets survival-crafting apart is that **maintenance is the
gameplay**: keeping yourself fed, warm and safe is the challenge, not a side task.

## The levers of survival

### Needs meters

Hunger, thirst, temperature, stamina, sanity: **needs meters** are timers that steadily drain and
push you back into the world. They give every moment a gentle pressure and a reason to leave the
safety of your base.

The art is in tuning. Too fast, and the game becomes a chore of eating every two minutes. Too slow,
and the survival fantasy disappears. Many games soften needs as you progress: early on, food is a
constant worry; later, a farm makes it a solved problem, and the pressure shifts to bigger threats.
That transition is itself a reward: you feel your competence grow.

### Scarcity and the resource ladder

Survival games arrange resources in a **ladder**: wood leads to stone tools, stone tools let you mine
ore, ore needs a furnace, the furnace unlocks metal tools, metal tools reach rarer materials. Each rung
requires the one below and opens a new region or threat.

| Lever | What it controls | How it feels when tuned well |
| --- | --- | --- |
| **Resource scarcity** | How hard materials are to find | Every find matters, but you are never stuck for long |
| **Crafting tree** | What unlocks what | A visible next goal at every moment |
| **Day-night cycle** | When danger peaks | A natural rhythm: prepare by day, endure by night |
| **Death penalty** | What you lose when you die | High enough to make caution matter, low enough to try again |
| **Biomes and distance** | How far you must travel for better materials | Exploration becomes a calculated risk |

::: tip 🎮 Player's lens
Think about the moment in a survival game when you stopped worrying about food. Did the game get
easier, or did it just change? Usually a new worry took over (a boss, a harsher biome, defending your
base), and the survival pressure moved further out. That is the resource ladder doing its job.
:::

### Base building

A base turns survival into **ownership**. Walls give safety, chests store progress, and decorating
lets you express yourself. A base also gives the world a centre: you explore outward and return home,
and the journey back with a full inventory becomes a small drama of its own.

### The day-night cycle

Many survival games make night the most dangerous time. This produces a strong **rhythm**: daytime
is for gathering and exploring, dusk is a scramble to get home, night is for crafting, building
indoors, or tense survival. Games such as Don't Starve (Klei Entertainment, 2013) push this to the
extreme: in total darkness, you simply die without a light source.

::: info 🛠️ Designer's note
Survival games rarely tell you what to do, but they are full of quiet suggestions. A dark cave says
"come back with torches". An ore you cannot mine yet says "you will need better tools". Designers
call this kind of world-as-tutorial **environmental storytelling** or **affordance**, and it is what
lets an open, goalless world still feel purposeful.
:::

## Multiplayer survival

Add other players and the genre changes completely. Cooperative survival (Valheim, Don't Starve
Together, Minecraft servers) splits tasks: one person farms, another explores, a third builds. The
base becomes a shared project, and stories become shared memories.

Competitive or open survival is harsher. The DayZ mod for ARMA 2 (2012, created by Dean Hall) dropped
players into a zombie-filled country where the most dangerous thing was often another survivor. Every
encounter raised the question: trust them or not? Rust (Facepunch Studios, full release 2018 after
early access from 2013) built a whole genre culture around raiding and defending bases. In these
games, **other players are the real environment**, which is why they score high on the social axis.

These multiplayer survival games also fed directly into later genres: the tense, high-stakes
encounters of DayZ and its descendants influenced the battle royale and extraction shooter (see
[Battle royale & extraction shooters](/modules/10-multiplayer/02-battle-royale-extraction)).

## A short history

The roots of survival-crafting are spread out and debated. Earlier games such as the Finnish
wilderness roguelike UnReal World (1992) simulated hunger and cold long before the genre had a name,
and Infiniminer (2009) inspired Minecraft's block-building. But a few landmarks define the modern form:

- **Minecraft (first public builds 2009, full release 2011)** — Markus Persson's block world, later
  developed by Mojang. Its survival mode, with gathering, crafting, a deadly night and an endless
  procedurally generated world, became the template for the genre and one of the best-selling games
  ever made.
- **Terraria (2011)** — Re-Logic's 2D take, with a stronger focus on bosses and progression.
- **DayZ mod (2012)** — multiplayer survival where other players were the main threat.
- **Don't Starve (2013)** — Klei's stylish, punishing single-player survival with hunger, health and
  sanity meters.
- **Rust (early access 2013, full release 2018)** — raiding, base building and open player conflict.
- **Subnautica (2018)** — Unknown Worlds set survival under an alien ocean, with a hand-crafted world
  and a strong story revealed through exploration, proving survival could be guided and narrative.
- **Valheim (2021)** — Iron Gate's Viking survival game sold millions of copies within weeks of its
  early access launch, popularising co-op survival with boss-driven progression.

## ▶ Core loop

<CoreLoop
  title="The survival loop: gather, craft, shelter, survive, push farther"
  center="Survival day"
  :steps="[
    { label: 'Gather', icon: '🪓', say: 'You head out by day to collect wood, stone, food and anything else the world offers, while keeping an eye on your hunger and the sun.' },
    { label: 'Craft', icon: '🛠️', say: 'Back at camp, you turn raw materials into tools, weapons and supplies. Each new tool climbs one rung on the resource ladder.' },
    { label: 'Build shelter', icon: '🏠', say: 'You build or improve your base: walls, a fire, storage. Shelter turns a dangerous world into one with a safe centre.' },
    { label: 'Survive night', icon: '🌙', say: 'Darkness falls and danger peaks. You defend, hide or work indoors, and the tension makes reaching morning feel like an achievement.' },
    { label: 'Explore farther', icon: '🧭', say: 'With better gear, you push into new areas with richer resources and harder threats. They demand new materials, and the loop begins again on a higher rung.' },
  ]"
/>

The loop is a spiral rather than a circle: each pass takes you farther from home and higher up the
crafting tree. When the spiral stops (you have everything and nothing threatens you), many players
naturally shift into creative building, which is where survival turns into sandbox.

## Genre DNA

<GenreRadar title="Survival-crafting vs its neighbours" :genres="[
  { name: 'Survival-crafting', values: [3, 3, 1, 5, 4, 3] },
  { name: 'Survival horror', values: [3, 2, 4, 3, 2, 0] },
  { name: 'Sandbox', values: [2, 3, 0, 5, 3, 3] },
  { name: 'Farming / cozy', values: [1, 2, 2, 3, 4, 1] },
]" />

Survival-crafting is a broad shape: high **Exploration** and **Progression**, moderate everything
else. Its social score reflects how central co-op and multiplayer servers have become. Survival
horror keeps the vulnerability but trades the open world for story. Sandboxes keep the world but
remove the pressure. Farming games share the loop of gathering and growing but replace danger with
comfort, which is why some players describe cozy games as "survival with the threat removed".

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Minecraft | 2009 (public builds), 2011 (release) | The template: gather, craft, survive the night, in an endless world |
| DayZ (ARMA 2 mod) | 2012 | Other players as the main threat; influenced battle royales |
| Don't Starve | 2013 | Needs meters including sanity; harsh, stylish single-player survival |
| Rust | 2013 (early access), 2018 (release) | Raiding and base defence as a social ecosystem |
| Subnautica | 2018 | Survival with a hand-crafted world and a strong story |
| Valheim | 2021 | Co-op survival with boss-gated progression; a breakout early access hit |

## Common misconceptions

::: warning "Survival games have no goals"
They have few *given* goals, but plenty of *felt* goals. The world constantly suggests the next step:
a cave you cannot light, an ore you cannot mine, a night you are not ready for. Good survival design
makes you want things rather than telling you to get them.
:::

::: warning "More needs meters means more survival"
Each meter is a chore as well as a pressure. Games with many meters must make them interesting
choices, not just repeated maintenance. Many successful survival games use only two or three.
:::

::: warning "Harsh death penalties make better survival"
Losing everything can create unforgettable tension, but it also drives many players away. The best
penalty depends on the audience: hardcore modes, item drops you can recover, or gentler settings
let one game serve several kinds of player.
:::

## Quiz

<Quiz :questions="[
  { q: 'Playtesters complain they spend most of their time eating instead of exploring. Which change best addresses this?', options: ['Remove the day-night cycle', 'Slow the hunger drain and offer ways, such as farming, to make food a solved problem as players progress', 'Add more needs meters', 'Make death more punishing'], answer: 1, explain: 'Needs meters should create gentle pressure, not chores. Letting players solve a need as they progress also turns competence into a reward.' },
  { q: 'Why does the resource ladder make survival games feel purposeful even without a quest list?', options: ['It tells the player exactly what to do', 'Each rung reveals a visible next goal, such as an ore that needs a better tool', 'It shortens the game', 'It removes exploration'], answer: 1, explain: 'The ladder creates felt goals. The world shows you what you cannot do yet, and wanting it is your motivation.' },
  { q: 'What is the main design purpose of a more dangerous night?', options: ['To make the game look better', 'To create a rhythm of preparation by day and tension by night', 'To hide loading', 'To stop players from building'], answer: 1, explain: 'A day-night cycle structures play: gather and explore when it is safe, then endure or work indoors when danger peaks.' },
  { q: 'In games like DayZ and Rust, what most changes the experience compared with single-player survival?', options: ['Better graphics', 'Other players become the most important and unpredictable part of the environment', 'There is no crafting', 'Night is removed'], answer: 1, explain: 'When survivors can help or betray each other, trust and conflict become the core drama, which is why these games score high on social.' },
  { q: 'A player has a fully stocked, fortified base and no remaining threats. What does the loop suggest happens next?', options: ['The game is over', 'Pressure has gone, so many players shift into creative, self-directed building: survival becomes sandbox', 'The player must restart', 'The needs meters stop'], answer: 1, explain: 'When the survival spiral runs out, the open world remains. Many players turn to building for its own sake, which is sandbox play.' },
]" />

## Key takeaways

- Survival-crafting turns **stay alive** into a long arc of growing competence.
- **Needs meters** give constant gentle pressure; tune them so they push you outward rather than
  becoming chores.
- The **resource ladder** and **crafting tree** create felt goals: the world shows you what you cannot
  do yet.
- The **day-night cycle** gives a rhythm of preparation and tension; **base building** gives safety
  and ownership.
- The loop is **gather → craft → build shelter → survive the night → explore farther**, a spiral
  that climbs.
- In multiplayer, **other players become the environment**, and the genre turns social.
