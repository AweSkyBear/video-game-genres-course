# Point-and-click & puzzle adventures

> After this lesson you can explain what makes an adventure puzzle feel *clever* rather than
> *arbitrary*, trace the genre from typed commands to modern indies, and spot the design choices
> that decide whether a player gets stuck for a minute or gives up for good.

## Why it matters

You have been staring at the same screen for twenty minutes. You have clicked on everything. You
have tried the rubber chicken on every character. Then, in the shower or on the bus, it hits you:
*the parrot, the cracker, the window.* You rush back, try it, and it works. Nothing in a game feels
quite like that — the sudden certainty that you understood the world well enough to change it.

That is the adventure game's promise. No timing, no aiming, no grinding: the challenge is
**understanding**. You win by noticing, reasoning and connecting. For years this was one of the
biggest genres on home computers, and although its commercial peak passed, its ideas never left.
Inventory puzzles, dialogue choices, environmental clues and "examine everything" curiosity show up
in action-adventures, RPGs, horror games and almost every narrative game today.

Adventure games are also the genre where **puzzle fairness** was argued about most loudly, so they
are the best place to learn what fairness in a thinking challenge actually means.

## Defining traits

An adventure game is a game where you **advance a story by exploring places, talking to characters
and solving puzzles**, with little or no reflex challenge.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Exploration of discrete locations (rooms, screens, scenes) | An inventory of collected objects | Combat or timed action |
| Puzzles that gate story progress | Dialogue trees with characters | Experience points or levels |
| A strong authored story and setting | Humour, mystery or a detective frame | Randomness |
| Interaction verbs: look, take, use, talk | A hint system or journal | Multiple players |

The "point-and-click" label describes the interface — you move a cursor and click on the world —
while "adventure" describes the genre. Many modern adventures are played with a controller or a
touchscreen, but the loop is the same.

## From typed words to pointing

**Text adventures.** The genre began with words. *Colossal Cave Adventure* (Will Crowther, around
1976; expanded by Don Woods in 1977) described a cave in text and let you type two-word commands
like `GET LAMP`. It gave the whole genre its name. *Zork*, written at MIT in the late 1970s and sold
by Infocom from 1980, added a smarter parser that understood full sentences. You will meet this
branch again in [Interactive fiction & visual novels](/modules/02-adventure-narrative/02-interactive-fiction-vn).

**Graphic adventures.** *Mystery House* (1980) is often cited as the first adventure with graphics.
Sierra's *King's Quest* (1984), designed by Roberta Williams, let you walk an animated character
around a colourful screen, though you still typed commands. Sierra games were famous for **deaths
and dead ends**: you could fall off a cliff, or worse, forget an item hours earlier and be unable
to finish without knowing it.

**The SCUMM era.** Lucasfilm Games' *Maniac Mansion* (1987) replaced typing with a menu of verbs you
clicked — *Open, Pick up, Use, Talk to* — powered by an engine called SCUMM. *The Secret of Monkey
Island* (1990) refined it and became the genre's comic touchstone. Around this time Ron Gilbert, a
co-creator of both, wrote an essay arguing that adventure games should not kill the player or let
them reach an unwinnable state without warning. LucasArts games largely followed that
**no-dead-ends philosophy**, and it is still the default today.

**Puzzle-adventures.** *Myst* (Cyan, 1993) went another way: no inventory comedy, no dialogue
trees, just beautiful, deserted pre-rendered islands full of machines to understand. It became one
of the best-selling PC games of the 1990s and founded a sub-genre where the world itself is the
puzzle.

## Puzzles: fair, unfair and "moon logic"

The classic adventure puzzle is the **inventory puzzle**: you need to get past a locked door, a
guard or a gap, and somewhere in the world is an object (or a combination of objects) that solves
it. The fun lives in the gap between *seeing the problem* and *seeing the solution*.

When that gap is bridged by logic the player could reasonably follow, the puzzle feels brilliant.
When it is bridged only by the designer's private reasoning, players call it **moon logic** — the
solution makes sense on the moon, not on Earth. Trying every item on every hotspot until something
works is the symptom.

