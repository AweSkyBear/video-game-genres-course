# Tower defense & auto-battlers

> After this lesson you can explain how tower defense turns planning into a spectacle, what mazing
> and lanes are, how auto-battlers keep strategy deep while removing direct control, and why
> "build, then watch" is such a satisfying loop.

## Why it matters

You have placed your last tower. The wave timer hits zero. A stream of enemies pours out of the
gate, snakes through the maze you built, and gets shredded at the choke point you designed — all
except one tough armoured unit that slips through the gap you left near the exit. You lose a life.
You already know exactly which tower you will build there next.

Tower defense and auto-battlers share an unusual idea: **you make your decisions, and then you
let go**. During the action itself you have little or no direct control. The skill is entirely in
the preparation — and the payoff is watching your plan work (or fail) in front of you.

That "build, then watch" structure is one of the most approachable forms of strategy. It removes
the attention juggling of the RTS, and it turns every round into an experiment with a clear result.
It is also a striking example of genres being **born from mods**: both tower defense and the
auto-battler grew out of custom maps made by fans inside other games.

## Defining traits

### Tower defense

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Enemies that move toward a goal in waves | Upgradeable towers with different roles | Direct control of an army |
| Defensive structures you place | Enemy types that counter specific towers | Base expansion across a big map |
| A resource earned by defeating enemies | A fixed path (lanes) or open ground (mazing) | A story-driven campaign as the main draw |
| Lives or a health bar for your goal | Hero units or active abilities | An opponent playing at the same time |

### Auto-battlers

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Draft or buy units from a shared or random shop | Lobbies of several players (often eight) | Direct control during combat |
| Place units on a board before each round | Synergies between unit types | Fixed, identical units for everyone |
| Combat that resolves automatically | An economy with interest on saved gold | Long matches of many hours |
| A sequence of rounds with rising stakes | Units that upgrade when you combine copies | Turn-by-turn tactical control |

## Tower defense: the design levers

| Lever | What it does | Design effect |
| --- | --- | --- |
| **Lanes** | Enemies follow fixed paths | You decide *where* along the path to defend |
| **Mazing** | Your towers themselves shape the path | You build the level; path length becomes a resource |
| **Waves** | Enemies come in rounds with breaks | Rhythm of tense defense and calm planning |
| **Tower roles** | Damage, slow, splash, anti-air, support | Combinations matter more than any single tower |
| **Enemy types** | Fast, armoured, flying, healing, swarming | Forces a varied, balanced defense |
| **Economy** | Kills and interest earn money | Spend now for safety or save for something bigger |

**Mazing** deserves special attention. In games like Desktop Tower Defense, enemies walk across
open ground, and the path they take depends on where you put your towers. Your defense *is* the
level design. Making the maze longer means more time under fire, so the space itself becomes a
resource you spend.

::: tip 🎮 Player's lens
Think about the moment in a tower defense game when you hit "start wave". Your hands are off the
controls, and your plan is being tested. That moment — like a chemist watching a reaction — is
the whole point. Losing a life is not just a penalty; it is information about where your plan is
weak.
:::

## A short history of tower defense

The roots of tower defense are disputed and spread out.

- **Rampart (1990)** — an Atari Games arcade game in which players build castle walls and place
  cannons between waves of attacking ships. It is often cited as an ancestor of the genre.
- **Custom maps (late 1990s–2000s)** — fans built tower defense maps in the editors of StarCraft and
  later Warcraft III. These maps refined lanes, mazing, tower upgrades and wave design, and many
  players met the genre this way.
- **Desktop Tower Defense (2007)** — a free Flash browser game by Paul Preece that brought mazing to
  a huge audience. **Bloons Tower Defense** (Ninja Kiwi, also 2007) began its long-running series
  the same year.
- **Plants vs. Zombies (2009)** — PopCap's lane-based game with charming characters made tower
  defense a mainstream, all-ages hit and a fixture on phones.
- **Kingdom Rush (2011)** — refined the fixed-path formula with hero units and polished tower
  specializations.

Tower defense also hybridizes readily. Orcs Must Die! (2011) mixes traps with third-person action,
and the free, open-source **Mindustry** combines tower defense with factory-style automation,
which you will meet in [City builders, tycoons & automation](/modules/05-simulation/03-builders-tycoons).

## Auto-battlers

In January 2019, Drodo Studio released **Dota Auto Chess**, a custom game mode inside Dota 2. It
was a sensation, and within months several companies had their own versions:
**Teamfight Tactics** (Riot Games, 2019), **Dota Underlords** (Valve, 2019), and later
**Hearthstone Battlegrounds** (Blizzard, 2019). Smaller games such as **Super Auto Pets** (2021)
carried the idea to the browser and phones.

An auto-battler match works like this. Eight players each have their own board. Every round, a
shop offers random units to buy. You place them on your board, and then your army fights another
player's army **automatically**. Win or lose, you earn gold and repeat. Players are eliminated as
their health runs out until one remains.

| Lever | Decision it creates |
| --- | --- |
| **Drafting from a shop** | Which units fit my plan? Should I take a unit to deny an opponent? |
| **Synergies** | Commit to a theme (all one class or faction) or stay flexible? |
| **Combining copies** | Three copies of a unit become a stronger version: chase upgrades or broaden? |
| **Economy and interest** | Save gold for interest or spend now to avoid losing health? |
| **Positioning** | Where do tanks, damage dealers and support stand on the board? |
| **Shared pool** | If others collect the same units, my chances of finding them drop |

::: info 🛠️ Designer's note
Removing direct control does not remove strategy — it **moves** it. In an auto-battler, all the
decisions happen in the shop and on the board before the fight. That makes the genre approachable
(no fast hands needed) while keeping it deep, and it shows how much of an RTS's strategy was really
about composition and economy rather than clicking.
:::

