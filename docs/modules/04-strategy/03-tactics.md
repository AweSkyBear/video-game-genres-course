# Turn-based tactics

> After this lesson you can explain how grids, action points and cover create decisions, why a
> missed 95% shot feels like betrayal, how permadeath turns soldiers into characters, and why a game
> with no randomness at all can still be tense.

## Why it matters

Your soldier is in full cover, flanking an alien that has been tormenting your squad for three
turns. The game says **95% to hit**. You take the shot. It misses. The alien turns, steps out and
takes down your best sniper — the one you had named after a friend, who had survived eleven
missions. She is gone for good.

Almost everyone who has played a turn-based tactics game has a story like that, and they tell it
with a strange mix of outrage and affection. That emotional punch — **every move matters, and some
of them hurt** — is the genre's signature. Tactics games shrink strategy down to a handful of units
on a small battlefield, then make each unit precious.

For designers, tactics games are a masterclass in three things: **turning space into decisions**
(grids, cover, positioning), **handling randomness** (hit chances and how players perceive them),
and **building attachment through mechanics** rather than cutscenes.

## Defining traits

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Turn-based play, usually alternating sides | A grid (square or hex) | Real-time pressure |
| A small squad of individually controlled units | Cover, elevation and flanking | Base building at RTS scale |
| Positioning as a core decision | Hit chances shown as percentages | Huge armies |
| Combat resolved by rules you can inspect | Character growth between missions, permadeath | Twitch reflexes |

The difference from 4X is **scale**. A 4X game asks you to manage a civilization; a tactics game
asks you to manage six people in one firefight. The difference from an RTS is **time**: you can
think as long as you like, so the game can demand far more precise reasoning about each move.

## The levers of a tactics game

| Lever | What it does | Example of the decision it creates |
| --- | --- | --- |
| **Grid** | Makes distance and position countable | "If I move here, can the enemy reach me next turn?" |
| **Action points** | Limits what each unit can do per turn | Move twice, or move once and shoot? |
| **Cover & flanking** | Position changes defense and offense | Advance into exposure to get an angle |
| **Line of sight & overwatch** | What units can see and react to | Set a trap instead of attacking |
| **Hit chance** | Uncertain outcomes | Take the safe 65% shot or reposition for 85%? |
| **Enemy intent** | How much you know about the enemy's next move | Into the Breach shows it; XCOM hides it |
| **Permadeath** | Lost units are gone for good | Retreat a wounded veteran or risk them for the objective |

A good tactics turn rarely has an obvious best move. Each unit's action changes the options of the
next, so a turn is a little puzzle: *in what order* do I act, and what do I leave myself exposed to?

## The psychology of the missed 95%

Players are not good at probability. A 95% shot misses one time in twenty — over a long campaign,
you *will* see it happen, probably several times. But players remember those misses vividly and
forget the nineteen hits. Many also feel that a shown percentage is a **promise**, and a miss is
the game breaking it.

Designers respond in different ways:

- **Embrace it.** XCOM leans into the drama. Its percentages are part of the tension, and the
  stories players tell are partly about the misses.
- **Bend the odds quietly.** Some games adjust the numbers behind the scenes. Fan analysis of
  several Fire Emblem games suggests displayed hit rates are skewed so high chances hit more often
  than shown, and the 2012 XCOM has been reported to give hidden help on lower difficulties.
  These claims come from player research and developer interviews, and details vary by game.
- **Remove it.** Into the Breach (2018) makes almost every outcome certain and shows you exactly what
  each enemy will do next turn. The challenge becomes a puzzle of **perfect information**.

::: info 🛠️ Designer's note
Randomness that happens **before** you decide (which units the map gives you, which enemies
appear) is called **input randomness**. It creates new problems to solve. Randomness that happens
**after** you decide (does the shot hit?) is **output randomness**. It creates drama but can make
good decisions feel worthless. Into the Breach is a study in removing output randomness while
keeping plenty of input randomness, so the game stays fresh without ever feeling unfair.
:::

