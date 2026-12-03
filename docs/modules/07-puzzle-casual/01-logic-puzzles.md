# Logic & spatial puzzles

> After this lesson you can explain what actually happens in your head during an "aha" moment,
> describe how puzzle games teach rules without a word of text, and sketch how a designer shapes a
> level's solution space so that it has exactly one satisfying answer.

## Why it matters

You have been staring at the same puzzle for ten minutes. You have pushed every box, tried every
route, and you are quietly convinced the level is broken. Then you look away, look back, and
suddenly you *see* it: the box you thought was in the way is the key. You solve it in twenty seconds,
and you feel clever for the rest of the evening.

That feeling is the product. A logic puzzle game sells **insight**: the sudden shift from "this is
impossible" to "of course!" No reflexes are tested and nothing carries over between levels except
your understanding. That makes puzzles the cleanest place to study one of the most important ideas
in game design: **the player's mental model**. Every genre relies on players learning rules; puzzle
games make learning the rules the entire game.

Puzzles are also everywhere. The lock-and-key rooms of action-adventures, the deduction scenes in
narrative games, the boss patterns in soulslikes: all of them borrow the craft of the puzzle
designer. Learn it here and you will spot it in every module of this course.

## Defining traits

A logic or spatial puzzle game presents a **problem with a hidden but knowable solution** and asks
the player to find it by reasoning rather than by speed or luck.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Clear, consistent rules | Discrete levels, each built around one idea | Time pressure (except in falling-block games) |
| A goal state you can recognise | Undo and restart buttons | Randomness that decides the outcome |
| Solutions found by reasoning, not reflexes | A grid or other simple, readable space | Character stats or grinding |
| Feedback that confirms a correct solution | Hints or optional levels | Long cutscenes |

Two broad families sit under this label. **Designed puzzles** (Sokoban, The Witness, Baba Is You)
have hand-crafted levels with a specific intended solution. **Systemic puzzles** (Tetris, falling-
block and tile games) give you a rule set and a stream of situations, and the puzzle is solved
continuously, often under time pressure. Tetris is a strange case: it is a spatial reasoning game
that also demands quick hands, which is why it sits near the action games on many genre maps.

## Anatomy of an "aha"

Cognitive scientists studying insight problems describe a recognisable pattern, and good puzzle
designers build their levels around it:

1. **Impasse.** Your first ideas fail. You are stuck because you are holding an assumption you do
   not know you hold ("boxes can only be obstacles", "the text on the screen is just decoration").
2. **Restructuring.** Something makes you drop that assumption. Often it is a small detail you
   ignored, or simply stepping away.
3. **Insight.** The new framing makes the solution obvious, often all at once.
4. **Verification.** You execute the solution and the game confirms it. The confirmation matters:
   an unclear "did I win?" spoils the moment.

The craft lesson is that **the false assumption is the puzzle**. A level is not hard because it has
many moves; it is hard because the obvious reading of it is wrong. Designers often call the key
step the *catch*: the one thing you must realise. A good level has one catch; a level with five
unrelated catches feels like homework.

::: tip 🎮 Player's lens
Remember a puzzle where the solution, once you saw it, felt *fair*. Now remember one where you
looked up the answer and thought "how was I supposed to know that?" The difference is usually
whether the catch was built from rules you had already been shown. Fair puzzles surprise you with
consequences of known rules, never with new rules sprung at the last second.
:::

## Teaching rules without words

Puzzle games face a paradox: they must teach rules clearly, but explaining the solution destroys the
fun. The answer is to teach through **level sequence**, the same introduce, develop, twist pattern
you met in [Platformers](/modules/01-action/01-platformers):

- **Introduce** a mechanic in a level so simple you cannot fail to notice it. The first Sokoban-style
  level often has one box, one target and nowhere else to go.
- **Develop** it by adding a constraint: now the box can get stuck in a corner, and you learn that
  pushing (never pulling) is irreversible.
- **Combine** it with an earlier mechanic in a way that produces a new consequence.
- **Twist** it, revealing a property of the rules you had not considered.

The Witness (Thekla, 2016) is a celebrated example. Its whole island is covered in line-drawing panels,
and it never once explains a symbol in text. Each new symbol appears first on a panel so simple that
only one line is possible, then on panels where you must work out what the symbol is asking. Baba Is
You (Arvi Teikari, 2019, grown from a 2017 game jam entry) goes further: the rules themselves are
blocks of words on the grid, such as BABA IS YOU or WALL IS STOP, and pushing those words around
rewrites the rules. Its levels constantly exploit the assumption that rules are fixed.

