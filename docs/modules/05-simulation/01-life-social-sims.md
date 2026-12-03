# Life & social simulation

> After this lesson you can explain what a "software toy" is, how needs and moods drive a life sim,
> why a real-time clock makes a virtual village feel alive, and how players turn simple systems
> into stories that no designer wrote.

## Why it matters

You build a house, create a little family and give them names. Then you watch. The father burns
dinner because his cooking skill is low; the smoke alarm goes off; the daughter, already tired and
hungry, bursts into tears. You did not plan any of this. And yet within five minutes you are
narrating it in your head like a sitcom, and you are invested in whether they will be okay.

That is the magic of the life sim: **a handful of simple rules about needs and relationships,
combined with a player who loves to tell stories**. There is no enemy and often no goal, but
there is something to care about, and something that responds to you.

Life and social sims matter because they reached audiences that other genres ignored for decades.
The Sims became one of the best-selling PC franchises of all time, played by people who would never
have called themselves gamers. They also show, more clearly than any other genre, how **emergent
storytelling** works.

## Defining traits

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Simulated characters with needs or moods | Relationships that change with interaction | Combat as the main activity |
| Player care and management of those characters | A house or space to build and decorate | A single fixed win condition |
| Systems that change over time, even without input | Careers, skills and aging | High time pressure or reflex tests |
| Self-directed goals | Real-time or day-based clocks | A linear authored plot |

## Software toys

Will Wright, the designer of SimCity and The Sims, popularized the idea of the **software toy**:
something you play *with* rather than *against*. A ball has no win condition, but it is still fun,
because it responds to you in interesting ways. Software toys work the same way. They give you a
system and let you set your own goals.

| | Software toy | Goal-driven game |
| --- | --- | --- |
| Win condition | None, or optional | Clear and central |
| Who sets goals | Mostly the player | Mostly the designer |
| Source of fun | Experimentation and curiosity | Overcoming challenge |
| Typical question | "What happens if I...?" | "How do I beat this?" |

Most life sims mix both. The Sims has no "win", but it offers aspirations, careers and wants that
act as **soft goals** when you want direction.

::: tip 🎮 Player's lens
Think of what you actually did the last time you played a life sim. Did you follow the game's
suggested goals — or did you build an absurd mansion, stage a dramatic love triangle, or test what
happens when nobody goes to the bathroom? That second kind of play is the software toy at work, and
designers deliberately leave room for it.
:::

## Needs, moods and the motive engine

Under the surface, most life sims run on a simple engine: characters have **needs** that decay over
time, and actions **restore** them.

| Need (typical) | Decays when... | Restored by... |
| --- | --- | --- |
| Hunger | Time passes | Eating |
| Energy | Time passes, activity | Sleep, rest |
| Social | Time alone | Talking, spending time together |
| Fun | Boring activities | Games, hobbies, TV |
| Hygiene | Time passes, exercise | Showering, washing |

Needs combine into a **mood**, and mood affects how well characters do everything else: work,
learn skills, get along with others. Low needs cause failures, and failures cause drama. That is
the trick: the needs system is not there to be realistic; it is there to **generate small problems
and small stories** every few minutes.

::: info 🛠️ Designer's note
A needs system is a set of **negative feedback loops**: as hunger rises, the pressure to eat rises,
pulling the character back toward balance. It keeps the simulation stable but always slightly
off-balance, so there is always something to do. Make needs decay too fast and the game becomes a
chore; too slow and nothing interesting happens.
:::

## Time: real-time clocks and persistence

**Virtual pets** brought the simulation of care to a pocket device. Bandai's **Tamagotchi (1996)**
was a tiny egg-shaped toy with a creature that got hungry, needed cleaning and grew up — or died if
neglected. Crucially, it kept going while you were not looking. That persistence made it feel alive,
and the guilt of a forgotten pet became a cultural phenomenon.

**Animal Crossing** (first released in Japan in 2001 on the Nintendo 64, then on the GameCube)
used the console's **real-time clock**. Shops opened and closed at real times, seasons changed with
the calendar, and villagers remembered how long you had been away. Many players report that this
turned a small game into a daily ritual — something you *visit* rather than *finish*.

| Time model | Example | Effect |
| --- | --- | --- |
| Accelerated, pausable | The Sims | You can direct and speed up a whole life |
| Real-time persistent | Tamagotchi | The creature needs you even when you are away |
| Real-time calendar | Animal Crossing | Daily rituals and seasonal events in sync with your life |

## Emergent storytelling and players as storytellers

Life sims rarely tell you a story. Instead they give you **characters with traits, a world that
reacts, and moments of drama** — and your mind does the rest. Researchers and designers call this
**emergent narrative** (you met it in [4X & grand strategy](/modules/04-strategy/02-4x-grand-strategy)).

Players have pushed this further than designers ever planned: building "legacy challenges" that
follow a family across generations, recreating soap operas, writing illustrated stories from their
saves, or using the game as a tool for exploring identity and relationships. In a life sim, **the
player is the author**, and the systems are the actors.

## A short history

- **Little Computer People (1985)** — David Crane's Activision game showed a small character living
  in a house on your screen, often cited as an ancestor of the life sim.
- **Tamagotchi (1996)** — Bandai's virtual pet made caring for a simulated creature a global craze.
- **The Sims (2000)** — Will Wright and Maxis took the needs-and-house idea to a whole family and
  neighbourhood. Its sequels (2004, 2009, 2014) kept it one of the best-selling PC series; the base
  game of The Sims 4 became free to play in 2022.
