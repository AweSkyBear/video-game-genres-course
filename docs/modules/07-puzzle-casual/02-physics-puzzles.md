# Physics & puzzle-platformers

> After this lesson you can explain why physics puzzles produce solutions their designers never
> planned, why determinism matters so much to players, and how puzzle-platformers turn jumping
> into thinking.

## Why it matters

You pull back the slingshot, release, and watch. The bird clips a wooden beam, the beam tips into a
stone block, the block rolls, and three structures later the last pig topples off a ledge you were
not even aiming at. You did not plan that. You still feel you earned it.

Physics puzzles give you a strange kind of authorship. You set things up; then you **let go** and the
simulation decides what happens. That moment of release, when your plan meets a system you only
partly control, creates a mix of tension and delight that pure logic puzzles cannot. Sometimes the
result is exactly what you intended. Sometimes it is a happy accident. Both feel like play.

The genre matters to designers because it is where the tension between **designed** and **emergent**
solutions is most visible. Every physics puzzle designer must decide how much the player is allowed
to surprise them, and that question shows up again in sandboxes, immersive sims and open worlds.

## Defining traits

A physics puzzle presents a goal that must be reached by **manipulating a simulated world**: objects
with mass, momentum, gravity and collisions, or rules about time and space that behave like physics.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| A simulated or rule-driven world that reacts consistently | A "release" moment where you stop controlling and watch | Text-heavy instructions |
| A clear goal state | Star ratings or scores for elegant solutions | Long-term stats or grinding |
| Room for experimentation | Multiple valid solutions | Combat as the main challenge |
| Fast retry | Short levels that each introduce one object or rule | Randomness that changes results between attempts |

Under this label sit two related families. **Set-up-and-release** games (The Incredible Machine,
Angry Birds, bridge builders) separate planning from execution: you place pieces or aim a shot, then
watch the result. **Puzzle-platformers** (Braid, Limbo, Portal) keep you in direct control of a
character, but the obstacle in each room is a riddle about how the world works rather than a test of
timing. Lemmings sits between them: you assign jobs to tiny walkers who then follow simple rules,
directing a little simulation in real time.

## Emergent versus designed solutions

A **designed solution** is the one the level designer intended. An **emergent solution** is one that
arises from the rules interacting in ways nobody planned. Physics makes emergent solutions
inevitable, because a simulation has far more possible states than a designer can check by hand.

| Approach | How it works | Strengths | Risks |
| --- | --- | --- | --- |
| **Tight design** | Few objects, constrained physics, one intended answer | Clear "aha", fair difficulty | Players feel railroaded if creativity is punished |
| **Loose design** | Many objects, open physics, any solution that reaches the goal counts | Creativity, stories to share | Players can "cheese" levels and skip the idea |
| **Scored freedom** | Any solution wins, but ratings reward the intended or most elegant one | Both creativity and a target to aim for | Rating systems can feel opaque |

Many physics games take the third path. You can pass an Angry Birds level with a lucky shot, but
three stars ask for more. Bridge-building games such as Poly Bridge (2016) accept any bridge that
holds, then compare your cost to other players, so efficiency becomes the second puzzle.

::: tip 🎮 Player's lens
Think about the last time you beat a level in a way that felt like you broke it. Did you feel
clever, or did you feel the game had let you down? Players usually love emergent solutions they
*discover* and resent ones that make a level trivial by accident. The difference is often whether
the solution still required understanding the rules.
:::

## Determinism: why "same input, same result" matters

Players can only learn from an experiment if the experiment is repeatable. If you fire the same shot
twice and get two different results, you cannot tell whether your plan was wrong or the dice were
unkind. That is why **determinism** (identical inputs producing identical outcomes) is so valuable in
physics puzzles.

Real-time physics engines can be surprisingly sensitive: tiny differences in timing, frame rate or
floating-point rounding can send a tower of blocks down a different path. Designers manage this by:

- **Simplifying the simulation** — fewer interacting objects, chunkier shapes, generous goals.
- **Fixed time steps** — running physics at a constant rate regardless of frame rate, so results do
  not depend on how fast your device is.
