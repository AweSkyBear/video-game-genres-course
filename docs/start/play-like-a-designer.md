# Play like a designer

> After this lesson you have a repeatable six-step method for analyzing any game while you play it,
> a note-taking template to capture what you find, and a sense of when watching a game teaches you
> more than playing it.

## Why it matters

You have probably had this experience: you finish a game, someone asks what you thought, and all you
can say is "it was really good" or "I don't know, it just didn't click". The feeling was strong; the
explanation is missing.

Designers, critics and good reviewers are not people with better taste. They are people with a
**method**. They play with a second track running in their heads: *what am I doing, why does it feel
like this, what would change if this rule changed?* That second track can be learned, and once you
have it you never quite lose it. Games become more interesting, not less, because you start to see
the decisions behind them.

This lesson gives you the method used in every Play Lab of the course and in the capstone. It works
on any game, from a free browser puzzle to a hundred-hour RPG.

## Two ways of playing

There are two modes, and you need both:

| Mode | You are… | Good for |
| --- | --- | --- |
| **Immersed play** | Just playing, letting the game work on you | Feeling the aesthetics honestly, as a normal player would |
| **Analytical play** | Playing with a notebook, pausing, experimenting | Finding the mechanics and dynamics that produced those feelings |

The trap is to analyze so hard you never feel anything. A good rhythm is: **play immersed first,
then go back and analyze**. Your first, unguarded reaction is data. "I was bored around minute
twelve" is one of the most valuable notes you can write; your job afterwards is to find out why.

## The method in six steps

### 1. The first ten minutes

The opening of a game is the most designed part of it. In ten minutes the game must teach its verbs,
establish its genre contract and give you a reason to continue. Watch for:

- **What does the game teach first, and how?** Text tutorial, a safe practice space, or pure level
  design?
- **What is the first decision you make?** It often reveals the genre's heart.
- **When do you first feel competent?** And when do you first fail?
- **What promise is being made?** Read the store description or opening screen: which genre labels
  does the game claim, and does the first ten minutes keep that promise?

### 2. Find the verbs

List every action you can take. Then rank them by **how often** you use them and **how much** they
matter. The top one or two are the primary verbs. Ask: what is the *fantasy* of doing this verb well?

A useful test is the **mute test**: imagine the game with all art replaced by grey boxes. Which verbs
would still be fun? Those carry the game. The rest are supported by presentation.

### 3. Map the loop

Draw it. Literally: a circle of 4–7 boxes with arrows, the same shape as the course's core-loop
walkthroughs. Start with the core loop (seconds to minutes), then draw the meta loop around it. For
each arrow, write what *flows* along it: time, resources, information, power.

::: tip 🎮 Player's lens
If you cannot draw the loop, you probably have not played long enough yet. Most loops become obvious
the third time you go round them. The moment you think "oh, I am doing *this* again", you have found
the loop.
:::

### 4. Find the friction

**Friction** is anywhere the game resists you: difficulty, waiting, confusion, repetition, menus,
grinding, unclear goals. Friction is not automatically bad. Difficulty in a soulslike is intended
friction; it creates the triumph. An unskippable cutscene after every death is unintended friction;
it creates only annoyance.

For each friction point, ask:

| Question | Why it matters |
| --- | --- |
| Is it intentional? | Separates design choices from flaws |
| What feeling does it produce? | Tension and anticipation, or frustration and boredom? |
| What would happen if it disappeared? | Reveals what the friction is holding up |
| Who might it exclude? | Accessibility: friction that is fine for one player is a wall for another |

### 5. Rate the DNA

Score the game 0–5 on the six axes from [What is a genre, really?](/start/what-is-a-genre):
Reflexes, Strategy, Story, Exploration, Progression, Social. Write **one sentence of justification
per score**. The justification matters more than the number; it forces you to point at specific
evidence in the game.

### 6. Compare neighbours

Pick one or two games from the same genre (or a neighbouring one) and ask: **what did this game
change?** Every game is a set of choices made against the background of its genre's conventions.
Seeing which conventions it kept, which it bent and which it broke is how you find what makes it
distinctive. The [genre map](/reference/genre-map) and [cheat sheets](/reference/cheatsheets) are
handy for picking neighbours.

