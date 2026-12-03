# Research your genre

> After this step you will have chosen a host genre, studied three of its landmark games like a
> designer, written a complete genre teardown, and found the "unasked question" that your remix will
> answer.

## Why research first?

It is tempting to skip straight to the fun part — the idea. But think about how you react as a player
when a new game in your favourite genre gets something basic wrong: the jump feels floaty, the menu
hides the information you always need, the run takes too long to restart. You notice instantly,
because you know the genre's **contract** (see [What is a genre, really?](/start/what-is-a-genre)).

Designers who remix a genre successfully know that contract cold. They know which conventions players
treasure, which ones they merely tolerate, and which ones they quietly hate. Only then can they choose
**one** convention to break on purpose — and keep the rest so the game still feels like home. Research
is how you earn the right to break a rule.

## Step 1: Choose a host genre (10 minutes)

Your **host genre** owns the core loop of your eventual concept. Choose one that you:

- **know as a player** — ideally you have spent real hours in it and have opinions about it;
- **can study cheaply** — there are free games, demos, or games you own, and plenty of videos;
- **feel curious about** — some part of it frustrates you, puzzles you, or seems unexplored.

Pick from any genre in the course, from [Platformers](/modules/01-action/01-platformers) to [Party,
co-op & social deduction](/modules/10-multiplayer/04-party-social), or a niche genre from the [Genre
atlas](/reference/genre-atlas). Narrow is good: "roguelite deckbuilder" is easier to research than
"strategy".

::: tip 🎮 Player's lens
If you are torn between two genres, pick the one you can complain about most specifically. Precise
frustrations ("the first hour of every city builder is the same") are better fuel than vague love.
:::

## Step 2: Play or watch three landmark games (40 minutes)

Choose **three** games that represent the genre at different moments:

1. **A founder or definer** — the game that set the template, or an early classic (check the lesson's
   landmark table).
2. **A modern standard** — a recent, widely praised game that shows today's conventions.
3. **A rule-breaker** — a game that bent the genre in an interesting way, or a hybrid that borrowed from
   it.

Play each for about ten to fifteen minutes if you can — free-to-play games, demos and games you already
own all count. If you cannot play one, watch a playthrough segment of similar length with the sound on,
and focus on what the player *does*, not on commentary. Take notes as you go using the method from
[Play like a designer](/start/play-like-a-designer): verbs first, then loops, then feelings.

## Step 3: The genre teardown (20 minutes)

A teardown takes the genre apart into the pieces a designer works with. Fill in each part for your host
genre, using your three games as evidence.

| Part | Question to answer | Example: roguelite deckbuilder |
| --- | --- | --- |
| **Verbs** | What does the player actually do, moment to moment? | Draw, play cards, target, choose rewards, pick a path |
| **Core loop** | What 4 to 7 steps repeat every few seconds or minutes? | Draw hand → spend energy → resolve → enemy acts → repeat |
| **Meta loop** | What repeats across sessions or runs? | Run → die or win → unlock cards and characters → new run |
| **Genre DNA** | Where does the genre sit on the six axes? | Deckbuilder reference [0, 5, 1, 1, 3, 0] |
| **Conventions** | What does every game in the genre do, that players expect? | Visible enemy intents, branching map, card removal, relics |
| **Pain points** | What do players complain about, even in good games? | Slow early runs, unlock grind, runs lost to one bad draw |
| **Audience** | Who plays it, and for which motivations? | Players motivated by strategy and challenge, in short sessions |
| **Platforms & model** | Where is it played and how is it sold? | PC and handhelds; premium price; Early Access common |

For **pain points**, read player reviews (Steam reviews are useful — sort by "most helpful" and read a
few negative ones from players with many hours), forum threads, and notice your own frustrations. Pain
points are where remixes often begin.

For **audience**, use the models in [Player motivation & audiences](/modules/12-genre-design/02-player-motivation):
which of competence, autonomy and relatedness does the genre serve? Which Quantic Foundry motivations?