## Designing the solution space

Designers think about a puzzle level as a **solution space**: all the states the player can reach
and all the paths through them. Shaping that space is the real work.

| Lever | What it controls | Effect on the player |
| --- | --- | --- |
| **Level size** | How many states exist | Small levels keep the search manageable and make the catch the challenge |
| **Red herrings** | Elements that look useful but are not | A few create a satisfying search; many feel unfair |
| **Irreversible moves** | Actions you cannot take back (pushing a box into a corner) | Create tension and consequence; best paired with a one-key undo |
| **Unique solution** | Whether exactly one answer works | Clean "aha"; multiple solutions risk the player bypassing the idea |
| **Hint systems** | Optional nudges, skip tokens, or parallel levels | Keep stuck players moving without spoiling the insight |
| **Non-linear level select** | Several unsolved levels open at once | Being stuck on one level is fine when you can try another |

Many modern puzzle designers use automated **solvers** during development to check that a level is
solvable, that no shortcut bypasses the intended catch, and sometimes to measure how many steps the
shortest solution takes. Players never see this, but it is why a well-made puzzle game rarely has an
accidental "cheese" solution.

::: info 🛠️ Designer's note
A useful exercise is to write down, for every level, the single sentence that describes its catch.
If you cannot write it, the level probably has no clear idea. If two levels have the same sentence,
one of them can probably be cut. The Play Lab for this module asks you to do exactly this.
:::

## A short history

- **Sokoban (1982)** — created by Hiroyuki Imabayashi and published by Thinking Rabbit in Japan. Push
  boxes onto targets in a warehouse; you can push but never pull. Its rules fit in one sentence and
  have inspired thousands of variations and decades of academic study.
- **Tetris (1984)** — created by Alexey Pajitnov at a Soviet Academy of Sciences computer centre.
  Falling tetrominoes, cleared lines, endlessly rising speed. The 1989 Game Boy version made it one
  of the best-known games ever made.
- **Nonograms and Picross (late 1980s onwards)** — grid logic puzzles where number clues reveal a
  hidden picture. They emerged in Japanese puzzle publishing in the late 1980s (more than one creator
  is credited) and reached game players through titles such as Mario's Picross (1995).
- **The Witness (2016)** — Jonathan Blow's open-world puzzle game, showing that wordless teaching can
  sustain hundreds of puzzles and an entire island.
- **Baba Is You (2019)** — turned the rules themselves into the puzzle pieces, and is often cited as
  one of the most original puzzle designs of its decade.

Along the way, Stephen Lavelle's free browser engine **PuzzleScript** (2013) made it easy to build
Sokoban-style games, and a large community of small, inventive grid puzzles grew around it. You will
play some of them in this module's [Play Lab](/modules/07-puzzle-casual/lab).

## ▶ Core loop

<CoreLoop
  title="The puzzle loop: observe, hypothesize, test, aha"
  center="Logic puzzle"
  :steps="[
    { label: 'Observe', icon: '👀', say: 'You study the level. What pieces are here, what is the goal, and what is different from the last level? The new element is usually the clue.' },
    { label: 'Hypothesize', icon: '💭', say: 'You form a theory about how the rules could produce the goal. At first it is usually built on an assumption you do not realise you are making.' },
    { label: 'Test', icon: '🧪', say: 'You try the idea. Undo and restart are cheap, so testing a theory costs seconds, not minutes.' },
    { label: 'Fail or aha', icon: '💡', say: 'Either the theory breaks and you learn something about the rules, or the false assumption collapses and the solution suddenly becomes obvious.' },
    { label: 'Next rule', icon: '➡️', say: 'The level ends while the insight is fresh. The next one builds on what you just learned, and the loop begins again with a deeper understanding.' },
  ]"
/>

Notice that failure in step four is not wasted. Every failed hypothesis removes a wrong idea from
your head, which is why the best puzzle games make testing cheap: one-key undo, instant restart, no
punishment for experimenting.

## Genre DNA

<GenreRadar title="Logic puzzle vs its neighbours" :genres="[
  { name: 'Logic puzzle', values: [0, 4, 1, 1, 1, 0] },
  { name: 'Falling-block (Tetris)', values: [4, 3, 0, 0, 1, 1] },
  { name: 'Point-and-click', values: [0, 3, 5, 3, 1, 0] },
]" />