| Fair puzzle | Moon-logic puzzle |
| --- | --- |
| The problem is clearly presented | You do not know what you are trying to achieve |
| Every needed item has an obvious, noticeable presence | The key item is a single pixel in a dark corner |
| The solution follows the world's established rules | The solution relies on a pun or a cultural reference the player may not know |
| Failed attempts give useful feedback ("It is too heavy to lift alone") | Every failure gets the same generic "That does not work" |
| Solving it feels like *I figured it out* | Solving it feels like *I got lucky* |

::: tip 🎮 Player's lens
Next time you get stuck in an adventure, ask: do I know **what** I am trying to do? Most "stuck"
moments are not about the solution — they are about not knowing the goal. Good adventures always
make the current goal obvious, even when the method is hidden.
:::

::: info 🛠️ Designer's note
Adventure designers often plan with a **puzzle dependency chart**: a diagram of which puzzles must
be solved before which others. A wide chart, with several puzzles open at once, means a stuck
player can work on something else. A narrow, single-file chart means one hard puzzle blocks
everything. Ron Gilbert and other LucasArts designers have described using these charts.
:::

Other common levers:

- **Hotspot visibility.** Modern games often let you highlight every interactive object with a key
  press, removing "pixel hunting" so the challenge stays in reasoning.
- **Verb economy.** Nine verbs gave early LucasArts games texture but also more combinations to
  try. Later games collapsed them into a single smart click.
- **Hints.** Built-in hint systems that escalate from a nudge to the answer keep players moving
  without sending them to a walkthrough.
- **Multiple solutions.** Some games accept several approaches to the same obstacle, which makes the
  world feel less like a lock waiting for one key.

## Decline and revival

By the late 1990s, big-budget adventures were in decline. Players and publishers moved toward 3D
action, and even much-loved games like *Grim Fandango* (LucasArts, 1998) are commonly described as
selling below expectations. Explanations are debated: rising budgets, the dominance of 3D action,
and the genre's own reputation for obtuse puzzles all get blamed.

The genre never died, though. It moved:

- **Episodic, choice-driven adventures.** Telltale Games' *The Walking Dead* (2012) cut puzzles back
  and made dialogue choices and their emotional weight the main event. Its "they will remember that"
  style shaped a decade of narrative games, such as *Life is Strange* (2015).
- **Crowdfunded and indie revival.** Double Fine's 2012 Kickstarter for what became *Broken Age*
  (2014) showed there was still a paying audience. Small studios kept the classic form alive with
  games like *Machinarium* (Amanita Design, 2009), *Thimbleweed Park* (2017) and *Return to Monkey
  Island* (2022).
- **Touch and puzzle boxes.** Phones and tablets suit pointing, and tactile puzzle-adventures such
  as *The Room* (Fireproof Games, 2012) found huge audiences there.

## ▶ Core loop

<CoreLoop
  title="The adventure loop: look, talk, collect, combine, unlock"
  center="Adventure"
  :steps="[
    { label: 'Look', icon: '🔍', say: 'You examine the scene. Every object you hover over is a question: is this important, or just decoration?' },
    { label: 'Talk', icon: '💬', say: 'You question characters. Dialogue gives you story, but also hints, goals and the rules of this world.' },
    { label: 'Collect', icon: '🎒', say: 'You pick up anything that is not nailed down. Your inventory becomes a toolbox of possible answers.' },
    { label: 'Combine', icon: '🧩', say: 'You try items on the world or on each other. Here is where reasoning happens, and where good feedback separates a fair puzzle from a guessing game.' },
    { label: 'Unlock', icon: '🔓', say: 'The puzzle gives way. A door opens, a character moves, a new area or story scene appears, and you are looking at an unfamiliar room again.' },
  ]"
/>

The loop has no fail state, which is why its pacing depends entirely on **how long you stay
stuck**. Each unlock is a reward of story and new space. If the time between unlocks grows too
long, curiosity turns into frustration, and the player reaches for a walkthrough — the adventure
equivalent of a game over.

## Genre DNA

<GenreRadar title="Point-and-click vs its neighbours" :genres="[
  { name: 'Point-and-click', values: [0, 3, 5, 3, 1, 0] },
  { name: 'Puzzle-adventure (Myst-style)', values: [0, 4, 3, 5, 1, 0] },
  { name: 'Logic puzzle', values: [0, 4, 1, 1, 1, 0] },
]" />

