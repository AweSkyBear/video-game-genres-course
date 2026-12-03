# Hybrids & genre blending

> After this lesson you can explain why certain genre blends feel inevitable while others fall apart,
> use three recipes for combining genres deliberately, and diagnose a loop conflict in a hybrid design.

## Why it matters

You have probably described a game to a friend as "it's X, but with Y". *A roguelike, but with a
story that moves forward every time you die.* *A farming game, but there is a dungeon.* *A puzzle
game, but it is also a first-person shooter, except the gun makes portals.* That sentence structure
is how most modern games are pitched, reviewed and remembered.

Hybrids are not a modern trend. Genres have always formed by recombination — the action-adventure
is itself a blend, as is the action RPG. But today, with so many genres well established and so many
players fluent in their conventions, **blending is one of the main ways new games stand out**. Some
blends become genres of their own. Others collapse because the two halves pull in opposite
directions. This lesson is about telling which is which.

## What exactly gets borrowed?

A hybrid does not merge two whole genres. It **borrows specific layers** from one genre and grafts
them onto another. Recall the layers from [Anatomy of a game](/start/anatomy-of-a-game):

| Layer borrowed | What it means | Example |
| --- | --- | --- |
| **A core loop** | The moment-to-moment activity | Portal borrows first-person movement and aiming, but the loop is puzzle-solving |
| **A meta loop** | The longer structure around sessions | Hades wraps action combat in roguelike runs and story progression between them |
| **A progression system** | How the player or character grows | Many shooters and action games borrowed RPG experience and loot |
| **An aesthetic or feeling** | The emotional target | "Cozy" applied to survival, horror applied to puzzle, comedy applied to tactics |
| **A verb** | One action from another genre | A farming game that adds the verb "fight" in a mine |

Understanding which layer you are borrowing tells you where the friction will be.

## Case studies

### Hades (2020): roguelike runs + action combat + narrative

Supergiant Games took the run-based structure of a [roguelike](/modules/09-named-genres/01-roguelikes)
and filled it with fast, precise action combat. The famous addition was a **narrative meta loop**:
every death returns you home, where characters react to what just happened and the story moves
forward. Dying, normally the moment a roguelike feels like a loss, became the moment you get new
dialogue. The blend works because each layer **feeds the others**: runs produce story, story motivates
runs.

### Vampire Survivors (2022): bullet hell inverted + roguelite meta progression

The survivors-like took the screen-filling chaos of shoot 'em ups and flipped it: you only move, and
your weapons fire automatically. The depth moved from dexterity to **build-making**, borrowing
level-up choices from action RPGs and permanent unlocks from roguelites. A tiny control scheme plus a
huge progression hook created a micro-genre (see [Steam & PC](/modules/11-platforms/02-steam-pc)).

### Into the Breach (2018): tactics + puzzle

Subset Games built a turn-based [tactics](/modules/04-strategy/03-tactics) game where you can see
exactly what every enemy will do next turn. Hidden information, a staple of tactics, was removed.
What remained feels like a **logic puzzle** with fresh pieces every turn: how do I redirect every
attack with the moves I have? The hybrid works because the puzzle half *replaces* a convention
(uncertainty) rather than piling on top of it.

### Portal (2007): first-person shooter + puzzle

Valve's Portal keeps the FPS camera, movement and aiming but replaces shooting enemies with placing
portals. The **verb** of the shooter is preserved — point and click to affect the world — while the
**goal** comes from [physics puzzles](/modules/07-puzzle-casual/02-physics-puzzles). Players already
knew how to move and aim, so all their attention went to thinking.

### Disco Elysium (2019): RPG + detective adventure, with no combat

ZA/UM built a role-playing game where the skills are parts of your detective's personality, and they
talk to you. Instead of fighting, you investigate, argue and think. It kept the
[RPG](/modules/03-rpg/01-rpg-foundations) layers of stats, dice checks and character building, and
attached them to the dialogue-driven loop of an adventure game. Removing combat is itself a design
statement: the RPG's progression now serves conversation.

### Stardew Valley (2016): farming sim + light dungeon combat

