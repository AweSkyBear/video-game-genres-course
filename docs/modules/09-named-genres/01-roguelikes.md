# Roguelikes & roguelites

> After this lesson you can explain what makes a game a roguelike, tell a roguelike from a
> roguelite without starting a flame war, and describe the two loops (the run and the meta) that
> produce the famous "one more run" itch.

## Why it matters

It is late. You died on floor four, to something you did not see coming, and you lost everything:
the sword, the potions, the forty minutes. The sensible thing is to go to bed. Instead you are
already clicking "New Run", because this time you know the trap is there, and this time the dungeon
will be different anyway.

That feeling — loss that makes you *want* to play more, not less — is the engine of one of the most
influential genres of the last two decades. Roguelikes and their descendants sit on every storefront
front page, from deckbuilders to shooters to farming games. They matter to designers because they
solve an expensive problem cheaply: **how do you make a game that stays fresh for hundreds of hours
without hand-building hundreds of hours of content?** The answer is a mix of procedural generation,
permanent death and short, replayable runs, and once you can see that mix you will spot it
everywhere.

## Defining traits

A roguelike is a game built around **runs**: self-contained attempts through a freshly generated
challenge, where death ends the attempt and you start again from the beginning.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Run-based structure: each attempt starts fresh | Procedurally generated levels, items or encounters | A fixed, hand-authored campaign |
| Permadeath: losing ends the run | Random item pools you build around ("builds") | Saving and reloading to undo mistakes |
| Meaningful risk in every decision | Unidentified items you learn by experimenting | Long cutscenes between attempts |
| Mastery that grows across runs | A meta layer of unlocks between runs (roguelites) | Linear level sequences you can memorize |

The key word in the right-hand column is *memorize*. In most games, repetition makes things easier
because you learn the level. A roguelike shuffles the level, so what you learn has to be
**principles, not positions**: how a monster behaves, what an item does, when to flee. That is the
genre's central promise — your knowledge is the only thing that truly carries over.

## Where the name comes from

**Rogue** (1980), written by Michael Toy and Glenn Wichman, with Ken Arnold joining later, was a
dungeon crawler for Unix terminals. It drew every level with text characters — `@` was you, letters
were monsters — generated a new dungeon every game, and deleted your save when you died. It spread
across university computers, partly by being bundled with the BSD Unix distribution, and a whole
family of games followed in its footsteps.

Rogue was not the first game to do any of these things on its own. Earlier dungeon games on the
PLATO network and *Beneath Apple Manor* (1978) had random dungeons too, and historians disagree
about how much credit each deserves. But Rogue is the one whose *name* stuck, which is the
recurring theme of this whole module (see [How a game becomes a genre](/modules/09-named-genres/04-how-genres-are-born)).

Its descendants grew deeper rather than prettier:

- **Hack** (1982) and its successor **NetHack** (1987) added an absurd density of interacting
  systems. NetHack is still developed and still famous for how many situations its designers
  anticipated.
- **Moria** (1983) and **Angband** (1990) took the formula to Tolkien-flavoured depths.
- **ADOM** (Ancient Domains of Mystery, 1994) added an overworld, quests and story.
- **Dungeon Crawl Stone Soup** (2006) and **Brogue** (2009) streamlined the genre, cutting tedium
  while keeping the tactical depth.

## The Berlin Interpretation

By the 2000s, "roguelike" meant something specific to the people who made these games, and they
were noticing the word drifting. At the International Roguelike Development Conference in Berlin in
2008, a group of developers wrote down what they called the **Berlin Interpretation**: a list of
factors that make a game more or less roguelike.

| High-value factors | Low-value factors |
| --- | --- |
| Random environment generation | A single player character |
| Permadeath | Monsters that follow the same rules as the player |
| Turn-based | Tactical challenge |
| Grid-based | ASCII display |
| Non-modal (exploring and fighting happen in the same mode) | Dungeons |
| Complexity (many ways to solve a problem) | Numbers shown to the player |
| Resource management | |
| Hack'n'slash (killing lots of monsters) | |
| Exploration and discovery | |

Two things are worth noticing. First, it was explicitly a *spectrum*, not a checklist: a game could
miss some factors and still be quite roguelike. Second, by its standard, many games people call
roguelikes today — real-time action games like Dead Cells or Hades — score low, because they are
neither turn-based nor grid-based. The Berlin Interpretation is best read as a snapshot of what the
word meant to its original community, not a law.

## Roguelike vs roguelite

The biggest change since 2008 is **meta-progression**: things you keep *between* runs. In a
traditional roguelike, the only thing that survives death is what is in your head. In a
**roguelite** (also called "roguelike-like" or, more grandly, "procedural death labyrinth"), runs
also feed a persistent layer of unlocks — new characters, new starting items, permanent stat
upgrades, story progress.

| | Traditional roguelike | Roguelite |
| --- | --- | --- |
| What carries over | Only player knowledge | Knowledge plus unlocks, currency, story |
| Typical run length | Hours | 15–60 minutes |
| Pacing | Usually turn-based | Usually real-time |
| Death feels like | A clean slate | A deposit into the next run |
| Examples | NetHack, DCSS, Brogue | Rogue Legacy, Dead Cells, Hades |

