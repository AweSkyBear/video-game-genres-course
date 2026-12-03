# Vehicle & flight simulation

> After this lesson you can place any vehicle game on the fidelity spectrum from arcade to study
> sim, explain what "simcade" means, and describe why driving a virtual truck across a country for
> an hour can be one of the most relaxing things in gaming.

## Why it matters

It is late. You have just picked up a trailer of machine parts and have six hundred virtual
kilometres ahead of you. You check the mirrors, signal, merge onto the motorway, set the cruise
control and turn on the in-game radio. Rain starts. The wipers come on. For the next forty minutes
nothing dramatic happens at all — and you love every second of it.

Vehicle simulations prove that a game does not need enemies or explosions. Their pleasure is the
pleasure of **competence**: operating a complex machine well, following procedures, and arriving
safely. For some players that is a thrill (landing a jet on a carrier at night); for others it is
calm, almost meditative routine.

Vehicle sims also matter because they make the central question of the simulation family
impossible to ignore: **how real should it be?** Every vehicle game sits somewhere on a spectrum
from "press a button to go fast" to "follow a 40-step checklist before the engine will start".

## Defining traits

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Operating a vehicle as the main activity | Realistic physics or procedures | A big narrative |
| A model of how that vehicle behaves | Real-world locations, vehicles or licences | Combat (outside military sims) |
| Missions, routes or free movement | Cockpit views and detailed instruments | Fast respawns and arcade scoring |
| Success measured by skill or precision | Support for special controllers (wheels, joysticks, pedals) | Abstract or cartoon worlds |

Racing games are vehicle games too, but their core is competition, so they have their own lesson:
[Racing: arcade to simulation](/modules/06-sports-racing-rhythm/02-racing). This lesson covers
vehicles operated for their own sake: aircraft, trucks, trains, spacecraft, ships and work machines.

## The fidelity spectrum

**Fidelity** means how closely a simulation matches the real thing. Higher fidelity is not better
or worse; it serves a different player.

| Level | What it asks of you | Example feeling | Examples |
| --- | --- | --- | --- |
| **Arcade** | Point and go; physics exaggerated for fun | Spectacle, speed | Pilotwings, many flying action games |
| **Simcade** | Believable handling with forgiving assists | "Feels real, but I can still enjoy it with a gamepad" | Ace Combat, Forza Horizon, Euro Truck Simulator 2 (on default settings) |
| **Simulation** | Realistic physics and systems, some shortcuts | Competence and immersion | Microsoft Flight Simulator, Train Sim World |
| **Study sim** | Full procedures, realistic instruments and failure modes | Mastery, like learning a real skill | DCS World full-fidelity modules, X-Plane with detailed add-ons |

**Simcade** — a blend of "simulation" and "arcade" — is where many popular games live. The vehicle
behaves believably (weight, momentum, braking distance), but assists, generous damage models and
simplified procedures keep it approachable.

::: info 🛠️ Designer's note
Fidelity is a set of **separate dials**, not one slider: physics, systems, procedures, damage,
weather, world size, traffic rules. Many successful sims turn some dials way up and others way
down. A trucking sim might model fuel, fatigue and traffic law but simplify the engine; a flight
sim might model aerodynamics precisely but let you skip the taxi. The art is choosing which parts
of reality are *fun* to simulate.
:::

::: tip 🎮 Player's lens
Next time you play anything with a vehicle, look for the assists: automatic gears, braking help,
autopilot, stability control, a guiding line on the road. Each assist is a fidelity dial turned
down for you. Turning one off and feeling the difference is the quickest way to understand what a
sim is simulating.
:::

## Job sims and the appeal of routine

A surprising number of very popular sims are about **work**: trucking, farming, bus driving,
cleaning, repairing cars, running a train service. Why would anyone play at work?

- **Clear, achievable goals.** Deliver this load, clean this house, fix this engine. Real jobs are
  rarely this tidy.
- **Visible competence.** You can feel yourself getting better at reversing a trailer or landing
  smoothly.
- **Low stakes.** A mistake costs a little virtual money, not your livelihood.
- **Calm flow.** Repetitive, focused tasks can be relaxing, like gardening or knitting.

**PowerWash Simulator (2022)** is a good example: you clean dirty objects with a pressure washer.
There is no enemy and no time limit, yet watching grime vanish strip by strip is deeply satisfying.
This is the same "comfort and routine" lever that powers cozy games
(see [Cozy games & farming sims](/modules/05-simulation/04-cozy-farming)).

## A short history

- **Flight Simulator (1979/1980)** — Bruce Artwick's subLOGIC released an early home flight
  simulator for the Apple II and other machines.
- **Microsoft Flight Simulator (1982)** — Microsoft licensed subLOGIC's work, beginning one of the
  longest-running series in gaming. **Microsoft Flight Simulator (2020)** by Asobo Studio streamed
  satellite and map data to model the whole planet; a 2024 edition followed.
- **Elite (1984)** — not a strict simulator, but its free-roaming space flight and trading
  influenced space sims for decades.
- **X-Plane (1995)** — Laminar Research's flight sim, known for its physics approach and use in
  some training contexts.
- **Falcon 4.0 (1998)** and **IL-2 Sturmovik (2001)** — landmarks of the high-fidelity combat
  flight sim. **DCS World (2008 onward)** carries that tradition with study-level aircraft modules.
- **Euro Truck Simulator 2 (2012)** — SCS Software's trucking sim became a long-running hit;
  **American Truck Simulator** followed in 2016.
- **Kerbal Space Program (2015)** — Squad's game made orbital mechanics playful: you design rockets
  and learn real physics by failing spectacularly.
