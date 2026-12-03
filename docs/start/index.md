# Welcome & how to learn

> By the end of this course you will be able to pick up any game, name what kind of game it is and
> *why*, explain the loops that make it feel the way it does, and pitch an original concept that
> remixes a genre on purpose.

## Who this course is for

You have played games. Maybe a lot of them, maybe only a few favourites. You already know what it
feels like when a jump is "tight", when a strategy game steals four hours with "one more turn", or
when a horror game makes you afraid to open a door. What you may not have yet is the **vocabulary**
to explain those feelings, and the **mental model** to see how they are built.

This course is for:

- **Curious players** who want to understand why they love (or bounce off) certain games.
- **Aspiring designers and students** who need a shared language for genres, loops and design levers.
- **Developers, writers and marketers** who have to say "it is a roguelite deckbuilder with cozy
  vibes" and want to know exactly what promise that sentence makes.

No game-design knowledge is assumed. No code is required. Nothing has to be bought: every Play Lab
lists free options.

## What you will be able to do

- Explain what a genre *is* (and is not), and why genre labels are fuzzy and keep changing.
- Describe any game in terms of its **verbs**, its **core loop** and its **meta loop**.
- Use the **MDA framework** to connect a rule in the game to a feeling in the player.
- Compare genres on six consistent **Genre DNA** axes.
- Recognize the defining traits, history and design levers of more than forty genres, plus dozens
  of niche and micro-genres in the [genre atlas](/reference/genre-atlas).
- See how **platforms, storefronts and business models** shape what genres exist.
- Remix a genre into an original concept with a core-loop diagram, a paper prototype and a pitch.

## How a lesson works

Every lesson follows the same rhythm, so after two or three you will know where to look.

| Step | Section | What it does |
| --- | --- | --- |
| 1 | **Why it matters** | Starts from a moment you have felt as a player |
| 2 | **Defining traits & concepts** | The verbs, rules and design levers that make the genre, with real examples |
| 3 | **▶ Core loop** | An animated, narrated diagram of the loop at the heart of the genre |
| 4 | **Genre DNA** | A radar chart comparing the genre with its neighbours on six axes |
| 5 | **Landmark games** | A short table of milestones and why each one mattered |
| 6 | **🎬 Watch** (optional) | A curated video, only when a good one exists |
| 7 | **Common misconceptions** | Myths about the genre and design traps |
| 8 | **Quiz** | 4–5 questions that test understanding, with explanations |
| 9 | **Key takeaways** | The essentials, then *mark complete* at the bottom of the page |

Two kinds of callout appear throughout:

::: tip 🎮 Player's lens
Connects an idea to something you have felt while playing. If a concept seems abstract, the
Player's lens is the bridge.
:::

::: info 🛠️ Designer's note
The craft behind the feeling: the lever a designer pulls and what it costs.
:::

## The course's built-in "video": CoreLoop

Instead of long video lectures that go out of date, each lesson has at least one **core-loop
walkthrough**. It is an animated ring of steps that lights up one node at a time, with a caption for
each step. Try it on the loop below, which is the loop of this course itself.

<CoreLoop
  title="How to take a lesson"
  center="Lesson loop"
  :steps="[
    { label: 'Remember a game', icon: '🎮', say: 'Every lesson starts from a moment you have already felt as a player. Hold a specific game in your head while you read.' },
    { label: 'Learn the terms', icon: '📖', say: 'Read the defining traits and the design levers. Give a name to things you have felt but never described.' },
    { label: 'Watch the loop', icon: '▶️', say: 'Play the core loop walkthrough. Ask yourself where your remembered game fits each step, and where it breaks the pattern.' },
    { label: 'Compare the DNA', icon: '🧬', say: 'Read the radar chart. Notice which axis makes this genre different from its neighbours.' },
    { label: 'Check yourself', icon: '✅', say: 'Take the quiz, read every explanation, and mark the lesson complete. Then play something with fresh eyes, and the loop begins again.' },
  ]"
/>

How to use the controls:

| Control | What it does |
| --- | --- |
| **▶ Play / ⏸ Pause** | Steps through the loop automatically, one node at a time |
| **⏮ / ⏭** | Move one step back or forward at your own pace |
| **↺** | Restart from the first step |
| **🔁 Loop** | When ticked, the walkthrough keeps going round, which is the point: loops repeat |
| **🔊 Narrate** | Reads each caption aloud using your browser's built-in speech voice |
| **Show transcript** | The full text of every step, for reading, copying or screen readers |

Narration uses the Web Speech API that ships with your browser, so the voice depends on your
device and nothing is downloaded. If you prefer silence, leave Narrate off and read the captions.
You can also click the diagram to focus it, then use the arrow keys to step and the space bar to
play or pause.

## Genre DNA: GenreRadar

