# Action-adventure, hack-and-slash & stealth

> After this lesson you can explain how action-adventures braid combat, exploration, puzzles and
> story into one loop, describe what makes hack-and-slash combat and stealth systems tick, and tell
> a cinematic action-adventure from an open-world one by how it paces you.

## Why it matters

You step out of a cave into a valley you have never seen. In the distance there is a ruined tower,
a strange glow on a hill, and something large moving between the trees. You fought your way here,
you solved a puzzle to open the door, and you found a new tool that you suspect will open the
locked gate you passed an hour ago. You are not sure what to do first, and that is exactly the
point.

Action-adventure is arguably the broadest and most commercially important family in this module.
Many of the best-known franchises of the last forty years, from The Legend of Zelda to Grand Theft
Auto, Tomb Raider, Uncharted and Assassin's Creed, live here. The genre matters because it is where
the action verbs you have studied so far (jump, aim, strike) get **combined** with the curiosity of
adventure games and the narrative of film. Understanding it means understanding how designers
balance several loops at once.

## Defining traits

An action-adventure is a game that combines **real-time action** (combat, platforming, evasion) with
**adventure** elements: exploring a world, solving puzzles, finding items that unlock progress, and
following a story.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Real-time combat or evasion | A world with locked areas and key items | Turn-based combat |
| Exploration of authored spaces | Environmental puzzles | Stats as the main source of power |
| A sense of journey or story | Boss fights that test new tools | Competitive multiplayer as the core |
| Progress gated by items or abilities, not just levels | Cinematic cutscenes | Procedurally generated levels |

The line between action-adventure and **action RPG** is blurry. A useful rule of thumb: if your
power grows mainly through **items and abilities that open new options**, it leans action-adventure;
if it grows mainly through **numbers** (levels, stats, loot rarity), it leans RPG. See
[Action RPGs & looters](/modules/03-rpg/03-action-rpgs-looters) for the other side of that line.

## The Zelda lineage

Atari's *Adventure* (1980), designed by Warren Robinett for the Atari 2600, is often cited as the
first action-adventure: you roamed rooms, carried items, and fought dragons in real time. (It is also
famous for one of the first known hidden "Easter eggs".)

**The Legend of Zelda (1986)** set the template most players know: an overworld to explore freely,
dungeons with puzzles and a boss, and a key item in each dungeon that opens new parts of the world.
That **lock-and-key structure** is the genre's skeleton. A hookshot, a bomb or a pair of boots is
both a new combat option and a key to doors you have already seen.

**Ocarina of Time (1998)** translated this to 3D and introduced *Z-targeting*, a lock-on system that
keeps the camera and your attacks focused on one enemy. Lock-on became standard in 3D melee combat,
from character action games to soulslikes. **Breath of the Wild (2017)** later loosened the
structure, letting players go almost anywhere from the start and solving problems through systems
(physics, fire, weather) rather than a single intended key.

::: tip 🎮 Player's lens
Remember a moment where you got a new item and immediately thought of a spot where it would work?
That flash of "I know where to use this!" is the lock-and-key structure paying out. The designer
planted that locked door hours earlier just for this moment.
:::

## Hack-and-slash and character action

**Hack-and-slash** games put melee combat against groups of enemies at the centre. Note that the
term is used two ways: for action-heavy melee games like God of War (2005) and Ninja Gaiden (2004),
and, especially on PC, for click-to-attack action RPGs like Diablo. In this lesson we mean the first.

The craft lives in the **combat system**:

| Lever | What it does | Feel |
| --- | --- | --- |
| **Hit-stop & screen shake** | A tiny freeze and jolt on impact | Weight: the blow *connected* |
| **Animation priority / canceling** | Which moves can interrupt others | Responsiveness vs commitment |
| **I-frames on dodge** | A brief window of invulnerability while rolling | Rewards timing over running away |
| **Enemy telegraphs** | A visible wind-up before an attack | Fair, readable danger |
| **Crowd management** | Enemies that wait their turn instead of all attacking at once | Feeling powerful, not swarmed |

