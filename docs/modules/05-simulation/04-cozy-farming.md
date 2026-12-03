# Cozy games & farming sims

> After this lesson you can explain how a farming sim's calendar, energy and routines create a
> satisfying daily rhythm, describe "cozy" as a design philosophy and not just an art style, and
> recognize cozy design in games that have nothing to do with farming.

## Why it matters

The rooster crows. You water your parsnips, check on the chickens, and walk into town to sell
yesterday's harvest. You give the blacksmith a gift because it is his birthday, fish off the pier
until evening, and head home before you run out of energy. Tomorrow the cauliflower will be ready.
The day after, it is the spring festival. You go to bed — and immediately want to play "just one
more day".

Farming sims and cozy games are built around a feeling that most genres ignore: **comfort**. There
is usually no way to lose, no enemy chasing you, no timer you cannot recover from. Instead there is
a gentle routine, a world that rewards care, and steady, visible growth.

This genre matters because it showed the industry how large the audience for **low-stakes play**
really is. Stardew Valley, made by a single developer, has sold tens of millions of copies, and
"cozy" has become one of the most searched-for labels on storefronts. It also matters to designers
because coziness is not an accident of cute art. It is a set of deliberate design choices.

## Defining traits

| Must have | Often has | Rarely has |
| --- | --- | --- |
| A daily routine of small, satisfying tasks | Farming, crafting, fishing, decorating | Permanent failure or game over |
| Visible, steady progression (farm, home, town) | A calendar with seasons and festivals | High time pressure in core play |
| Low stakes and forgiving rules | Relationships with townsfolk, gifts, romance | Graphic violence |
| A warm, safe-feeling world | An energy or stamina budget per day | Competitive multiplayer |

## The farming sim's machinery

Under the soft surface, farming sims are carefully tuned economies.

| Lever | What it does | Effect on the player |
| --- | --- | --- |
| **The day** | A unit of play with a beginning and an end | Natural stopping points (that rarely get used) |
| **Energy / stamina** | Limits how much you can do each day | Forces priorities; makes each day a small puzzle |
| **Crop timers** | Seeds take days to grow | Something is always about to be ready |
| **Seasons** | Change which crops grow and which events happen | Long-term planning and variety |
| **Festivals & birthdays** | Fixed calendar events | Anticipation and reasons to look ahead |
| **Relationships** | Gifts and conversations raise friendship | A social progression track alongside the farm |
| **Upgrades** | Better tools, bigger house, sprinklers, machines | Compounding efficiency, a sense of mastery |

Notice the familiar trick from [4X & grand strategy](/modules/04-strategy/02-4x-grand-strategy):
**staggered timers**. Crops ripen in different numbers of days, a friend's heart event is one gift
away, the next season unlocks new seeds. "One more day" is a gentler cousin of "one more turn".

::: tip 🎮 Player's lens
Think about why you kept playing a farming game past the point you meant to stop. Was it a crop
about to ripen, a festival tomorrow, a tool upgrade finishing, or a friendship about to level up?
Usually there are several at once. That overlap is designed.
:::

### Automation as the long arc

Early on, you water every crop by hand. Later, you build sprinklers, machines and storage that do
the work for you. That shift — from **manual routine** to **automated abundance** — is the
farming sim's long-term progression. It echoes the factory games in
[City builders, tycoons & automation](/modules/05-simulation/03-builders-tycoons), but at a
gentler pace, and it frees your days for relationships and exploration.

## Cozy as a design philosophy

"Cozy" started as a community label, but designers have tried to define it. A 2017 report from the
Project Horseshoe game design workshop, *Coziness in Games*, discussed coziness in terms of
**safety, abundance and softness**. Those three ideas are a useful lens:

| Pillar | What it means | How games create it |
| --- | --- | --- |
| **Safety** | No serious threats; failure is mild or absent | No permadeath, no harsh penalties, a safe home base |
| **Abundance** | Needs are met; there is enough to go around | Plentiful resources, no scarcity pressure, generous rewards |
| **Softness** | Gentle sensory feedback and tone | Warm colors, soft sounds, rounded shapes, kind characters |