ConcernedApe's farming game includes a mine with monsters and simple combat. The combat is
deliberately **light**: it gives variety and resources for the farm without threatening the cozy
feeling. This is a model of the "garnish" hybrid: a second genre added in a small dose that serves the
main loop. See [Cozy games & farming sims](/modules/05-simulation/04-cozy-farming).

::: tip 🎮 Player's lens
Think about the last hybrid you loved. Which half did you spend most of your time in? Most successful
hybrids have a clear **host genre** that owns the core loop, and a **guest genre** that adds a layer.
Equal partnerships are rarer and harder.
:::

## Three recipes

### 1. Genre + verb

Take a host genre and add one verb from another genre. *Farming + fighting* (Stardew Valley's mine).
*Shooter + portal placement* (Portal). *Rhythm + combat* (games where you attack on the beat). This is
the safest recipe because the host loop stays intact.

### 2. Genre + structure (meta loop)

Keep the core loop and change the structure around it. *Action combat + roguelike runs* (Hades).
*Deckbuilding + roguelike map* (Slay the Spire). *Survival + extraction rounds* (extraction shooters).
This often produces a new sub-genre because the structure changes how every session feels.

### 3. Genre + aesthetic

Keep the mechanics and change the feeling. *Cozy survival*, *horror puzzle*, *comedy tactics*. This
recipe is powerful because it reaches new audiences: a player who would never try a horror game might
try a cozy one with the same verbs.

::: info 🛠️ Designer's note
A useful test for any hybrid pitch: **name the host, name the guest, name the layer borrowed.** "Host:
farming sim. Guest: dungeon crawler. Layer: a combat verb in one location." If you cannot fill in all
three, the idea is not yet a design.
:::

## When blends fail: loop conflict

A **loop conflict** happens when the two genres reward opposite behaviours, so the player is
constantly torn. Common conflicts:

| Genre A wants... | Genre B wants... | Conflict |
| --- | --- | --- |
| Slow, careful planning (tactics, puzzle) | Split-second reaction (action) | The player cannot think and react at once |
| Relaxed, open-ended play (cozy) | Constant threat (survival horror) | Stress undermines the cozy fantasy |
| A hand-crafted story with fixed pacing | Endless replay of procedural runs | Story beats repeat or are skipped |
| Fair competitive balance (esports) | Power growth over time (RPG) | Long-time players dominate newcomers |
| Short sessions (mobile) | Deep, long-form strategy | Players cannot finish meaningful turns |

Conflicts are not death sentences. Designers **resolve** them by:

- **Separating modes in time.** Plan in one phase, act in another (many tactics-action hybrids pause the
  action while you plan).
- **Making one half dominant.** Keep the guest genre small, as Stardew Valley does with combat.
- **Changing a convention.** Into the Breach removed hidden information so the puzzle and tactics
  halves stopped fighting.
- **Letting the player choose.** Difficulty or mode options let players lean toward the half they prefer.

## ▶ Core loop

<CoreLoop
  title="The hybrid design loop"
  center="Genre blend"
  :steps="[
    { label: 'Pick a host loop', icon: '🏠', say: 'Choose the genre whose core loop the player will spend most of their time in. This is the foundation.' },
    { label: 'Graft a layer', icon: '🧬', say: 'Borrow one layer from a second genre: a verb, a meta loop, a progression system or an aesthetic.' },
    { label: 'Test friction', icon: '🔍', say: 'Play it. Watch for moments where the two halves ask for opposite behaviour. That friction is the loop conflict.' },
    { label: 'Tune', icon: '🎛️', say: 'Resolve the conflict by separating phases, shrinking the guest, changing a convention or offering options.' },
    { label: 'New hybrid', icon: '✨', say: 'If the halves now feed each other, you have a hybrid with its own identity. It can become the host loop for the next experiment.' },
  ]"
/>

The last step is how genres evolve. Today's hybrid is tomorrow's host: the roguelite deckbuilder was
a blend, and now designers graft new layers onto it.

## Genre DNA

<GenreRadar title="Into the Breach: tactics meets puzzle" :genres="[
  { name: 'Tactics', values: [0, 5, 3, 1, 4, 0] },
  { name: 'Logic puzzle', values: [0, 4, 1, 1, 1, 0] },
  { name: 'Tactics-puzzle hybrid (est.)', values: [0, 5, 2, 1, 3, 0] },
]" />

