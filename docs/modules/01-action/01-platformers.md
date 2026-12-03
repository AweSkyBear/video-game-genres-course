# Platformers

> After this lesson you can explain why some jumps feel *great* and others feel *mushy*, name the
> invisible forgiveness tricks every good platformer uses, and describe how a level teaches you its
> rules without a single line of text.

## Why it matters

You miss a jump by what feels like a single pixel. You fall. Before you have even finished groaning,
your thumb is already pressing the button again, and two seconds later you are back at the ledge.
You try again. And again. On the ninth attempt you make it, and the rush is out of all proportion
to what just happened: a small character moved from one rectangle to another.

That loop — **read, commit, fail, retry, master** — is the purest form of action game design, and the
platformer is where the industry learned it. Almost every idea in this module (and a surprising
amount of the rest of the course) traces back to the problem platformers solved first: *how do you
make moving a character through space feel good in itself?*

Platformers also matter because they are the genre where **game feel** is easiest to see. There is
no story to hide behind, no loot to distract you, no other players to blame. If the jump is bad,
the game is bad. That makes the platformer the best classroom for the vocabulary you will use for
every action genre after it.

## Defining traits

A platformer is a game whose central challenge is **traversing a space by jumping** between
surfaces, usually while avoiding hazards. Everything else is optional.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Jumping as the primary verb | Enemies you defeat by jumping on them | Deep story or dialogue |
| Gravity and falling as the main threat | Collectibles (coins, stars, strawberries) | Inventory management |
| Precise, responsive control of one character | A run button or momentum system | Turn-based anything |
| Levels built from platforms, gaps and hazards | Checkpoints and short levels | Long-term character stats |

Notice what is **not** on the list: a setting. Plumbers, foxes, ninjas, astronauts and abstract
squares all make perfectly good platformer heroes. Genre is about what you *do*, not what you look
at — an idea you met in [What is a genre, really?](/start/what-is-a-genre).

## The jump is the game

Since the jump is the core verb, designers obsess over it. A jump has more tunable parameters than
most people imagine:

| Lever | What it controls | How it feels when tuned well |
| --- | --- | --- |
| **Jump height & gravity** | How high and how fast you rise and fall | Heavier gravity on the way *down* than up makes jumps feel snappy, not floaty |
| **Variable jump height** | Releasing the button early cuts the jump short | You feel in control of every arc, not launched like a cannonball |
| **Air control** | How much you can steer mid-air | High air control is forgiving; low air control demands commitment |
| **Acceleration & friction** | How fast you reach top speed and stop | Instant starts feel precise; slow ramps feel weighty and momentum-based |
| **Coyote time** | A few frames where you can still jump *after* walking off a ledge | You never feel cheated by "I pressed it, I swear!" |
| **Input buffering** | A jump pressed slightly *before* landing still fires on landing | Rapid chains of jumps feel fluid instead of eaten |
| **Corner correction** | Nudging you around a ceiling corner you barely clipped | Near misses become near makes |

The last three are **invisible forgiveness**. Players almost never notice them, but they notice
instantly when they are missing. A jump that is technically "fair" to the frame can still feel
unfair, because human timing is fuzzy and screens add latency. Coyote time and buffering stretch the
rules in the player's favour just enough that the game agrees with what the player *meant* to do.

::: tip 🎮 Player's lens
Think of a platformer that felt "floaty" and one that felt "tight". The difference is almost always
gravity (especially fall speed), acceleration, and how quickly the character responds to the first
frame of input. "Tight" rarely means "harder" — it means the game reacts the instant you do.
:::

::: info 🛠️ Designer's note
Many celebrated platformers use **asymmetric gravity**: the character rises under lower gravity and
falls under higher gravity. A real ballistic arc is symmetric, and it feels floaty. Games are not
physics simulations; they are *feel* simulations.
:::

## Teaching through level design

Great platformers almost never explain their rules in text. They teach with geometry. A widely
cited pattern, often described in four beats, introduces each new idea like this:

1. **Introduce** — show the new element somewhere safe. A new kind of platform over solid ground,
   where failing costs nothing.
2. **Develop** — use it again with a little danger. Now there is a pit underneath.
3. **Twist** — combine it with something you already know, or change it in an unexpected way.
4. **Conclude** — a final test that asks you to prove mastery, then the level ends before the idea
   gets stale.

