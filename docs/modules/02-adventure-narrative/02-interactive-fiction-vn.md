# Interactive fiction & visual novels

> After this lesson you can tell parser and choice-based interactive fiction apart, explain how
> visual novels use routes and flags, and sketch the common branching structures writers use to
> give players real choices without writing an infinite story.

## Why it matters

You pause over two options. *Tell her the truth* or *keep the secret.* Nothing is timing out,
nothing is shooting at you, yet your hand hovers. Ten scenes later a character brings it up, and
you feel a small jolt: the story **remembered**.

Interactive fiction (IF) and visual novels (VNs) are the genres where that feeling is the whole
point. They strip a game down to reading and choosing, which makes them the clearest place to study
the problem every narrative game must solve: *how do you let the player shape a story when someone
still has to write every word of it?*

They also matter because they are among the most **accessible genres to make**. Free tools like
Twine, ink and Ren'Py mean a single writer can publish a game in a weekend, and thousands do. If
you ever pitch a narrative concept, you will probably prototype it in one of these forms.

## Defining traits

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Text as the primary medium | Character art, backgrounds and music (VNs) | Reflex challenge |
| Player choices or commands that shape what happens next | Multiple endings | Spatial navigation in real time |
| A story you read at your own pace | Hidden variables tracking your choices | Combat systems (outside hybrids) |
| | Save points before big decisions | Multiplayer |

Two families share this space:

- **Interactive fiction** usually means text-first games, from classic parser games to modern
  hyperlink stories.
- **Visual novels** add character portraits, backgrounds, music and voice, presented in a
  text box over the scene. The form grew up in Japan and is now made worldwide.

## Parser vs choice-based IF

**Parser IF** descends from Colossal Cave and Zork (see
[Point-and-click & puzzle adventures](/modules/02-adventure-narrative/01-point-and-click)). You type
commands like `OPEN THE MAILBOX` and the game's parser interprets them. The appeal is freedom — you
can try anything you can phrase — and the cost is the **guess-the-verb** problem: you know what to
do but not how the game wants you to say it. After Infocom's commercial era ended in the late
1980s, a hobbyist community kept parser IF alive with tools such as Inform and an annual
Interactive Fiction Competition (IFComp, since 1995).

**Choice-based IF** shows you the options. Its ancestors are gamebooks like the *Choose Your Own
Adventure* series. Modern tools made it explode:

- **Twine** (created by Chris Klimas, first released in 2009) lets you write passages and link them
  in a visual map, then publish as a web page. It opened game-making to writers who had never coded.
- **ink** is inkle's scripting language for branching stories, open-sourced in 2016 and used in
  their own games and many others.
- **Choice of Games** publishes long, stat-tracking text games in the gamebook tradition.

| | Parser IF | Choice-based IF |
| --- | --- | --- |
| Input | Typed commands | Clicked links or options |
| Strength | Freedom, puzzles, a sense of a simulated world | Clarity, pacing, emotional focus |
| Classic frustration | Guess the verb | Choices that feel cosmetic |
| Typical challenge | Puzzles and exploration | Decisions and their consequences |

::: tip 🎮 Player's lens
Remember a choice in any game that felt meaningful. Was it because the outcome changed a lot, or
because the choice expressed *who your character is*? Many beloved choices change little in the
plot but a lot in how you feel about the character you are playing.
:::

## Visual novels

The VN form took shape on Japanese home computers in the 1980s and 1990s. Early adventure games
such as *The Portopia Serial Murder Case* (1983, written by Yuji Horii, later of Dragon Quest) are
often named as influences. The genre's vocabulary:

- **Kinetic novels** have no choices at all: you read a fixed story with images and sound. (The term
  was popularized by the studio Key.) They are games in the sense that they are interactive media
  you play through at your pace.
- **Branching VNs** split into **routes**, often one per main character. A route is a long branch
  with its own story and ending; finishing several routes reveals the whole picture.
- **Flowcharts** in many modern VNs show the structure you have uncovered and let you jump back to
  any branch point, turning replaying into exploration. The *Zero Escape* series (from its
  second game onward) is a well-known example.