Batman: Arkham Asylum (2009) showed another approach with its "freeflow" combat: simple inputs and
counter prompts that let you move fluidly between many enemies, making you feel like a skilled
fighter without fighting-game execution. Character action games such as Devil May Cry and Bayonetta,
covered in [Fighting games & beat 'em ups](/modules/01-action/03-fighting-brawlers), sit at the
expert end of this spectrum.

::: info 🛠️ Designer's note
Many action games quietly limit how many enemies may attack at once, even when a crowd surrounds you.
The rest circle, taunt or wait. It is a trick to make combat readable and the player feel heroic,
and players rarely notice it unless it is missing.
:::

## Stealth: the art of not fighting

Stealth flips the action verb: the challenge is to **avoid** being seen. Metal Gear (1987), created
by Hideo Kojima at Konami, made avoiding guards the core goal; Metal Gear Solid (1998) brought it to
3D. Looking Glass Studios' Thief: The Dark Project (1998) built a first-person stealth game around
**light and sound**: shadows hide you, and different floor surfaces make different amounts of noise.
IO Interactive's Hitman series (from 2000) turned levels into social puzzles where disguises and
routines matter as much as hiding.

Stealth systems usually rest on two ideas:

- **Detection meters** — visibility builds gradually rather than instantly, so being seen is a
  process you can react to, not a coin flip.
- **AI alert states** — guards move through readable stages, typically *unaware → suspicious →
  searching → alerted → returning to normal*. Clear audio and visual cues for each state ("Huh? Must
  have been the wind") let players read the system and plan.

Stealth is fundamentally about **information**: the player needs to know what the guards can
perceive. Games that hide this information feel unfair; games that show it (vision cones, noise
rings, light gems) turn stealth into a satisfying puzzle. For a 2D take, Mark of the Ninja (2012)
visualized sound as rings on screen.

## Cinematic vs open-world

Action-adventures differ hugely in how they **pace** you:

| Style | Pacing | Strength | Examples |
| --- | --- | --- | --- |
| **Cinematic / linear** | Authored sequences, tight set pieces | Spectacle and story control | Uncharted: Drake's Fortune (2007), God of War (2018) |
| **Dungeon-based / semi-open** | Semi-open, gated by key items | Discovery and backtracking with purpose | The Legend of Zelda, Tomb Raider (1996) |
| **Open-world** | Player-driven, many side activities | Freedom and emergent stories | Grand Theft Auto III (2001), Assassin's Creed (2007), Breath of the Wild |

Grand Theft Auto III (2001, DMA Design, by then part of Rockstar) is widely credited with making the
3D open-world action-adventure a mainstream format. The trade-off is constant: the more freedom you
give, the harder it is to control pacing and story. Open worlds and sandboxes are covered further in
[Sandboxes & open worlds](/modules/08-survival-horror-sandbox/03-sandbox-open-world).

## ▶ Core loop

<CoreLoop
  title="The action-adventure loop: explore, encounter, overcome, reward, expand"
  center="Action-adventure"
  :steps="[
    { label: 'Explore', icon: '🧭', say: 'You move through the world, noticing paths, locked doors and places you cannot reach yet.' },
    { label: 'Encounter', icon: '⚠️', say: 'Something blocks your way: a group of enemies, a patrolling guard, or a puzzle.' },
    { label: 'Fight or sneak', icon: '⚔️', say: 'You choose how to overcome it. Fight with timing and dodges, slip past unseen, or work out the puzzle in the room.' },
    { label: 'Key item reward', icon: '🗝️', say: 'Success pays out with a new tool, ability or piece of story. Often it is a key, literal or not, to somewhere you have already seen.' },
    { label: 'New area opens', icon: '🚪', say: 'The new tool opens a part of the world that was locked, and the loop begins again with fresh places to explore.' },
  ]"
/>

The genius of this loop is the **reward step**: the same item is a combat upgrade, a puzzle solution
and a key to new exploration. One reward feeds three loops at once, which is why action-adventures
can keep players engaged for dozens of hours.

## Genre DNA

<GenreRadar title="Action-adventure and its branches" :genres="[
  { name: 'Action-adventure', values: [4, 2, 4, 4, 3, 1] },
  { name: 'Stealth', values: [3, 4, 3, 3, 2, 0] },
  { name: 'Hack-and-slash', values: [5, 2, 3, 2, 3, 0] },
  { name: 'Open-world action', values: [3, 2, 3, 5, 3, 1] },
]" />

