# Shooters (FPS, TPS & shmups)

> After this lesson you can explain why one gun feels punchy and another feels like a pea-shooter,
> tell the difference between hitscan and projectile weapons, and describe how first-person,
> third-person and shoot-'em-up games build three very different experiences out of the same verb:
> aim.

## Why it matters

You round a corner, an enemy appears, and before you have consciously thought about it your
crosshair is already on target. You fire. There is a thud, a flash, a little marker on the reticle,
and the enemy staggers. You duck back behind a wall, reload, and listen. Half a second of play, and
yet your hands, eyes and ears were all doing something.

Shooters are among the best-selling and most-played genres in the world, from big story campaigns to
free-to-play competitive games with millions of daily players. They also pushed technology forward
more than almost any other genre: 3D engines, online multiplayer, mouse-and-keyboard controls and
console aiming were all shaped by shooters. If the platformer taught the industry how to make
*moving* feel good, the shooter taught it how to make *hitting things at a distance* feel good.

## Defining traits

A shooter is a game whose central verb is **aiming and firing a ranged weapon** at targets under
time pressure. Movement matters, but in service of aim: you move to get a better shot, or to avoid
being shot.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Aiming as the core skill | Multiple weapons with different roles | Turn-based combat |
| Ranged attacks against moving targets | Ammunition and reloading | Deep inventory management |
| Danger that rewards positioning | Cover, health and armour pickups | Long dialogue trees |
| Clear hit feedback | Online multiplayer modes | Puzzle-heavy progression |

The camera splits the family into three big branches:

| Branch | Camera | What it emphasizes | Examples |
| --- | --- | --- | --- |
| **First-person shooter (FPS)** | You see through the character's eyes | Immersion, precise aim, tight spaces | Doom, Half-Life, Halo, Counter-Strike |
| **Third-person shooter (TPS)** | Camera behind or over the shoulder | Seeing your body: cover, movement, animation | Gears of War, Splatoon, Fortnite |
| **Shoot-'em-up (shmup)** | Top-down or side view, usually 2D | Dodging patterns, reading the whole screen | Space Invaders, Gradius, Ikaruga |

The first-person view puts the reticle at the centre of your vision, so aiming becomes almost
bodily. The third-person view gives up some precision but lets you see your character's position
relative to cover and enemies, which is why cover systems feel natural there. Shmups pull the camera
right out: you see every bullet on screen, so the challenge shifts from aiming to **dodging**.

## What makes a gun feel good

Designers talk about "gunfeel" the way platformer designers talk about the jump. A weapon is a
bundle of tunable levers:

| Lever | What it controls | Effect on feel |
| --- | --- | --- |
| **Hitscan vs projectile** | Hitscan hits instantly along a line; projectiles travel and can drop | Hitscan rewards raw aim; projectiles reward leading and prediction |
| **Rate of fire & damage** | How fast and how hard each shot lands | Slow and heavy feels deliberate; fast and light feels like a hose |
| **Time-to-kill (TTK)** | How long it takes to defeat a target | Low TTK rewards first sight and positioning; high TTK rewards tracking and outplaying |
| **Recoil & spread** | How much the gun kicks or scatters | Controllable recoil adds a skill to master; random spread adds uncertainty |
| **Hit feedback** | Hit markers, sound, enemy flinch, blood or sparks | Without it, even a powerful gun feels like it is missing |
| **Aim assist** | Slowdown or magnetism near targets on controllers | Makes thumbsticks competitive with mice; too strong and it plays for you |

::: tip 🎮 Player's lens
Think of a gun in any game that felt *amazing*. Odds are it had a loud, bassy sound, visible kick on
screen, a satisfying reload animation, and a clear reaction from whatever you hit. A surprising
amount of "power" lives in the audio, not the damage numbers.
:::

::: info 🛠️ Designer's note
Time-to-kill quietly decides what kind of shooter you are making. Very low TTK (one or two hits)
makes every encounter about who sees whom first, so map design, sound and positioning dominate.
Higher TTK gives the losing player time to react, turning fights into duels of tracking aim and
movement. Many competitive shooters live or die on getting this one number right.
:::

## Campaign, arena and tactical

The same aiming skill can serve very different goals:

- **Campaign shooters** guide you through authored levels with a story, set pieces and enemy
  encounters designed like fights in an action film. Pacing alternates combat and calm.