## Step 4: Find the unasked question (15 minutes)

Every genre makes assumptions so basic that nobody questions them. The **unasked question** is a
question that challenges one of those assumptions. It is the seed of your remix.

Look at your conventions list and ask of each one: *what if this were not true?*

| Convention | Unasked question |
| --- | --- |
| In a platformer, falling is the main threat | What if falling were the goal, and climbing were dangerous? |
| In a farming game, weather is background | What if the environment were an active opponent with a schedule? |
| In tower defense, you place towers and enemies follow a path | What if you moved the path instead of placing towers? |
| In a visual novel, choices branch the story | What if choices were permanent across every playthrough? |
| In a roguelike, dying ends the run | What if dying passed control to a different character in the same run? |

A good unasked question has three qualities: it **changes a verb or loop**, not just the setting; it
keeps **most conventions intact** so the genre still feels familiar; and it suggests a **feeling** you
could aim for. Write three candidates, then circle the one that excites you most.

::: info 🛠️ Designer's note
You can also find unasked questions by importing from elsewhere: a layer from another genre (see the
host + guest + layer test in [Hybrids & genre blending](/modules/12-genre-design/01-hybrids-blending)),
a constraint from another platform (see [Module 11](/modules/11-platforms/)), or a different business
model. Each import forces a question the host genre never had to answer.
:::

## Example: mapping a host genre

Here is a sample DNA comparison you might make while researching a cozy farming host. It compares the
reference farming/cozy value with two neighbours you might borrow from.

<GenreRadar title="Research example: farming host and possible guests" :genres="[
  { name: 'Farming/cozy (host)', values: [1, 2, 2, 3, 4, 1] },
  { name: 'Tower defense (guest?)', values: [2, 4, 0, 0, 2, 0] },
  { name: 'City builder (guest?)', values: [0, 5, 0, 2, 3, 0] },
]" />

The host is balanced and progression-heavy with low reflexes. Both possible guests would push
**Strategy** up. Tower defense would also add a little time pressure; a city builder would add systemic
depth. Neither adds story — so a researcher would note that the host's modest Story score must be
protected by the remix, not crowded out. You will see where this research leads in [Write the concept
document](/modules/13-capstone/02-concept).

## Worksheet

<Worksheet id="capstone-research" title="Capstone research brief" :prompts="[
  { q: 'Which host genre did you choose, and why? What frustrates or fascinates you about it?' },
  { q: 'Name your three games (founder, modern standard, rule-breaker) and the single most important thing each taught you.' },
  { q: 'List the genre verbs and write its core loop as 4 to 7 steps.' },
  { q: 'Describe the meta loop and give your Genre DNA estimate on the six axes, starting from the course reference value.' },
  { q: 'List five conventions players expect from this genre.' },
  { q: 'List three pain points, with evidence from reviews, forums or your own play.', hint: 'Negative reviews from players with many hours are especially useful.' },
  { q: 'Who is the audience? Which motivations does the genre serve, and on which platforms and business models does it usually live?' },
  { q: 'Write three unasked questions and circle (mark) the one you will build your concept on.', hint: 'Change a verb or loop, keep most conventions, aim for a feeling.' },
]" />

## Common pitfalls

::: warning Researching too broadly
"RPGs" covers hundreds of very different games. Narrow your host until three landmark games can
genuinely represent it.
:::

::: warning Only studying the games you love
Your rule-breaker and your founder may not be your favourites. Studying a game you find dull often
reveals which conventions matter most to you.
:::

::: warning Choosing a setting twist as your unasked question
"What if it were in space?" changes what you look at, not what you do. Push until the question changes
a verb, a loop or a convention.
:::

## Checklist before moving on

- A host genre narrow enough to be represented by three games.
- Notes on three games: founder, modern standard, rule-breaker.
- A complete teardown: verbs, core loop, meta loop, DNA, conventions, pain points, audience, platform.
- One chosen unasked question that changes what the player does.

When you have all four, continue to [Write the concept document](/modules/13-capstone/02-concept).