Short levels built around **one idea each** are why platformers can introduce dozens of mechanics
without overwhelming anyone. The first screen of a well-designed platformer is often a complete
tutorial in disguise: the player is placed so that the only way forward is to discover the jump,
and the first enemy approaches slowly enough that jumping on it happens almost by accident.

## Sub-genres

| Sub-genre | What changes | Feeling | Examples |
| --- | --- | --- | --- |
| **Classic 2D** | Side view, levels as obstacle courses | Momentum and rhythm | Super Mario Bros., Sonic the Hedgehog |
| **Precision platformer** | Very hard rooms, instant respawn, tiny levels | Mastery through repetition | Super Meat Boy, Celeste |
| **3D platformer / collect-a-thon** | Free camera, open hub levels full of collectibles | Exploration and play | Super Mario 64, Banjo-Kazooie, A Hat in Time |
| **Auto-runner / endless runner** | The character moves on its own; you only jump or swerve | Reflex under rising speed | Canabalt, Subway Surfers |
| **Puzzle-platformer** | Jumping is the means; figuring out the room is the challenge | "Aha" more than "phew" | Braid, Limbo (see [Physics & puzzle-platformers](/modules/07-puzzle-casual/02-physics-puzzles)) |
| **Metroidvania** | A connected world with abilities that unlock new routes | Discovery | See [Metroidvanias](/modules/09-named-genres/02-metroidvanias) |

The jump from 2D to 3D was one of the hardest transitions in game history. In 3D, players struggle
to judge depth, so designers added drop shadows directly beneath the character, generous landing
zones, and cameras that try to frame the next jump. Many of those solutions were worked out in the
mid-1990s and are still standard today.

## A short history

- **Donkey Kong (1981)** — Nintendo's arcade hit introduced a character (then called Jumpman, later
  Mario) whose defining ability was jumping over obstacles. Jumping was not yet the whole game, but
  it was the hook.
- **Pitfall! (1982)** — on the Atari 2600, a side-scrolling jungle of pits, vines and crocodiles
  showed that jumping could carry a home game.
- **Super Mario Bros. (1985)** — the template: a scrolling world, momentum-based running, variable
  jump height, secrets, and level design that teaches without words. It defined the genre for a
  decade.
- **Sonic the Hedgehog (1991)** — speed and momentum as the core fantasy, with loops and slopes
  turning physics into spectacle.
- **Super Mario 64 (1996)** — a landmark for 3D movement and analog camera control; its open,
  objective-based levels defined the 3D platformer.
- **The indie precision era (2008 onwards)** — Super Meat Boy (2010) and Celeste (2018) brought back
  tiny rooms and instant respawns, proving that extreme difficulty feels fair when retrying costs
  nothing. Celeste added an Assist Mode that lets players tune speed and invincibility, opening a
  famously hard game to almost anyone.

## ▶ Core loop

<CoreLoop
  title="The platformer loop: read, commit, fail, retry, master"
  center="Platformer"
  :steps="[
    { label: 'Read the room', icon: '👀', say: 'You scan what is ahead. A gap, a moving platform, a spike strip. In a well-designed level, the geometry itself tells you what you will need to do.' },
    { label: 'Commit', icon: '🦘', say: 'You press jump. From that moment you are committed to an arc, and the only control left is how long you hold the button and how much you steer in the air.' },
    { label: 'Land or fall', icon: '💥', say: 'You either make it or you do not. The feedback is instant and unambiguous, which is why failure in a good platformer feels like your mistake, not the game.' },
    { label: 'Retry instantly', icon: '🔁', say: 'A failed jump puts you back at a checkpoint within a second or two. Cheap retries are what turn frustration into determination.' },
    { label: 'Master & advance', icon: '🏁', say: 'Each attempt sharpens your timing until the jump becomes muscle memory. Then the level introduces a new idea, and the loop starts again at a higher skill level.' },
  ]"
/>

The magic lives in step four. Lengthen the retry by ten seconds (a long walk back, an unskippable
death animation, a menu) and the same jump becomes infuriating. Precision platformers are hard, but
they respect your time, and that respect is the reason players tolerate hundreds of deaths.

## Genre DNA

<GenreRadar title="Platformer vs its neighbours" :genres="[
  { name: 'Platformer', values: [5, 1, 1, 2, 2, 1] },
  { name: 'Metroidvania', values: [4, 2, 2, 5, 4, 0] },
  { name: 'Puzzle-platformer', values: [3, 4, 2, 2, 1, 0] },
]" />

