# Write the concept document

> After this step you will have a one-page concept document for your original game: a hook, a genre
> blend with a named host and guest, a core loop, a meta loop, a Genre DNA estimate, an audience, and a
> target platform and business model.

## Why one page?

A concept document is not a full design document. It is the page you would hand to someone who has
never heard of your idea, so that in two minutes they understand **what the player does, why it is
fun, and who it is for**. Limiting yourself to one page forces decisions. If you cannot fit the idea on
a page, you usually have two or three ideas tangled together.

Think of the store pages you browsed in the [store safari](/modules/11-platforms/lab). In a few seconds,
a good page tells you what kind of game you are looking at. Your concept document is the designer's
version of that clarity, with the reasoning shown.

## The one-page template

Fill in each section in order. Keep every section short — a sentence or a few bullets. The word
guidance is a ceiling, not a target.

| Section | What to write | Guidance |
| --- | --- | --- |
| **Title** | A working title | Evocative is good; it can change later |
| **Hook** | One sentence that makes someone ask "how does that work?" | Under 25 words |
| **Genre & blend** | Host genre, guest genre, borrowed layer | Use the host + guest + layer test |
| **Player fantasy** | What the player gets to *be* or *feel* | One sentence |
| **Verbs** | The 3 to 5 actions the player performs most | Verbs, not nouns |
| **Core loop** | 4 to 7 steps that repeat, ending where it begins | Draw it as a ring |
| **Meta loop** | What carries over across sessions | 2 to 4 steps |
| **Key mechanics** | Up to three mechanics that make the game distinct | Each one tied to the hook |
| **Loop conflict & resolution** | Where host and guest pull apart, and your fix | One or two sentences |
| **Audience & motivations** | Who it is for and why they will love it | Name two or three motivations |
| **Platform, storefront & business model** | Steam, itch.io, console or mobile; premium, F2P, PWYW... | Justify with input and session length |
| **Genre references** | 2 or 3 games or genres a player would compare it to | References, not copies |

## Worked example: Ebb & Plough

To show the template in action, here is a complete concept for a **fictional, original** game invented
for this course. It grows from one of the remix seeds on the [capstone overview](/modules/13-capstone/)
and from the farming research example in [Research your genre](/modules/13-capstone/01-research).

**Title:** Ebb & Plough

**Hook:** You farm a tidal flat where the sea floods your fields twice a day — and the flood that
ruins crops is also the only thing that makes the soil rich.

**Genre & blend:** Host: farming/cozy sim. Guest: tower defense. Borrowed layer: the *wave
structure* — the tide arrives on a visible schedule, and you prepare for it by placing and shaping
defences.

**Player fantasy:** You are a patient, clever keeper of a small coastal farm who reads the sea and
works with it rather than against it.

**Verbs:** Plant, dig channels, build and open sluice gates, read the tide table, harvest.

**Core loop:** read the tide table → plan which fields to protect and which to flood → dig channels and
set gates → the tide arrives and water flows → harvest what survived and collect silt → back to the
tide table.

**Meta loop:** seasons change the tides (spring tides, storms) → new crops that love salt or silt unlock
→ you reclaim more of the flat with permanent dykes → villagers move in and offer new requests.

**Key mechanics:**

1. **Tide as a schedule, not a surprise.** The tide table shows exactly when and how high the water
   will rise, borrowed from the telegraphed threats of tactics-puzzle hybrids.
2. **Water as a resource.** Flooded fields gain silt (fertility) but lose any crop growing there. The
   core decision each day is *which fields to sacrifice* for tomorrow's growth.
3. **Flowing water simulation, kept simple.** Water spreads tile by tile along channels you dig, so
   placement feels like solving a small, gentle puzzle.

**Loop conflict & resolution:** The cozy host wants calm, self-paced play; the tower-defense guest
wants a looming threat. Resolved by making the tide **perfectly predictable** and **never permanently
destructive**: a flood can cost a day's crop but never your farm, buildings or progress. The tension
becomes planning, not panic.

**Audience & motivations:** Players of cozy farming games who enjoy optimization (Quantic Foundry:
*Strategy* and *Completion*), and puzzle players drawn by a calm aesthetic. Serves competence (reading
the sea well) and autonomy (designing your own channel layouts).

**Platform, storefront & business model:** PC (Steam) and handheld, premium price with a free demo for
a demo festival. A grid-based, pausable game suits mouse and controller alike, and short tide cycles
(about ten minutes each) suit handheld sessions. Steam tags: *Farming Sim, Cozy, Puzzle, Strategy,
Relaxing, Building, Pixel Graphics, Singleplayer*.

**Genre references:** "A cozy farming sim with the planning of a tower defense"; "farming meets
water-flow puzzles".

::: tip 🎮 Player's lens
Read the hook again as if you saw it on a store page. Does it make you ask a question? "How can a flood
be good?" is exactly the reaction a hook should provoke — curiosity about the twist, not just
recognition of the genre.
:::

