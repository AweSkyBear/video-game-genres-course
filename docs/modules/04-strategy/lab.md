# Play Lab: count the decisions

> Goal: play twenty minutes of a strategy game and record **every decision** you make — the
> options you saw, what you knew, and what you chose. You will come out with hard evidence of what
> makes a decision interesting, obvious or random.

## Why this lab

Every strategy game claims to be about interesting decisions. This lab makes you check. By writing
decisions down as you make them, you will notice things that are invisible while playing normally:
how many choices were actually automatic, how often you lacked information, and which single
decision mattered more than all the others.

## What to play (pick one)

All of these are free. Any strategy game you already own works too.

| Game | Genre | Where | Notes |
| --- | --- | --- | --- |
| **0 A.D.** | RTS | Free, open source (Windows, macOS, Linux) | A historical RTS in the Age of Empires tradition; play a skirmish against an easy AI |
| **Freeciv** or **Unciv** | 4X | Free, open source (desktop; Unciv also on Android) | Civilization-style 4X; play the first 30–40 turns |
| **Battle for Wesnoth** | Turn-based tactics | Free, open source | Fantasy hex tactics; try the first tutorial campaign scenario |
| **Mindustry** | Tower defense + automation | Free, open source on desktop (paid on some stores) | Play the first sector of the campaign |
| **Super Auto Pets** | Auto-battler | Free-to-play (browser, Steam, mobile) | Short matches, ideal for counting draft decisions |
| **StarCraft II** | RTS | Free-to-play multiplayer and first campaign | Play a vs-AI match or early campaign missions |
| **Any strategy game you own** | Any | — | Slay the Spire, XCOM, Civilization, Plants vs. Zombies... all work |

::: tip Choosing well
If you are new to strategy, pick a **turn-based** game (Freeciv, Unciv, Wesnoth, Super Auto Pets).
Real-time games are great for this lab too, but you will need to pause often to write notes.
:::

## Steps (about 60 minutes)

### 1. Set up (5 minutes)

Open a notebook or the worksheet below. Draw a table with five columns:
**#**, **Decision**, **Options I saw**, **What I knew / did not know**, **Interesting?** (yes / no / random).

### 2. Play and log (20 minutes)

Play normally, but every time you make a choice that could have gone another way, log it. In a
real-time game, pause or jot a keyword and fill in details at the next calm moment. Aim for at
least 15 entries. Do not judge yet; just record.

Examples of decisions: which unit to build, where to place a city or tower, which card to draft,
whether to attack now or wait, which technology to research.

### 3. Classify (10 minutes)

Go back through your log and mark each decision:

- **Obvious** — there was one clearly correct answer. You did not really think.
- **Interesting** — there were at least two reasonable options with different trade-offs.
- **Blind** — you did not have the information to decide well (fog of war, unknown cards, unknown
  enemy).
- **Random** — the outcome depended mostly on luck after you decided (output randomness).

Count each category. Then circle the **one decision that mattered most** in your session.

### 4. Look for the levers (10 minutes)

For your three most interesting decisions, ask which lever from this module created the tension:
economy, tempo, information, counters, asymmetry, randomness, or snowballing. Fill in the
worksheet.

### 5. Paper design exercise (15 minutes)

See below.

## Worksheet

<Worksheet id="04-strategy" title="Play Lab: count the decisions" :prompts="[
  { q: 'Which game did you play, for how long, and in which mode or difficulty?', hint: 'Note whether it was real time or turn based.' },
  { q: 'How many decisions did you log in total? How many were obvious, interesting, blind and random?', hint: 'Exact counts make the next answers much sharper.' },
  { q: 'Describe your single most important decision. What were the options, and what did you know at the time?', hint: 'Was it important because of its effect, its timing, or because it was irreversible?' },
  { q: 'Pick your two most interesting decisions. Which lever created the tension in each one?', hint: 'Economy now vs later, tempo, hidden information, counters, asymmetry, randomness, snowballing.' },
  { q: 'Where did the game hide information, and how could you pay to reveal it?', hint: 'Scouting, peeking at the next card, exploring, previewing waves.' },
  { q: 'Did you notice any positive feedback loop (the leader gets stronger) or any catch-up mechanic?', hint: 'Look at economies that compound, or systems that help the player who is behind.' },
  { q: 'Which randomness in this game was input randomness and which was output randomness? How did each feel?', hint: 'Before you decide versus after you decide.' },
  { q: 'If you could change one rule to turn an obvious decision into an interesting one, what would it be?', hint: 'Add a cost, a counter, a trade-off or a time limit.' },
]" />

## Paper exercise: a counter triangle and a catch-up mechanic

**Part A — counter triangle (8 minutes).** Invent three units for a strategy game in any setting
(fantasy, sci-fi, kitchen utensils — anything). Draw them as the corners of a triangle and draw
arrows showing who beats whom. For each unit write:

1. its cost,
2. what it is strong against and *why* (in the fiction and in the rules),
3. one way a skilled player could win even with the "wrong" unit (positioning, numbers, terrain).

Then ask: is there a unit that is cheap enough to win just by spamming it? If so, adjust the costs.

**Part B — catch-up mechanic (7 minutes).** Imagine your game snowballs: whoever wins the first
big fight usually wins the match. Design **one** catch-up mechanic. Describe it in two sentences,
then list one way a player could exploit it (for example, deliberately falling behind to get the
bonus) and how you would prevent that.

::: info 🛠️ Designer's note
Good catch-up mechanics help the trailing player without punishing the leader for playing well.
Common patterns: bonuses that grow with the size of the gap, comeback objectives worth more to the
underdog, or leaders becoming bigger targets for AI rivals.
:::

## Stretch goals

- Play the same game again for ten minutes on a harder difficulty. Did the ratio of interesting to
  obvious decisions change?
- Repeat the lab with a game from a different strategy sub-genre and compare the two worksheets.
  Which genre packed more interesting decisions per minute?
- Watch ten minutes of a high-level match or stream of your game. Log the decisions you see the
  expert make that you did not make at all.

## What you practiced

- Separating **obvious, interesting, blind and random** decisions — the core quality test for any
  strategy design.
- Spotting the levers from this module (**information, economy, tempo, counters, randomness,
  snowballing**) in a real game.
- Designing a **counter triangle** and a **catch-up mechanic** on paper, the two most common
  balancing tools in the strategy family.

Next: [Module 05 — Simulation & Management](/modules/05-simulation/).