Add **routine** (a predictable rhythm you can sink into) and **self-paced goals** (you decide what
matters today), and you have most of the cozy toolkit.

::: info 🛠️ Designer's note
Cozy does not mean *no challenge* — it means challenge **without threat**. Planning an efficient
farm layout or completing a museum collection can be demanding. What cozy games avoid is the
feeling of being punished. The question to ask is not "is this hard?" but "does this make the
player feel unsafe?"
:::

### Cozy beyond farming

Once you see cozy as a set of design choices, you find it everywhere:

- **Unpacking (2021)** — Witch Beam's game about unpacking boxes into new homes over the years. No
  dialogue, no fail state; the story is told through objects.
- **A Short Hike (2019)** — Adam Robinson-Yu's small exploration game about hiking to the top of a
  mountain in an island park, with gliding, gentle characters and no pressure.
- **Animal Crossing** — the real-time village life sim from
  [Life & social simulation](/modules/05-simulation/01-life-social-sims), often cited as a cozy
  archetype.
- **Spiritfarer (2020)** — a cozy management game that gently explores grief.
- **PowerWash Simulator (2022)** — a job sim with distinctly cozy qualities.

Cozy can also be a **mode** inside other genres: peaceful settings in survival games, creative
modes in sandboxes, or relaxed difficulty options in builders.

## A short history

- **Harvest Moon (1996)** — known in Japan as *Bokujō Monogatari*, created by Yasuhiro Wada and
  released on the Super Famicom/SNES. It defined the farming sim: tend crops and animals, befriend
  villagers, follow the seasons. The series later continued in Japan and the West as **Story of
  Seasons**, while the Harvest Moon name went to a different line of games — a naming split that
  confuses many players.
- **Animal Crossing (2001)** — a different route to the same comfort, built on a real-time clock.
- **Rune Factory (2006)** — mixed farming with dungeon-crawling action.
- **Stardew Valley (2016)** — created by Eric Barone (ConcernedApe), largely alone over about four
  years, and inspired by Harvest Moon. It added deeper crafting, mines, a richer town and co-op
  later on, and became the modern template — and one of the best-selling independent games ever.
- **The cozy wave (late 2010s onward)** — a boom of farming and life games (Coral Island, Fields of
  Mistria, Palia) and cozy titles in other genres, driven partly by Stardew's success and by
  storefront tags that made "cozy" easy to find.

## ▶ Core loop

<CoreLoop
  title="The farming day: plant, tend, harvest, sell, upgrade, sleep"
  center="One more day"
  :steps="[
    { label: 'Plant', icon: '🌱', say: 'You buy seeds for the season and plant them. Each crop has its own growing time, so you are already setting up future payoffs.' },
    { label: 'Tend', icon: '💧', say: 'You water, feed animals and clear the fields. These small tasks are calming, and your daily energy decides how much you can do.' },
    { label: 'Harvest', icon: '🌽', say: 'Crops planted days ago are ready. Harvesting is the payoff, and the abundance feels good.' },
    { label: 'Sell & socialize', icon: '🧺', say: 'You sell produce, chat with neighbours and give gifts. Money grows your farm and friendships grow the town.' },
    { label: 'Upgrade', icon: '🔨', say: 'You buy better tools, sprinklers or buildings. Each upgrade saves time tomorrow and opens new possibilities.' },
    { label: 'Next day', icon: '🌙', say: 'You go to bed, the game saves, and morning arrives with something new about to ripen. So you play one more day.' },
  ]"
/>

The day is both a loop and a **stopping point**. Designers deliberately end each day with a save
and a fresh morning, which is respectful of players' time — even if, because of all those
staggered timers, most players keep going.

## Genre DNA