## A note-taking template

Copy this into your game journal and fill it in for any game. It takes about fifteen minutes after
a play session.

```text
GAME:                         PLATFORM:          TIME PLAYED:
Store / claimed genre labels:
My genre label (1–3 words):

FIRST 10 MINUTES
- What it taught first, and how:
- First decision:
- First moment of competence / first failure:

VERBS (ranked):
1.            2.            3.

CORE LOOP (4–7 steps):
META LOOP:

FRICTION (intended? what feeling?):
-

DNA (0–5 + one-line reason):
Reflexes    Strategy    Story    Exploration    Progression    Social

NEIGHBOURS & WHAT THIS GAME CHANGED:

ONE THING I WOULD CHANGE, AND WHAT I PREDICT WOULD HAPPEN:
```

The last line is the most important. Predicting the effect of a change is the core skill of design,
and it is how the [capstone](/modules/13-capstone/) begins.

## Watching vs playing

You do not always have to play a game to analyze it. Watching someone else (a friend, a stream, a
recorded match) has different strengths:

| Watching is better for… | Playing is better for… |
| --- | --- |
| Seeing a whole game or genre quickly | Feeling game feel: controls, latency, weight |
| Observing where *other* players get confused or stuck | Feeling difficulty and flow honestly |
| Seeing expert play, the meta and high-level strategy | Understanding decisions from the inside |
| Analyzing competitive genres you are not skilled at | Noticing friction in menus and interfaces |

Watching a **new player** is one of the most powerful tools in design: they show you exactly where
the game fails to teach. Watching an **expert** reveals the ceiling: how deep the mechanics really
go. Module 10's Play Lab is built entirely around watching high-level matches.

::: info 🛠️ Designer's note
Professional playtests use the same idea. The designer watches silently, does not help, and notes
every moment of hesitation or confusion. The urge to explain is strong; resist it. A player who is
confused at home will not have the designer sitting next to them.
:::

## ▶ Core loop

Analysis is itself a loop. Each pass through it makes the next session sharper.

<CoreLoop
  title="The analysis loop"
  center="Designer eyes"
  :steps="[
    { label: 'Play immersed', icon: '🎮', say: 'Play normally for a while and let the game work on you. Notice your honest reactions: excitement, boredom, confusion, delight.' },
    { label: 'Find the verbs', icon: '🫳', say: 'List what you actually do, and rank the actions by how often you use them and how much they matter.' },
    { label: 'Map the loop', icon: '🔄', say: 'Draw the core loop and the meta loop around it. Write down what flows along each arrow: time, resources, information or power.' },
    { label: 'Find friction', icon: '🧱', say: 'Mark every place the game resists you. Decide whether the friction is intended, and what feeling it creates.' },
    { label: 'Rate & compare', icon: '🧬', say: 'Score the six DNA axes with a reason for each, and compare the game with a neighbour in its genre.' },
    { label: 'Predict a change', icon: '🔮', say: 'Pick one rule and predict what would happen if it changed. Then go back and play again to test your idea, with sharper eyes than before.' },
  ]"
/>

The final step closes the circle. A prediction gives you something specific to look for when you
play again, and over time your predictions get better. That improvement is what "design intuition"
actually is.

## Genre DNA

Here is step five in practice. One analyst's rating of Hades (Supergiant Games, 2020), compared with
the course's reference values for its two parent families:

<GenreRadar title="Rating a real game: Hades vs its parents" :genres="[
  { name: 'Hades (one rating)', values: [4, 3, 3, 2, 4, 0] },
  { name: 'Roguelike', values: [3, 4, 1, 3, 4, 0] },
  { name: 'Action-adventure', values: [4, 2, 4, 4, 3, 1] },
]" />