Neither is the "real" one. People argue about the labels endlessly, and the argument mostly exists
because the word drifted. A more useful question than "is it a roguelike?" is: **what does this game
let you keep, and what does it make you lose?**

::: tip 🎮 Player's lens
Next time you finish a run, ask yourself why you started another. Was it "I know what I did wrong"
(knowledge), "I just unlocked a new weapon I want to try" (meta unlock), or "I want to see the next
story scene" (narrative)? Most modern roguelites deliberately pull all three levers at once.
:::

## The indie explosion

From around 2008, small studios rediscovered roguelike ideas and fused them with other genres:

- **Spelunky** (Derek Yu; freeware 2008, remade for Xbox Live Arcade in 2012) put permadeath and
  generated levels into a tight platformer, proving the ideas worked in real time.
- **The Binding of Isaac** (Edmund McMillen and Florian Himsl, 2011) built a twin-stick shooter
  around hundreds of stacking items, making "the build" the star.
- **FTL: Faster Than Light** (Subset Games, 2012) applied the run structure to managing a spaceship,
  showing it could work far from dungeons.
- **Rogue Legacy** (Cellar Door Games, 2013) made meta-progression the hook: every death funds
  permanent upgrades for your next heir.
- **Dead Cells** (Motion Twin, full release 2018) fused the roguelite with the metroidvania, giving
  rise to the joke-turned-label "roguevania".
- **Hades** (Supergiant Games, full release 2020) used death itself as the storytelling device:
  every failed run returns you home, where characters react to what just happened.

Deckbuilders like Slay the Spire (2019), covered in [Card games & deckbuilders](/modules/04-strategy/05-card-deckbuilders),
are another branch of the same tree.

## How the genre creates its feeling

| Lever | What it does | The feeling |
| --- | --- | --- |
| **Procedural generation** | Rebuilds the level, items or encounters every run | Novelty; you cannot memorize, so you must adapt |
| **Permadeath** | Makes every decision count | Tension; real stakes, real relief |
| **Short runs** | Keeps the cost of death low | Willingness to try again immediately |
| **Random item pools** | Forces you to build around what you find | Improvisation; every run tells a different story |
| **Unidentified items** | Hides information you learn by experimenting | Discovery; your knowledge becomes a reward |
| **Meta-progression** | Converts each failed run into progress | "Every run counts", even the bad ones |

Notice how permadeath and short runs balance each other. Permadeath makes stakes high; short runs
keep the *cost* of those stakes bearable. A forty-hour game with permadeath would be brutal. A
twenty-minute run with permadeath is a coin you are happy to spend.

::: info 🛠️ Designer's note
Procedural generation is not "random". Good generators use hand-made building blocks (rooms,
encounter templates) and rules about how they combine, so every level is new but none is broken.
Spelunky, for example, assembles levels from hand-designed room templates along a guaranteed path to
the exit. Pure randomness produces mush; **authored randomness** produces surprise.
:::

## ▶ Core loop

<CoreLoop
  title="The run: one attempt, start to finish"
  center="Roguelike run"
  :steps="[
    { label: 'Enter the run', icon: '🚪', say: 'You start fresh, with a basic kit, in a level that has never existed before. Nothing from your last attempt is in your hands.' },
    { label: 'Fight & explore', icon: '⚔️', say: 'You push into the unknown, weighing every room. Is that chest worth the risk? Is that monster one you can handle?' },
    { label: 'Build', icon: '🧩', say: 'You pick up items and upgrades and start to combine them. The run develops its own character, shaped by what the dice gave you and what you chose.' },
    { label: 'Push your luck', icon: '🎲', say: 'Deeper floors are more dangerous and more rewarding. You decide whether to play safe or gamble on a greedy route.' },
    { label: 'Die or win', icon: '💀', say: 'Eventually the run ends, usually in death. Permadeath wipes the slate, but you leave with knowledge you did not have before, and you start the next run wiser.' },
  ]"
/>

The run is what you *play*. But for roguelites, there is a second, slower loop wrapped around it —
the reason you come back tomorrow, not just in the next minute.

<CoreLoop
  title="The meta loop: between runs"
  center="Meta progress"
  :steps="[
    { label: 'Bank rewards', icon: '💰', say: 'When a run ends, some of what you earned survives: a special currency, a story beat, a record of how far you got.' },
    { label: 'Unlock', icon: '🔓', say: 'You spend it on new characters, weapons or items, which widen the pool of things that can appear in future runs.' },
    { label: 'Upgrade', icon: '📈', say: 'Some games also offer permanent boosts, like extra health or a better starting item, so each new run starts a little stronger.' },
    { label: 'New run', icon: '🔁', say: 'You head back in with new options and a goal in mind. Whatever happens, the meta loop promises the run will count, and the cycle begins again.' },
  ]"
/>

The tension between these loops is the design problem of the genre. If meta upgrades are too strong,
the game eventually plays itself and your skill stops mattering. If they are too weak, players who
are struggling feel stuck. Many modern games favour **horizontal** unlocks (new options, not raw
power), or let players opt into harder modifiers — Hades' Heat system and Slay the Spire's Ascension
levels — so mastery keeps having somewhere to go.

