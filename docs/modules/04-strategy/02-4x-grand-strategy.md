# 4X & grand strategy

> After this lesson you can explain what the four X's stand for, why "one more turn" is so hard to
> resist, why 4X games often get tedious in their final hours, and how grand strategy games turn
> systems into stories.

## Why it matters

It is 11 p.m. You tell yourself you will stop after this turn. But your scientists finish a
technology in two turns, and a settler will reach that river valley in three, and your neighbour's
army is massing on the border so you really should see what they do next... You look up and it is
2 a.m.

That is the most famous feeling in strategy gaming: **"one more turn"**. 4X games are built so
that there is *always* something about to pay off, staggered so that the moment one goal completes,
another is only a turn or two away. Understanding how that works teaches you something about every
game with overlapping timers — from city builders to mobile games.

4X and grand strategy also matter because they operate at the largest scale of any genre. You are
not a soldier or a general; you are a civilization, an empire or a dynasty, across centuries. That
scale creates problems no other genre has to solve: how do you keep the 300th turn as interesting as
the 30th?

## Defining traits

The name comes from a 1993 preview of *Master of Orion* in *Computer Gaming World*, in which the
writer Alan Emrich described the game's essentials as "eXplore, eXpand, eXploit and eXterminate".
The label stuck and was applied backwards to earlier games, including Civilization.

| X | What you do | Feeling |
| --- | --- | --- |
| **eXplore** | Reveal a hidden map, meet other factions, find resources | Curiosity and discovery |
| **eXpand** | Found new cities, colonies or planets | Growth and territory |
| **eXploit** | Develop what you own: build, research, manage the economy | Optimization and compounding |
| **eXterminate** | Defeat rivals militarily (or outcompete them in other ways) | Conflict and dominance |

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Control of a whole civilization or empire | Turn-based play | Direct control of one character |
| A large, initially hidden map | A tech tree spanning eras | Reflex challenges |
| Economy, research and military at empire scale | Diplomacy and AI rivals | Short sessions |
| Several paths to victory | Randomly generated maps | A fixed, authored plot |

Victory conditions matter more than you might think. Many 4X games offer **multiple paths** —
military conquest, scientific achievement, cultural influence, diplomacy — so that a peaceful
player has as much to do as a warlike one.

## Why "one more turn" works

"One more turn" is not magic; it is staggered timers. At any moment, a 4X game has several
progress bars running at different lengths: a building finishing in 2 turns, research in 4, a city
growing in 6, a wonder in 15. Because they never all complete at once, the next payoff is **always
close**. Stopping always means leaving something just short of done.

::: tip 🎮 Player's lens
Next time you play a 4X, notice what you are waiting for at the moment you decide to "just finish
this turn". Almost always, it is a timer that is one or two turns from completing — and when it
completes, a new one has quietly started.
:::

Turn-based play adds a second hook: there is **no time pressure**, so there is no natural moment
of exhaustion. Each turn is a small, self-contained puzzle you can always finish.

## Snowballing and the late-game problem

4X economies **compound**. More cities produce more resources, which build more settlers, which
found more cities. This is a **positive feedback loop**, and it is what makes the early game so
satisfying: your empire visibly grows.

It is also the genre's biggest design problem. Compounding means that a small lead in turn 50
often becomes an unassailable lead by turn 200. The outcome is clear long before the game ends,
but the game still asks you to play out dozens of turns, each with more cities, units and menus
to manage. Players call this **late-game tedium**, and almost every 4X design fights it.

| Problem | Common design responses |
| --- | --- |
| The winner is obvious long before the end | Catch-up mechanics, AI rivals that ally against the leader, late-game crises |
| Too much to manage | Automation, governors, fewer but more important cities |
| Each turn takes longer | Simplified late-game systems, faster victory conditions |
| The early game is the most fun part | Era systems that "reset" some advantages (Humankind, Civilization VII) |