- **Rule-based "physics"** — many puzzle-platformers do not simulate physics at all. Their objects
  follow exact, grid-like or scripted rules that only *look* physical, which makes them perfectly
  predictable.
- **Showing the trajectory** — aiming guides and ghost paths let the player see the consequence
  before committing.

::: info 🛠️ Designer's note
Braid (2008) is a useful case. Its time-rewind mechanic only works because the game records exactly
what happened and can play it backwards. Some objects in later worlds are immune to the rewind, and
the puzzles come from the friction between the things that rewind and the things that do not. The
"physics" is a set of precise rules about time, and the puzzles depend on that precision.
:::

## Puzzle-platformers: when jumping becomes thinking

In a classic [platformer](/modules/01-action/01-platformers), you know what to do and the question is
whether your hands can do it. In a puzzle-platformer, the hands are rarely the problem; the question
is **what** to do. Each room presents a riddle built out of the movement and the world's rules.

- **Portal (2007)** by Valve, which grew out of the student project Narbacular Drop, gave players a
  gun that places two linked portals. Momentum is conserved through them (fall into one portal fast
  and you fly out of the other just as fast), and a short, tightly sequenced campaign taught
  increasingly mind-bending uses of one idea.
- **Braid (2008)** by Jonathan Blow made time manipulation the core verb, with each world adding a
  new rule about how time behaves.
- **Limbo (2010)** by Playdead combined physics objects and traps with a silent, monochrome world;
  its successor Inside (2016) refined the formula.

These games share a structure with logic puzzles: one idea per room, introduced safely, developed,
then twisted. The difference is that execution still matters a little, so designers keep the
required precision low to avoid punishing players who have already solved the puzzle in their head.

## A short history

- **Lemmings (1991)** — by DMA Design, published by Psygnosis. Guide a stream of walkers to the exit
  by assigning roles such as digger, builder and blocker. A real-time puzzle about directing simple
  agents. (DMA Design later created Grand Theft Auto, which you will meet in
  [Sandboxes & open worlds](/modules/08-survival-horror-sandbox/03-sandbox-open-world).)
- **The Incredible Machine (1993)** — by Jeff Tunnell Productions and Dynamix, published by Sierra.
  Build Rube Goldberg contraptions from balls, belts, ropes and cats to achieve silly goals.
- **Portal (2007)** — brought spatial physics puzzles into first person and into the mainstream.
- **Braid (2008)** and **World of Goo (2008)** — two indie games, released the same year, that helped
  prove small teams could make critically acclaimed, inventive puzzle games.
- **Angry Birds (2009)** — Rovio's slingshot game, launched on the iPhone, became one of the defining
  mobile hits. It is often compared with the earlier browser game Crush the Castle, which used a
  similar launch-and-topple idea.
- **Limbo (2010)** — atmospheric puzzle-platforming with physics objects and trial-and-error traps.

## ▶ Core loop

<CoreLoop
  title="The physics puzzle loop: set up, release, watch, adjust"
  center="Physics puzzle"
  :steps="[
    { label: 'Set up', icon: '🧩', say: 'You place pieces, aim a shot or position your character. This is the planning phase, where you form a theory about how the world will react.' },
    { label: 'Release', icon: '🚀', say: 'You let go. From here on, the simulation is in charge, and your plan meets a system you only partly control.' },
    { label: 'Physics runs', icon: '🌀', say: 'Objects fall, roll, bounce and collide. This is the part players love to watch, because surprises and happy accidents happen here.' },
    { label: 'Evaluate', icon: '🔍', say: 'Did it work? If not, where did reality diverge from your plan? Because the world is consistent, the failure tells you something specific.' },
    { label: 'Adjust', icon: '🔧', say: 'You tweak the angle, move one piece, try a different object, then set up again. Each attempt gets closer, until the solution clicks and the next level adds a new toy.' },
  ]"
/>

The release step is what makes this loop different from the logic puzzle loop. You are not just
testing a hypothesis; you are watching it come alive, and the spectacle is a reward in itself.

## Genre DNA

<GenreRadar title="Physics puzzles vs their neighbours" :genres="[
  { name: 'Physics puzzle', values: [1, 4, 0, 1, 2, 0] },
  { name: 'Puzzle-platformer', values: [3, 4, 2, 2, 1, 0] },
  { name: 'Logic puzzle', values: [0, 4, 1, 1, 1, 0] },
  { name: 'Platformer', values: [5, 1, 1, 2, 2, 1] },
]" />

