# Idle & incremental games

> After this lesson you can explain why watching numbers grow is so compelling, describe the
> exponential math and prestige loops that keep idle games running for months, and spot idle design
> hiding inside games of entirely different genres.

## Why it matters

You click a cookie. You get one cookie. You click again. After a while you can afford a cursor that
clicks for you, then a grandma who bakes, then a farm, a factory, a portal to another dimension.
You close the browser tab. When you return the next morning, you have more cookies than you could
have clicked in a lifetime, and you immediately start planning what to buy.

Idle (or **incremental**) games seem, at first glance, to barely be games. There is little challenge,
little skill, and sometimes no input at all. Yet they hold attention for weeks. They matter to
designers because they isolate a single ingredient found in almost every genre, **the pleasure of
growth and progression**, and show what happens when you remove everything else. If you have ever
grinded levels in an RPG or waited for crops in a farming game, you have felt the idle loop already.

## Defining traits

An idle or incremental game is built around **numbers that grow**, and decisions about how to make
them grow faster. Play can be active (clicking), passive (waiting), or both.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| A resource that accumulates | Clicking as the opening action | Reflex challenges |
| Generators you buy that produce the resource | Progress that continues while the game is closed | Failure states or game over |
| Rising costs and rising production | Prestige or reset mechanics | A detailed story (though some have one) |
| Upgrades that multiply output | Achievements and hidden discoveries | Real-time multiplayer |

The terms overlap. **Clickers** start with active clicking; **idle** games emphasise progress while you
are away; **incremental** is the broad family name. Many games are all three at different stages:
clicking matters early, then automation takes over.

## The math of "number go up"

The genre runs on a simple tension between two curves:

- **Production grows** as you buy more generators and upgrades.
- **Costs grow faster.** Each new copy of a generator typically costs a fixed percentage more than
  the last. In Cookie Clicker, for example, every building costs 15 percent more than the previous
  one of its type, so costs rise exponentially.

Because costs grow exponentially while each generator adds a fixed amount, every individual purchase
gets slowly less efficient. Progress slows down, and the game counters it with **multipliers**:
upgrades that double a generator's output, or new, more expensive generator tiers that each produce
vastly more than the last. The result is a rhythm: a burst of rapid purchases, a slowdown, then a
new multiplier or tier that sets off another burst.

| Lever | What it does | Feeling |
| --- | --- | --- |
| **Cost scaling** | Each purchase costs more than the last | Constant pressure to find a better option |
| **Multipliers** | Upgrades that multiply output | Sudden leaps; the "whoa" moment |
| **New tiers** | Generators far more powerful than the last | A new horizon to aim for |
| **Offline progress** | Earnings accumulate while the game is closed | A reward waiting when you return |
| **Prestige** | Reset progress in exchange for a permanent bonus | A fresh start that goes faster every time |

Because numbers quickly grow beyond anything readable, idle games need careful **number formatting**:
abbreviations such as K, M, B and T, then invented suffixes or scientific notation (1.5e45). How
large numbers are displayed is a genuine design problem; a player must be able to compare two prices
at a glance.

::: tip 🎮 Player's lens
Have you ever opened an idle game "just to collect", then spent twenty minutes planning purchases?
The offline reward is the hook: it turns returning into a small gift. The planning afterwards is
where the actual game lives.
:::

## Prestige: the reset loop

