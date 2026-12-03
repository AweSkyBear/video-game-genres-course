# City builders, tycoons & automation

> After this lesson you can describe any management game as a set of sources, sinks and
> converters, find its bottleneck, explain how positive and negative feedback loops shape it, and
> tell a city builder, a tycoon, a colony sim and a factory game apart.

## Why it matters

Your city has been growing nicely for an hour. Then the complaints start: traffic is jammed on the
main avenue, garbage trucks cannot get through, and now the dead are not being collected either.
You zoom in and trace the problem to a single badly placed junction. You redesign it, unpause, and
watch the cars start flowing. The whole city exhales — and you feel like an engineer, a mayor and a
detective at once.

Management games are about **systems that run without you, and your job of making them run
better**. You rarely control anything directly. Instead you shape the conditions — roads, zones,
prices, conveyor belts — and the simulation does the rest. The pleasure comes from understanding a
complex machine well enough to improve it.

This is the most systemic corner of the simulation family, and it teaches the most transferable
design vocabulary: **sources, sinks, converters, throughput, bottlenecks and feedback loops**. You
will find these ideas in RPG crafting, survival games, idle games and free-to-play economies.

## Defining traits

| Sub-genre | You manage... | Core question | Examples |
| --- | --- | --- | --- |
| **City builder** | A city: zones, services, transport, budget | "How do I keep this city growing and working?" | SimCity, Cities: Skylines, Frostpunk |
| **Tycoon / business sim** | A business: prices, staff, customers, attractions | "How do I make this profitable?" | RollerCoaster Tycoon, Theme Hospital, Two Point Hospital |
| **Colony sim** | A group of individuals with needs, surviving | "How do I keep these people alive and sane?" | Dwarf Fortress, RimWorld, Oxygen Not Included |
| **Factory / automation** | Production chains and logistics | "How do I make this run itself, faster?" | Factorio, Satisfactory, Shapez |
| **Transport tycoon** | Networks of vehicles and routes | "How do I move goods and people profitably?" | Transport Tycoon, OpenTTD |

| Must have | Often has | Rarely has |
| --- | --- | --- |
| A simulated economy or system that runs on its own | Indirect control (you set conditions, not actions) | Direct control of a single character |
| Building and placing structures | Overlays and graphs showing hidden data | Reflex challenges |
| Feedback that reveals problems | Optional scenarios with goals, plus a sandbox mode | Fixed linear levels |
| Growth over a long session | Pause and speed controls | A strong authored story |

## Sources, sinks and converters

Every management game can be described as **resources flowing** through a network:

| Element | What it does | City builder example | Factory example |
| --- | --- | --- | --- |
| **Source** | Creates a resource | Residential zones produce workers; taxes produce money | Mining drills produce ore |
| **Converter** | Turns resources into other resources | Industry turns workers and goods into products | Furnaces turn ore into plates |
| **Sink** | Removes a resource from the system | Maintenance costs, services consuming budget | Research consumes science packs |
| **Storage** | Holds a resource for later | Treasury | Chests and buffers |

Once you see a game this way, you can reason about it. If money is piling up, the sinks are too
weak. If everything is short, a source or converter is too slow.

### Throughput and bottlenecks

**Throughput** is how much flows through a system per unit of time. The **bottleneck** is the
slowest step, and it limits everything downstream. Speeding up any other step does nothing until
the bottleneck is fixed — and fixing it simply moves the bottleneck somewhere else.

::: tip 🎮 Player's lens
If you have played a factory game, you know the cycle: one product is short, you trace it back
through three production chains, find the single slow machine, fix it — and immediately discover
the *next* slowest machine. That endless chase is not a flaw; it is the core loop. Each fix teaches
you something new about the system.
:::

### Feedback loops

