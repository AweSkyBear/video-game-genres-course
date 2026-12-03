# Narrative exploration & walking sims

> After this lesson you can explain how a game tells a story through a place instead of through
> cutscenes, describe how investigative games turn *knowledge itself* into progression, and discuss
> the "is it a game?" debate without taking cheap shots at either side.

## Why it matters

You walk into an empty house. A note on the door. A suitcase in the hall. A half-finished bowl of
cereal, a voicemail, a light left on upstairs. Nobody tells you what happened, but you start
assembling it anyway, room by room — and by the time you reach the attic you have built a story in
your head that feels more personal than any cutscene, because *you* found it.

That is the craft of **environmental storytelling**, and narrative exploration games are built
entirely on it. They remove combat, puzzles and failure (or keep them very light) and ask one thing
of you: *pay attention.* In exchange they offer intimacy, atmosphere and the pleasure of
understanding.

These games matter beyond their own genre. The techniques they refined — notes, audio logs, set
dressing that implies a past, spaces that guide your eye — are now standard in shooters, horror
games, RPGs and open worlds. And the investigative branch of the genre has produced some of the
most inventive designs of the last decade.

## Defining traits

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Exploration of a detailed, handcrafted space | First-person camera | Combat or enemies |
| Story revealed through the environment, documents or voice | A voice-over narrator or radio companion | A fail state |
| Player-controlled pacing | Short length (1–5 hours) | Stats, levels or loot |
| Little or no mechanical challenge | Light interaction: open, pick up, read, listen | Branching endings (most are linear) |

Two broad branches share this space:

- **Walking sims** (the name started as a jab and was later adopted, often affectionately) focus on
  atmosphere and story. Progress is mostly moving through space.
- **Investigative or knowledge-based games** make *understanding* the challenge. Nothing in your
  inventory changes — only what you know.

## A short history

Story-in-the-world techniques grew up inside other genres: the abandoned spaces of *System Shock*
(1994) and *BioShock* (2007), told through audio logs, are often cited as influences. The genre as
its own thing emerged around 2008–2013.

- **Dear Esther** (The Chinese Room; a 2008 mod, remade and sold in 2012) — walk across a
  Hebridean island while fragments of a letter are read aloud. Its commercial success showed there
  was an audience for a game with almost no interaction.
- **Gone Home** (The Fullbright Company, 2013) — explore your family's empty house after a year
  abroad. A landmark of environmental storytelling in a domestic, everyday setting.
- **The Stanley Parable** (2013, originally a 2011 mod) — a comedic, self-aware game about a
  narrator and the player's freedom to disobey him.
- **Firewatch** (Campo Santo, 2016) — a fire lookout in the Wyoming wilderness whose only companion
  is a voice on the radio. Showed how dialogue choices and character can live inside exploration.
- **What Remains of Edith Finch** (Giant Sparrow, 2017) — a family home where each room tells one
  relative's story, and each story is playable in a different way. It showed that mechanics
  themselves can be a storytelling tool.

The investigative branch:

- **Her Story** (Sam Barlow, 2015) — a database of police interview clips that you search by typing
  words. You only see clips that contain your search term, so curiosity is the controller.
- **Return of the Obra Dinn** (Lucas Pope, 2018) — work out the identity and fate of every person on
  a ghost ship, using deduction. The game confirms correct answers only in batches of three, so you
  cannot brute-force your way through.
- **Outer Wilds** (Mobius Digital, 2019) — a tiny solar system to explore. You never gain new
  equipment; you progress only by **learning** how the world works. In principle, a player who
  already knows everything could go anywhere from the start.

## Environmental storytelling

Environmental storytelling means **arranging a space so that it implies events** the player can
reconstruct. Common tools:

| Tool | Example of what it says |
| --- | --- |
| **Set dressing** | Two chairs pulled close, two cups, one tipped over: an argument |
| **Documents and notes** | A letter, a diary, a sticky note: voices of people who are not there |
| **Audio logs and voice-over** | A narrator or recording that comments on what you see |
| **Spatial sequence** | Doors and corridors that reveal information in a deliberate order |
| **Contrast and change** | A room seen twice, different the second time |
| **Lighting and sound** | Guiding the eye and setting emotion without words |

The key is **inference**. The designer provides evidence; the player supplies the story. Because
you did the work of connecting the clues, the conclusion feels like something you discovered rather
than something you were told.

::: tip 🎮 Player's lens
Think of a moment in any game where you stopped, looked around a room and *understood* something
that no character said out loud. That moment is environmental storytelling, and you were the final
author of it.
:::

## Agency, authorship and harmony

Narrative games constantly balance **player agency** (what you can choose and do) against
**authored story** (what the writer wants you to experience). Walking sims mostly choose authorship:
the story is fixed, but *how* and *in what order* you discover it is yours.

That makes them a good place to meet two useful terms:

- **Ludonarrative harmony** — the mechanics reinforce the story. In Edith Finch, the way you control
  each vignette expresses what that character felt.
- **Ludonarrative dissonance** — the mechanics contradict the story. The term was coined by designer
  Clint Hocking in a 2007 critique of BioShock; a common example is a gentle, caring protagonist who
  also casually defeats hundreds of enemies in gameplay.

Narrative exploration games often reduce dissonance simply by removing actions that would clash
with the story. If the character would not shoot anyone, the player cannot.

::: info 🛠️ Designer's note
Investigative games solve a hard problem: **how do you check understanding without a multiple-choice
test?** Her Story uses search terms, Obra Dinn uses batched confirmations, Outer Wilds lets the world
itself react only when you act on correct knowledge. Each design makes guessing expensive and
reasoning rewarding.
:::