Eventually every idle game hits a wall where growth crawls. The classic solution is **prestige**: you
voluntarily reset your progress to zero in exchange for a permanent bonus (Cookie Clicker's heavenly
chips, AdVenture Capitalist's angel investors). Your second run races past the point where the first
one stalled, then slows down further along, and you prestige again.

Prestige is a clever design for three reasons:

1. **It restores the fast early game**, which is the most exciting phase, again and again.
2. **It turns waiting into a decision.** When exactly should you reset? Too early wastes potential;
   too late wastes time. Optimising this choice is the strategy layer.
3. **It reveals new layers.** Many idle games unlock entirely new systems after the first or second
   prestige, so the game you are playing after a month looks nothing like the one you started.

If this sounds like the meta loop of a roguelite, it is closely related: you will meet the same
"lose your run, keep your upgrades" structure in [Roguelikes & roguelites](/modules/09-named-genres/01-roguelikes).

## Satire, art and depth

The genre has an unusually self-aware history.

- **Progress Quest (2002)**, by Eric Fredricksen, was a parody of RPG grinding that plays itself
  entirely: you create a character and watch progress bars fill. It is often cited as an ancestor of
  the genre.
- **Cow Clicker (2010)**, by game designer and scholar Ian Bogost, was a Facebook game made as a
  satire of social games like FarmVille. You clicked a cow once every six hours. To Bogost's own
  surprise, it found thousands of sincere players, which made the satire a case study in itself.
- **Cookie Clicker (2013)**, a free browser game by Julien Thiennot (known as Orteil), popularised the
  modern idle structure: generators, upgrades, achievements, prestige and a strong sense of humour.
- **A Dark Room (2013)** and **Candy Box! (2013)** used incremental mechanics to reveal a world and a
  story piece by piece, showing that the genre could be mysterious as well as numeric.
- **AdVenture Capitalist (2014)**, by Hyper Hippo, brought idle business management to browsers,
  mobile and Steam, and helped establish idle as a mobile genre.
- **Universal Paperclips (2017)**, by Frank Lantz, cast you as an AI told to make paperclips, using
  incremental structure to tell a thoughtful story about runaway optimisation.

::: info 🛠️ Designer's note
Idle games show how little "gameplay" you need for a satisfying loop: a resource, a choice and a
visible improvement. That is also a warning. The same structure can be used to fill games with
waiting timers that are only there to sell skips. Ask whether waiting creates anticipation and
decisions, or just friction.
:::

## Idle elements in other genres

Once you know the pattern, you will find idle design everywhere:

- **Farming and cozy games** grow crops while you do other things (see
  [Cozy games & farming sims](/modules/05-simulation/04-cozy-farming)).
- **Mobile RPGs** often include "AFK rewards" that accumulate while you are offline.
- **Strategy and management games** have build queues and research timers.
- **MMORPGs** have offered skills that train over real time, such as EVE Online's skill queue.
- **Automation games** like Factorio are, in a sense, incremental games where you build the
  generators by hand.

## ▶ Core loop

<CoreLoop
  title="The idle loop: earn, buy, grow, prestige"
  center="Idle game"
  :steps="[
    { label: 'Click or wait', icon: '🖱️', say: 'At first you click to earn. Later you simply wait, or return after hours away to collect what your generators produced.' },
    { label: 'Earn', icon: '💰', say: 'The number goes up. Every second, your generators add to the pile, and the counter visibly races upward.' },
    { label: 'Buy generator', icon: '🏭', say: 'You spend on a new generator or upgrade. Each one costs more than the last, so choosing the most efficient purchase is the main decision.' },
    { label: 'Grow faster', icon: '📈', say: 'Production jumps, especially when a multiplier lands. Then rising costs slow you down again, and you start saving for the next big leap.' },
    { label: 'Prestige', icon: '🔄', say: 'When growth crawls, you reset everything for a permanent bonus. The next run races past your old limit, and the loop begins again faster than before.' },
  ]"
/>

The first four steps form the inner loop that runs every few seconds or minutes. Prestige is the
outer loop that can take hours or days, and it is what keeps the game alive for months.

## Genre DNA

<GenreRadar title="Idle vs its neighbours" :genres="[
  { name: 'Idle / incremental', values: [0, 2, 0, 1, 5, 0] },
  { name: 'Match-3', values: [1, 2, 1, 0, 4, 1] },
  { name: 'City builder', values: [0, 5, 0, 2, 3, 0] },
]" />