- **Arena shooters** drop players into compact maps with weapons and power-ups on the floor. Speed,
  movement tricks and map control decide matches. Quake III Arena and Unreal Tournament defined the
  style around 1999.
- **Tactical shooters** slow everything down: low TTK, rounds without respawns, economy between
  rounds, and team coordination. Counter-Strike (released as a Half-Life mod in 1999) is the
  reference point; Rainbow Six Siege and Valorant carry it on.
- **Cover shooters** (mostly third-person) make "stop, take cover, pop out, shoot" the rhythm of
  combat. Gears of War (2006) popularized it, though earlier games such as kill.switch (2003)
  already had snap-to-cover, so "who invented it" depends on who you ask.

Hero shooters, battle royales and extraction shooters are covered in
[Hero & arena shooters](/modules/10-multiplayer/03-hero-arena-shooters) and
[Battle royale & extraction shooters](/modules/10-multiplayer/02-battle-royale-extraction).

## Shmups and bullet hell

Shmups are the oldest branch. In a **vertical** shmup the screen scrolls upward; in a **horizontal**
one it scrolls sideways. Either way you pilot a ship, shoot everything, and dodge.

In the 1990s Japanese developers pushed this to an extreme now called **bullet hell** (or *danmaku*,
"bullet curtain"): screens filled with hundreds of slow, beautifully patterned bullets. The trick is
that the player's **hitbox** is tiny, often a few pixels at the centre of the ship. What looks
impossible is a dense but readable puzzle you solve with small, precise movements. Cave's DoDonPachi
(1997) and the long-running Touhou Project series are standard examples.

## A short history

- **Early first-person experiments (1970s)** — university and research projects such as Maze War
  and Spasim explored first-person views and networked play long before shooters were a genre.
  Exactly which counts as "first" is debated.
- **Space Invaders (1978)** — Taito's arcade hit made shooting at waves of descending enemies a
  phenomenon and launched the shmup.
- **Wolfenstein 3D (1992)** — id Software's fast first-person maze shooter showed that a PC could
  deliver smooth, action-paced first-person play.
- **Doom (1993)** — id again: varied levels, a memorable arsenal, networked deathmatch, and an
  approach to modding that built a community. For years similar games were simply called "Doom
  clones".
- **Quake (1996)** — fully 3D environments and enemies, mouse-look play, and a huge role in online
  multiplayer and competitive gaming.
- **Half-Life (1998)** — Valve told its story almost entirely in-game, without cutting away to
  cinematics, and set a new bar for scripted campaign design.
- **Halo: Combat Evolved (2001)** — Bungie proved shooters could thrive on a console controller,
  popularizing regenerating shields and a two-weapon limit that forced choices.
- **Gears of War (2006)** — Epic Games made the over-the-shoulder cover shooter a mainstream template.
- **Call of Duty 4: Modern Warfare (2007)** — its multiplayer progression (unlocks, perks, killstreaks)
  was copied across the genre and beyond.

## ▶ Core loop

<CoreLoop
  title="The shooter loop: spot, aim, fire, feedback, reposition"
  center="Shooter"
  :steps="[
    { label: 'Spot', icon: '👀', say: 'You scan the space for threats. Sound, motion and contrast help you notice an enemy before it notices you.' },
    { label: 'Aim', icon: '🎯', say: 'You bring the crosshair onto the target, leading it if the weapon fires projectiles. This is the moment of pure skill.' },
    { label: 'Fire', icon: '💥', say: 'You pull the trigger and manage recoil, spread and ammunition. Every weapon asks for a slightly different rhythm.' },
    { label: 'Feedback', icon: '📣', say: 'Hit markers, sound, enemy flinches and damage numbers tell you instantly whether you connected. Good feedback makes every hit feel earned.' },
    { label: 'Reposition', icon: '🏃', say: 'You move to cover, reload, or flank to a better angle. Positioning sets up the next encounter, and the loop starts again with a new target.' },
  ]"
/>

The loop runs in seconds, but it nests inside bigger ones: a campaign's fight-calm rhythm, or a
multiplayer match's rounds and unlocks. Notice that **reposition** is where most of the strategy
hides. Expert players often win not because they aim better but because they took the fight from a
better place.

## Genre DNA

<GenreRadar title="Three kinds of shooter" :genres="[
  { name: 'FPS campaign', values: [5, 2, 3, 2, 2, 1] },
  { name: 'Competitive FPS', values: [5, 3, 0, 1, 3, 5] },
  { name: 'Shmup', values: [5, 2, 1, 0, 1, 1] },
]" />