<GenreRadar title="Farming sim vs cozy exploration vs life sim" :genres="[
  { name: 'Farming/cozy', values: [1, 2, 2, 3, 4, 1] },
  { name: 'Cozy exploration', values: [1, 1, 3, 4, 1, 0] },
  { name: 'Life sim', values: [0, 2, 3, 2, 3, 1] },
]" />

The farming sim's strongest axis is **progression** — your farm, house and relationships grow
every day. Cozy exploration games such as A Short Hike swap that for **exploration** and a bit more
story, with little long-term progression. Life sims sit nearby but are more of a software toy with
fewer built-in goals. All three keep reflexes low: comfort and time pressure do not mix.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Harvest Moon | 1996 | Defined the farming sim: crops, animals, villagers, seasons |
| Animal Crossing | 2001 | Real-time village life; a cozy archetype |
| Rune Factory | 2006 | Farming fused with action RPG dungeons |
| Stardew Valley | 2016 | The modern template, made by one developer; a massive hit |
| A Short Hike | 2019 | Cozy exploration in a small, warm package |
| Unpacking | 2021 | Cozy storytelling through objects, without words |

## Common misconceptions

::: warning "Cozy means easy"
Cozy means **safe**, not simple. Optimizing a farm, completing collections or planning a perfect
season can be demanding. What is missing is threat and harsh punishment, not depth.
:::

::: warning "Cozy is an art style"
Soft colors help, but a cute game with punishing timers and loss states is not cozy. Coziness lives
in the systems: stakes, abundance, routine and pacing.
:::

::: warning "Farming sims have no goals"
They have many — just soft ones. Community projects, collections, relationships, festivals and farm
upgrades all provide direction without forcing a single path.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why does a daily energy limit make a farming sim more interesting rather than just restrictive?', options: ['It makes the game shorter', 'It forces you to prioritize, turning each day into a small planning puzzle', 'It adds combat', 'It removes progression'], answer: 1, explain: 'With limited energy you cannot do everything, so each day involves choices about what matters most. Upgrades that save energy then feel meaningful.' },
  { q: 'Which design feature most directly creates the urge to play one more day?', options: ['A long credits sequence', 'Several staggered timers such as crops, festivals and friendships completing on different days', 'A difficult boss fight', 'A complex control scheme'], answer: 1, explain: 'Like one more turn in 4X games, overlapping timers mean something is always about to pay off tomorrow.' },
  { q: 'A designer adds a mechanic where crops die permanently if not watered for one day. How does this affect coziness?', options: ['It makes the game cozier', 'It undermines safety by adding harsh punishment', 'It has no effect', 'It increases softness'], answer: 1, explain: 'Coziness depends on safety and forgiveness. A harsh, unrecoverable penalty introduces threat, which works against the cozy feeling.' },
  { q: 'Unpacking has no farming and no relationships to manage. Why is it often called cozy?', options: ['Because it is short', 'Because it offers safety, softness, a gentle routine and no fail state', 'Because it has seasons', 'Because it is a farming sim in disguise'], answer: 1, explain: 'Cozy is a design philosophy rather than a genre. Unpacking delivers low stakes, soft feedback and satisfying routine.' },
  { q: 'In a farming sim, building sprinklers and machines to replace manual work is an example of what?', options: ['A negative feedback loop that slows growth', 'Long-term progression from manual routine to automated abundance', 'A software toy', 'Output randomness'], answer: 1, explain: 'Automation compounds your efficiency and frees time for other goals, a gentle version of the factory game progression.' },
]" />

## Key takeaways

- Farming sims run on a carefully tuned machine: **days, energy, crop timers, seasons, festivals,
  relationships and upgrades**.
- **Staggered timers** create "one more day", a gentle cousin of "one more turn".
- **Cozy** is a design philosophy built on **safety, abundance and softness**, plus routine and
  self-paced goals; it is challenge without threat.
- The lineage runs from **Harvest Moon (1996)** to **Stardew Valley (2016)**, which sparked a cozy
  wave.
- Cozy design appears far beyond farming: **Unpacking**, **A Short Hike**, **Animal Crossing**,
  **Spiritfarer**.
