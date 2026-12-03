# Anatomy of a game: loops & MDA

> After this lesson you can break any game into verbs, mechanics and loops, use the MDA framework to
> connect a rule to a feeling, and explain why feedback, "juice" and flow make some games hard to put
> down.

## Why it matters

It is 1 a.m. You promised yourself you would stop an hour ago. But the run is going well, or the
next level is *right there*, or you are only 200 gold away from the upgrade. "One more," you say, and
you mean it every time.

That pull is not magic and it is not an accident. It is the product of **loops**: small cycles of
action and reward, nested inside bigger cycles of progress. Every genre in this course is, at its
heart, a particular arrangement of loops. Learn to see them and you will understand why a fighting
game feels nothing like a farming sim, even though both are "just" pressing buttons on a screen.

This lesson gives you the anatomy vocabulary the rest of the course relies on: **verbs, mechanics,
core loop, meta loop, MDA, feedback, juice and flow**.

## Verbs: what the player does

The simplest way to describe a game is to list its **verbs**: the actions the player can take.
Platformers: *run, jump*. Shooters: *aim, shoot, reload, take cover*. Strategy: *build, train, scout,
attack*. Visual novels: *read, choose*.

| Game | Primary verb | Secondary verbs |
| --- | --- | --- |
| Super Mario Bros. | Jump | Run, stomp, collect |
| Tetris | Rotate and place | Hard-drop, hold (in later versions) |
| Civilization | Decide | Move, build, research, negotiate |
| Stardew Valley | Tend | Plant, water, harvest, talk, fish |
| Street Fighter II | Attack | Move, block, jump, throw |

The **primary verb** is usually the clearest single clue to a game's genre. When designers talk
about a game's "fantasy", they often mean the feeling of doing that verb well: the fantasy of a
racing game is not "being in a car", it is *driving fast on the edge of control*.

## Mechanics: the rules behind the verbs

A **mechanic** is a rule that governs what a verb does and how the game responds. "Jump" is a verb;
"you rise for 0.3 seconds, gravity doubles on the way down, and you can still jump for a few frames
after leaving a ledge" is a set of mechanics. Health, ammo, cooldowns, turn order, crop growth
timers and damage numbers are all mechanics.

Mechanics are what designers actually *build*. Players experience the result.

## Core loop and meta loop

A **core loop** is the shortest cycle of actions the player repeats over and over: the thing you are
doing most of the time, on a timescale of seconds to minutes. A **meta loop** (sometimes called the
outer loop or progression loop) wraps around it: the longer cycle across sessions where results of
the core loop are invested into lasting progress.

| Genre | Core loop (seconds–minutes) | Meta loop (hours–weeks) |
| --- | --- | --- |
| Roguelite | Enter room → fight → pick an upgrade → next room | Die → spend currency on permanent unlocks → new run |
| Farming sim | Plant → water → harvest → sell | Upgrade tools and farm → unlock new crops and areas → new season |
| Competitive shooter | Spot → aim → shoot → reposition | Win matches → rank up → unlock cosmetics → new season |
| Match-3 | Swap → match → cascade | Clear level → advance on the map → unlock new mechanics |

Many games have three layers: a **moment-to-moment** loop (a single jump or shot), a **core loop**
(a fight, a level, a day) and a **meta loop** (the campaign or account). Good games make each layer
feed the next: winning fights earns resources, resources make you stronger, being stronger opens
harder and more interesting fights.

::: tip 🎮 Player's lens
"One more run" is a meta loop paying out. You finished the core loop (the run), and the meta loop
immediately offered you something new to try with: an unlock, a character, a fresh map. The urge to
continue lives in the gap between the two loops.
:::

## MDA: from rules to feelings

In 2004, Robin Hunicke, Marc LeBlanc and Robert Zubek published a short paper titled *MDA: A Formal
Approach to Game Design and Game Research*. It describes games in three layers:

| Layer | What it is | Who sees it first | Example (a soulslike) |
| --- | --- | --- | --- |
| **Mechanics** | The rules and data: what is possible | The designer | Stamina bar, slow attacks, enemies respawn when you rest, you drop currency when you die |
| **Dynamics** | The behaviour that emerges when players interact with the mechanics | Both, during play | Cautious play, learning enemy patterns, tense "corpse runs" to recover lost currency |
| **Aesthetics** | The emotional responses the game evokes | The player | Challenge, tension, triumph |

The key insight is about **direction**. The designer works from mechanics toward aesthetics: they
can only change rules and hope the right feelings emerge. The player experiences it the other way
around: they feel the aesthetics first and only later (if ever) notice the mechanics. Every design
decision is a bet that a rule will produce a feeling, through a dynamic in between.

