# Play Lab: one run, three times

> Play three runs of the same roguelike or roguelite, log what changed between them, and separate
> the progress that lives in your head from the progress that lives in the save file.

## Goal

Roguelikes promise that every run is different and that every death teaches you something. In this
lab you test that promise on yourself. By the end you should be able to say, with evidence from your
own play, **how much of your improvement came from knowledge and how much came from unlocks** — and
use that insight to design a meta-progression system of your own.

**Time:** about 60 minutes. **You need:** a game from the list below, a timer, and paper or the
worksheet on this page.

## What to play

Pick **one** game and stick with it for all three runs. Free options are listed first.

| Game | Type | Cost | Notes |
| --- | --- | --- | --- |
| **Brogue: Community Edition** | Traditional roguelike | Free, open source (PC) | Clean, readable, no meta-progression: pure knowledge |
| **Dungeon Crawl Stone Soup** | Traditional roguelike | Free, open source (PC, or play in a browser on public servers) | Deep; pick a beginner-friendly species and background, such as Minotaur Berserker |
| **NetHack** | Traditional roguelike | Free (PC) | The classic; famously dense, so expect to die early and often |
| **Shattered Pixel Dungeon** | Traditional roguelike, light meta | Free on Android (paid on some other platforms) | Touch-friendly and approachable |
| **Vampire Survivors** | Survivors-like roguelite | Free on mobile with optional ads; inexpensive on PC | Heavy meta-progression: a sharp contrast with Brogue |
| **Any roguelike or roguelite you own** | — | — | Hades, Dead Cells, Slay the Spire, Spelunky, The Binding of Isaac, Balatro... all work |

::: tip Choosing well
If you can, pick a game **with** meta-progression (a roguelite) or pair up with a friend who plays a
game **without** it, and compare notes afterwards. The contrast makes the lab's question much
sharper.
:::

## Steps

### 1. Before you start (5 minutes)

Read the game's store page or title screen. Write down what the game *promises*: how long is a run
supposed to be? Is there meta-progression? Does it mention permadeath? This is the genre contract
(see [What is a genre, really?](/start/what-is-a-genre)).

### 2. Run one — the blind run (about 12 minutes)

Play without looking anything up. When the run ends (or when your 12 minutes are up), stop and
immediately note:

- How far you got, and what killed you (or what you were doing when you stopped).
- One thing you did not understand.
- Anything you **unlocked** or banked for future runs.

### 3. Run two — the informed run (about 12 minutes)

Before starting, spend **two minutes** thinking about run one. Pick **one** lesson to apply ("do
not open unknown potions in combat", "kill the bats first"). Do not read guides. Play, then note the
same three things.

### 4. Run three — the deliberate run (about 12 minutes)

This time, choose a **strategy** before you start: a build to aim for, a risk level, a route. Spend
any meta currency you earned. Play, then note the same three things, plus whether your plan
survived contact with the dungeon.

### 5. Compare (10 minutes)

Lay your three runs side by side and fill in the worksheet below. Be honest: some improvement is
luck. Try to find at least one decision you made in run three that you could not have made in run
one.

<Worksheet id="09-named-genres" title="Play Lab: one run, three times" :prompts="[
  { q: 'Which game did you play, and what does it promise about runs, permadeath and meta-progression?', hint: 'Check the store page or title screen. Is it closer to a traditional roguelike or a roguelite?' },
  { q: 'Run by run: how far did you get, and what ended each run?', hint: 'Floor, time, score or boss reached. Note the cause of death each time.' },
  { q: 'List three things you LEARNED between runs that changed how you played.', hint: 'Monster behaviour, item effects, when to retreat, which rooms are worth the risk.' },
  { q: 'List everything you UNLOCKED or banked between runs. Did any of it change your results?', hint: 'Characters, starting items, permanent upgrades, currency. Write none if the game has no meta layer.' },
  { q: 'Estimate: what share of your improvement came from knowledge versus unlocks? Explain your estimate.', hint: 'For example 80 percent knowledge, 20 percent unlocks. Point to specific moments.' },
  { q: 'Describe one moment where procedural generation forced you to adapt instead of following a memorized plan.', hint: 'A bad item draw, an awkward level layout, a dangerous monster appearing early.' },
  { q: 'Did you want to start a fourth run? Which lever pulled hardest: knowledge, unlocks, story, or curiosity?', hint: 'This is the one more run itch. Name what caused it, or why it did not appear.' },
]" />

## Paper exercise: design a meta-progression system (15 minutes)

Design the between-runs layer for an imaginary roguelite. The challenge: **reward skill and
persistence without making runs trivial** after 30 hours.

1. **Pick a premise** in one sentence (for example, "a lighthouse keeper fights sea monsters
   climbing a tower, one night per run").
2. **Choose a currency** players bank at the end of a run. Decide how it is earned. Does it reward
   *how far* they got, *how well* they played, or both?
3. **Design five unlocks.** For each, mark it **H** (horizontal: new options, such as a new weapon
   or character) or **V** (vertical: raw power, such as more health). Aim for at most two V.
4. **Add one opt-in challenge system**, like Hades' Heat or Slay the Spire's Ascension: modifiers
   players can turn on to make runs harder in exchange for something (bragging rights, cosmetics,
   story).
5. **Stress test it.** Sketch two players: one who has played 2 hours and is struggling, and one who
   has played 50 hours and wins every run. What does your system offer each of them? If either one
   gets nothing, revise.

Draw the result as two loops — the run and the meta — on a single page, like the two
`CoreLoop` diagrams in [Roguelikes & roguelites](/modules/09-named-genres/01-roguelikes).

## Stretch goals

- **The other two genres.** Play 20 minutes of any metroidvania and 20 minutes of any soulslike
  (demos count). For each, note what *repeats* and what you *keep* when you fail. Compare with your
  roguelike notes using the table in the [module overview](/modules/09-named-genres/).
- **Seeded runs.** Some roguelikes let you enter a seed so everyone gets the same dungeon. Play the
  same seed as a friend and compare decisions. How does removing randomness change the experience?
- **Spot the drift.** Browse a storefront's "roguelike" tag and find three games that would score
  very differently on the Berlin Interpretation. Sketch their Genre DNA using the six radar axes.
- **Label hunt.** Find a store page that describes a game as "an X-like". Where is that X-like in
  the life cycle from [How a game becomes a genre](/modules/09-named-genres/04-how-genres-are-born)?

## What you practiced

- Playing the same game **repeatedly and deliberately**, like a designer rather than only a player.
- Separating **player knowledge** from **meta-progression** — the core distinction between
  roguelikes and roguelites.
- Observing how **procedural generation** forces adaptation.
- Naming what drives the **"one more run"** feeling in a specific game.
- Designing a **meta loop** that balances horizontal and vertical rewards and gives both new and
  expert players a reason to continue.