All three max out **Reflexes**. The campaign FPS adds story and a bit of exploration. The
competitive FPS drops story entirely and makes other players the whole point, with account
progression to keep you coming back. The shmup is the purest: almost no story or exploration, just
patterns, score and survival (it gets a 1 on Social for score chasing and local co-op, not online
play).

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Space Invaders | 1978 | Turned shooting at waves of enemies into an arcade phenomenon |
| Wolfenstein 3D | 1992 | Fast first-person action on home PCs |
| Doom | 1993 | Deathmatch, modding, and a template copied for years |
| Quake | 1996 | True 3D, mouse-look and the roots of online competitive play |
| Half-Life | 1998 | Storytelling inside the game, with no cutaways |
| Halo: Combat Evolved | 2001 | Console shooters done right; regenerating shields, two-weapon limit |
| Gears of War | 2006 | Popularized the third-person cover shooter |

## Common misconceptions

::: warning "Shooters are all the same game"
A tactical shooter, a bullet hell and a story campaign share a verb and almost nothing else. Change
time-to-kill, camera and respawn rules and you get completely different feelings: dread, flow or
spectacle.
:::

::: warning "More realistic guns feel better"
Real recoil and real ballistics are often unpleasant to control. Celebrated "realistic" shooters
still exaggerate sound, add readable recoil patterns and use generous hitboxes. As with jumps, gunfeel
is a *feel* simulation.
:::

::: warning "Aim assist is cheating"
Thumbsticks are far less precise than a mouse. Aim assist exists to make controller aiming feel like
what the player intended, the same way coyote time does for jumps. The design question is how
strong it should be, not whether it should exist.
:::

## Quiz

<Quiz :questions="[
  { q: 'In your game, players complain that fights end before they can react. Which lever would most directly change that?', options: ['Add more weapon skins', 'Increase time-to-kill', 'Switch from hitscan to projectile weapons', 'Add a story mode'], answer: 1, explain: 'A higher time-to-kill gives the player who is shot first time to react, turn and fight back. A very low TTK rewards whoever sees the other first.' },
  { q: 'Why do cover systems appear far more often in third-person shooters than in first-person ones?', options: ['Third-person games have smaller maps', 'Seeing your own body makes your position relative to cover easy to judge', 'First-person games cannot detect walls', 'Cover systems were patented by first-person developers'], answer: 1, explain: 'The over-the-shoulder camera shows where your character is in relation to the wall and the enemy, so popping in and out of cover reads clearly.' },
  { q: 'A bullet hell shmup fills the screen with hundreds of bullets, yet skilled players survive. What design choice makes this fair?', options: ['Bullets do no damage', 'A tiny player hitbox and readable, patterned bullets', 'Unlimited lives', 'Aim assist'], answer: 1, explain: 'The hitbox is often only a few pixels, and the patterns are designed to be read and threaded. It looks impossible but plays like a dense puzzle.' },
  { q: 'A weapon deals high damage, but testers say it feels weak. What is the most likely cause?', options: ['The damage is too high', 'Weak feedback: quiet sound, no kick, no visible reaction on hit', 'The magazine is too large', 'The map is too big'], answer: 1, explain: 'Perceived power comes largely from feedback: sound, screen kick, hit markers and enemy reactions. Numbers alone do not feel like anything.' },
  { q: 'In the shooter core loop, where does most of the strategy usually live?', options: ['Fire', 'Feedback', 'Reposition', 'None, shooters are purely about reflexes'], answer: 2, explain: 'Choosing where to fight from, when to reload and how to flank decides many encounters before the first shot is fired.' },
]" />

## Key takeaways

- A shooter's core verb is **aim**; movement exists to set up better shots and avoid enemy ones.
- The camera splits the family: **FPS** for immersion and precision, **TPS** for body awareness and
  cover, **shmups** for dodging patterns.
- Gunfeel is a bundle of levers: **hitscan vs projectile, rate of fire, time-to-kill, recoil,
  feedback, aim assist**.
- **Time-to-kill** quietly defines the experience: low TTK rewards positioning, high TTK rewards
  tracking and duelling.
- The loop is **spot → aim → fire → feedback → reposition**, and repositioning is where strategy hides.
- Landmarks from Space Invaders to Gears of War each added one idea the whole genre adopted.