The hybrid sits between its parents: it keeps tactics' **Strategy** peak, lowers **Story** and
**Progression** toward the puzzle's leaner shape, and has no reflex demand at all. A good hybrid
often looks like this on a radar — a deliberate selection of each parent's strengths rather than a
sum of everything.

## Landmark hybrids

| Game | Year | Blend | Why it matters |
| --- | --- | --- | --- |
| Portal | 2007 | FPS + physics puzzle | Kept a familiar verb, replaced the goal |
| Stardew Valley | 2016 | Farming + light dungeon combat | A small guest genre that serves the host |
| Into the Breach | 2018 | Tactics + puzzle | Removed a convention to resolve a conflict |
| Disco Elysium | 2019 | RPG + detective adventure | RPG systems in service of dialogue, not combat |
| Hades | 2020 | Action + roguelike + narrative | Death became story progression |
| Vampire Survivors | 2022 | Inverted shmup + roguelite | A tiny control scheme plus deep build progression |

## Common misconceptions

::: warning "More genres combined means more fun"
Every added genre adds systems to learn and new chances for loop conflict. The best hybrids usually
borrow one layer at a time and make each layer feed the others.
:::

::: warning "Hybrids are less pure, so less legitimate"
Most genres you consider "pure" began as hybrids. The action-adventure and action RPG are blends that
became conventions. Genres are tools, not ranks.
:::

::: warning "If both halves are popular, the blend will be too"
Popular halves can still fight each other. A competitive shooter and a long-term RPG are both popular,
but combining them creates balance problems that must be solved by design.
:::

## Quiz

<Quiz :questions="[
  { q: 'What did Hades borrow to make dying feel rewarding instead of purely a loss?', options: ['A competitive ranking system', 'A narrative meta loop where each death returns you home and moves the story forward', 'A crafting system', 'Hidden enemy intentions'], answer: 1, explain: 'Hades wraps runs in a story layer: characters react to each run, so death produces new dialogue and progress.' },
  { q: 'Into the Breach shows enemy intentions in advance. Which hybrid technique is this?', options: ['Adding a verb', 'Changing a convention of the host genre to resolve a conflict with the guest genre', 'Making the guest dominant', 'Separating modes in time'], answer: 1, explain: 'Removing hidden information turned tactical uncertainty into a solvable puzzle, letting both halves agree.' },
  { q: 'A team pitches a relaxing cozy decorating game where monsters constantly attack your home. What is the main risk?', options: ['It will be too short', 'A loop conflict: constant threat undermines the relaxed, cozy fantasy', 'Decorating cannot be a verb', 'Monsters are not allowed in cozy games'], answer: 1, explain: 'The two halves reward opposite emotional states. The designers would need to limit, schedule or soften the threat to protect the host feeling.' },
  { q: 'Which pitch best follows the host + guest + layer test?', options: ['It is every genre at once', 'Host: rhythm game. Guest: dungeon crawler. Layer: moving and attacking only on the beat.', 'It is like a popular game but better', 'A game with great graphics'], answer: 1, explain: 'It names the host genre, the guest genre and exactly which layer is borrowed, which makes the design testable.' },
  { q: 'Why does the genre + aesthetic recipe often reach new audiences?', options: ['It removes all mechanics', 'It keeps familiar verbs but changes the feeling, inviting players who avoided the original mood', 'It always makes games cheaper', 'It only works on mobile'], answer: 1, explain: 'A cozy or comic take on a tense genre lowers the emotional barrier, so new players try verbs they would otherwise skip.' },
]" />

## Key takeaways

- Hybrids **borrow layers**: a core loop, a meta loop, a progression system, an aesthetic or a single verb.
- Successful hybrids usually have a clear **host** and **guest**, and the layers **feed each other**.
- Three recipes: **genre + verb**, **genre + structure**, **genre + aesthetic**.
- **Loop conflict** — halves rewarding opposite behaviour — is the main way blends fail; resolve it by
  separating phases, shrinking the guest, changing a convention or offering options.
- Today's hybrid is tomorrow's host: blending is the main engine of genre evolution.
