# Racing: arcade to simulation

> After this lesson you can place any racing game on the arcade-to-simulation spectrum, explain the
> invisible systems that keep races exciting (rubber-banding, drafting, assists), and describe why a
> perfect corner feels so good in every kind of racer.

## Why it matters

You see the corner coming. You brake a fraction later than last lap, turn in, clip the inside
kerb, and feel the car settle as you squeeze the throttle on the way out. You come out of the corner
alongside the car ahead, and by the next straight you are past. Nobody fired a weapon or solved a
puzzle, and yet your heart is pounding.

Racing is one of the oldest and most versatile genres. The same basic activity, going fast around
a track, supports a party game where a banana peel can decide the race, a calm open-world road trip,
and a simulation so precise that real drivers use it to practise. That range makes racing the
clearest example in the course of a **spectrum genre**: the label tells you the activity, but the
real design question is how far toward arcade or simulation you go.

## Defining traits

A racing game is a game where the central challenge is **reaching a destination or completing a
course faster than opponents or the clock**, usually by controlling a vehicle.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Speed and steering as the core verbs | Opponents (AI or human) on track | A long, branching story |
| A course, track or route | Cars or vehicles to collect and upgrade | Turn-based decisions |
| A measure of success: position or time | Assists that can be toggled | Combat as the main focus (except kart and combat racers) |
| Readable sense of speed | Ghosts, time trials, leaderboards | Exploration as the main goal (except open-world racers) |

## The arcade-to-simulation spectrum

| | Arcade | Middle ground ("sim-cade") | Simulation |
| --- | --- | --- | --- |
| **Physics** | Forgiving, exaggerated grip and drift | Plausible but generous | Modelled tyres, weight transfer, suspension |
| **Braking** | Optional, or a trigger for drifting | Needed, with help | Precise braking points are the core skill |
| **Collisions** | Bounce off walls, little penalty | Some damage or slowdown | Real damage, penalties, ruined races |
| **Assists** | Built in and invisible | Toggleable (ABS, traction control, racing line) | Mostly off; realistic hardware like wheels and pedals |
| **Feeling** | Spectacle, chaos, speed | Accessible authenticity | Mastery, precision, immersion |
| **Examples** | OutRun, Burnout, Mario Kart | Forza Horizon, Gran Turismo with assists on | iRacing, Assetto Corsa |

The spectrum is not a ranking. An arcade racer is not a failed simulation, and a simulation is not
a "harder" arcade game. They promise different experiences. As you saw with jumps and guns, games
are **feel simulations** first: even the most serious sim racers exaggerate some feedback (sound,
camera shake, force feedback) so you can feel what the car is doing through a screen.

::: tip 🎮 Player's lens
Think about what your hands did on the last racing game you played. If you held the accelerator
nearly all the time and drifted through corners, it leaned arcade. If you spent your attention on
*when* to brake and how gently to accelerate out of corners, it leaned simulation.
:::

## The invisible systems

| Lever | What it does | Trade-off |
| --- | --- | --- |
| **Rubber-banding** | AI opponents speed up when behind you and slow down when ahead | Keeps races close, but can feel unfair when noticed |
| **Catch-up items** | Better items for players in last place (kart racers) | Keeps casual races exciting; frustrates leaders |
| **Drafting / slipstream** | Following closely behind another car reduces drag and boosts speed | Creates overtaking chances and tactics on straights |
| **Drift systems** | Sliding through corners builds boost or score | Turns cornering into a skill with its own reward |
| **Assists** | Braking help, traction control, steering help, a racing line on the road | Accessibility vs control and speed |
| **Rewind** | Undo a crash by rewinding a few seconds | Removes frustration; some see it as removing stakes |

**Rubber-banding** is the most controversial. Almost every racing game uses some form of it, because
a race where you lead by thirty seconds or trail by thirty seconds is boring. The design skill is to
keep it subtle. Players accept close races; they resent seeing an AI car suddenly find impossible
speed.