- **Animal Crossing (2001)** — Nintendo's real-time village life sim. **Animal Crossing: New
  Horizons (2020)** became a huge hit and a shared social space during the COVID-19 lockdowns.
- **Nintendogs (2005)** and **Tomodachi Life (2013)** — Nintendo carried pet and social simulation
  to handhelds.

Colony sims such as Dwarf Fortress and RimWorld apply the same needs-and-mood engine to a whole
settlement under pressure; they appear in
[City builders, tycoons & automation](/modules/05-simulation/03-builders-tycoons).

## ▶ Core loop

<CoreLoop
  title="The life sim loop: observe, plan, act, change, new goals"
  center="Life sim"
  :steps="[
    { label: 'Observe needs', icon: '👀', say: 'You check on your characters: who is hungry, tired, lonely or bored. The needs bars tell you where the next small crisis is coming from.' },
    { label: 'Plan', icon: '🗓️', say: 'You decide what matters right now. Cook dinner, call a friend, go to work, or ignore the warnings and see what happens.' },
    { label: 'Act', icon: '🍳', say: 'Characters carry out actions, sometimes clumsily. A low skill can burn the dinner, and a bad mood can ruin a conversation.' },
    { label: 'Mood shifts', icon: '💞', say: 'Needs rise and fall, moods change, and relationships grow warmer or colder. Small events stack up into a story.' },
    { label: 'New goals', icon: '✨', say: 'Out of all this, new wishes and ideas appear. A promotion, a romance, a bigger kitchen. You pick one and the loop begins again.' },
  ]"
/>

## Genre DNA

<GenreRadar title="Life sim vs virtual pet vs cozy farming" :genres="[
  { name: 'Life sim', values: [0, 2, 3, 2, 3, 1] },
  { name: 'Virtual pet', values: [1, 1, 1, 0, 3, 0] },
  { name: 'Farming/cozy', values: [1, 2, 2, 3, 4, 1] },
]" />

The life sim scores moderately everywhere except reflexes, with **story** relatively high — but
this is mostly story the player creates. The virtual pet is the stripped-down ancestor: care and
growth, with almost nothing else. The cozy farming sim is a close cousin that adds a clearer
progression track (an expanding farm) and more world to explore.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Little Computer People | 1985 | Early "person in a house" simulation |
| Tamagotchi | 1996 | Persistent care for a virtual pet; a global craze |
| The Sims | 2000 | Needs, moods and households as a software toy for a mass audience |
| Animal Crossing | 2001 | A real-time clock turns a village into a daily ritual |
| Animal Crossing: New Horizons | 2020 | A shared social space for millions during lockdowns |

## Common misconceptions

::: warning "A game without a goal is not a game"
Software toys are as old as play itself. Many players enjoy setting their own goals more than
following someone else's. Most life sims add optional soft goals so players can choose how much
structure they want.
:::

::: warning "Life sims should be as realistic as possible"
The needs system is a story generator, not a model of human biology. Real life has long stretches
where nothing happens; a good life sim compresses time and exaggerates small dramas because that is
what makes it interesting to watch.
:::

::: warning "Life sims are just for casual players"
They are among the most deeply played games there are, with elaborate building, challenge rules and
storytelling communities. "Casual" describes how a game asks to be played, not how seriously people
play it.
:::

## Quiz

<Quiz :questions="[
  { q: 'What makes something a software toy rather than a goal-driven game?', options: ['It is cheaper', 'It has no fixed win condition; players experiment and set their own goals', 'It has no graphics', 'It only runs on phones'], answer: 1, explain: 'A software toy is played with rather than against. Fun comes from curiosity and experimentation, not from beating a challenge.' },
  { q: 'Testers say your life sim feels like a chore because they constantly have to feed and wash characters. Which change helps most?', options: ['Add more needs', 'Slow down how quickly needs decay, leaving more time for self-directed play', 'Remove all needs', 'Add combat'], answer: 1, explain: 'Needs should create small problems, not consume all your attention. Slower decay keeps the stories coming without turning play into maintenance.' },
  { q: 'Why did the real-time clock in Animal Crossing matter so much?', options: ['It made loading faster', 'It tied the game world to real days and seasons, turning play into a daily ritual', 'It made the game harder', 'It allowed online battles'], answer: 1, explain: 'Shops, seasons and villagers that run on real time make the world feel alive and give players a reason to visit regularly.' },
  { q: 'A player writes a long, dramatic family saga from their Sims save. Where did the story come from?', options: ['Scripted cutscenes', 'Emergent narrative: simple systems produced events, and the player assembled them into a story', 'A hidden plot written by the developers', 'Random text generation'], answer: 1, explain: 'Life sims provide characters, traits and reactive systems. The player supplies the interpretation that turns events into a story.' },
  { q: 'In feedback-loop terms, what does a needs system mainly provide?', options: ['Positive feedback that snowballs', 'Negative feedback that pulls characters back toward balance while generating small problems', 'No feedback at all', 'Output randomness'], answer: 1, explain: 'As a need drops, the pressure to fix it rises. That stabilizes the simulation while keeping it slightly off balance, so there is always something to do.' },
]" />

## Key takeaways

- Life sims simulate **people, needs and relationships**, usually as a **software toy** with
  optional soft goals.
- Needs systems are **negative feedback loops** designed to create small, regular dramas — not to
  be realistic.
- **Time** shapes the feeling: accelerated (The Sims), persistent (Tamagotchi), or real-time
  calendar (Animal Crossing).
- Life sims are the clearest example of **emergent storytelling**: the player is the author.
- From Tamagotchi (1996) and The Sims (2000) to Animal Crossing: New Horizons (2020), the genre
  reached audiences many other genres ignored.