| Loop | What it does | Example | Design effect |
| --- | --- | --- | --- |
| **Positive (reinforcing)** | Success creates more success | More residents → more taxes → more services → more residents | Growth, momentum, snowballing |
| **Negative (balancing)** | Change triggers a counterforce | More residents → more traffic → lower desirability → slower growth | Stability, challenge, limits |

A satisfying management game layers both. Positive loops give the thrill of growth; negative loops
create the problems you solve. A city with only positive loops would grow forever without effort.
A city with only negative loops would never grow at all.

::: info 🛠️ Designer's note
Problems in management games are deliberate. Traffic, pollution, crime, unhappy guests and
overloaded belts are **negative feedback loops designed to be solved**. Each one gives you a new
puzzle at the edge of your current understanding. The best designs make problems **legible**: you
can see what went wrong, often through color-coded overlays, so fixing it feels like insight rather
than guesswork.
:::

## A short history

- **SimCity (1989)** — Will Wright's game for Maxis grew out of the level editor of his earlier
  game *Raid on Bungeling Bay*: he found building the cities more fun than bombing them. SimCity had
  no win condition — a software toy — and became one of the most influential games ever made.
  (*Utopia*, 1981, on the Intellivision, is often cited as an earlier management game.)
- **Railroad Tycoon (1990)** and **Transport Tycoon (1994)** — Sid Meier's and Chris Sawyer's
  transport games made networks and logistics into play. The fan-made **OpenTTD** remains a free,
  open-source descendant of Transport Tycoon.
- **Theme Park (1994)** — Bullfrog's business sim of building rides and managing visitors.
- **RollerCoaster Tycoon (1999)** — Chris Sawyer's theme park game, famous for being written almost
  entirely in assembly language and for its guests with individual thoughts and needs.
- **Dwarf Fortress (2006)** — Tarn and Zach Adams' colony sim with extraordinarily deep simulation
  and emergent stories; it was free for years before a commercial Steam release in 2022.
- **Cities: Skylines (2015)** — Colossal Order's city builder, published by Paradox, became the
  genre's flagship after the troubled launch of SimCity (2013).
- **RimWorld (2018)** — Ludeon Studios' colony sim, which calls its event system an "AI
  storyteller", leans fully into emergent drama. It was in early access from 2013.
- **Factorio (1.0 in 2020)** — Wube Software's automation game, in early access for years before,
  defined the factory genre: build, automate, scale, repeat. Satisfactory (1.0 in 2024) took the
  idea into first-person 3D.

## ▶ Core loop

<CoreLoop
  title="The management loop: build, simulate, observe, optimize, expand"
  center="Management sim"
  :steps="[
    { label: 'Build', icon: '🏗️', say: 'You place zones, rides, machines or belts. You are not controlling people or items directly, only setting up the conditions they will run in.' },
    { label: 'Simulate', icon: '⚙️', say: 'You let time run. Residents move in, guests ride, ore flows down the belts. The system behaves according to its rules, not your wishes.' },
    { label: 'Spot problems', icon: '🔍', say: 'Something goes wrong: a traffic jam, an unhappy guest, a starving machine. Overlays and graphs help you trace it to its cause.' },
    { label: 'Optimize', icon: '🔧', say: 'You fix the bottleneck. Throughput rises, and somewhere else a new limit appears.' },
    { label: 'Expand', icon: '📈', say: 'With the system running smoothly, you grow it. Growth creates new demands and new problems, and the loop begins again at a larger scale.' },
  ]"
/>

## Genre DNA

<GenreRadar title="City builder vs colony sim vs factory" :genres="[
  { name: 'City builder', values: [0, 5, 0, 2, 3, 0] },
  { name: 'Colony sim', values: [1, 5, 3, 2, 3, 0] },
  { name: 'Factory/automation', values: [1, 5, 0, 3, 4, 1] },
]" />