- **Dating sims** add stat-raising or schedule management to romance routes. *Tokimeki Memorial*
  (Konami, 1994) is a landmark; later games such as *Hatoful Boyfriend* (2011) and *Monster Prom*
  (2018) play with the format.

VNs also hybridize. *Ace Attorney* (Capcom, 2001 in Japan) wraps VN-style storytelling around
investigation and courtroom logic puzzles: you present evidence to expose contradictions. *Doki
Doki Literature Club* (Team Salvato, 2017) looks like a cheerful dating sim but is a psychological
horror game that deliberately subverts the format (it carries content warnings for good reason).
*Steins;Gate* (2009) uses an unusual choice mechanic — when to reply to text messages — to steer
routes. Engines like **Ren'Py** (free, open source) power a vast number of indie VNs.

## Branching structures

Every branching story fights **combinatorial explosion**. If each of 10 choices splits the story in
two and nothing ever merges, you need 1,024 endings and over a thousand unique scenes. Nobody
writes that. Instead, writers use a handful of shapes:

| Structure | How it works | Trade-off | Feels like |
| --- | --- | --- | --- |
| **Linear** (with flavour choices) | One path; choices change lines, not plot | Cheap; may feel cosmetic | Expressing a character |
| **Time cave / pure tree** | Every choice splits, nothing merges | Huge cost; each playthrough is short | Dramatic, replayable gamebook |
| **Branch and bottleneck** | Paths split, then rejoin at key events; state remembers what happened | Efficient; must track variables | Choices matter, story stays focused |
| **Routes** | An early choice locks you into a long branch | Large but manageable chunks | Several stories in one |
| **Hub and spoke** | Return to a central place, pick episodes in any order | Flexible pacing | Freedom to roam |
| **Open map / quality-based** | Content unlocks by stats or flags, not fixed links | Complex to test | A living world |

The key trick behind most of these is **state tracking**. Instead of creating a new branch for
every choice, the game sets a variable or **flag** (`told_truth = true`, `trust += 1`) and checks it
later. The story can bottleneck back into one scene, while lines inside that scene change based on
what you did. *80 Days* (inkle, 2014), an interactive take on Jules Verne's novel, is a celebrated
example: a huge web of cities and encounters stitched together by tracked state, so each journey
feels personal.

::: info 🛠️ Designer's note
Players judge choices by **acknowledgement**, not by branch count. A single line later in the story
("You lied to me back at the station") can make a choice feel enormous. Writers often get more
emotional value from small, well-placed callbacks than from expensive new branches.
:::

## ▶ Core loop

<CoreLoop
  title="The branching story loop"
  center="Branching story"
  :steps="[
    { label: 'Read', icon: '📖', say: 'You read a scene. The writing sets up a situation, a character, a tension that needs resolving.' },
    { label: 'Choose', icon: '🔀', say: 'You pick an option or type a command. The pause before choosing is where the player invests themselves.' },
    { label: 'Consequence', icon: '⚡', say: 'The story responds immediately: a reaction, a reveal, a door opening or closing.' },
    { label: 'State changes', icon: '🏷️', say: 'Behind the scenes, a variable or flag records what you did, so the story can remember it later.' },
    { label: 'New scene', icon: '🎬', say: 'You arrive at the next scene, shaped by everything you chose so far, and the reading begins again.' },
  ]"
/>

Step four is invisible, and it is what makes the genre work. Without state, every choice must
either branch forever (too expensive) or be forgotten (too hollow). With it, a story can rejoin a
shared path and still feel like yours.

## Genre DNA

<GenreRadar title="Visual novel vs its neighbours" :genres="[
  { name: 'Visual novel', values: [0, 1, 5, 1, 1, 0] },
  { name: 'Parser IF', values: [0, 3, 5, 4, 1, 0] },
  { name: 'Dating sim', values: [0, 3, 4, 1, 3, 0] },
  { name: 'Point-and-click', values: [0, 3, 5, 3, 1, 0] },
]" />