The justifications are what make this useful. **Reflexes 4**: real-time combat with dodges decides
most runs. **Story 3**: unusually high for a roguelike, because the narrative advances with every
death, which turns failure into something you look forward to. **Exploration 2**: the rooms are
procedurally arranged but there is little to discover beyond them. You might rate it differently,
and that is the point: the disagreement would be about specific evidence, not vague taste.

## Landmark practices

| Practice | Where it comes from | Why it matters |
| --- | --- | --- |
| Playtesting with silent observation | Standard practice in game studios and user research | Reveals where players are confused, not where designers think they are |
| Think-aloud protocol | Usability research, adopted widely in games | Captures what players expect at each moment |
| Critical play | Academic game studies (for example, Mary Flanagan's *Critical Play*, 2009) | Treats playing as a way of reading a game's values |
| Design teardowns and video essays | Online design criticism | Popularized careful, mechanic-level analysis for wide audiences |

## Common misconceptions

::: warning "Analyzing games ruins the fun"
Most people find the opposite: seeing the decisions behind a game adds a second layer of enjoyment.
The trick is to play immersed first and analyze afterwards.
:::

::: warning "Only good games are worth analyzing"
Games that frustrate or bore you are often more instructive than masterpieces, because their
friction is easier to see. Ask *why* they fail, not just *that* they fail.
:::

::: warning "My first impression is wrong if experts disagree"
Your honest reaction is data about how the game works on a real player. You may revise your
*explanation* after analysis, but do not erase the reaction.
:::

::: warning "Watching a playthrough is the same as playing"
Watching hides game feel, latency and difficulty. Use it to see structure and expert play, then play
yourself to feel the controls.
:::

## Quiz

<Quiz :questions="[
  { q: 'You notice an unskippable 20-second animation after every death in a hard action game. Which question from the friction step is most useful first?', options: ['Is this friction intentional, and what feeling does it produce?', 'What genre is it?', 'How many verbs does the game have?', 'What is the setting?'], answer: 0, explain: 'Friction is not automatically bad, so the first job is to decide whether it serves the intended feeling. Long waits after deaths usually turn determination into frustration.' },
  { q: 'What is the purpose of the <em>mute test</em> (imagining the game with grey boxes instead of art)?', options: ['To check performance', 'To find which verbs are fun in themselves, without presentation', 'To test accessibility settings', 'To measure loop length'], answer: 1, explain: 'If a verb is still fun as grey boxes, it carries the game. Verbs that only work with art and sound are supported by presentation.' },
  { q: 'You want to find where new players get confused in a game you know well. What is the best approach?', options: ['Replay it yourself on a harder difficulty', 'Read the store description', 'Watch an expert speedrun', 'Watch a new player silently without helping and note each hesitation'], answer: 3, explain: 'You can no longer see the game as a newcomer. Silent observation of a new player shows exactly where the game fails to teach.' },
  { q: 'Why does the method recommend playing immersed before analyzing?', options: ['Analysis is not useful', 'Immersed play is faster', 'Honest first reactions are data about the aesthetics, and analysis can drown them out', 'Designers never analyze'], answer: 2, explain: 'MDA says players feel aesthetics first. Capturing those feelings honestly gives the analysis something real to explain.' },
  { q: 'When you rate a game on the six DNA axes, what makes the rating most useful?', options: ['Using only whole numbers', 'Matching the reference values exactly', 'A one-sentence justification pointing at evidence in the game for each score', 'Rating it immediately before playing'], answer: 2, explain: 'Justifications force you to point at specific evidence, which turns disagreement into a productive discussion about the game itself.' },
]" />

## Key takeaways

- Alternate **immersed play** (feel it honestly) and **analytical play** (find out why).
- The six-step method: **first ten minutes → find the verbs → map the loop → find the friction →
  rate the DNA → compare neighbours**.
- **Friction** is not automatically bad: ask whether it is intended, what it feels like, and who it
  excludes.
- Keep a **note-taking template** and always end with one change and a predicted effect.
- **Watching** reveals structure, expert depth and newcomer confusion; **playing** reveals feel and
  difficulty. Use both.
- Ratings are useful when **justified with evidence**; disagreement is a feature, not a failure.