Action-adventure is the **balanced** action genre: no axis at zero, high story and exploration. Its
branches each push one direction. Stealth trades reflexes for planning (Strategy up). Hack-and-slash
pushes reflexes to the maximum and shrinks exploration. Open-world action maxes out Exploration and
relaxes the reflex demands, because players spend much of their time travelling and choosing what to
do next.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Adventure (Atari 2600) | 1980 | Often cited as the first action-adventure |
| The Legend of Zelda | 1986 | The lock-and-key template: overworld, dungeons, key items |
| Metal Gear | 1987 | Avoiding enemies as the core goal; the roots of stealth |
| Thief: The Dark Project | 1998 | Light and sound as stealth systems |
| The Legend of Zelda: Ocarina of Time | 1998 | 3D lock-on targeting that became a standard |
| Grand Theft Auto III | 2001 | Made the 3D open-world action-adventure mainstream |
| The Legend of Zelda: Breath of the Wild | 2017 | Systemic, go-anywhere problem solving |

## Common misconceptions

::: warning "Action-adventure just means action plus a story"
The defining ingredient is **adventure structure**: exploration and progress gated by items,
abilities and puzzles. A shooter with cutscenes is still a shooter if there is nothing to explore or
unlock.
:::

::: warning "Bigger open worlds are always better"
Size without density turns exploration into commuting. Many celebrated worlds are smaller than they
feel, because something interesting is visible from almost everywhere.
:::

::: warning "Stealth games punish you for being seen"
The best stealth systems give you time to react: gradual detection, readable alert states, and a
chance to escape and let guards calm down. Instant failure on sight is a design choice, and usually
an unpopular one.
:::

## Quiz

<Quiz :questions="[
  { q: 'A player finds a grappling hook and immediately remembers a high ledge from an hour earlier. Which structure is the designer using?', options: ['Rubber-banding', 'Lock-and-key progression', 'Procedural generation', 'Frame advantage'], answer: 1, explain: 'The item is both a new tool and a key to a space the player has already seen. Planting the lock early makes the reward feel like a discovery.' },
  { q: 'Players say guards in your stealth game spot them unfairly. Which change most directly helps?', options: ['Make guards faster', 'Add a gradual detection meter and clear cues for each alert state', 'Remove all shadows', 'Give the player a stronger weapon'], answer: 1, explain: 'Stealth is about information. Gradual detection and readable alert states let players see danger coming and react, so failure feels like their mistake.' },
  { q: 'Your melee combat feels weightless even though enemies take damage. What would most likely help?', options: ['Longer cutscenes', 'Hit-stop and screen shake on impact', 'More enemies', 'A bigger map'], answer: 1, explain: 'A few frames of freeze and a small camera jolt on impact sell the weight of a blow. Without them, hits look like they pass through.' },
  { q: 'What is the main trade-off between a cinematic linear action-adventure and an open-world one?', options: ['Linear games cannot have combat', 'More player freedom makes pacing and story harder to control', 'Open worlds cannot have stories', 'Linear games are always shorter'], answer: 1, explain: 'Authored sequences allow tight pacing and spectacle; open worlds offer freedom and emergent moments but make pacing harder to control.' },
  { q: 'By the rule of thumb in this lesson, a game where power grows mainly through levels, stats and loot rarity leans toward which genre?', options: ['Action-adventure', 'Action RPG', 'Stealth', 'Shmup'], answer: 1, explain: 'When growth comes mostly from numbers, it leans RPG. When it comes from items and abilities that open new options, it leans action-adventure.' },
]" />

## Key takeaways

- Action-adventure braids **combat, exploration, puzzles and story**, with progress gated by items
  and abilities.
- The **lock-and-key structure** (from Zelda onward) makes one reward feed combat, puzzles and
  exploration at once.
- Melee feel relies on **hit-stop, screen shake, i-frames, telegraphs and crowd management**.
- **Stealth** is about information: **detection meters and readable AI alert states** make it fair.
- Pacing ranges from **cinematic and linear** to **open-world**, trading control for freedom.
- The loop is **explore → encounter → fight, sneak or solve → key item → new area**.