::: info 🛠️ Designer's note
**Snowballing** (positive feedback) and **catch-up mechanics** (negative feedback) are the
central balancing act of the whole strategy family. Too much snowball and games are decided early.
Too much catch-up and early skill feels pointless. Most designers aim for a game where a lead is an
advantage, not a guarantee.
:::

## A short history

- **Empire (1977)** — a mainframe war game by Walter Bright, often cited as an ancestor: explore a
  hidden map, capture cities, produce units.
- **Civilization (1991)** — Sid Meier and Bruce Shelley at MicroProse took inspiration from, among
  other things, a 1980 board game of the same name. Guide a civilization from the Stone Age to the
  space age; the tech tree and "one more turn" became genre fixtures.
- **Master of Orion (1993)** — SimTex's space 4X, the game for which the term was coined.
- **Sid Meier's Alpha Centauri (1999)** — praised for weaving story and philosophy into 4X systems.
- **Civilization IV (2005), V (2010), VI (2016), VII (2025)** — each sequel reinvents parts of the
  formula: hexes and one unit per tile in V, cities spread across districts in VI, era transitions in
  VII.
- **Stellaris (2016)** and **Endless Legend (2014)** — a space 4X from Paradox and a fantasy 4X from
  Amplitude, both strong on asymmetric factions and storytelling events.

## Grand strategy

**Grand strategy** is a close cousin, strongly associated with Paradox Development Studio. Where a
4X usually starts with a single city on an empty map, grand strategy starts you on a **historical
map** as an existing nation — and the clock is usually **pausable real time** rather than turns.

| | 4X | Grand strategy |
| --- | --- | --- |
| Starting point | One settlement, unexplored map | An existing nation on a historical map |
| Time | Usually turn-based | Usually real time with pause and speed controls |
| Exploration | Central | Limited; the map is mostly known |
| Goal | Win via a victory condition | Often open-ended: play your country, your way |
| Focus | Growth and conquest | Diplomacy, internal politics, economy, war |

Key series include **Europa Universalis** (2000, based on a board game by Philippe Thibaut),
**Hearts of Iron** (2002), **Victoria** (2003) and **Crusader Kings** (2004). Crusader Kings is the
extreme case: you play not a country but a **dynasty**, one ruler after another, with personality
traits, scheming relatives and marriages.

The big draw of grand strategy is **emergent narrative**. No writer scripted the story where your
paranoid king imprisoned his own heir, who escaped, married into a rival family and returned twenty
years later with an army. The *systems* produced it, and you assembled it into a story in your
head. Players share these stories online as if they were novels. That is the same phenomenon you
will meet again in life sims and colony sims in [Module 05](/modules/05-simulation/).

## ▶ Core loop

<CoreLoop
  title="The 4X loop: explore, expand, exploit, research, compete"
  center="One more turn"
  :steps="[
    { label: 'Explore', icon: '🧭', say: 'Scouts push back the edge of the map, revealing resources, ruins and rival civilizations. Each discovery suggests a new plan.' },
    { label: 'Expand', icon: '🏘️', say: 'You found new cities in the best spots you have found. More cities mean more production later, but each one is a new border to defend.' },
    { label: 'Exploit', icon: '⚙️', say: 'You develop your territory: buildings, farms, mines and trade routes. This is where your economy compounds.' },
    { label: 'Research', icon: '🔬', say: 'Your scientists unlock new technologies, opening better buildings and units. You choose a path through the tech tree that fits your plan.' },
    { label: 'Compete', icon: '⚔️', say: 'You deal with rivals through diplomacy, trade or war, racing toward a victory condition.' },
    { label: 'Next turn', icon: '⏭️', say: 'You end the turn. Something is always one or two turns from completing, so you start the loop again, just once more.' },
  ]"
/>

## Genre DNA

<GenreRadar title="4X vs grand strategy vs RTS" :genres="[
  { name: '4X', values: [0, 5, 2, 4, 3, 2] },
  { name: 'Grand strategy', values: [0, 5, 3, 2, 3, 1] },
  { name: 'RTS', values: [4, 5, 1, 2, 2, 4] },
]" />