All four put **story** at the top. The visual novel is the purest: reading and choosing, little
planning or exploring. Parser IF raises exploration and reasoning, because you navigate a world
and solve puzzles by typing. Dating sims raise strategy and progression through stat-raising and
schedule planning. Point-and-click adventures sit close to parser IF, with pictures instead of
prose.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Zork | 1977–1980 | Parser IF as a commercial genre |
| The Portopia Serial Murder Case | 1983 | Influential Japanese adventure, frequently cited as a VN ancestor |
| Tokimeki Memorial | 1994 | Landmark dating sim combining romance and stat-raising |
| Ace Attorney | 2001 | VN storytelling plus courtroom logic puzzles |
| Twine (tool) | 2009 | Made choice-based IF accessible to anyone who can write |
| Steins;Gate | 2009 | Routes steered by an unusual, diegetic choice mechanic |
| 80 Days | 2014 | State tracking turns a huge branching web into a personal journey |
| Doki Doki Literature Club | 2017 | Subverts VN conventions; a free breakout hit |

## Common misconceptions

::: warning "If you can't fail, it isn't a game"
Many definitions of "game" emphasize goals and challenge; others emphasize interaction and play.
Reading-and-choosing games sit at the edge of some definitions and comfortably inside others. This
course treats genres as contracts with players, and VNs keep theirs well.
:::

::: warning "More branches means better choices"
Branch count is expensive and often invisible to the player. Meaningful choices come from clear
stakes, expression of character and visible acknowledgement — all achievable with
branch-and-bottleneck structures.
:::

::: warning "Visual novels are just anime dating games"
Romance is one tradition among many. VNs cover mystery, horror, science fiction, courtroom drama
and literary fiction, and they are now made all over the world.
:::

## Quiz

<Quiz :questions="[
  { q: 'A writer wants six choices to matter without writing dozens of unique endings. Which approach fits best?', options: ['A pure time cave where every choice splits', 'Branch and bottleneck with flags that change later scenes', 'Removing all choices', 'Random outcomes for each choice'], answer: 1, explain: 'Paths rejoin at key events, while variables remember what happened so later scenes can acknowledge earlier choices.' },
  { q: 'What is the guess-the-verb problem?', options: ['Choice-based games hide their options', 'In parser IF, players know what they want to do but not the wording the parser accepts', 'Visual novels lack verbs', 'Players cannot read fast enough'], answer: 1, explain: 'Parser freedom has a cost: the game must understand the player phrasing, and when it does not, the challenge becomes vocabulary rather than reasoning.' },
  { q: 'In a visual novel, what is a route?', options: ['A single choice', 'A long branch, often tied to one character, with its own story and ending', 'A save file', 'A minigame'], answer: 1, explain: 'Routes split the story into large chunks; completing several often reveals the full picture.' },
  { q: 'A player says a choice felt huge, but the plot barely changed. What most likely created that feeling?', options: ['Combinatorial explosion', 'A later scene clearly acknowledged the choice', 'A longer loading screen', 'Higher difficulty'], answer: 1, explain: 'Acknowledgement makes choices feel weighty. A single well-placed callback can matter more than a new branch.' },
  { q: 'Why is Ace Attorney described as a hybrid?', options: ['It mixes VN storytelling with investigation and logic puzzles', 'It is an MMO', 'It uses real-time combat', 'It has no text'], answer: 0, explain: 'The presentation is VN-like, but progress depends on finding contradictions and presenting evidence, which is a puzzle challenge.' },
]" />

## Key takeaways

- IF and VNs reduce play to **reading and choosing**, making them the clearest lab for branching
  narrative.
- **Parser IF** offers freedom (and guess-the-verb); **choice-based IF** (Twine, ink) offers clarity
  and pace.
- Visual novels range from **kinetic** (no choices) to **branching routes**, often with
  **flowcharts** for replay; dating sims add stats and schedules.
- Writers tame **combinatorial explosion** with shapes like **branch and bottleneck**, routes and
  hubs, all relying on **state tracking** with variables and flags.
- Choices feel meaningful through **stakes, character expression and acknowledgement**, not raw
  branch count.