Idle games are the purest **Progression** spike in the course: almost no reflexes, story or social
play, a little exploration as new systems unlock, and some strategy in choosing purchases and timing
prestige. Match-3 shares the heavy progression but adds a puzzle on every level. City builders share
the growing economy but make planning the main challenge rather than a side dish.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Progress Quest | 2002 | A self-playing RPG parody; an early ancestor of the genre |
| Cow Clicker | 2010 | Satire of social games that became a case study in compulsion |
| Cookie Clicker | 2013 | Defined the modern idle structure in a free browser game |
| A Dark Room | 2013 | Incremental mechanics used to reveal a story and a world |
| AdVenture Capitalist | 2014 | Helped establish idle as a mobile and Steam genre |
| Universal Paperclips | 2017 | Incremental structure used for a thoughtful narrative |

## Common misconceptions

::: warning "Idle games have no decisions"
Moment to moment, perhaps not. But choosing between purchases, deciding when to prestige and
planning builds across runs are genuine optimisation problems. Dedicated players build spreadsheets.
:::

::: warning "Bigger numbers are always more satisfying"
Numbers alone lose their impact quickly. What players feel is the rate of change: a leap after a
plateau. Designers pace multipliers and new tiers to create those leaps, and format numbers so they
stay readable.
:::

::: warning "Waiting is always bad design"
Waiting can create anticipation and a reason to return, which is the gift of offline progress. It
becomes bad design when the wait exists only to be sold back to the player.
:::

## Quiz

<Quiz :questions="[
  { q: 'Generator costs rise by a fixed percentage with every purchase while each generator adds a fixed amount. What happens to progress over time?', options: ['It speeds up forever', 'Each purchase becomes less efficient, so growth slows until a multiplier or new tier arrives', 'It stays perfectly constant', 'The game ends'], answer: 1, explain: 'Exponential costs outpace linear production. Multipliers and new tiers create the bursts that break each slowdown.' },
  { q: 'Why does prestige keep idle games engaging for months?', options: ['It deletes the save to stop players', 'It restores the exciting fast early game, adds a timing decision, and often unlocks new systems', 'It makes the numbers smaller', 'It requires real money'], answer: 1, explain: 'Resetting for a permanent bonus replays the best phase faster each time, and choosing when to reset is a strategy problem in itself.' },
  { q: 'Your idle game shows prices like 1834729384712 cookies. Testers cannot compare costs. What is the best fix?', options: ['Remove prices', 'Use readable number formatting such as 1.83 trillion or scientific notation', 'Make numbers grow more slowly', 'Add a tutorial'], answer: 1, explain: 'Readable formatting is a real design task in idle games, because comparing prices at a glance is the core decision.' },
  { q: 'What made Cow Clicker notable in the history of the genre?', options: ['It was the first 3D idle game', 'It was a satire of social games that attracted sincere players, raising questions about compulsion loops', 'It introduced prestige', 'It was a best-selling console game'], answer: 1, explain: 'Ian Bogost made it to critique social game design, and its unexpected popularity became part of the argument.' },
  { q: 'Which feature in a farming game is the clearest example of idle design?', options: ['Choosing dialogue with villagers', 'Crops that keep growing while you do other things', 'Precise jumping', 'A boss fight'], answer: 1, explain: 'Resources that accumulate over real time while you are busy or away is the heart of idle design.' },
]" />

## Key takeaways

- Idle and incremental games isolate **the pleasure of growth**: numbers going up, faster and faster.
- **Exponential costs** versus **multipliers and new tiers** create a rhythm of plateaus and leaps.
- **Prestige** resets progress for a permanent bonus, replaying the fun early game and adding strategy.
- **Offline progress** turns returning into a gift; **number formatting** keeps huge numbers readable.
- The loop is **click or wait → earn → buy → grow faster → prestige**.
- Idle design hides in farming, RPGs, strategy and MMOs, and it can create anticipation or merely
  sell skips.
