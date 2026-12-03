# Play Lab: design a puzzle on paper

> Play a short puzzle game like a designer, name the single idea behind every level, then design a
> four-level puzzle sequence of your own with nothing but grid paper and a pencil.

## Goal

By the end of this lab you will have:

1. Identified the **one new idea** (the *catch*) in each of at least five consecutive puzzle levels.
2. Noticed how a game **introduces, develops, combines and twists** a rule without text.
3. Designed, sketched and playtested a **four-level mini puzzle sequence** of your own.

Time: about 60 minutes. No code, no purchases, no account required.

## What to play

Pick **one** of these. You want a game with hand-designed levels that each introduce something,
ideally on a grid.

| Option | Cost | Why it works |
| --- | --- | --- |
| A game from the [PuzzleScript gallery](https://www.puzzlescript.net/) | Free, in the browser | Hundreds of short Sokoban-style games, each built around a few clean rules |
| A free puzzle game from [itch.io](https://itch.io/games/free/tag-puzzle) | Free, browser or download | Many jam games with short, focused level sequences |
| Any puzzle game you own (Baba Is You, Portal, The Witness, Stephen's Sausage Roll, a Picross game...) | Already owned | Commercial games with carefully sequenced levels |
| [Simon Tatham's Portable Puzzle Collection](https://www.chiark.greenend.org.uk/~sgtatham/puzzles/) | Free, browser or mobile | Good for the stretch goal; its puzzles are generated rather than hand-sequenced |

::: tip Choosing a PuzzleScript game
Open the gallery and pick a game with a short description that appeals to you. Prefer games that
start with very small levels. If you are still on the first level after five minutes, switch games:
you want a sequence to analyse, not a wall.
:::

## Steps

### 1. Warm up (5 minutes)

Before playing, reread "Anatomy of an aha" and "Teaching rules without words" in
[Logic & spatial puzzles](/modules/07-puzzle-casual/01-logic-puzzles). Write the four beats
(introduce, develop, combine, twist) at the top of a sheet of paper.

### 2. Play and log (15 minutes)

Play from the first level. After **each** level you solve, stop and write one line in the worksheet:
*"This level taught me that..."*. Try to make each line a single sentence. If you got stuck, note
roughly how long and what assumption was holding you back.

Do not look up solutions. If you are stuck for more than four minutes, skip or restart: being stuck
is data too.

### 3. Spot the structure (10 minutes)

Look back over your log. Label each level with one of the four beats. Where did a new element appear
safely? Where was it combined with an older one? Was there a level whose catch genuinely surprised
you? Was there a level that seemed to teach nothing new?

### 4. Design on paper (20 minutes)

Now the main event. Use the paper exercise below to design your own four-level sequence.

### 5. Playtest (10 minutes)

Hand your sketches to a friend, family member or classmate. Explain only the controls and the goal,
then watch them solve your levels **without helping**. Note where they hesitate, where they smile, and
whether they found the solution you intended.

## Worksheet

<Worksheet id="07-puzzle-casual" title="Play Lab: design a puzzle on paper" :prompts="[
  { q: 'Which game did you play, and what are its basic rules in one or two sentences?', hint: 'Movement, what can be pushed or changed, and what counts as winning.' },
  { q: 'For each level you solved, write one sentence: This level taught me that...', hint: 'One line per level. Aim for at least five levels.' },
  { q: 'Label each level as introduce, develop, combine or twist. Which beat did the game use most?', hint: 'Some levels may mix beats. Pick the strongest one.' },
  { q: 'Describe the level where you were stuck longest. What false assumption were you holding?', hint: 'The assumption is usually the real puzzle.' },
  { q: 'Did any level have red herrings or an unintended shortcut? Did it help or hurt the experience?', hint: 'Think about the solution space: what could you do that did not matter?' },
  { q: 'How does the game teach without text? Give one concrete example.', hint: 'Level layout, a safe first appearance, a forced first move...' },
  { q: 'Your own design: write the single-sentence catch for each of your four levels.', hint: 'If two levels have the same sentence, change one.' },
  { q: 'Playtest notes: where did your tester hesitate, and did they find your intended solutions?', hint: 'Note any unintended solutions. What would you change?' },
]" />

## Paper exercise: a four-level puzzle sequence

Design a tiny puzzle game on grid paper. Keep it simple: a player token, walls, a goal, and **one
new mechanic** of your own invention. Some starting ideas, if you need one:

- Boxes that can be pushed but turn into walls once they touch each other.
- Ice tiles where the player slides until hitting something.
- A switch that swaps all red and blue walls.
- Arrows on the floor that push anything standing on them.

Then draw four levels, each on a grid no bigger than **7 × 7**:

| Level | Beat | What it should do |
| --- | --- | --- |
| 1 | **Introduce** | Show the mechanic where failure is impossible or harmless. The only way forward uses it. |
| 2 | **Develop** | Add a constraint or a stake: now using the mechanic wrongly can make the level unsolvable. |
| 3 | **Combine** | Mix the mechanic with something else (a second box, a wall pattern) to produce a new consequence. |
| 4 | **Twist** | Reveal a property of the mechanic the player has not considered. This level should have a clear catch. |

For each level, write underneath: the catch in one sentence, the intended solution (as arrows or
numbered moves), and how many moves the shortest solution takes. Check every level yourself by
"playing" it with a coin or paper token. Look hard for shortcuts that skip the idea.

::: info 🛠️ Designer's note
Smaller is almost always better. If a level needs more than about fifteen moves, ask whether the
extra space adds thinking or only walking. Many famous puzzle levels fit on a 5 × 5 grid.
:::

## Stretch goals

- **Rebuild it digitally.** PuzzleScript runs in your browser and its editor lets you describe a
  grid game in a few lines of rules. Optional, and the only part of this lab that touches code.
- **Generated versus designed.** Play two puzzles from Simon Tatham's collection. They are generated
  by an algorithm, not hand-sequenced. How does that change the experience compared with the game you
  logged? Where do you feel the absence of a designer's catch?
- **Add a hint system.** Design two levels of hint for your level 4: a gentle nudge and a stronger
  pointer, neither of which gives away the solution.
- **Look at a casual game.** Play five levels of a free match-3 game and note every moment where it
  asks you to spend money or watch an ad. Classify each one using the respectful versus dark pattern
  table in [Casual, match-3 & hypercasual](/modules/07-puzzle-casual/03-casual-match3).

## What you practiced

- **Reading levels like a designer**: naming the single idea each level exists to teach.
- Recognising the **introduce, develop, combine, twist** sequence in the wild.
- Finding the **false assumption** behind a hard level.
- **Shaping a solution space** on paper: small grids, one catch, no shortcuts.
- **Playtesting** by watching silently, the most important habit in puzzle design.

Next up: [Module 08 — Survival, Horror & Sandbox](/modules/08-survival-horror-sandbox/), where the
puzzles get scarier and the goals become your own.