4X and grand strategy share maximum strategy and almost no reflex pressure. 4X leans further into
**exploration** (the hidden map is a core pleasure), while grand strategy scores higher on **story**
because its emergent narratives are a main reason people play, and lower on exploration because the
historical map is known. Both are mostly played solo against AI, though multiplayer exists. The RTS
is the outlier: the same strategic depth, compressed into a short match with real time pressure.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Empire | 1977 | Early ancestor: hidden map, cities, unit production |
| Civilization | 1991 | Defined the genre: tech tree, eras, "one more turn" |
| Master of Orion | 1993 | Space 4X; the game the term "4X" was coined for |
| Europa Universalis | 2000 | Paradox's historical grand strategy in pausable real time |
| Crusader Kings II | 2012 | Dynasties and characters as the engine of emergent stories |
| Stellaris | 2016 | Grand-strategy systems and events applied to a space 4X |

## Common misconceptions

::: warning "4X is just war"
Extermination is only one X. Many players win through science, culture or diplomacy and never
fight a major war. The genre is about managing an empire, not only conquering one.
:::

::: warning "More systems make a better 4X"
Every system multiplies the late-game workload. The best designs add systems that create new
decisions, not just more clicking. A system that only ever has one correct answer is busywork.
:::

::: warning "Grand strategy is just 4X with a history skin"
The starting point, the time model and above all the goal are different. Grand strategy is less
about growing from nothing and more about steering an existing, complicated country — and about
the stories that come out of it.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which design technique most directly creates the urge to play one more turn?', options: ['Realistic graphics', 'Several progress timers of different lengths, so a payoff is always close', 'A very long tutorial', 'Random events every turn'], answer: 1, explain: 'Because timers are staggered, the next payoff is always one or two turns away. Stopping means leaving something unfinished.' },
  { q: 'Why do many 4X games become tedious in the late game?', options: ['The music gets repetitive', 'Compounding economies make the winner clear early, while the amount to manage keeps growing', 'Players run out of technologies', 'The map becomes smaller'], answer: 1, explain: 'Positive feedback loops snowball an early lead, and more cities mean more decisions per turn. The result can be many long turns with a foregone conclusion.' },
  { q: 'An AI that forms alliances against whoever is winning is an example of what?', options: ['A positive feedback loop', 'A catch-up mechanic (negative feedback)', 'Fog of war', 'A victory condition'], answer: 1, explain: 'Negative feedback pushes back against the leader, keeping the outcome uncertain for longer.' },
  { q: 'Which description fits grand strategy better than classic 4X?', options: ['Start with one settler on an unexplored map', 'Start as an existing nation on a historical map, often in pausable real time', 'Control one hero in real time', 'Play a single short match against one opponent'], answer: 1, explain: 'Grand strategy games like Europa Universalis start from history rather than from nothing, and usually run in real time with pause.' },
  { q: 'A player tells a long story about a scheming uncle who stole their throne in Crusader Kings. No writer scripted it. What is this called?', options: ['Linear narrative', 'Emergent narrative', 'Environmental storytelling', 'A cutscene'], answer: 1, explain: 'Emergent narrative arises from systems interacting. The game supplies characters and rules; the story appears from play.' },
]" />

## Key takeaways

- **4X** = eXplore, eXpand, eXploit, eXterminate — a term coined by Alan Emrich in 1993 for
  Master of Orion and applied backwards to Civilization (1991).
- **"One more turn"** comes from staggered timers: a payoff is always close.
- Compounding economies create **snowballing**, which makes the early game exciting and the late
  game risk becoming tedious; **catch-up mechanics** push back.
- **Grand strategy** (Paradox's Europa Universalis, Crusader Kings) starts from history, runs in
  pausable real time and excels at **emergent narrative**.
- The design challenge of the biggest strategy games is keeping turn 300 as full of interesting
  decisions as turn 30.