All three share maximum strategy. The **colony sim** stands out on **story** — RimWorld and Dwarf
Fortress are famous for the stories their systems generate — and adds a little time pressure when
raids or disasters strike. The **factory game** scores higher on **exploration** (finding resources
on a large map) and **progression** (a long tech tree toward ever bigger machines), and many
factory games support co-op play.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| SimCity | 1989 | The city as a software toy; defined the city builder |
| Transport Tycoon | 1994 | Logistics networks as play; lives on in the free OpenTTD |
| RollerCoaster Tycoon | 1999 | Tycoon game with individually simulated guests |
| Dwarf Fortress | 2006 | Extremely deep colony simulation and emergent stories |
| Cities: Skylines | 2015 | The modern flagship city builder |
| RimWorld | 2018 | An "AI storyteller" directing emergent colony drama |
| Factorio | 2020 | Defined the factory and automation genre |

## Common misconceptions

::: warning "Problems mean the simulation is broken"
In management games, problems are the content. A well-designed system produces problems you can
understand and solve. Frustration comes from problems that are **illegible**, not from problems
themselves.
:::

::: warning "Management games are just spreadsheets"
They are full of numbers, but the pleasure is spatial and visual: seeing traffic flow, guests
smile, belts fill. Good management games turn data into something you can *watch*.
:::

::: warning "A bigger, more detailed simulation is always better"
Detail only helps if players can perceive it and act on it. A simulated variable that never
affects a decision is invisible busywork for the computer, not depth for the player.
:::

## Quiz

<Quiz :questions="[
  { q: 'In a factory game, you double the speed of every machine except one, but output does not change. Why?', options: ['The game has a bug', 'The unchanged machine is the bottleneck, and it limits the whole chain', 'Output is random', 'Faster machines produce less'], answer: 1, explain: 'Throughput is limited by the slowest step. Improving anything other than the bottleneck has no effect until the bottleneck itself is fixed.' },
  { q: 'Money keeps piling up in your city with nothing useful to spend it on. In economy terms, what is wrong?', options: ['Too many sinks', 'Sinks are too weak compared with sources', 'There are no sources', 'The bottleneck is too slow'], answer: 1, explain: 'When a resource accumulates endlessly, sources outpace sinks. Designers add meaningful sinks such as upkeep, upgrades or new services to keep money relevant.' },
  { q: 'Which is an example of a negative (balancing) feedback loop?', options: ['More residents bring more taxes, which pay for more services', 'More residents bring more traffic, which makes the city less desirable and slows growth', 'Unlocking a tech gives a permanent bonus', 'Saving money earns interest'], answer: 1, explain: 'A balancing loop pushes back against change. Growth produces traffic, and traffic slows growth, creating a problem for the player to solve.' },
  { q: 'Why are color-coded overlays so common in management games?', options: ['They look pretty', 'They make hidden simulation data legible, so problems feel solvable', 'They replace the tutorial', 'They are required by publishers'], answer: 1, explain: 'Players can only fix what they can understand. Overlays turn invisible variables such as pollution, land value or traffic into something you can see.' },
  { q: 'What best distinguishes a colony sim from a classic city builder?', options: ['Colony sims have no buildings', 'Colony sims simulate individuals with needs and moods, producing emergent stories', 'City builders are always multiplayer', 'Colony sims are real-time strategy games'], answer: 1, explain: 'A city builder treats people as flows of population. A colony sim like RimWorld simulates each colonist, which makes every crisis personal.' },
]" />

## Key takeaways

- Management games give you **indirect control** of a system that runs on its own.
- Describe any economy as **sources, converters, sinks and storage**.
- **Throughput** is limited by the **bottleneck**; fixing it moves the bottleneck, which is the
  core loop of factory games.
- **Positive loops** create growth; **negative loops** create the problems you solve. Good games
  layer both and make problems **legible**.
- The family runs from **SimCity (1989)** and **RollerCoaster Tycoon (1999)** through **Dwarf
  Fortress** and **RimWorld** to **Cities: Skylines (2015)** and **Factorio (1.0 in 2020)**.