The classic platformer is a spike on **Reflexes** and little else: no long-term stats, little
story, mostly linear levels. Its two closest neighbours each trade some of that reflex purity for
something else. Metroidvanias keep the movement and add a world to explore and abilities to collect.
Puzzle-platformers keep the jumping but make *thinking* the main challenge.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Donkey Kong | 1981 | Jumping as an arcade hook; the debut of the character later named Mario |
| Super Mario Bros. | 1985 | The template: scrolling, momentum, variable jump, wordless teaching |
| Sonic the Hedgehog | 1991 | Speed and momentum as the core fantasy |
| Super Mario 64 | 1996 | A landmark for 3D movement, analog control and camera |
| Super Meat Boy | 2010 | Instant respawn makes extreme difficulty feel fair |
| Celeste | 2018 | Precision with forgiveness, plus an Assist Mode that widened its audience |

## Common misconceptions

::: warning "Hard platformers are hard because the controls are strict"
Usually the opposite. The hardest modern platformers are full of coyote time, input buffering and
corner correction. They are difficult because the *levels* ask a lot, not because the controls
punish you. Strict, unforgiving controls make a game feel unfair, not challenging.
:::

::: warning "Realistic physics makes better jumps"
Real projectile motion feels floaty and unresponsive. Almost every celebrated jump breaks physics:
asymmetric gravity, instant direction changes in mid-air, jump height decided by how long you hold
the button. Aim for what feels right, not what Newton would sign off on.
:::

::: warning "Difficulty and accessibility are opposites"
Assist options let more people experience a game without changing it for those who want the
intended challenge. Many players use them briefly to get past one wall and then turn them off.
:::

## Quiz

<Quiz :questions="[
  { q: 'A player walks off a ledge, presses jump a fraction of a second too late, and still jumps. Which technique is the game using?', options: ['Input buffering', 'Coyote time', 'Variable jump height', 'Air control'], answer: 1, explain: 'Coyote time grants a few frames of grace after leaving a ledge, so a slightly late press still counts. Buffering is the mirror image: a slightly early press before landing.' },
  { q: 'Testers say your jump feels floaty. Which change is most likely to fix it without making jumps shorter?', options: ['Reduce air control to zero', 'Increase gravity while falling, compared with rising', 'Add a longer jump animation', 'Make enemies slower'], answer: 1, explain: 'Asymmetric gravity, heavier on the way down, keeps the height of the jump but removes the slow, drifting descent that reads as floaty.' },
  { q: 'Why do precision platformers respawn the player almost instantly?', options: ['To save memory', 'To hide loading screens', 'Cheap retries turn repeated failure into determination instead of frustration', 'Because levels are randomly generated'], answer: 2, explain: 'The cost of failure is the single biggest factor in whether a hard challenge feels motivating or punishing. Near-zero cost encourages one more try.' },
  { q: 'A level shows a new bouncing platform over safe ground, then over a pit, then combined with moving spikes. What is this pattern?', options: ['Procedural generation', 'Introduce, develop, twist: teaching through level design', 'Rubber-banding', 'A difficulty spike to be avoided'], answer: 1, explain: 'The new idea is introduced safely, developed with stakes, then twisted by combining it with known elements. No tutorial text needed.' },
  { q: 'Which statement about genre is supported by this lesson?', options: ['A platformer must star a cartoon mascot', 'Platformers are defined by their fantasy settings', 'Platformers are defined by the verb of jumping through space, whatever the setting', 'Any game with a jump button is a platformer'], answer: 2, explain: 'Genre is about what you do. Many games include jumping, but in a platformer traversal by jumping is the central challenge.' },
]" />

## Key takeaways

- A platformer's central challenge is **traversal by jumping**; setting and story are optional.
- The jump is a bundle of tunable levers: **gravity (often asymmetric), variable height, air
  control, acceleration**.
- **Invisible forgiveness** (coyote time, input buffering, corner correction) makes controls feel
  fair even when levels are hard.
- Levels **teach without words**: introduce, develop, twist, conclude — one idea at a time.
- The loop is **read → commit → fail → retry → master**, and the speed of the retry decides whether
  difficulty feels motivating or cruel.
- Sub-genres trade reflex purity for something else: exploration (metroidvanias), thinking
  (puzzle-platformers), or speed (runners).
