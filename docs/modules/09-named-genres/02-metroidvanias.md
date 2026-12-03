# Metroidvanias

> After this lesson you can explain how a metroidvania turns a map into a puzzle, describe the
> ability-gate trick that makes backtracking feel like progress, and recognize why players love
> breaking a game's intended order.

## Why it matters

Two hours ago you passed a ledge that was just too high to reach. You noted it, moved on, and forgot
about it. Now you have just earned a double jump, and something clicks: *that ledge.* You turn
around, retrace your steps through rooms you already know, leap up, and a new region opens in front
of you. The map, which looked finished, was never finished at all.

That moment — **remembering an obstacle and returning with the key** — is the heart of the
metroidvania. It is one of the clearest examples in all of game design of a world that is also a
puzzle, and of progress you can *see* on a map. The genre matters to designers because it shows how
to make a space feel large and mysterious without making it huge: the same rooms gain new meaning
every time your abilities change.

## Defining traits

A metroidvania is an action game set in a **single, interconnected world** in which new
**abilities** unlock new routes, so exploration and character growth are the same thing.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| One large, connected world (not separate levels) | A side-view 2D perspective | A strictly linear path |
| Ability gates: obstacles you can pass only after gaining a skill | An in-game map that fills in as you explore | Procedurally generated layouts |
| Backtracking through known areas with new abilities | Boss fights that guard major abilities | Long periods without combat or traversal |
| Movement abilities that expand where you can go | Hidden rooms, health upgrades and secrets | Multiplayer |

The key difference from a [platformer](/modules/01-action/01-platformers) is structure. A
platformer is a sequence of levels: finish one, move on. A metroidvania is a *web*. You are always
somewhere in the middle of it, holding a mental list of places you could not reach yet.

## Where the name comes from

The word is a blend of two series, and each brought half of the formula.

- **Metroid** (Nintendo, 1986) dropped the player into a hostile alien world with no clear path.
  Corridors scrolled in several directions, the morph ball let you roll through tunnels you could
  not enter standing up, and missiles opened doors you could not open before. **Super Metroid**
  (1994) refined everything — a detailed map screen, a richer world, and room for skilled players to
  tackle areas out of order — and is still held up as a model of the form.
- **Castlevania: Symphony of the Night** (Konami, 1997) took a series known for linear stages and
  turned Dracula's castle into one connected world in the Metroid style, then layered on
  **RPG elements**: experience levels, equipment, an inventory and many secrets. Its assistant
  director, Koji Igarashi, went on to lead several more games in the same style.

Who coined "metroidvania" is unclear; the term spread through fan and press writing in the
following years, and some of the people credited with popularizing it have said they did not invent
it. Either way, it became the standard name for the genre that grew from these two games. Earlier
games experimented with open, ability-gated worlds too, so treat Metroid and Symphony of the Night as
the *namesakes*, not the only ancestors.

## The ability gate

Everything in a metroidvania revolves around one design idea: the **lock-and-key**, where the "key"
is a new power rather than an item.

| Gate | The key | Why it works |
| --- | --- | --- |
| A ledge just out of reach | Double jump, wall climb | You can *see* the solution is vertical |
| A narrow tunnel | Morph ball, shape-shift, slide | The opening looks deliberately too small |
| A coloured door | A specific weapon type | Clear visual coding: "red needs missiles" |
| A deep pit or long gap | Dash, glide, grapple | Traversal becomes a new verb, not just a pass |
| A pool of acid or deep water | A suit or swimming ability | The hazard itself is the lock |

The best gates do double duty. The new ability opens doors, **and** it changes how you move and fight
everywhere. A dash is a key, but it is also a dodge, a way to cross gaps faster, and a new tool for
reaching secrets. That is why getting a new ability in a metroidvania feels so much bigger than
getting a new item in most games: it rewrites the whole map you already know.

::: tip 🎮 Player's lens
Think about the last time you got a movement upgrade in a metroidvania. Did you immediately think of
two or three places you could now go? That instant mental map is the design working. The game
planted those memories hours earlier so the ability would land with a "click".
:::

## The map is the reward

