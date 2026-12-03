# Sandboxes & open worlds

> After this lesson you can explain the difference between a sandbox and an open world, describe how
> systemic design produces emergent stories nobody wrote, and spot the "map full of icons" problem
> that makes some open worlds feel like a to-do list.

## Why it matters

You were supposed to go to the next mission marker. Instead you noticed a hill, wondered what was on
the other side, and climbed it. On the way you found a cave, a strange creature and a view of a tower
you now absolutely have to reach. Two hours later you have not done a single thing the game asked,
and it was the best session you have had in weeks.

Sandboxes and open worlds sell **freedom**: the feeling that the world is yours to explore, shape and
break, and that your story is your own. They are among the most popular and expensive games made
today, and they raise one of the biggest questions in design: **how do you make freedom fun?** Too
little structure and players feel lost; too much and the freedom becomes a checklist.

This lesson closes a thread running through the whole module. Survival games give you goals through
scarcity; horror takes your power away; sandboxes hand you the tools and step back.

## Sandbox versus open world

The two terms are often used interchangeably, but they describe different things:

| | Sandbox | Open world |
| --- | --- | --- |
| **Core idea** | A space and tools for *self-directed* play and creation | A large, continuous world you can *travel freely* |
| **Goals** | Mostly set by the player | Often set by the game (quests, story), pursued in any order |
| **Key question** | "What can I make or do here?" | "Where can I go next?" |
| **Examples** | Minecraft creative mode, Garry's Mod, Roblox experiences, Teardown | The Witcher 3, Red Dead Redemption 2, Elden Ring |
| **Overlap** | Grand Theft Auto, Breath of the Wild, Skyrim: big worlds *and* lots of player freedom to experiment | |

A sandbox is about **freedom of action**; an open world is about **freedom of movement**. Many games
offer both, but keeping them apart helps you analyse a game. Grand Theft Auto has a story campaign
(open world) but players often ignore it to cause chaos with the city's systems (sandbox). Minecraft's
creative mode is pure sandbox, with no story and no threat.

::: tip 🎮 Player's lens
In your favourite open-world game, how much of your time was spent following markers, and how much
doing things the game never asked? If the answer is mostly markers, you were playing an open world.
If it was mostly your own ideas, you were treating it as a sandbox.
:::

## Emergent play and systemic design

The magic of a sandbox is **emergent play**: interesting situations that arise from systems
interacting, rather than being scripted. A designer did not write the story where your physics
contraption launched a car into a river; they built physics, cars and rivers, and let you combine them.

**Systemic design** means building the world from general rules rather than special cases. Fire burns
anything flammable. Metal conducts electricity. Wind pushes anything light. The Legend of Zelda:
Breath of the Wild (Nintendo, 2017) is the landmark example in a big-budget open world: its developers
described a "chemistry engine" of rules about fire, wind, electricity and objects, which the team
described as aiming for **multiplicative** gameplay, where every new system multiplies the
possibilities of the others rather than just adding one more.

| Lever | What it controls | Effect |
| --- | --- | --- |
| **General rules over special cases** | Whether the world behaves consistently | Players can invent solutions the designers never planned |
| **Tools with many uses** | How flexible the player's verbs are | One tool can solve many problems in different ways |
| **Player-set goals** | Whether the game defines success | Players feel ownership; some players feel lost |
| **Visible landmarks** | What draws the eye across the world | Curiosity pulls players onward without a map marker |
| **Consequences that persist** | Whether changes to the world stay | The world becomes a record of your choices |

::: info 🛠️ Designer's note
Systemic worlds are expensive to test, because the number of possible interactions explodes. They
also produce bugs that players love and exploits that break progression. Designers accept some of
this as the cost of emergence, and sometimes celebrate it: speedrunners and creative players often
become a sandbox game's best advertisement.
:::

## Checklist fatigue: the map full of icons

Through the late 2000s and 2010s, many big open worlds settled into a familiar structure: climb a
tower to reveal part of the map, which fills up with icons: collectibles, side activities, outposts
to clear. It is a structure often associated with Ubisoft games such as Assassin's Creed (2007) and
Far Cry 3 (2012), though many publishers used it.