## ▶ Core loop

<CoreLoop
  title="The narrative exploration loop"
  center="Explore & infer"
  :steps="[
    { label: 'Explore', icon: '🚶', say: 'You move through the space at your own pace. There is nothing chasing you, so the only pressure is your own curiosity.' },
    { label: 'Notice', icon: '👁️', say: 'Something catches your eye: a note, a photo, an odd detail, a voice line. The designer placed it there for you to find.' },
    { label: 'Piece together', icon: '🧩', say: 'You connect this clue to what you already know. A picture of what happened starts to form in your head.' },
    { label: 'New question', icon: '❓', say: 'Every answer raises another question. Who wrote this? Why is that door locked? What happened in the attic?' },
    { label: 'Explore further', icon: '🗺️', say: 'The new question pulls you deeper into the space, and the loop begins again with sharper eyes.' },
  ]"
/>

In investigative games, a **meta loop** sits on top: form a theory, test it in the world, and
either confirm it (new places or answers open up) or revise it. Progress lives in your head, which
is why these games are so hard to replay and so memorable the first time.

## Genre DNA

<GenreRadar title="Walking sim vs its neighbours" :genres="[
  { name: 'Walking sim', values: [0, 0, 5, 4, 0, 0] },
  { name: 'Investigative game', values: [1, 4, 4, 5, 0, 0] },
  { name: 'Action-adventure', values: [4, 2, 4, 4, 3, 1] },
]" />

Walking sims are the most concentrated **story-and-exploration** genre on the map, with almost
nothing on the other axes. Investigative games such as Outer Wilds or Obra Dinn add a big dose of
reasoning (strategy) and push exploration to the top, because the world is the puzzle. Compare
[Action-adventure](/modules/01-action/04-action-adventure), which keeps a strong story and world but
adds combat and progression.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Dear Esther | 2012 (mod 2008) | Proved an audience for pure atmosphere and narration |
| Gone Home | 2013 | Environmental storytelling in an ordinary home |
| Her Story | 2015 | Search as the core verb; non-linear video database |
| Firewatch | 2016 | Character and dialogue inside a walkable wilderness |
| What Remains of Edith Finch | 2017 | Mechanics as storytelling, one vignette at a time |
| Return of the Obra Dinn | 2018 | Deduction verified in batches, so guessing does not pay |
| Outer Wilds | 2019 | Knowledge is the only progression |

## Common misconceptions

::: warning "Walking sims aren't real games"
This debate has been heated, and it is worth handling respectfully. People who say it usually mean
"this lacks the challenge I enjoy", which is a fair preference. People who love the genre value
what it does instead: presence, empathy, attention. Both can be true. Genres are contracts, and
this one promises a story to discover, not a skill to master.
:::

::: warning "No mechanics means no design"
Removing combat puts *more* pressure on design: pacing, sightlines, the order in which clues
appear, sound and light all have to carry the experience. There is nowhere to hide.
:::

::: warning "Environmental storytelling means scattering notes everywhere"
Overreliance on documents turns a space into a library. The strongest examples let the arrangement
of the room speak first and use text to deepen, not explain.
:::

## Quiz

<Quiz :questions="[
  { q: 'What best defines environmental storytelling?', options: ['Long cutscenes between levels', 'Arranging a space so the player can infer past events from what they find', 'A narrator explaining everything', 'Random level generation'], answer: 1, explain: 'The designer provides evidence and the player assembles the story, which makes the conclusion feel discovered.' },
  { q: 'In Outer Wilds, what carries over and lets you progress further?', options: ['Better equipment', 'Experience points', 'Your knowledge of how the world works', 'Unlocked characters'], answer: 2, explain: 'Knowledge-based progression means the player, not the character, gets stronger. In principle every place is reachable from the start if you know how.' },
  { q: 'Why does Return of the Obra Dinn confirm answers only in groups of three?', options: ['To save memory', 'To make guessing expensive and reasoning rewarding', 'To lengthen the credits', 'Because of a technical bug'], answer: 1, explain: 'Confirming single answers would allow trial and error. Batching forces players to be confident in their deductions.' },
  { q: 'A caring, gentle protagonist in a cutscene defeats hundreds of enemies in gameplay. What is this tension called?', options: ['Ludonarrative harmony', 'Ludonarrative dissonance', 'Combinatorial explosion', 'Moon logic'], answer: 1, explain: 'When mechanics contradict the story, players feel the clash. Narrative exploration games often avoid it by removing actions that would not fit.' },
  { q: 'Which is the most respectful way to describe the walking sim debate?', options: ['Only people who dislike challenge play them', 'They are not games, so they should not be discussed', 'They trade mechanical challenge for presence and discovery; whether that appeals is a matter of preference', 'They are the only true art games'], answer: 2, explain: 'Genres are tools, not ranks. Recognize what the genre promises and judge it on that contract.' },
]" />

## Key takeaways

- Narrative exploration games ask you to **pay attention**; story is discovered in the space
  rather than told in cutscenes.
- **Environmental storytelling** works through inference: set dressing, documents, voice, light and
  spatial order.
- **Investigative games** (Her Story, Obra Dinn, Outer Wilds) make **knowledge the progression**
  and design clever ways to make guessing expensive.
- **Ludonarrative harmony and dissonance** describe whether mechanics support or contradict the
  story.
- The "is it a game?" debate is about **preferences and definitions**, not quality. Judge the genre
  by its contract.