- **Farming Simulator** (from 2008) and **Train Sim World** (from 2018) — large, loyal audiences for
  agricultural machinery and railways.

## ▶ Core loop

<CoreLoop
  title="The vehicle sim loop: plan, operate, handle events, arrive, earn"
  center="Vehicle sim"
  :steps="[
    { label: 'Plan route', icon: '🗺️', say: 'You pick a job or flight, check the route, the weather and your vehicle. Preparation is part of the pleasure.' },
    { label: 'Operate', icon: '🕹️', say: 'You start up and drive, fly or steer. Most of the time this is calm, focused work: watching instruments, holding a line, reading the road.' },
    { label: 'Handle events', icon: '⛈️', say: 'Something changes. A storm, traffic, a tight junction, a failing system. Your skill is tested in short bursts of intensity.' },
    { label: 'Arrive', icon: '🏁', say: 'You park the trailer, land the plane or stop at the platform. A smooth arrival is the payoff for everything before it.' },
    { label: 'Earn & unlock', icon: '💶', say: 'You earn money, reputation or new licences, which unlock bigger vehicles and longer routes. Then you plan the next trip.' },
  ]"
/>

Notice the rhythm: long stretches of calm operation punctuated by short peaks of intensity. That
rhythm is close to how pilots describe real flying, and it is a big part of why these games feel
both relaxing and engaging.

## Genre DNA

<GenreRadar title="Vehicle sim: simcade vs study sim vs sim racing" :genres="[
  { name: 'Vehicle sim', values: [3, 2, 0, 2, 1, 1] },
  { name: 'Study flight sim', values: [3, 3, 0, 3, 1, 1] },
  { name: 'Sim racing', values: [5, 3, 0, 0, 2, 3] },
]" />

A typical vehicle sim asks for moderate reflexes (you must react, but rarely at split-second
speed), a little planning, and some exploration of large maps. The study flight sim scores one
higher on **strategy** (procedures and planning) and **exploration** (whole-world scenery), at the
cost of a steep learning curve. Sim racing pushes reflexes to the maximum and adds competition,
which is why it lives with sports and racing in Module 06.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Microsoft Flight Simulator | 1982 | Start of the longest-running home flight sim series |
| Falcon 4.0 | 1998 | Landmark of high-fidelity combat flight simulation |
| Euro Truck Simulator 2 | 2012 | Made trucking a calm, hugely popular routine |
| Kerbal Space Program | 2015 | Real orbital physics as playful experimentation |
| Microsoft Flight Simulator (2020) | 2020 | A streamed digital twin of the whole planet |
| PowerWash Simulator | 2022 | Job sim as pure, satisfying routine |

## Common misconceptions

::: warning "More realistic is always better"
Realism serves some players and drives others away. The best sims choose carefully which aspects to
model in detail, and offer assists so different players can set their own level.
:::

::: warning "Sims are boring because nothing happens"
The calm *is* the experience for many players, punctuated by moments of real tension. Boredom comes
from routines without feedback or competence growth, not from the absence of explosions.
:::

::: warning "Simulators are only for experts with expensive equipment"
Wheels and joysticks help, but most modern vehicle sims are designed to be playable with a gamepad
or keyboard, with assists and tutorials for newcomers.
:::

## Quiz

<Quiz :questions="[
  { q: 'A truck game models fuel, fatigue and traffic law but uses simplified engine physics and works well with a gamepad. Where does it sit on the fidelity spectrum?', options: ['Pure arcade', 'Simcade or accessible simulation: some dials high, some low', 'Study sim', 'It cannot be classified'], answer: 1, explain: 'Fidelity is a set of separate dials. Turning up some and down others to stay approachable is the simcade approach.' },
  { q: 'Why can a job simulator be enjoyable when the real job might not be?', options: ['The graphics are better than reality', 'Clear goals, visible competence, low stakes and a calm routine', 'Players are paid for playing', 'There are no rules'], answer: 1, explain: 'Job sims keep the satisfying parts of work, such as clear tasks and skill growth, and remove the stress and the stakes.' },
  { q: 'What does turning off an assist like automatic gears or autopilot usually reveal?', options: ['Nothing; assists are cosmetic', 'A fidelity dial that was turned down for you, and how the simulation behaves underneath', 'A hidden story mode', 'A multiplayer mode'], answer: 1, explain: 'Assists simplify parts of the simulation. Turning them off exposes the system and raises the skill demand.' },
  { q: 'Many players describe flight and truck sims as relaxing. Which pacing pattern supports this?', options: ['Constant high intensity', 'Long calm stretches punctuated by short bursts of intensity', 'No events at all', 'Random teleports'], answer: 1, explain: 'The calm stretches allow flow and relaxation, while occasional events keep attention and test skill.' },
  { q: 'Kerbal Space Program is often praised for teaching real orbital mechanics. What design choice makes that work?', options: ['Long text lectures', 'Letting players experiment and fail cheaply in a simulation that behaves like real physics', 'Removing physics entirely', 'Arcade-style scoring'], answer: 1, explain: 'A believable model plus cheap, often funny failure turns experimentation into learning. Players discover the rules by testing them.' },
]" />

## Key takeaways

- Vehicle sims are about the **pleasure of operating a machine well**: competence, procedure and
  immersion.
- **Fidelity** is a set of dials (physics, systems, procedures, damage, world); sims choose which to
  turn up.
- The spectrum runs **arcade → simcade → simulation → study sim**; none is "best".
- **Job sims** offer clear goals, visible competence, low stakes and calm routine.
- The lineage runs from **Flight Simulator (subLOGIC, then Microsoft from 1982)** to trucking,
  trains, space and work-machine sims played by millions.