## Genre DNA

<GenreRadar title="Traditional roguelike vs action roguelite" :genres="[
  { name: 'Roguelike (reference)', values: [3, 4, 1, 3, 4, 0] },
  { name: 'Traditional roguelike', values: [0, 5, 1, 4, 2, 0] },
  { name: 'Action roguelite', values: [4, 3, 2, 3, 5, 0] },
]" />

The course's reference roguelike sits between two poles. Traditional, turn-based roguelikes like
Brogue drop **Reflexes** to zero (you can think as long as you want) and push **Strategy** and
**Exploration** up, while keeping **Progression** low because almost nothing survives death. Action
roguelites like Hades swap thinking time for reflexes, and their meta layer pushes **Progression**
to the top. **Social** stays near zero in both, though co-op roguelites exist.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Rogue | 1980 | Named the genre: generated dungeons, permadeath, text graphics |
| NetHack | 1987 | Legendary systemic depth; still maintained decades later |
| ADOM | 1994 | Added overworld, quests and story to the formula |
| Spelunky | 2008 / 2012 | Proved roguelike ideas work in a real-time platformer |
| The Binding of Isaac | 2011 | Item synergies and "the build" as the main attraction |
| FTL: Faster Than Light | 2012 | Run structure applied to ship management, far from dungeons |
| Dead Cells | 2018 | Roguelite meets metroidvania ("roguevania") |
| Hades | 2020 | Death as storytelling; meta-progression woven into narrative |

## Common misconceptions

::: warning "Roguelikes are just random"
Randomness is the ingredient, not the dish. A good roguelike gives you random *situations* and
consistent *rules*, so skill wins over time. Experienced players win far more often than new ones,
which would be impossible if outcomes were truly random.
:::

::: warning "Permadeath means the game is punishing"
Permadeath with a two-hour run can be harsh. Permadeath with a twenty-minute run is a fast reset.
What matters is the *cost* of death, which designers control through run length, meta-progression
and how much the player learns from each loss.
:::

::: warning "Roguelites are not real roguelikes"
The labels describe different design choices, not quality. Arguing over the word hides the more
interesting question: what does this game let you keep, and what does that choice do to the feeling
of each run?
:::

## Quiz

<Quiz :questions="[
  { q: 'In a traditional roguelike with no meta-progression, what is the main thing that carries over from one run to the next?', options: ['Your character level', 'Gold saved in a bank', 'Your own knowledge of how the game works', 'Unlocked starting weapons'], answer: 2, explain: 'Without meta-progression, death wipes everything except what you learned. That is why roguelikes are often described as games about player mastery.' },
  { q: 'Why does procedural generation push players to learn principles rather than memorize levels?', options: ['Because the layout changes every run, only general knowledge about rules and behaviours stays useful', 'Because it makes levels shorter', 'Because it removes enemies', 'Because it hides the map'], answer: 0, explain: 'When the map is rebuilt every time, memorizing positions is useless. What transfers is understanding: how a monster acts, what an item combo does, when to retreat.' },
  { q: 'Playtesters say your roguelite became boring after 30 hours because they now win every run easily. Which change targets the cause?', options: ['Make runs longer', 'Remove permadeath', 'Shift meta rewards from raw stat boosts toward new options, and add opt-in difficulty modifiers', 'Add more permanent health upgrades'], answer: 2, explain: 'Stacking permanent power eventually removes the challenge. Horizontal unlocks keep variety, and opt-in modifiers like Heat or Ascension give skilled players a reason to keep pushing.' },
  { q: 'By the 2008 Berlin Interpretation, why would a real-time action game like Hades score lower as a roguelike?', options: ['It has a story', 'It is neither turn-based nor grid-based, which were high-value factors', 'It was released on consoles', 'It uses permadeath'], answer: 1, explain: 'The Berlin list rated turn-based and grid-based play as high-value factors. Modern usage has drifted, which is why roguelite became a useful extra label.' },
  { q: 'Which pairing best explains why permadeath feels tolerable in most modern roguelites?', options: ['Permadeath plus long runs', 'Permadeath plus short runs and meta rewards that make each attempt count', 'Permadeath plus manual saving', 'Permadeath plus fixed levels'], answer: 1, explain: 'High stakes are balanced by a low cost of failure. Short runs keep the loss small, and meta rewards turn even a bad run into progress.' },
]" />

## Key takeaways

- A roguelike is built from **runs**: fresh, generated attempts that end in **permadeath**.
- The genre is named after **Rogue (1980)**; the **Berlin Interpretation (2008)** captured what the
  word meant to its original community, as a spectrum rather than a checklist.
- **Roguelites** add **meta-progression** — unlocks that survive death — and usually shorter,
  real-time runs.
- Procedural generation forces you to learn **principles, not positions**; good generators use
  *authored* randomness.
- Two loops work together: the **run** (enter, fight, build, die) and the **meta loop** (bank,
  unlock, upgrade, new run). Balancing them so skill still matters is the central design challenge.
