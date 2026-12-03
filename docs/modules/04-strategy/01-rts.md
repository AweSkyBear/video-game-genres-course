# Real-time strategy

> After this lesson you can explain what "macro" and "micro" mean, why scouting and counters are
> the heart of an RTS, how a build order works, and why the genre that once ruled PC gaming split
> into MOBAs and auto-battlers.

## Why it matters

Your workers are mining, your barracks is producing, and you have just sent a single scout across
the map. It turns the corner and sees the enemy base: no army, three new buildings, a strange tech
structure you have never seen. Your stomach drops. *They are teching to something.* You have maybe
ninety seconds to work out what, build the answer, and still keep your economy running — while
your opponent is doing exactly the same thing to you.

That feeling — **too many important things happening at once, and the clock never stops** — is
real-time strategy. It is the strategy genre that refuses to let you think in peace. Planning still
matters, but you have to plan *while* executing, and the player who manages their attention better
often beats the player with the cleverer plan.

The RTS matters to designers for two reasons. First, it is the clearest example of a game built on
**counters, information and economy** at the same time. Second, it is one of the most fertile
"parent" genres in history: the MOBA, the auto-battler and a large part of tower defense were all
born as custom maps inside RTS games.

## Defining traits

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Continuous time — everyone acts simultaneously | Base building and a tech tree | Turns or a pause in multiplayer |
| Resource gathering that funds production | Asymmetric factions | A single hero as the only unit |
| Control of many units at once | Fog of war and scouting | Deep character story in multiplayer |
| Producing new units during the match | Competitive online ladders | Long-term character progression |

The classic RTS has three layers stacked on top of each other: an **economy** (gather resources),
a **production** layer (spend them on buildings, upgrades and units), and a **military** layer
(use those units to win fights). The genre's difficulty comes from having to run all three at
the same time.

## Macro, micro and attention

Players and commentators split RTS skill into two words you will hear constantly:

| Term | What it means | What it looks like |
| --- | --- | --- |
| **Macro** | Managing the economy and production at the scale of the whole game | Never idle workers, buildings always producing, expanding on time |
| **Micro** | Controlling individual units precisely in a fight | Pulling a wounded unit back, focusing fire, dodging a spell |
| **APM** | Actions per minute: how many commands a player issues | Top professionals often sustain several hundred |
| **Build order** | A practiced, scripted opening sequence | "Worker, worker, supply, barracks at 12..." |

Here is the secret the terms hide: an RTS is really a game about **attention as a resource**. You
cannot look at your base and your army at the same time. Every second spent microing a fight is a
second your production may stall. Good players are not just fast; they cycle their attention in a
rhythm and spend it where it is worth the most.

::: tip 🎮 Player's lens
If you have ever lost an RTS match and then noticed, in the score screen, that your barracks sat
idle for four minutes, you have felt the macro problem. The battle you lost was decided long before
it started, by the units you never built.
:::

Build orders exist because the first minutes of a match are close to solved: there is a known
efficient way to spend early resources. Memorizing an opening frees attention for the part of the
game that is not solved — reacting to your opponent.

## Information, scouting and counters

Most RTS games hide the map behind **fog of war**: you only see what your units can see. That turns
information into something you have to *pay* for — a worker sent to scout is a worker not mining.

Information matters because units **counter** each other. A classic structure is a counter
triangle, like rock-paper-scissors: spearmen beat cavalry, cavalry beats archers, archers beat
spearmen. Real games are messier (costs, upgrades, positioning and micro all shift the balance),
but the principle holds: no single army composition beats everything, so you need to know what
your opponent is building.

| Lever | What it does | Design effect |
| --- | --- | --- |
| **Fog of war** | Hides enemy actions | Creates bluffing, scouting and surprise |
| **Counters** | Each unit is strong against some, weak against others | Rewards reading the opponent, not just building "the best unit" |
| **Asymmetric factions** | Sides play very differently | Huge replay value; very hard to balance |
| **Tech tree** | Unlocks stronger options over time | Forces a choice: invest now or fight now |
| **Expansion** | New resource sites far from home | A risky bet that pays off later |