In most games, a map is a utility. In a metroidvania, it is a **progress bar you can read**. Filling
in blank rooms, spotting a gap in the grid that must hide something, seeing a whole region finally
connect — these are rewards in themselves. Many games show a completion percentage, which turns
cartography into a goal.

Designers also play with *how* you get the map. Super Metroid has map stations that reveal parts of
each area. **Hollow Knight** (Team Cherry, 2017) makes you buy rough maps from a wandering
cartographer and then only updates them when you sit at a bench, so you are often genuinely lost —
a choice some players adore and others find frustrating. Both approaches are valid; they just set a
different dial between *guidance* and *discovery*.

::: info 🛠️ Designer's note
Backtracking only feels good if returning is quick and the old areas have something new to offer.
Designers add **shortcuts** that open from the far side, **fast travel** points, and new enemies or
secrets in old regions. If players walk through ten empty, already-cleared rooms to reach one new
door, backtracking becomes busywork.
:::

## Sequence breaking

Because the world is a web, there is usually an *intended* order to collect abilities — and
players love to find ways around it. **Sequence breaking** means reaching an area or item earlier
than the designers planned, often through clever movement tricks.

Some games fight this; many celebrate it. Super Metroid became a speedrunning classic partly because
its movement techniques, such as wall-jumping and the "shinespark", let skilled players skip large
chunks of the intended route. Later games often build in **optional** routes on purpose, so that
breaking the sequence feels like a discovery rather than a glitch. The design lesson: a world built
with *several* valid orders is more replayable and makes the player feel clever.

## The modern revival

After a quieter period for the big series, independent studios took up the genre:

- **Cave Story** (Daisuke "Pixel" Amaya, 2004), a free game made by one person, showed how much a
  solo developer could do with the formula.
- **Axiom Verge** (Thomas Happ, 2015) leaned on glitch-themed abilities that rewrite the world.
- **Ori and the Blind Forest** (Moon Studios, 2015) paired fluid, acrobatic movement with lush art
  and an emotional story, putting traversal skill at the centre.
- **Hollow Knight** (Team Cherry, 2017) built a vast, melancholy underground kingdom with tough
  combat borrowed partly from [soulslikes](/modules/09-named-genres/03-soulslikes); its sequel,
  Hollow Knight: Silksong, followed in 2025.
- **Metroid Dread** (MercurySteam and Nintendo, 2021) returned the namesake series to 2D.

The formula also blends with other genres: Dead Cells combined it with roguelite runs (see
[Roguelikes & roguelites](/modules/09-named-genres/01-roguelikes)), and Metroid Prime (Retro
Studios, 2002) showed it works in first person.

## ▶ Core loop

<CoreLoop
  title="The metroidvania loop: explore, gate, ability, return"
  center="Metroidvania"
  :steps="[
    { label: 'Explore', icon: '🗺️', say: 'You push into unexplored rooms, fighting what you meet and filling in the map as you go.' },
    { label: 'Hit a gate', icon: '🚧', say: 'You find a ledge too high, a gap too wide or a door that will not open. You cannot pass yet, so you remember the spot and move on.' },
    { label: 'Find an ability', icon: '✨', say: 'Somewhere else, often after a boss, you earn a new power such as a double jump, a dash or a grapple. It changes how you move everywhere.' },
    { label: 'Backtrack', icon: '↩️', say: 'You recall the gates you passed and return through familiar rooms, which now feel different because you can move in new ways.' },
    { label: 'Open a new area', icon: '🔓', say: 'The old obstacle gives way and a fresh region opens up, full of new rooms to explore. The loop begins again, a little deeper into the world.' },
  ]"
/>

The loop only works if step two leaves a strong memory. That is why gates are visually distinct and
often placed where you will see them several times: the game is setting up the payoff long before
you can collect it.

## Genre DNA

<GenreRadar title="Metroidvania vs its neighbours" :genres="[
  { name: 'Metroidvania', values: [4, 2, 2, 5, 4, 0] },
  { name: 'Platformer', values: [5, 1, 1, 2, 2, 1] },
  { name: 'Action-adventure', values: [4, 2, 4, 4, 3, 1] },
]" />