::: tip 🎮 Player's lens
Think of a time you lost a unit to a bad roll. Did you blame the game or yourself? Now think about
whether you had a safer option you skipped. Well-designed tactics games try to ensure that, more
often than not, the honest answer is *yes* — the risk was visible and you chose to take it.
:::

## Permadeath and attachment

When a lost unit is gone forever, every decision about that unit carries weight. Permadeath also
does something sneakier: it turns generic soldiers into **characters**. You named them, you levelled
them up, you remember the mission where they saved the squad. No writer gave them a backstory — the
mechanics did, through the stories you told yourself.

Some series make permadeath optional. Fire Emblem's later games offer a **Casual mode** in which
fallen units return after the battle, and many players happily use it. Neither choice is the "real"
way to play; they create different experiences.

## A short history

Tactics games have deep roots in tabletop wargames and in Japanese strategy RPGs, and the two
lineages developed largely in parallel.

- **Fire Emblem (1990)** — Intelligent Systems' Famicom game combined grid tactics with named
  characters and permanent death, establishing the Japanese strategy RPG.
- **X-COM: UFO Defense (1994)** — released in Europe as *UFO: Enemy Unknown*, by Julian and Nick
  Gollop's Mythos Games, published by MicroProse. Turn-based squad combat with action points and
  destructible terrain, wrapped in a strategic layer of base management. The Gollops had explored
  similar ideas in *Laser Squad* (1988).
- **Final Fantasy Tactics (1997)** — Square's isometric tactics RPG with a job system and a dense
  political story.
- **Advance Wars (2001)** — Intelligent Systems again, on the Game Boy Advance: clean, readable
  army-scale tactics building on the Japan-only *Famicom Wars* (1988).
- **XCOM: Enemy Unknown (2012)** — Firaxis' reimagining streamlined the original with two-action
  turns, cover icons and visible hit chances, and revived the genre in the West.
- **Into the Breach (2018)** — Subset Games' tiny 8×8 grids with telegraphed enemy attacks proved
  that perfect information can be gripping.

Tactics also blends easily with other genres: tactics RPGs (see [JRPGs](/modules/03-rpg/02-jrpgs)),
roguelike tactics, and tactical layers inside 4X and grand strategy.

## ▶ Core loop

<CoreLoop
  title="The tactics loop: plan, position, act, react, assess"
  center="Tactics turn"
  :steps="[
    { label: 'Plan', icon: '🧠', say: 'You read the battlefield: enemy positions, cover, threats and objectives. Then you decide what this turn needs to achieve.' },
    { label: 'Position', icon: '🧱', say: 'You move units into cover and onto good angles. Positioning is usually the most important decision, because it shapes every option afterwards.' },
    { label: 'Act', icon: '🎯', say: 'You spend action points to attack, heal, or set up overwatch. The order in which units act matters as much as what they do.' },
    { label: 'Enemy turn', icon: '👾', say: 'The enemy responds. Every gap you left in your defense is tested, and you find out whether your plan held.' },
    { label: 'Assess', icon: '📋', say: 'You take stock of wounds, losses and the new situation. Then a fresh turn begins with a new puzzle.' },
  ]"
/>

Between missions, many tactics games add a **meta loop**: heal and promote soldiers, research new
equipment, manage a base. That outer loop is where permadeath really bites — losing a veteran costs
you every hour you invested in them.

## Genre DNA

<GenreRadar title="Tactics vs JRPG vs 4X" :genres="[
  { name: 'Tactics', values: [0, 5, 3, 1, 4, 0] },
  { name: 'JRPG', values: [1, 4, 5, 3, 5, 0] },
  { name: '4X', values: [0, 5, 2, 4, 3, 2] },
]" />