This structure works: it gives clear goals and a satisfying sense of completion. But at its worst it
leads to **checklist fatigue**. Exploration becomes a chore of travelling between markers, discovery
is replaced by revelation (the map tells you what is there, so you never stumble on anything), and
the world starts to feel like a to-do list.

Designers have pushed back in several ways:

- **Landmarks instead of markers.** Breath of the Wild largely relies on what you can see from a high
  point; you mark places yourself.
- **Directions instead of icons.** Elden Ring (2022) gives few objectives and lets the world's
  geography and sightlines guide you.
- **Fewer, denser activities.** Smaller worlds packed with hand-made content rather than repeated
  templates.

## Procedural generation

Many sandboxes generate their worlds by algorithm rather than by hand. **Procedural generation** can
create vast, varied spaces with small teams, and means each player's world is different.

- **Elite (1984)** by David Braben and Ian Bell fitted eight galaxies of star systems onto a home
  computer of the time by generating them from mathematical seeds, an early landmark of open-ended
  space trading and exploration.
- **Minecraft (2009 onwards)** generates practically endless terrain from a seed number, so every new
  world invites exploration.
- **No Man's Sky (2016)** by Hello Games generates a whole universe of planets; its rough launch and
  years of free updates afterward are a case study in how long sandbox games can evolve.

The trade-off: generated worlds can feel samey, because an algorithm cannot invent meaning. The best
procedural games combine generation with hand-made pieces (structures, story, rules) so that variety
is supported by intention.

## A short history

- **Elite (1984)** — free-roaming space trading and combat with a procedurally generated galaxy; no
  set path, your career is your own.
- **Grand Theft Auto III (2001)** — DMA Design (by then part of Rockstar, and the same studio that made
  [Lemmings](/modules/07-puzzle-casual/02-physics-puzzles)) moved the series into 3D and set the
  template for the 3D open-world city: missions anywhere, vehicles, and countless ways to cause chaos.
- **Garry's Mod (2004 as a Half-Life 2 mod; standalone 2006)** — Garry Newman's physics sandbox with no
  goals at all, which became a platform for player-made game modes.
- **Minecraft (2009 onwards)** — its creative mode, with unlimited blocks and no threats, made
  building for its own sake one of the most popular activities in games.
- **The Legend of Zelda: Breath of the Wild (2017)** — a systemic open world built around
  experimentation, physics and chemistry rules, and landmarks instead of icons.

## ▶ Core loop

<CoreLoop
  title="The sandbox loop: set a goal, explore, experiment, surprise"
  center="Sandbox"
  :steps="[
    { label: 'Set own goal', icon: '🎯', say: 'You decide what you want: reach that peak, build a castle, see what happens if you set the grass on fire. The game rarely tells you.' },
    { label: 'Explore', icon: '🧭', say: 'You travel through the world, drawn by landmarks and curiosity, gathering tools, materials and ideas along the way.' },
    { label: 'Experiment', icon: '🧪', say: 'You combine the world rules in new ways. Fire and wind, physics and explosives, blocks and redstone. Consistent systems reward creativity.' },
    { label: 'Emergent outcome', icon: '🎆', say: 'Something happens that nobody scripted: a brilliant solution, a hilarious disaster, a story you will tell your friends.' },
    { label: 'New goal', icon: '✨', say: 'What you saw or made suggests something bigger or stranger to try next, and the loop begins again with a goal of your own.' },
  ]"
/>

The loop depends on step one, which is exactly where some players struggle. Players who enjoy
self-directed goals thrive in sandboxes; players who prefer clear objectives may bounce off. That is
why many sandboxes add light goals (achievements, challenges, a survival mode) as on-ramps.

## Genre DNA

<GenreRadar title="Sandbox vs open world vs survival" :genres="[
  { name: 'Sandbox', values: [2, 3, 0, 5, 3, 3] },
  { name: 'Open-world action-adventure', values: [4, 2, 4, 5, 3, 1] },
  { name: 'Survival-crafting', values: [3, 3, 1, 5, 4, 3] },
]" />