Set-up-and-release physics puzzles sit very close to logic puzzles, with a touch more progression
(star ratings, unlocked levels) and a sliver of timing. Puzzle-platformers sit between the logic
puzzle and the platformer: they keep much of the platformer's movement but put reasoning first, and
games like Limbo and Braid add more atmosphere and story than a grid puzzle usually does.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Lemmings | 1991 | Puzzle by directing simple agents in real time |
| The Incredible Machine | 1993 | Contraption building: set up, release, watch |
| Portal | 2007 | One mind-bending mechanic, perfectly sequenced, in first person |
| Braid | 2008 | Time manipulation as the core puzzle verb |
| Angry Birds | 2009 | Physics destruction as a mass-market mobile hit |
| Limbo | 2010 | Atmospheric puzzle-platforming with physics traps |

## Common misconceptions

::: warning "Physics puzzles need realistic physics"
Like platformer jumps, puzzle physics is tuned for readability and fairness, not realism. Many of
the best puzzle-platformers use exact rules that merely look physical. Realism that makes outcomes
unpredictable is a bug from the player's point of view.
:::

::: warning "Any solution the player finds is a good solution"
Emergent solutions can be delightful, but a solution that skips a level's core idea also skips the
learning the next level depends on. Designers often tolerate creative solutions while using ratings
or level structure to steer players back to the idea.
:::

::: warning "Puzzle-platformers are just harder platformers"
They are differently hard. A puzzle-platformer room is usually easy to execute once you know the
answer; the challenge is finding it.
:::

## Quiz

<Quiz :questions="[
  { q: 'A player fires the same shot twice and gets different results because of frame-rate differences. Why is this a design problem?', options: ['It makes the game too easy', 'Players cannot learn from experiments that are not repeatable', 'It increases download size', 'It breaks the story'], answer: 1, explain: 'Determinism lets failure carry information. If identical inputs give different outcomes, the player cannot tell whether the plan or the dice were at fault.' },
  { q: 'Players love passing your level with wild contraptions, but many skip the idea the next level relies on. Which approach keeps creativity while steering learning?', options: ['Remove physics from the game', 'Accept any solution but reward the intended or most elegant one with ratings', 'Add a strict time limit', 'Explain the solution in a pop-up'], answer: 1, explain: 'Scored freedom lets any solution pass while giving players a reason to find the intended one, which keeps the learning curve intact.' },
  { q: 'What best distinguishes a puzzle-platformer from a classic platformer?', options: ['It has no jumping', 'Finding what to do is the main challenge, not executing it', 'It is always in 3D', 'It always uses portals'], answer: 1, explain: 'In a puzzle-platformer, rooms are riddles about the rules. Execution matters less, so designers keep required precision low.' },
  { q: 'In the physics puzzle loop, what makes the release step special?', options: ['The player gains full control', 'The plan meets a system the player only partly controls, and watching it unfold is itself rewarding', 'It is where the game saves', 'It is where the player buys upgrades'], answer: 1, explain: 'Letting go creates tension and spectacle. Happy accidents and near misses happen during the release, which is why players enjoy watching.' },
  { q: 'Why do many puzzle-platformers use exact, rule-based movement instead of a full physics simulation?', options: ['Simulations are illegal on consoles', 'Exact rules are perfectly predictable, which keeps puzzles fair', 'Rule-based movement looks more realistic', 'It makes levels longer'], answer: 1, explain: 'Predictability is fairness in a puzzle. Rules that only look physical give designers full control over every outcome.' },
]" />

## Key takeaways

- Physics puzzles let you **set up and let go**: your plan meets a system you only partly control.
- **Emergent solutions** are inevitable with physics; designers choose tight design, loose design or
  **scored freedom**.
- **Determinism** is fairness: repeatable experiments are the only ones players can learn from.
- **Puzzle-platformers** turn rooms into riddles; finding the answer matters more than executing it.
- The loop is **set up → release → physics plays out → evaluate → adjust**, and the spectacle of
  release is part of the reward.