The classic point-and-click is a **story** genre first, with moderate reasoning and exploration and
almost no reflexes or progression. Myst-style puzzle-adventures turn exploration up (the world
itself is what you study) and story down a notch, since the narrative is mostly found rather than
told. Pure logic puzzles keep the reasoning but drop the world and story around it — see
[Logic & spatial puzzles](/modules/07-puzzle-casual/01-logic-puzzles).

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Colossal Cave Adventure | c. 1976 | Named the genre; exploring a world through typed commands |
| Zork | 1977–1980 | A sophisticated parser and a commercial text-adventure industry (Infocom) |
| King's Quest | 1984 | Animated graphic adventure with a walking character |
| Maniac Mansion | 1987 | Clickable verbs (SCUMM) replace typing |
| The Secret of Monkey Island | 1990 | Comic writing and the player-friendly LucasArts design philosophy |
| Myst | 1993 | The world as puzzle; a bestseller that founded the puzzle-adventure |
| The Walking Dead (Telltale) | 2012 | Choice and consequence replace most puzzles |
| Return to Monkey Island | 2022 | The classic form, with built-in hints and modern conveniences |

## Common misconceptions

::: warning "Adventure games died in the 2000s"
They stopped being big-budget blockbusters, but they kept appearing — as indies, as episodic
narrative games, as mobile puzzle boxes, and as the puzzle and dialogue layer inside other genres.
:::

::: warning "Harder puzzles make a better adventure"
Obscurity is not depth. The best puzzles are hard to *see* and easy to *verify*: once you have the
idea, it is obviously right. A puzzle that needs a walkthrough to understand even after you solve
it has failed.
:::

::: warning "No combat means no tension"
Adventures create tension through mystery, deadlines inside the story, and characters you care
about. Removing reflex challenge shifts where the pressure lives; it does not remove it.
:::

## Quiz

<Quiz :questions="[
  { q: 'Playtesters keep trying every item on every hotspot in one room. What is the most likely underlying problem?', options: ['The room has too few items', 'Players do not understand the goal or the logic connecting the clues', 'The game needs combat', 'The art is too detailed'], answer: 1, explain: 'Brute-force combining is the symptom of a puzzle whose goal or reasoning is unclear. Clarify the goal and give informative feedback on wrong attempts.' },
  { q: 'What did the LucasArts no-dead-ends philosophy mainly protect players from?', options: ['Losing hours of progress to a mistake they could not detect', 'Reading too much text', 'Difficult puzzles', 'Having to talk to characters'], answer: 0, explain: 'Earlier adventures could become silently unwinnable. Removing deaths and dead ends kept the challenge in thinking, not in fear of an invisible mistake.' },
  { q: 'A designer draws a puzzle dependency chart and sees one long single-file chain. What risk does that reveal?', options: ['The game will be too short', 'One hard puzzle will block all progress, with nothing else to work on', 'Players will skip the story', 'The inventory will be too large'], answer: 1, explain: 'With several puzzles open at once, a stuck player can make progress elsewhere and often returns with fresh eyes. A single chain makes every puzzle a wall.' },
  { q: 'How did Myst differ most from comedy adventures like Monkey Island?', options: ['It was a text adventure', 'It focused on understanding a deserted world and its machines rather than inventory jokes and dialogue', 'It added real-time combat', 'It was multiplayer'], answer: 1, explain: 'Myst made the environment itself the puzzle: you learn how places and devices work, with little conversation or inventory combining.' },
  { q: 'Telltale-style adventures reduced puzzles and emphasized what instead?', options: ['Twitch reflexes', 'Dialogue choices with emotional consequences', 'Resource management', 'Procedural levels'], answer: 1, explain: 'They kept the adventure frame of scenes, characters and story but made choosing, rather than solving, the central act.' },
]" />

## Key takeaways

- Adventure games challenge **understanding**, not execution: you progress by looking, talking,
  collecting and combining.
- The genre moved from **typed commands** (Colossal Cave, Zork) to **graphics** (King's Quest) to
  **clickable verbs** (SCUMM) — and toward player-friendly design with no deaths or dead ends.
- Fair puzzles have a **clear goal**, noticeable ingredients, consistent logic and helpful feedback;
  without them you get **moon logic**.
- **Puzzle dependency charts**, hint systems and hotspot highlighting are tools for controlling how
  long players stay stuck.
- The genre evolved rather than died: puzzle-adventures (Myst), choice-driven episodic games
  (Telltale), and a lively indie scene.