The economy layer is especially interesting. Many auto-battlers pay **interest** on saved gold,
which creates a constant tension: spending makes your board stronger now, saving makes your economy
stronger later. It is the RTS dilemma of economy versus army, distilled into one number.

## ▶ Core loop

<CoreLoop
  title="The tower defense loop: build, wave, watch, earn, upgrade"
  center="Build then watch"
  :steps="[
    { label: 'Build', icon: '🏰', say: 'Between waves you place and upgrade towers, shaping the path or covering the lanes. This is where all your decisions happen.' },
    { label: 'Wave arrives', icon: '🌊', say: 'The timer runs out and enemies pour in. The composition of the wave tests whether your defense covers fast, armoured and flying threats.' },
    { label: 'Watch', icon: '👀', say: 'You mostly watch your plan play out. Weak points become obvious as enemies slip through where you left gaps.' },
    { label: 'Earn', icon: '💰', say: 'Defeated enemies give you resources, and surviving gives you information about what worked.' },
    { label: 'Upgrade', icon: '🔧', say: 'You spend what you earned to patch weaknesses or build toward a stronger combination. Then the next, harder wave begins.' },
  ]"
/>

An auto-battler runs the same loop with a twist: instead of placing towers against computer waves,
you buy units from a shop and your board faces another player's board each round.

## Genre DNA

<GenreRadar title="Tower defense vs auto-battler vs RTS" :genres="[
  { name: 'Tower defense', values: [2, 4, 0, 0, 2, 0] },
  { name: 'Auto-battler', values: [1, 4, 0, 0, 2, 4] },
  { name: 'RTS', values: [4, 5, 1, 2, 2, 4] },
]" />

Both genres strip out most of the RTS's reflex demands. Tower defense keeps a little (a wave can
force you to react, and some games add active abilities), and it is mostly a solo puzzle.
Auto-battlers remove nearly all reflex pressure — a round timer is the only clock — but are deeply
**social**: your opponents are real players drafting from the same pool. Neither has much story or
exploration; the board is the whole world.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Rampart | 1990 | Arcade ancestor: build defenses between attack waves |
| Desktop Tower Defense | 2007 | Free browser game that popularized mazing |
| Plants vs. Zombies | 2009 | Lane defense with personality; mainstream hit |
| Kingdom Rush | 2011 | Polished fixed-path design with hero units |
| Dota Auto Chess | 2019 | Dota 2 custom mode that started the auto-battler genre |
| Teamfight Tactics | 2019 | Brought the auto-battler to a huge audience |

## Common misconceptions

::: warning "If you are not controlling the action, it is not really a game"
Planning is play. Chess players do not move their pieces faster than anyone else; they make better
decisions. Tower defense and auto-battlers put all of the challenge into the decision and none into
execution, which is exactly what makes them strategy games.
:::

::: warning "Tower defense is a casual genre"
It can be gentle, but optimized mazing, wave-by-wave economy planning and high-difficulty challenge
modes can be as demanding as anything in the strategy family.
:::

::: warning "Auto-battlers are pure luck"
The shop is random, but skilled players consistently place higher, because they manage economy,
read what opponents are collecting, and adapt their plan to what the shop offers. That is input
randomness: the luck sets the problem, and skill solves it.
:::

## Quiz

<Quiz :questions="[
  { q: 'In a mazing tower defense game, why is the length of the enemy path a resource?', options: ['Longer paths look better', 'A longer path keeps enemies under fire for more time, so placing towers to stretch it increases your damage', 'Shorter paths earn more money', 'Path length decides the music'], answer: 1, explain: 'When your towers shape the path, every extra tile of walking is extra time for your towers to shoot. The space itself becomes something you build and spend.' },
  { q: 'Where does the strategy go when an auto-battler removes direct control of combat?', options: ['It disappears', 'Into drafting, economy, synergies and positioning before each fight', 'Into reaction speed during the fight', 'Into the story'], answer: 1, explain: 'All the meaningful decisions happen in the shop and on the board. The fight is the test of those decisions.' },
  { q: 'An auto-battler pays interest on saved gold. What tension does this create?', options: ['Between music and visuals', 'Between spending now to stay healthy and saving now to be stronger later', 'Between single-player and multiplayer', 'There is no tension; always save'], answer: 1, explain: 'It is the classic economy versus army dilemma. Saving too much loses health; spending too freely weakens your economy.' },
  { q: 'Both tower defense and the auto-battler grew from which source?', options: ['Board games only', 'Custom maps and mods made by players inside other games', 'Mobile ad campaigns', 'Arcade racing games'], answer: 1, explain: 'Tower defense matured in StarCraft and Warcraft III custom maps; the auto-battler began as Dota Auto Chess, a Dota 2 custom mode.' },
  { q: 'Your tower defense testers always build the same single tower type and win. What is the best fix?', options: ['Make the game shorter', 'Add enemy types that resist that tower, so combinations become necessary', 'Remove the economy', 'Show fewer numbers'], answer: 1, explain: 'Varied enemies such as armoured, flying or fast units force a varied defense. That restores the decision of which towers to combine.' },
]" />

## Key takeaways

- Tower defense and auto-battlers share a **build, then watch** structure: decide first, then let
  the plan play out.
- Tower defense levers: **lanes vs mazing, waves, tower roles, enemy types, economy**.
- Its roots include **Rampart (1990)** and RTS **custom maps**; Desktop Tower Defense (2007) and
  Plants vs. Zombies (2009) brought it to the mainstream.
- The auto-battler began with **Dota Auto Chess (2019)** and moved strategy into **drafting,
  synergies, economy and positioning**.
- Removing direct control **moves** strategy rather than removing it, making these genres some of
  the most approachable in the family.