::: info 🛠️ Designer's note
Kart racers are honest about their catch-up systems: the item box *visibly* gives better items to
players further back. Being open about the mechanic changes how players feel about it. A blue shell
feels like part of the game's chaos; secretly boosted AI feels like cheating.
:::

## Sub-genres

| Sub-genre | What changes | Feeling | Examples |
| --- | --- | --- | --- |
| **Arcade racer** | Forgiving physics, spectacle, short events | Speed and thrills | OutRun, Ridge Racer, Burnout |
| **Kart racer** | Items, weapons, shortcuts, catch-up mechanics | Party chaos | Super Mario Kart, Crash Team Racing |
| **Simulation racer** | Realistic physics, setups, racing rules | Precision and mastery | Gran Turismo, iRacing, Assetto Corsa |
| **Open-world racer** | A map to explore with events scattered across it | Freedom, road trip, collecting | Forza Horizon, Need for Speed series entries |
| **Combat and stunt racers** | Weapons or takedowns built into racing | Aggression | Burnout 3: Takedown, Wipeout |
| **Time-trial / track-builder** | Racing against the clock and ghosts, often on user tracks | Personal bests | Trackmania |

## A short history

- **Early racers (1970s)** — Atari's Gran Trak 10 (1974) is often cited as an early arcade driving
  game, viewed from above.
- **Pole Position (1982)** — Namco's arcade hit featured a behind-the-car view and a qualifying lap
  before the race, establishing conventions the genre still uses.
- **OutRun (1986)** — Sega's arcade cruiser, directed by Yu Suzuki, swapped lap racing for a road
  trip with branching routes and a choice of radio music. It was about the *feeling* of driving.
- **Super Mario Kart (1992)** — Nintendo created the kart racer: items, battle mode and races where
  anyone could win.
- **Gran Turismo (1997)** — Polyphony Digital's PlayStation game brought hundreds of real cars,
  tuning and licence tests to a mass audience, earning its "real driving simulator" tagline.
- **Burnout (2001)** and **Need for Speed (from 1994)** — Criterion's Burnout made crashing
  spectacular and rewarded risk; Need for Speed became the long-running mainstream arcade series.
- **iRacing (2008)** — an online, subscription-based simulation service with laser-scanned tracks and
  organized racing with licences and safety ratings.
- **Forza Horizon (2012)** — Playground Games set racing in an open-world festival, blending
  exploration and collecting with racing.

## ▶ Core loop

<CoreLoop
  title="The racing loop: one corner at a time"
  center="Racing line"
  :steps="[
    { label: 'Line up', icon: '🛣️', say: 'You position the car on the outside of the track before the corner, setting up the widest, fastest line.' },
    { label: 'Brake', icon: '🛑', say: 'You brake as late as you dare. Brake too early and you lose time, too late and you miss the corner.' },
    { label: 'Hit the apex', icon: '📍', say: 'You turn in and clip the inside of the corner at its tightest point, the apex, carrying as much speed as the grip allows.' },
    { label: 'Accelerate out', icon: '🚀', say: 'You feed in the throttle as the car straightens. A good exit matters most, because it sets your speed for the whole straight that follows.' },
    { label: 'Overtake', icon: '🏎️', say: 'With a better exit or a slipstream behind a rival, you pull alongside and pass before the next braking zone.' },
    { label: 'Next corner', icon: '🔁', say: 'The next corner is already coming. The loop repeats every few seconds, and a lap is just a chain of corners done well.' },
  ]"
/>

This loop is the same in Mario Kart and iRacing; what changes is **how forgiving each step is**. In
an arcade racer, a sloppy apex costs you little and a drift may even reward you. In a simulation,
one late braking point can end your race. The loop also explains why time trials and ghost cars are
so compelling: each corner is a tiny skill test you can always do slightly better.

## Genre DNA

<GenreRadar title="Four kinds of racing" :genres="[
  { name: 'Arcade racing', values: [5, 1, 1, 1, 2, 3] },
  { name: 'Sim racing', values: [5, 3, 0, 0, 2, 3] },
  { name: 'Kart racing', values: [5, 2, 0, 0, 1, 4] },
  { name: 'Open-world racing', values: [4, 1, 1, 4, 4, 3] },
]" />

