# Play Lab: feel the controls

> Play two action games for ten minutes each and take their controls apart: responsiveness,
> forgiveness and feedback. Then redesign a jump or an attack on paper.

## Goal

By the end of this lab you will have **felt** the game-feel levers from this module instead of just
reading about them, and you will be able to describe a game's controls with precise words
("generous coyote time, heavy hit-stop") rather than vague ones ("it feels good").

**Time:** about 60 minutes. **You need:** two action games, a timer, paper and a pen.

## What to play

Pick **two games from different action genres** (for example a platformer and a fighter, or a
shooter and an action-adventure). Contrast teaches more than similarity. Everything below is free
or something you may already have:

| Option | Genre | Notes |
| --- | --- | --- |
| **Any action game you already own** | Any | The best option: no setup, and you know it well enough to notice details |
| **Celeste Classic** | Precision platformer | The original small PICO-8 version of Celeste is free to play in a web browser |
| **Brawlhalla** | Platform fighter | Free-to-play on PC and consoles; has a training room |
| **Team Fortress 2** or another free-to-play shooter | Shooter | Free-to-play on PC; practice offline against bots |
| **Warframe** | Third-person action shooter | Free-to-play; the opening missions are enough |
| **Free demos and browser games** | Any | Look for demos on console stores or Steam, or browse the action and platformer tags on itch.io |

::: tip Fair comparison
If you can, play both games with the **same input device**. A keyboard and a controller feel so
different that they can drown out the game's own choices.
:::

## Steps

1. **Warm up (5 min).** Read the worksheet prompts below so you know what to watch for.
2. **Game A: just play (10 min).** Play normally. Do not take notes yet; get used to the controls.
3. **Game A: poke the controls (5 min).** Now experiment on purpose:
   - Tap jump versus hold it. Does the jump height change?
   - Walk off a ledge and press jump slightly late. Does it still work (coyote time)?
   - Press jump or attack just *before* landing or finishing an animation. Does it fire anyway
     (input buffering)?
   - Hit something. Watch for freeze frames (hit-stop), screen shake, sound and enemy reaction.
   - Start an attack, then try to dodge mid-swing. Can you cancel, or are you committed?
4. **Write notes on Game A (5 min)** in the worksheet.
5. **Game B (10 min play + 5 min poke + 5 min notes).** Repeat steps 2–4.
6. **Compare (5 min).** Answer the comparison prompts.
7. **Paper exercise (10 min).** See below.

## Worksheet

<Worksheet id="01-action" title="Play Lab: feel the controls" :prompts="[
  { q: 'Which two games did you play, and which action sub-genre is each?', hint: 'For example: precision platformer and platform fighter.' },
  { q: 'Responsiveness: how quickly does each character react to input? Describe it in your own words, then guess the cause.', hint: 'Instant start or a ramp-up? Long wind-up animations? Does turning around feel immediate?' },
  { q: 'Jump or core move arc: is it floaty or snappy? Can you control height or direction mid-move?', hint: 'Look for variable jump height, fall speed versus rise speed, and air control.' },
  { q: 'Forgiveness: did you find coyote time, input buffering, generous hitboxes, aim assist or anything else working in your favour?', hint: 'Try pressing slightly too late and slightly too early.' },
  { q: 'Impact feedback: list every signal that tells you a hit connected.', hint: 'Hit-stop, screen shake, sound, particles, enemy flinch, controller rumble, damage numbers.' },
  { q: 'Commitment: once you start an action, can you cancel it? How does that change the way you play?', hint: 'Committed actions reward planning; cancellable actions reward reaction.' },
  { q: 'Which game felt better to control, and which specific lever do you think explains most of the difference?', hint: 'Be precise: name the lever, not just the feeling.' },
  { q: 'What is the cost of failure in each game, and how fast can you retry?', hint: 'Recall the platformer lesson: retry speed decides whether difficulty feels motivating or cruel.' },
]" />

## Paper exercise: heavier or snappier

Pick **one jump or one attack** from either game. On paper:

1. Describe how it feels now in one sentence.
2. Choose a target: make it feel **heavier** (weighty, powerful, committed) or **snappier** (light,
   quick, responsive).
3. Change **three named parameters** and say in which direction. Pick from: gravity (rise or fall),
   jump height, air control, acceleration, startup frames, recovery frames, hit-stop duration, screen
   shake strength, animation canceling, sound pitch and bass, i-frame length.
4. For each change, write one line predicting how players will feel it, and one possible downside.

**Example:** *"To make the sword swing heavier: add 4 frames of startup (it feels like lifting a
heavy blade, but it is easier to interrupt), double hit-stop on impact (every hit lands with weight,
but combos feel slower), and remove canceling during the swing (each attack is a commitment, but the
game punishes mistakes harder)."*

Notice that every change has a trade-off. That is the whole job of tuning.

## Stretch goals

- **Third genre.** Repeat the poke-the-controls step with a game from a third action genre and add it
  to your comparison.
- **Frame counting.** Record a short clip of an attack with your phone or capture software, step
  through it frame by frame, and estimate startup, active and recovery.
- **Assist exploration.** If one of your games has assist or accessibility options, turn one on.
  Which lever does it change, and does the game still feel like the same genre?
- **Explain it to a friend.** Describe one game's controls to someone using only the vocabulary from
  this module. Can they guess what it feels like?

## What you practiced

- Turning a vague feeling ("tight", "floaty", "weak") into **named levers**.
- Detecting **invisible forgiveness**: coyote time, buffering, generous hitboxes and aim assist.
- Reading **feedback**: hit-stop, shake, sound and animation as the source of perceived power.
- Thinking like a tuner: every parameter change has a **feel benefit and a cost**.

Next up: [Module 02 — Adventure & Narrative](/modules/02-adventure-narrative/), where the reflex dial
drops to zero and story takes over.