Tactics keeps the 4X's maximum strategy and zero reflexes but trades exploration for **progression**:
your units grow between missions. Compared with a JRPG, tactics games usually carry less story and
less world to explore but demand much deeper positional thinking in each fight. Most are
single-player, though competitive and co-op tactics exist.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Fire Emblem | 1990 | Grid tactics with named characters and permadeath |
| X-COM: UFO Defense | 1994 | Squad tactics, action points and a strategic base layer |
| Final Fantasy Tactics | 1997 | Isometric tactics RPG with a job system and rich story |
| Advance Wars | 2001 | Readable, elegant army tactics on a handheld |
| XCOM: Enemy Unknown | 2012 | Two-action turns, cover and visible odds; revived the genre |
| Into the Breach | 2018 | Perfect information and telegraphed attacks |

## Common misconceptions

::: warning "A 95% shot should never miss"
It should miss about one time in twenty. The problem is perception, not math. Designers can show
odds differently, quietly adjust them, or remove output randomness — but they cannot make players
feel probability correctly.
:::

::: warning "Randomness makes tactics games less strategic"
Randomness changes the kind of strategy required. Good players manage risk: they set up turns so
that one miss does not doom the squad. Input randomness keeps games fresh; output randomness tests
contingency planning.
:::

::: warning "Permadeath is just a punishment"
It is a source of meaning. The same soldier matters more because they can be lost. Optional modes
without it are not "easy mode cheating"; they are a different trade-off between stakes and comfort.
:::

## Quiz

<Quiz :questions="[
  { q: 'Into the Breach shows exactly what every enemy will do next turn. Which kind of uncertainty has it mostly removed?', options: ['Input randomness', 'Output randomness and hidden enemy intent', 'All decisions', 'Positioning'], answer: 1, explain: 'Attacks are telegraphed and outcomes are nearly certain, so the challenge becomes a puzzle of perfect information. Maps and enemy spawns still vary, which is input randomness.' },
  { q: 'Why do action points create interesting decisions?', options: ['They make turns longer', 'They force trade-offs, such as moving further versus attacking', 'They hide information', 'They make units die permanently'], answer: 1, explain: 'A limited budget of actions per unit means every choice has an opportunity cost: what you do rules out what you could have done.' },
  { q: 'A player loses a veteran to a missed 85% shot and feels cheated. Which response best keeps the game strategic while reducing that feeling?', options: ['Remove all hit chances and make every attack hit', 'Make sure safer alternatives were visible, so the risk felt like a choice', 'Hide all numbers from the player', 'Make enemies miss more often too'], answer: 1, explain: 'Players accept bad outcomes better when they knowingly took a risk. Showing options with different risk levels turns a bad roll into a decision they own.' },
  { q: 'How does permadeath create attachment to otherwise generic soldiers?', options: ['Through long cutscenes', 'Because loss is permanent, every decision about a unit matters, and players build stories around survivors', 'By making the game shorter', 'By adding more dialogue'], answer: 1, explain: 'Mechanics, not writing, create the bond. A soldier who survived many close calls becomes a character in the mind of the player.' },
  { q: 'What mainly separates turn-based tactics from 4X?', options: ['Tactics games have no strategy', 'Scale: a small squad in one battle versus a whole civilization', 'Tactics games are always real time', '4X games never have combat'], answer: 1, explain: 'Both are turn-based strategy, but tactics zooms in to a handful of units where every position matters.' },
]" />

## Key takeaways

- Turn-based tactics zooms strategy down to **a small squad in one battle**, where every move
  matters.
- **Grids, action points, cover and line of sight** turn space into countable, comparable decisions.
- Players misjudge probability; the **missed 95% shot** is a perception problem designers can embrace,
  hide or remove.
- **Input randomness** creates new problems; **output randomness** creates drama but can feel unfair.
- **Permadeath** turns units into characters through mechanics alone.
- The lineage runs from **Fire Emblem (1990)** and **X-COM (1994)** to **XCOM (2012)** and
  **Into the Breach (2018)**.