All three share maximum **Exploration**. The sandbox has almost no authored story and a strong social
side (servers, shared creations, player-made modes). The open-world action-adventure starts from the
reference action-adventure profile and pushes exploration to the maximum: it keeps reflexes and story
high, and is usually single-player (see [Action-adventure](/modules/01-action/04-action-adventure)).
Survival-crafting sits between them, adding progression pressure to the sandbox's freedom.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Elite | 1984 | Open-ended space career in a procedurally generated galaxy |
| Grand Theft Auto III | 2001 | The template for the 3D open-world city |
| Garry's Mod | 2004 (mod), 2006 (standalone) | A goal-free physics sandbox that became a platform |
| Minecraft (creative mode) | 2009 onwards | Building for its own sake, in an endless generated world |
| No Man's Sky | 2016 | Procedural universe; a long arc of post-launch updates |
| The Legend of Zelda: Breath of the Wild | 2017 | Systemic, multiplicative open world; landmarks over icons |

## Common misconceptions

::: warning "Bigger worlds are better worlds"
Size without density is just travel time. Many acclaimed open worlds are smaller than their rivals
but packed with things to discover. What matters is how often curiosity is rewarded.
:::

::: warning "Sandboxes have no design"
A sandbox with no goals still needs carefully designed rules, tools and feedback. Emergent play only
happens when the systems are consistent, readable and combinable, which is hard design work.
:::

::: warning "Open world and sandbox mean the same thing"
Open world describes freedom of movement; sandbox describes freedom of action and self-set goals.
A game can be one, the other, or both.
:::

## Quiz

<Quiz :questions="[
  { q: 'A game has a huge map you can cross freely, but every activity is a scripted quest with one solution. How would you classify it?', options: ['A pure sandbox', 'An open world with little sandbox freedom', 'A logic puzzle', 'A survival game'], answer: 1, explain: 'Freedom of movement makes it an open world. Without freedom of action or self-set goals, it is not much of a sandbox.' },
  { q: 'Your open world feels like a to-do list. Players travel from icon to icon and never stumble on anything. Which change most directly addresses this?', options: ['Add more icons', 'Replace many map markers with visible landmarks and let players mark places themselves', 'Make the map larger', 'Add a time limit'], answer: 1, explain: 'Checklist fatigue comes from revelation replacing discovery. Landmarks restore curiosity as the driver of exploration.' },
  { q: 'What does it mean to say a game uses systemic design?', options: ['It has a skill tree', 'The world runs on general rules (fire burns wood, metal conducts) rather than special cases', 'It uses many cutscenes', 'It has a large team'], answer: 1, explain: 'General rules let systems combine, so players can invent solutions the designers never planned. That is the source of emergent play.' },
  { q: 'What is the main trade-off of procedural generation?', options: ['It always needs a large team', 'It creates vast variety cheaply but can feel samey without hand-made meaning', 'It cannot be used for terrain', 'It removes exploration'], answer: 1, explain: 'Algorithms produce variety, not intention. The best procedural games mix generation with hand-crafted elements.' },
  { q: 'Some players bounce off sandbox games because they do not know what to do. What is a common design response?', options: ['Remove all tools', 'Offer light goals such as challenges, achievements or a survival mode as on-ramps', 'Add more procedural generation', 'Hide the map'], answer: 1, explain: 'The sandbox loop begins with setting your own goal. Light goals help players who prefer direction get started without taking freedom away.' },
]" />

## Key takeaways

- **Sandbox** means freedom of action and player-set goals; **open world** means freedom of movement.
  Many games are both.
- **Systemic design** (general rules that combine) produces **emergent play**: stories nobody wrote.
- **Checklist fatigue** happens when map icons replace discovery; landmarks and curiosity are the cure.
- **Procedural generation** creates huge, varied worlds cheaply, but needs hand-made meaning to avoid
  sameness.
- The loop is **set own goal → explore → experiment → emergent outcome → new goal**, and the first
  step is where sandboxes win or lose players.