Every racer maxes out **Reflexes**. Sim racing adds **Strategy** (car setup, tyre management, race
craft). Kart racing raises **Social**, since it shines as a party game, and gets a bit of strategy
for item timing. Open-world racing relaxes the reflex demand and pushes **Exploration** and
**Progression**, with a map to discover and a garage to grow.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Pole Position | 1982 | Behind-the-car view and qualifying laps became genre conventions |
| OutRun | 1986 | Driving as a mood: branching routes and chosen music |
| Super Mario Kart | 1992 | Created the kart racer and its catch-up chaos |
| Gran Turismo | 1997 | Brought car culture and simulation to a mass audience |
| Burnout 3: Takedown | 2004 | Made aggression and crashing a core reward |
| iRacing | 2008 | Organized online simulation racing as a service |
| Forza Horizon | 2012 | Fused racing with open-world exploration |

## Common misconceptions

::: warning "Simulation racers are just harder arcade racers"
They offer a different promise: the satisfaction of mastering realistic physics. Difficulty is a
side effect. With assists switched on, many simulation-leaning games are quite approachable.
:::

::: warning "Rubber-banding is always bad design"
Without any catch-up, most races would be decided in the first corner. The problem is not the
mechanic but making it visible or extreme enough that players feel cheated.
:::

::: warning "Assists are only for beginners"
Assists such as anti-lock brakes and traction control exist on real cars. Many experienced players
keep some on, and the racing line helps anyone learn a new track.
:::

## Quiz

<Quiz :questions="[
  { q: 'Players complain that AI opponents suddenly become impossibly fast whenever they take the lead. What is happening, and what is the fix?', options: ['Drafting; remove slipstream', 'Overly visible rubber-banding; make the catch-up subtler', 'A drift system; add more boost', 'Assists; turn them off'], answer: 1, explain: 'Rubber-banding keeps races close, but players resent it when they can see it. Subtle adjustments preserve drama without feeling like cheating.' },
  { q: 'In the racing loop, why is the exit of a corner often more important than the entry?', options: ['Because the camera is better there', 'Because exit speed carries through the whole following straight', 'Because braking is optional', 'Because overtaking is forbidden in corners'], answer: 1, explain: 'A good exit sets your speed for the straight that follows, so small gains at the exit add up to large gains overall.' },
  { q: 'Which change would move a racing game most clearly toward simulation?', options: ['Adding item boxes', 'Modelling tyre grip and weight transfer, so braking points really matter', 'Adding a rewind button', 'Making walls bouncy'], answer: 1, explain: 'Realistic physics that make braking and throttle control decisive are the heart of simulation racing.' },
  { q: 'Why does a kart racer get away with giving better items to players in last place?', options: ['Players never notice', 'The system is visible and part of the party chaos, so it reads as a rule rather than cheating', 'It only happens online', 'Leaders get the same items'], answer: 1, explain: 'Open catch-up systems feel like part of the game. Hidden boosts feel like the game cheating.' },
  { q: 'What does drafting add to a race?', options: ['A story', 'An overtaking tactic: follow closely to gain speed and pass on the straight', 'Better graphics', 'Automatic braking'], answer: 1, explain: 'Slipstreaming rewards following closely and timing your pass, creating tactics on straights.' },
]" />

## Key takeaways

- Racing is a **spectrum genre**: the activity is fixed, the design question is how far toward
  **arcade or simulation** to go.
- The spectrum is not a ranking; arcade and simulation make **different promises**.
- Invisible systems keep races exciting: **rubber-banding, catch-up items, drafting, drift systems,
  assists, rewind**.
- Sub-genres include **arcade, kart, simulation, open-world, combat and time-trial** racers.
- The loop is **line up → brake → apex → accelerate → overtake → next corner**; only the forgiveness
  of each step changes across the spectrum.