The pure logic puzzle is a spike on **Strategy** (here meaning reasoning and planning) with almost
nothing else. Falling-block games swap some of that planning for reflexes, since the clock never
stops. [Point-and-click adventures](/modules/02-adventure-narrative/01-point-and-click) also run on
puzzles, but wrap them in story and exploration, which is why their puzzles often feel looser and
more about inventory logic than strict rules.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Sokoban | 1982 | One-sentence rules, endless depth; the ancestor of grid push puzzles |
| Tetris | 1984 | Spatial reasoning under time pressure; a global phenomenon |
| Mario's Picross | 1995 | Brought nonogram logic puzzles to a mass game audience |
| Portal | 2007 | Spatial puzzles in first person (see [Physics puzzles](/modules/07-puzzle-casual/02-physics-puzzles)) |
| The Witness | 2016 | Wordless teaching sustained across an entire world |
| Baba Is You | 2019 | The rules themselves become movable puzzle pieces |

## Common misconceptions

::: warning "A harder puzzle is a better puzzle"
Difficulty that comes from size, tedium or hidden information is not the same as depth. The most
admired puzzles are often tiny: a handful of pieces and one catch that reframes everything. If the
player solves it and feels annoyed rather than clever, the difficulty was in the wrong place.
:::

::: warning "Players need a tutorial to learn the rules"
Text tutorials are often the weakest way to teach a puzzle game. A sequence of levels that makes
each rule impossible to miss teaches better and preserves the joy of discovery.
:::

::: warning "Hints ruin puzzles"
Badly designed hints spoil the answer. Well-designed hints nudge: they point at the relevant element,
or let you skip a level and return later. Being stuck forever ruins far more puzzle games than hints do.
:::

## Quiz

<Quiz :questions="[
  { q: 'Players are stuck on a level for a long time, then solve it instantly once they realise a box can be used as a step instead of an obstacle. What was the real puzzle?', options: ['The number of moves required', 'A false assumption the players held', 'The time limit', 'A hidden button'], answer: 1, explain: 'Insight puzzles are hard because the obvious reading is wrong. Dropping the assumption, the restructuring step, is what produces the aha.' },
  { q: 'Testers keep solving your level by an unintended shortcut that skips its key idea. Which change best protects the intended catch?', options: ['Add a time limit', 'Make the level much larger', 'Tighten the solution space so the shortcut is impossible, and check it with a solver or playtests', 'Add a text box explaining the idea'], answer: 2, explain: 'Shaping the solution space removes the bypass. Bigger levels and timers add difficulty in the wrong place; text explains the answer instead of letting players find it.' },
  { q: 'Why do puzzle games usually provide one-key undo and instant restart?', options: ['They make each level shorter', 'Cheap testing lets failed hypotheses teach the player instead of punishing them', 'They are required by platform holders', 'They hide loading times'], answer: 1, explain: 'In the puzzle loop, testing ideas is how players learn. If testing is expensive, players stop experimenting and start feeling stuck.' },
  { q: 'A new symbol first appears on a panel where only one solution is possible. What is the designer doing?', options: ['Padding the game', 'Introducing a rule safely so it can be developed and twisted later', 'Testing reflexes', 'Hiding a secret'], answer: 1, explain: 'This is the introduce step: the player learns what the symbol means without text, because there is only one way the panel can be solved.' },
  { q: 'Which description best fits the difference between Sokoban and Tetris?', options: ['Sokoban is designed levels with intended solutions; Tetris is a systemic stream of situations under time pressure', 'Both are purely about reflexes', 'Tetris has a story and Sokoban does not', 'Sokoban is random; Tetris is hand-crafted'], answer: 0, explain: 'Designed puzzles have hand-built levels and a catch to find. Systemic puzzles give you rules and a stream of new situations, often with a clock.' },
]" />

## Key takeaways

- Logic puzzle games sell **insight**: the shift from impasse to "of course!"
- The hard part of a good puzzle is usually **a false assumption**, not the number of moves.
- Rules are taught through **level sequence** (introduce, develop, combine, twist), not text.
- Designers shape the **solution space**: small levels, few red herrings, one clear catch, no bypasses.
- The loop is **observe → hypothesize → test → fail or aha → next rule**, and cheap undo keeps it turning.
- Hints, skips and non-linear level select keep players moving without spoiling the discovery.