::: info 🛠️ Designer's note
The tension between **economy, tech and army** is an RTS's central dilemma. Spending on workers
and expansions makes you stronger later but weaker now. Spending on an early army is strong now
but falls behind later. A well-designed RTS keeps all three options viable, so that the "right"
choice depends on what the opponent is doing — which is exactly why scouting matters.
:::

## A short history

The genre's origins are disputed. **Herzog Zwei** (Technosoft, 1989, Sega Mega Drive) is often
cited as an early real-time strategy game, and there are earlier experiments still. But most
histories agree on the game that set the template:

- **Dune II (1992)** — Westwood Studios' adaptation of *Dune* established the shape: harvest a
  resource, build a base, choose structures to unlock units, and select and command units with the
  mouse. Westwood is often credited with popularizing the term "real-time strategy".
- **Warcraft: Orcs & Humans (1994)** and **Command & Conquer (1995)** — Blizzard and Westwood made
  the genre a phenomenon, adding multiplayer, memorable factions and personality.
- **Age of Empires (1997)** — Ensemble Studios blended the RTS with historical civilizations and a
  sense of progressing through eras; its sequel, *Age of Empires II* (1999), is still played
  competitively today in its Definitive Edition.
- **StarCraft (1998)** — three truly asymmetric races that were nonetheless competitively balanced.
  In South Korea it became a televised professional sport, one of the foundations of modern esports.
- **Warcraft III (2002)** — added hero units with levels and items. That small change turned out to
  be enormous, because a fan-made custom map built around heroes, *Defense of the Ancients*, became
  the blueprint for the MOBA.
- **Company of Heroes (2006)** — Relic's World War II game shifted focus from base building to
  squads, cover and territory control.
- **StarCraft II (2010)** — the high point of the competitive "esports RTS".

### Why the RTS waned — and what it became

By the 2010s, big-budget RTS releases had become rare. Several reasons are commonly given, and
they are worth knowing because they are design lessons:

1. **The skill floor is brutal.** Managing an economy, production and an army at once is a lot to
   ask of a newcomer, and losing a one-on-one match feels very personal.
2. **Other genres took pieces of it.** The MOBA kept the hero and the fights but removed the
   economy management and gave each player one unit
   (see [MOBAs](/modules/10-multiplayer/01-mobas)). The auto-battler kept drafting and army
   composition but removed micro entirely. Tower defense kept the planning and removed the opponent.
3. **The mouse-and-keyboard dependency** made it hard to bring the genre to consoles and phones.

The RTS did not disappear — there is a lively scene of remasters, indie RTS and hybrids — but its
DNA now mostly lives inside its children. That is a pattern you will see again in
[How a game becomes a genre](/modules/09-named-genres/04-how-genres-are-born).

## ▶ Core loop

<CoreLoop
  title="The RTS loop: gather, build, train, scout, expand"
  center="RTS match"
  :steps="[
    { label: 'Gather', icon: '⛏️', say: 'Workers harvest resources. Every second a worker sits idle is income you will never get back, so the economy is always running in the background.' },
    { label: 'Build', icon: '🏗️', say: 'You spend resources on structures. Each building is a commitment: it unlocks some units and technologies and not others.' },
    { label: 'Train', icon: '🛡️', say: 'Production buildings turn resources into units. What you train should depend on what you know about your opponent.' },
    { label: 'Scout & attack', icon: '🔭', say: 'You push into the fog of war to learn what the enemy is doing, then strike where they are weak. Fights are won by counters, positioning and control.' },
    { label: 'Expand', icon: '🚩', say: 'You claim a new resource site to grow your economy. That makes you stronger later but stretches your defenses now, and the loop begins again at a larger scale.' },
  ]"
/>

The loop is drawn as a ring, but in a real match you are running every step at once, in parallel.
That is the defining feeling of the genre: not a sequence of choices, but a juggling act.

## Genre DNA

<GenreRadar title="RTS vs its children" :genres="[
  { name: 'RTS', values: [4, 5, 1, 2, 2, 4] },
  { name: 'MOBA', values: [4, 5, 0, 0, 2, 5] },
  { name: 'Auto-battler', values: [1, 4, 0, 0, 2, 4] },
  { name: 'Tower defense', values: [2, 4, 0, 0, 2, 0] },
]" />