The metroidvania keeps most of the platformer's **Reflexes** but pushes **Exploration** to the
maximum and raises **Progression**, because new abilities are a form of permanent growth. Compared
with the broader action-adventure, it usually tells a quieter story (often through environment
rather than dialogue) and makes the map itself the main thing to master.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Metroid | 1986 | Namesake: a non-linear alien world unlocked by new abilities |
| Super Metroid | 1994 | Refined the formula; a speedrunning and sequence-breaking classic |
| Castlevania: Symphony of the Night | 1997 | Namesake: added RPG levels, gear and secrets to the connected world |
| Cave Story | 2004 | A solo-developed freeware hit that helped spark the indie revival |
| Ori and the Blind Forest | 2015 | Traversal as expressive, flowing movement |
| Hollow Knight | 2017 | Vast handcrafted world, minimal map guidance, demanding combat |
| Metroid Dread | 2021 | The namesake series returns to 2D |

## Common misconceptions

::: warning "Any 2D game with a big map is a metroidvania"
Size is not the point. Without **ability gates** that change where you can go, a big map is just a
big level. The genre is defined by the lock-and-key relationship between your powers and the world.
:::

::: warning "Backtracking is padding"
Backtracking is padding only when nothing has changed. In a good metroidvania, you return with new
abilities, through shortcuts, to new secrets, and the familiar route is part of the reward: you can
feel how much stronger you have become.
:::

::: warning "Sequence breaking means the design failed"
Some sequence breaks are bugs, but many games deliberately allow alternate routes. A world that
tolerates clever players is often a sign of strong design, not weak design.
:::

## Quiz

<Quiz :questions="[
  { q: 'What is the defining structural feature that separates a metroidvania from a classic platformer?', options: ['It has bosses', 'It is a single connected world where new abilities unlock new routes', 'It has a pixel-art style', 'It includes collectibles'], answer: 1, explain: 'Platformers are usually sequences of levels. A metroidvania is a web where abilities act as keys, so exploration and progression are the same thing.' },
  { q: 'Playtesters complain that backtracking in your metroidvania feels like a chore. Which change best addresses that?', options: ['Remove the map', 'Add shortcuts and fast travel, and place new secrets in old areas', 'Make enemies in old areas tougher', 'Add more empty corridors'], answer: 1, explain: 'Backtracking works when returning is quick and rewarding. Shortcuts and fast travel cut the dead time, and new secrets make old areas worth revisiting.' },
  { q: 'Why does a new movement ability often feel bigger than a new weapon in a metroidvania?', options: ['It has a better animation', 'It changes how you can move everywhere and reveals new meaning in places you already explored', 'It always deals more damage', 'It ends the game sooner'], answer: 1, explain: 'A movement ability is a key to many locks at once and a new verb for combat and traversal, so it rewrites your whole mental map.' },
  { q: 'A game lets skilled players reach a late ability early through tricky wall-jumps, and the developers keep it in. What design philosophy does this reflect?', options: ['Linear storytelling', 'Embracing sequence breaking as a reward for mastery', 'Procedural generation', 'Pay-to-win design'], answer: 1, explain: 'Allowing alternate orders rewards clever play and adds replay value. Many metroidvanias build these routes in on purpose.' },
  { q: 'Hollow Knight only updates your map when you rest at a bench, after buying it from a cartographer. Which dial is the designer turning?', options: ['Toward discovery and feeling lost, away from constant guidance', 'Toward faster combat', 'Toward multiplayer', 'Toward shorter levels'], answer: 0, explain: 'Withholding map information makes exploration feel more uncertain and personal. It is a deliberate trade between guidance and discovery, and players differ on which they prefer.' },
]" />

## Key takeaways

- A metroidvania is an action game in **one interconnected world** where **abilities unlock
  routes**, merging exploration and progression.
- The name blends **Metroid (1986)** and **Castlevania: Symphony of the Night (1997)**; who coined
  the term is unclear.
- **Ability gates** are the core trick; the best abilities are both keys and new verbs.
- The **map is a reward** you can read, and how much it reveals is a dial between guidance and
  discovery.
- **Backtracking** is satisfying when it is fast and revealing; **sequence breaking** rewards
  mastery and is often deliberately supported.
- The loop is **explore → hit a gate → find an ability → backtrack → open a new area**.