That is why small rule changes can transform a game. Remove the currency drop on death and the
corpse run disappears, and with it a whole layer of tension.

### The eight aesthetics

The MDA paper proposed a list of "kinds of fun", deliberately incomplete, that has been widely
reused:

| Aesthetic | Game as… | Genres that lean on it |
| --- | --- | --- |
| **Sensation** | sense-pleasure | Rhythm, racing, VR |
| **Fantasy** | make-believe | RPGs, life sims |
| **Narrative** | drama | Visual novels, adventure games |
| **Challenge** | obstacle course | Fighting games, soulslikes, precision platformers |
| **Fellowship** | social framework | MMOs, party games, co-op |
| **Discovery** | uncharted territory | Metroidvanias, exploration games |
| **Expression** | self-discovery | Sandboxes, builders, character creators |
| **Submission** | pastime | Idle games, match-3, cozy farming |

"Submission" is not an insult. It describes the relaxing, low-demand pleasure of a game you sink into
to switch off, and it is one of the most popular aesthetics in the world.

::: info 🛠️ Designer's note
Start design from the aesthetic, not the mechanic. "I want players to feel clever" points toward
puzzles with clear rules; "I want players to feel tense" points toward scarcity and uncertainty.
Then pick mechanics that are likely to produce those dynamics, and playtest to see if they do.
:::

## Feedback and juice

Every verb needs a response. **Feedback** is how the game tells you what just happened: a sound, a
flash, a number, a vibration, an animation. Without it, players cannot learn, because they cannot
connect their action to its result.

**Juice** is feedback beyond what is strictly necessary: screen shake on a heavy hit, particles
when a block breaks, a satisfying "pop" when a match clears, a brief freeze ("hit-stop") at the
moment of impact. The term was popularized by the 2012 talk *Juice it or lose it* by Martin Jonasson
and Petri Purho, which showed a simple brick-breaker becoming dramatically more fun with no changes
to its rules, only to its feedback. Steve Swink's book *Game Feel* (2008) gave the whole topic a
vocabulary.

| Feedback channel | Example |
| --- | --- |
| Visual | Hit flash, particles, damage numbers, screen shake |
| Audio | Impact sounds, rising pitch on combos, reload clicks |
| Haptic | Controller rumble on a crash or a gunshot |
| Temporal | Hit-stop, slow motion on a final blow |
| Systemic | Score, XP bar filling, a new item appearing |

Juice can be overdone. Too much shake and flash makes it hard to read what is happening, and some
players find intense effects uncomfortable, which is why good games let you turn them down.

## Flow

The psychologist Mihaly Csikszentmihalyi described **flow** as a state of complete absorption in an
activity, where time seems to vanish. One of its conditions is a balance between **challenge** and
**skill**: too hard and you feel anxious, too easy and you feel bored. In between lies a channel
where you are stretched but capable.

Games are unusually good at keeping players in that channel because they can adjust the challenge
as skill grows: new mechanics introduced one at a time, difficulty curves, optional harder content,
or dynamic difficulty that adapts to you. Flow also needs **clear goals** and **immediate feedback**,
which is exactly what loops and juice provide.

Different genres reach flow in different ways. A rhythm game does it with a steady stream of
precise inputs; a city builder does it with a steady stream of small, solvable problems.

## ▶ Core loop

Underneath the variety, a surprising number of games share one generic loop. Learn this shape and you
will spot it everywhere.

<CoreLoop
  title="The generic core loop"
  center="Core loop"
  :steps="[
    { label: 'Act', icon: '🕹️', say: 'The player uses a verb: jumps, shoots, plants, chooses, places a tile. This is the moment of agency.' },
    { label: 'Feedback', icon: '✨', say: 'The game responds immediately with sound, motion and numbers, so the player knows exactly what their action did.' },
    { label: 'Reward', icon: '🎁', say: 'Success pays out: points, loot, currency, story, or simply the pleasure of mastery.' },
    { label: 'Upgrade', icon: '⬆️', say: 'Rewards are invested into something that changes the next attempt: a better weapon, a new crop, a new ability, a deeper understanding.' },
    { label: 'Harder challenge', icon: '🧗', say: 'The game raises the stakes to match the new power, keeping the player in the flow channel. And the player acts again.' },
  ]"
/>

Map any game you know onto these five steps. In a shooter, the "upgrade" might only be your own
improved aim; in an RPG it is literal gear and stats. If a step is missing or weak, that is often
exactly where a game feels flat: actions without feedback feel mushy, rewards without upgrades feel
pointless, upgrades without harder challenges feel boring.

## Genre DNA

Loop length and structure show up directly on the Genre DNA chart. Compare three genres with very
different loop shapes:

<GenreRadar title="Short loops, long loops, nested loops" :genres="[
  { name: 'Rhythm', values: [5, 0, 1, 0, 2, 2] },
  { name: 'Idle', values: [0, 2, 0, 1, 5, 0] },
  { name: 'Roguelike', values: [3, 4, 1, 3, 4, 0] },
]" />

Rhythm games are almost pure **moment-to-moment loop**: a spike on Reflexes, little else. Idle games
are almost pure **meta loop**: no reflexes at all, maxed-out Progression. Roguelikes sit between,
with a tense core loop (the run) nested inside a progression loop (unlocks and knowledge), and their
balanced shape is part of why they blend so easily with other genres.

## Landmark ideas

| Idea | Year | Why it matters |
| --- | --- | --- |
| Csikszentmihalyi, *Beyond Boredom and Anxiety* | 1975 | Early research on what became known as flow; the popular book *Flow* followed in 1990 |
| Hunicke, LeBlanc & Zubek, *MDA* | 2004 | Connected rules to feelings through dynamics; a shared language for designers and researchers |
| Swink, *Game Feel* | 2008 | Named and analyzed the tactile sensation of control |
| Jonasson & Purho, *Juice it or lose it* | 2012 | Showed that feedback alone can transform how fun a game feels |

## Common misconceptions

::: warning "Loops are a manipulative trick"
Every game has loops; they are simply the structure of repeated play. Loops become manipulative
when they are tuned to exploit compulsion (for example, paying to skip artificial waits), which is
discussed in [Business models & genre](/modules/12-genre-design/03-business-models). The loop itself
is neutral.
:::

::: warning "Mechanics determine the experience"
Mechanics only set up the possibilities. The experience emerges from dynamics, which depend on the
players: the same rules can produce cautious play in one group and chaos in another. That is why
designers playtest.
:::

::: warning "More juice is always better"
Feedback must stay readable. Excessive shake and particles hide information and can cause discomfort.
Juice should amplify what matters, not everything at once.
:::

::: warning "Flow means the game should be easy"
Flow needs challenge that matches skill. A game that is too easy produces boredom, not flow.
:::

## Quiz

<Quiz :questions="[
  { q: 'In MDA terms, the tense <em>corpse run</em> in a soulslike, where you carefully retrace your steps to recover dropped currency, is best described as…', options: ['A mechanic', 'A dynamic', 'An aesthetic', 'A meta loop'], answer: 1, explain: 'The mechanics are the rules (currency drops on death, enemies respawn). The corpse run is the behaviour that emerges from them: a dynamic. The tension it produces is the aesthetic.' },
  { q: 'A player says your game is fun for ten minutes but has no reason to come back tomorrow. Which part of the game most needs work?', options: ['The moment-to-moment feedback', 'The juice', 'The primary verb', 'The meta loop'], answer: 3, explain: 'The core loop is working for ten minutes. A missing reason to return points to the meta loop: lasting progress, unlocks or goals that span sessions.' },
  { q: 'Testers say hitting enemies feels weak, even though the damage numbers are correct. Which change most directly addresses this?', options: ['Add hit-stop, an impact sound and a small screen shake on hits', 'Double the enemy health', 'Add a story cutscene', 'Make the level longer'], answer: 0, explain: 'This is a feedback and juice problem, not a balance problem. Hit-stop, sound and shake make the same hit feel powerful without changing the rules.' },
  { q: 'Which MDA aesthetic best describes the appeal of an idle game you leave running while you relax?', options: ['Challenge', 'Fellowship', 'Submission', 'Narrative'], answer: 2, explain: 'Submission means game as pastime: a low-demand, relaxing pleasure. It is a legitimate and very popular kind of fun.' },
  { q: 'According to flow theory, what happens when a game is far too easy for a skilled player?', options: ['They enter flow faster', 'They feel bored', 'They feel anxious', 'Nothing changes'], answer: 1, explain: 'Flow lives in the channel where challenge matches skill. Below it lies boredom, above it anxiety.' },
]" />

## Key takeaways

- Describe a game by its **verbs** (what you do) and **mechanics** (the rules behind them).
- The **core loop** is the short cycle you repeat; the **meta loop** wraps it with lasting progress.
  "One more" lives in the gap between them.
- **MDA**: designers build mechanics, play produces dynamics, players feel aesthetics. Design from
  the feeling backwards, then playtest.
- The **eight aesthetics** (sensation, fantasy, narrative, challenge, fellowship, discovery,
  expression, submission) are a handy checklist of kinds of fun.
- **Feedback and juice** make actions readable and satisfying; **flow** comes from challenge that
  matches skill, with clear goals and instant feedback.
- The generic loop is **act → feedback → reward → upgrade → harder challenge**. A weak step is where
  a game feels flat.