Every lesson has a **radar chart** that scores genres from 0 to 5 on the same six axes:
**Reflexes, Strategy, Story, Exploration, Progression, Social**. Because the axes and reference
values are identical across the whole course, you can compare a fighting game from Module 01 with a
city builder from Module 05 at a glance. The axes are explained properly in
[What is a genre, really?](/start/what-is-a-genre).

<GenreRadar title="Example: two very different genres" :genres="[
  { name: 'Fighting', values: [5, 4, 1, 0, 1, 4] },
  { name: 'City builder', values: [0, 5, 0, 2, 3, 0] },
]" />

Both shapes share a peak on **Strategy**. Everything else differs: one is about split-second
execution against another person, the other about slow, solitary planning. Hover a name in the
legend to highlight its shape, click it to hide or show that genre, and open **Show as table** to
read the exact values. The scores are informed judgments, not measurements; you are encouraged to
disagree and argue for a different number.

## Quizzes and Play Labs

**Quizzes** are short and forgiving. Pick an answer for each question, check them all, then read the
explanation under every question, including the ones you got right. You can retry as often as you
like; nothing is graded.

Each genre module ends with a **Play Lab**: a guided, timed session where you play (or watch) a
game from that family and analyze it. Labs include a **Worksheet**: a set of prompts with text boxes.
Your answers are saved in this browser only, and a button copies everything as Markdown so you can
paste it into your own notes. Labs also include a short **paper design exercise**: no code, no
engine, just a pencil.

## Your progress

Progress is stored in your browser's local storage. There are no accounts and nothing is sent
anywhere. Clearing your browser data, or switching devices, starts you fresh. The full dashboard
lives on the [progress page](/progress).

<CourseProgress compact />

## The course map

The order is deliberate: **vocabulary first**, then genre families from the most physical to the most
systemic to the most social, then the genres named after single games, then *where* genres live,
then how they blend and evolve, and finally your own remix.

| Module | Theme | Start |
| --- | --- | --- |
| 00 | Start Here: genre as a contract, loops, MDA, analysis method | [What is a genre?](/start/what-is-a-genre) |
| 01 | Action: platformers, shooters, fighting, action-adventure | [Overview](/modules/01-action/) |
| 02 | Adventure & Narrative: point-and-click, IF & visual novels, walking sims | [Overview](/modules/02-adventure-narrative/) |
| 03 | Role-Playing Games: WRPGs, JRPGs, action RPGs & looters, MMOs | [Overview](/modules/03-rpg/) |
| 04 | Strategy: RTS, 4X, tactics, tower defense, deckbuilders | [Overview](/modules/04-strategy/) |
| 05 | Simulation & Management: life, vehicle, builders, cozy farming | [Overview](/modules/05-simulation/) |
| 06 | Sports, Racing & Rhythm | [Overview](/modules/06-sports-racing-rhythm/) |
| 07 | Puzzle & Casual: logic, physics, match-3, idle | [Overview](/modules/07-puzzle-casual/) |
| 08 | Survival, Horror & Sandbox | [Overview](/modules/08-survival-horror-sandbox/) |
| 09 | Genres Named After Games: roguelikes, metroidvanias, soulslikes | [Overview](/modules/09-named-genres/) |
| 10 | Multiplayer & Competitive: MOBA, battle royale, hero shooters, party | [Overview](/modules/10-multiplayer/) |
| 11 | Platforms & Storefronts: Steam, itch.io, consoles, mobile, VR, web | [Overview](/modules/11-platforms/) |
| 12 | Genre Design & Evolution: hybrids, motivation, business, history | [Overview](/modules/12-genre-design/) |
| 13 | Capstone: Genre Remix | [Overview](/modules/13-capstone/) |

Modules 01–08 can be taken in any order once you have finished Start Here; a few later modules
build on earlier ones (Module 09 assumes Action and RPGs, Module 10 assumes Action and Strategy).
The [Reference](/reference/) section (glossary, genre map, cheat sheets, A–Z atlas) is useful from
day one.

## A study rhythm that works

The whole course is roughly **28–33 hours**: about 1.5–2.5 hours per module including the Play Lab,
and around 5 hours for the capstone.

- **Two or three sessions a week** of 45–60 minutes beats one long weekend binge. Loops and
  vocabulary stick when you meet them again a few days later.
- **One lesson per sitting, then play.** After a lesson, spend 15 minutes with any game, even one
  you know well, and try to name its verbs and loop. That is where the learning happens.
- **Do the Play Labs.** They take an hour and they turn reading into skill.
- **Keep a game journal.** A plain text file or notebook where you jot one observation per play
  session. By the capstone you will have a goldmine of ideas.
- **Argue with the course.** If you think a radar value is wrong or a genre is misdescribed, write
  down why. Disagreeing with a reason is exactly the skill this course builds.

::: tip Ready?
Start with [What is a genre, really?](/start/what-is-a-genre), then
[Anatomy of a game](/start/anatomy-of-a-game) and [Play like a designer](/start/play-like-a-designer).
Those three lessons give you every tool the rest of the course uses.
:::