## The core loop, animated

Here is the core loop of Ebb & Plough as a narrated diagram. Your own loop can use the same structure:
4 to 7 steps, each one feeding the next, with the last step leading back to the first.

<CoreLoop
  title="Ebb and Plough: reading and working with the tide"
  center="Ebb and Plough"
  :steps="[
    { label: 'Read the tides', icon: '📅', say: 'You check the tide table. It shows exactly when the sea will return today and how high it will reach across your fields.' },
    { label: 'Choose sacrifices', icon: '⚖️', say: 'You decide which fields to protect and which to let flood. Flooded fields lose their crops but gain rich silt for the future.' },
    { label: 'Dig and gate', icon: '⛏️', say: 'You dig channels and set sluice gates so the water flows exactly where you planned, like solving a small, calm puzzle.' },
    { label: 'The tide comes', icon: '🌊', say: 'The sea arrives and water spreads along your channels. You watch your plan play out, tile by tile.' },
    { label: 'Harvest & silt', icon: '🧺', say: 'When the water retreats you harvest what survived and collect silt from the flooded fields, then return to the tide table to plan the next cycle.' },
  ]"
/>

Notice where the hook lives: step two. Every cycle asks the player to make the trade-off that makes the
game different from both parents. If the twist does not appear in your core loop, it is not yet the
heart of your game.

## Genre DNA

<GenreRadar title="Ebb and Plough compared with its parents" :genres="[
  { name: 'Farming/cozy (host)', values: [1, 2, 2, 3, 4, 1] },
  { name: 'Tower defense (guest)', values: [2, 4, 0, 0, 2, 0] },
  { name: 'Ebb and Plough (est.)', values: [1, 4, 1, 3, 4, 0] },
]" />

The concept keeps the host's low **Reflexes**, its moderate **Exploration** and its strong **Progression**, and takes
the guest's **Strategy** peak. Reflexes stay at 1 rather than rising toward the guest's 2 because the
tide is predictable and the game can be paused: the threat is planned for, not reacted to. **Story**
drops slightly because the focus is on the farm-and-tide system, and **Social** drops to 0 as a strictly
single-player game. Writing a sentence like this for each axis that moved is how you justify your own
radar.

## Writing tips for your own concept

- **Start from your unasked question.** Your hook is usually the answer to the question you chose in
  [Research your genre](/modules/13-capstone/01-research), phrased as a promise.
- **Keep most conventions.** List the host conventions you are keeping. Players need that foothold; it
  is what lets one twist stand out.
- **Tie every mechanic to the hook.** If a mechanic would make sense in any game of the genre, it is not
  a *key* mechanic. Cut it from the page (you can keep it in the game).
- **Name the conflict honestly.** Every blend has one. Writing it down shows you have thought about it
  and gives playtesters something specific to probe.
- **Let the platform follow the loop.** Choose the storefront that suits your input and session length
  (see [Module 11](/modules/11-platforms/)), and a business model whose pressure helps rather than fights
  your design (see [Business models & genre](/modules/12-genre-design/03-business-models)).
- **Stay original.** References are for orientation ("players of farming sims will feel at home"), not
  templates. Do not borrow characters, worlds, names or distinctive content from existing games.

::: info 🛠️ Designer's note
Draw your core loop on paper first, then read it aloud as narration, the way the `CoreLoop` diagrams in
this course do. If you stumble while narrating a step, that step is probably vague. Spoken loops expose
gaps that written ones hide.
:::

## Worksheet

<Worksheet id="capstone-concept" title="Capstone one-page concept" :prompts="[
  { q: 'Title and hook (one sentence, under 25 words).' },
  { q: 'Genre and blend: host genre, guest genre, and the borrowed layer. What is the player fantasy?' },
  { q: 'List your 3 to 5 main verbs.' },
  { q: 'Write your core loop as 4 to 7 steps, ending with the step that leads back to the first. Which step carries your hook?' },
  { q: 'Write your meta loop (2 to 4 steps) and up to three key mechanics, each tied to the hook.' },
  { q: 'Name the loop conflict between host and guest, and your proposed resolution.' },
  { q: 'Audience and motivations: who is it for, and which motivations does it serve?', hint: 'Use Self-Determination Theory or the Quantic Foundry motivations.' },
  { q: 'Target platform and storefront, business model, and 8 to 12 store tags. Why do they suit your loop and session length?' },
  { q: 'Your Genre DNA estimate on the six axes, with one sentence for each axis that moved away from the host.' },
]" />

## Checklist before moving on

- A one-page concept with every template section filled in.
- A hook that provokes a question and appears inside the core loop.
- A core loop of 4 to 7 steps and a short meta loop.
- A Genre DNA estimate with reasons, compared with the host and guest references.
- A named loop conflict and resolution.
- A platform, storefront and business model justified by input, session length and audience.

Next, make it playable: [Paper prototype & pitch](/modules/13-capstone/03-prototype-pitch).
