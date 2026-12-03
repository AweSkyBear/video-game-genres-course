# Play Lab: map the branches

> Play a short branching story, uncover the structure hiding behind its choices, and then write a
> small branching scene of your own on paper.

**Time:** about 60 minutes · **You need:** a browser, paper and a pen (or a notes app) · **Cost:**
free

## Goal

By the end of this lab you will have drawn the branch map behind three real choices, classified the
story's structure using the vocabulary from
[Interactive fiction & visual novels](/modules/02-adventure-narrative/02-interactive-fiction-vn),
and designed a six-node scene with two flags. You will be thinking like a narrative designer: not
"what happens next?" but "how is this built?"

## What to play

Pick **one** short, branching story you can finish (or replay) in about 20 minutes. All options
below are free.

| Option | Where | Why it works for this lab |
| --- | --- | --- |
| **A short Twine game** | itch.io, browse games tagged *twine* and filter by free | Choice-based, usually short, clear links between passages |
| **An ink game** | itch.io, search for the *ink* tag, or inkle's free short game *The Intercept* | Professional branch-and-bottleneck writing with state tracking |
| **An IFComp entry** | ifcomp.org, past competition entries playable in the browser | Curated short IF; choose a *choice-based* entry for an easier map |
| **A free visual novel or VN demo** | itch.io (many Ren'Py VNs are free) or free demos on Steam | Routes, choices and sometimes a flowchart |
| **A Choice of Games free chapter** | choiceofgames.com, the opening chapters of many titles are free | Stat-tracking choices you can watch change |
| **Any branching narrative game you own** | Your library | Use a single chapter or episode |

::: tip Pick something short
Choose a story that takes 10–20 minutes per playthrough. You will play the opening **twice**, so a
long game will eat your time. Check content warnings before you start.
:::

## Steps

### 1. First playthrough (15 minutes)

Play naturally. Do not take notes yet — just experience it as a player. When you finish (or hit the
15-minute mark), write down in one sentence what the story was about and how much your choices
seemed to matter.

### 2. Pick three choices (5 minutes)

Choose **three** decision points from your playthrough. Ideally pick one early, one in the middle
and one near the end. Write each as a node: *"Scene: the guard asks for my name. Options: lie /
tell the truth / run."*

### 3. Replay and diverge (15 minutes)

Replay from the start (or from a save before each choice) and pick **different** options at your
three decision points. Watch carefully:

- Did the story **branch** into a different scene, or **bottleneck** back into the same one?
- Did a later scene **acknowledge** your earlier choice with a changed line or reaction?
- Did anything suggest a hidden **variable** (a stat going up, a relationship meter, a "they will
  remember that" message)?

### 4. Draw the map (10 minutes)

On paper, draw boxes for scenes and arrows for choices. Mark where paths rejoin. Next to any scene
that changed based on earlier choices, write the flag you think it checked (for example
`trusted_guard = true`). It is fine to guess — that is the point of reverse engineering.

### 5. Classify (5 minutes)

Compare your map with the structures table in the IF lesson. Is it linear with flavour choices, a
time cave, branch and bottleneck, routes, hub and spoke, or a mix? Most real stories are mixes.

### 6. Fill in the worksheet (10 minutes)

<Worksheet id="02-adventure-narrative" title="Map the branches" :prompts="[
  { q: 'What did you play, and how long was one playthrough?', hint: 'Title, where you found it, and whether it was parser, choice-based or a visual novel.' },
  { q: 'Describe your three chosen decision points and what each option did on your two playthroughs.', hint: 'For each: the situation, the options, and where each option led.' },
  { q: 'Where did the story branch, and where did it bottleneck back together?', hint: 'Name the scenes where paths rejoined.' },
  { q: 'What hidden state (flags, variables, stats) do you think the story tracks? What evidence did you see?', hint: 'A changed line, a reaction, a visible meter or message.' },
  { q: 'Which structure best describes this story, and why?', hint: 'Linear, time cave, branch and bottleneck, routes, hub and spoke, or a mix.' },
  { q: 'Which single choice felt most meaningful, and was that because of a big plot change or because of acknowledgement and character expression?', hint: 'Think about the feeling, not the branch count.' },
  { q: 'If you were the writer, where would you add one callback to make a choice feel more important?', hint: 'One line in a later scene can be enough.' },
]" />

## Paper exercise: a six-node branch-and-bottleneck scene (15 minutes)

Write a tiny branching scene on paper. It must have:

1. **Six nodes** (scenes or passages). One start node and one shared **bottleneck** node near the
   end that all paths reach.
2. **At least two choice points**, so the paths genuinely split before rejoining.
3. **Two flags** set by the player's choices (for example `stole_key` and `helped_stranger`).
4. In the bottleneck node, **two lines that change** depending on those flags.

A possible shape:

```
[1 Start] ──► [2 Option A] ──► [4 Complication] ──┐
     │                                            ├──► [6 Bottleneck: flags change lines]
     └──────► [3 Option B] ──► [5 Complication] ──┘
```

Write one or two sentences per node. Then hand it to a friend, read it aloud, let them choose, and
see whether the bottleneck scene makes them feel that their choices mattered.

## Stretch goals

- **Build it.** Type your paper scene into [Twine](https://twinery.org) (free, runs in the browser)
  and use its variables to set and check your two flags.
- **Count the explosion.** Calculate how many unique scenes your six-node design would need if
  nothing ever rejoined and every choice had three options.
- **Compare a parser game.** Play ten minutes of a parser IF game and note how mapping a parser
  game (rooms and objects) differs from mapping a choice-based one (passages and links).
- **Read the environment.** Play any narrative exploration game for 15 minutes and map the order in
  which clues are revealed instead of the choices.

## What you practiced

- **Reverse engineering** a branching story by replaying and diverging.
- Using the vocabulary of **branching structures**: branch, bottleneck, route, hub, flag.
- Spotting **state tracking** from its visible effects.
- Separating **felt meaning** (acknowledgement, character) from **structural size** (branch count).
- Designing a small, writable branching scene, the same way narrative designers prototype before
  writing a single line of code.