The RTS combines high strategy with real reflex pressure and a strong social, competitive layer.
Each of its descendants keeps part of that shape. The MOBA keeps the reflexes and makes the game
even more social (five players per team). The auto-battler drops reflexes almost entirely, keeping
the drafting and the lobby of opponents. Tower defense keeps the planning but usually drops the
opponent altogether.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Herzog Zwei | 1989 | An often-cited early real-time strategy game; its place in the lineage is debated |
| Dune II | 1992 | The template: harvest, build, unlock, command units with the mouse |
| Command & Conquer | 1995 | Made the RTS a mainstream hit with factions and multiplayer |
| Age of Empires | 1997 | Historical civilizations and advancing through ages |
| StarCraft | 1998 | Asymmetric yet balanced races; foundation of esports in South Korea |
| Warcraft III | 2002 | Hero units; its custom map scene gave birth to the MOBA |
| Company of Heroes | 2006 | Squads, cover and territory instead of sprawling bases |

## Common misconceptions

::: warning "RTS skill is just clicking fast"
High APM helps, but much of it is spent on low-value actions to stay warm. What wins is
**decision quality under time pressure**: knowing what to build, when to attack and where to look.
A slower player with better macro routinely beats a faster player with worse decisions.
:::

::: warning "The best unit wins"
In a well-balanced RTS there is no best unit, only the best unit *against what your opponent has*.
If one unit beats everything, the game collapses into building only that unit — a design failure
called a **dominant strategy**.
:::

::: warning "The RTS is dead"
The big-budget, one-on-one esports RTS shrank, but the genre's ideas are everywhere: in MOBAs,
auto-battlers, tower defense, colony sims and many hybrid strategy games. Genres rarely die; they
dissolve into their descendants.
:::

## Quiz

<Quiz :questions="[
  { q: 'A player wins every fight they take but still loses the match, because the opponent had twice as many units. Which skill were they missing?', options: ['Micro', 'Macro', 'APM', 'Scouting the map edges'], answer: 1, explain: 'Micro wins individual fights; macro keeps the economy and production running so that you have more to fight with. A strong macro player can lose fights and still win the war.' },
  { q: 'Why does fog of war make counters more interesting?', options: ['It makes the graphics look moody', 'Without hidden information you could always build the perfect counter, so there would be no reading or bluffing', 'It slows down the game for beginners', 'It stops players from expanding'], answer: 1, explain: 'Counters only create interesting decisions when you have to work out, or guess, what the opponent is building. Fog of war makes information something you must pay for by scouting.' },
  { q: 'What is the purpose of memorizing a build order?', options: ['It guarantees victory', 'It replaces the need to scout', 'It automates a well-understood opening so you can spend attention on reacting to your opponent', 'It is required by the rules of competitive play'], answer: 2, explain: 'The opening minutes are close to solved. A practiced build order frees up attention, which in an RTS is the scarcest resource of all.' },
  { q: 'Which genre was born from a Warcraft III custom map built around hero units?', options: ['The tower defense game', 'The MOBA', 'The 4X game', 'The card battler'], answer: 1, explain: 'Defense of the Ancients, a Warcraft III custom map, became the blueprint for the MOBA. The hero unit was the bridge between the RTS and the new genre.' },
  { q: 'Your playtesters always open with the same unit and never change. What is the most likely design problem?', options: ['The tutorial is too long', 'There is a dominant strategy: that unit is not countered strongly enough', 'The map is too small to explore', 'The music is too intense'], answer: 1, explain: 'If one option is best regardless of what the opponent does, the decision stops being interesting. Strengthening its counters, or raising its cost, restores the choice.' },
]" />

## Key takeaways

- An RTS runs **economy, production and military** at the same time, in continuous time.
- **Macro** is managing the whole economy; **micro** is controlling units in a fight; both draw
  on the same scarce resource: your **attention**.
- **Fog of war** makes information costly, and **counters** make that information valuable.
- Dune II (1992) set the template; StarCraft (1998) made it an esport; Warcraft III (2002) planted
  the seed of the MOBA.
- The RTS waned as a big-budget genre partly because of its steep skill floor, but its ideas live
  on in **MOBAs, auto-battlers and tower defense**.
