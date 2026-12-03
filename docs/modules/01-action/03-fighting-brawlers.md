# Fighting games & beat 'em ups

> After this lesson you can read the basic language of fighting games (frames, startup, recovery,
> spacing, punishes), explain why rollback netcode changed online play, and describe how beat 'em
> ups and character action games turn the same moment-to-moment combat into something very different.

## Why it matters

Your opponent throws a big, slow kick. It misses by a hair. For a fraction of a second they are
stuck finishing the animation, wide open, and you know it. You press a button, your character
lunges in, and a combo you have practised fifty times lands perfectly. You did not get lucky: you
*read* them, waited, and punished.

That moment is the heart of fighting games, a genre often compared to chess played at high speed.
Fighting games matter to designers because they make the hidden structure of action combat
**visible**. Every attack has a measurable beginning, middle and end; every decision has a counter.
Learn to see combat this way and you will understand the melee in action-adventures, soulslikes and
brawlers far better.

## Defining traits

A fighting game pits a small number of characters (classically two) against each other in close
combat, in a confined arena, where victory comes from reading and out-thinking the opponent as much
as from execution.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Close-range combat between characters | A large roster with distinct play styles | Exploration |
| Attacks with timing that can be learned and countered | Special moves with motion inputs (like quarter-circle + punch) | Long-term character levelling |
| Short rounds with a health bar | Combos, meters and supers | Inventory or loot |
| A head-to-head opponent (human or AI) | Training mode with frame data | Long story campaigns as the main draw |

## The anatomy of an attack: frames

Fighting games typically run at 60 frames per second, and designers measure every move in frames.
Each attack has three phases:

| Phase | What happens | Why it matters |
| --- | --- | --- |
| **Startup** | The move winds up; it cannot hit yet | Fast startup beats slow startup when both press at once |
| **Active** | The hitbox is out and can connect | Longer active frames are easier to land |
| **Recovery** | The character finishes the motion and is vulnerable | Long recovery is the window your opponent punishes |

Comparing your recovery with your opponent's tells you the **frame advantage**: after a blocked
attack, whose turn is it? If you recover first, you are "plus" and can keep attacking. If they
recover first, you are "minus" and should defend. Players who learn frame data stop mashing and
start taking turns intelligently.

::: tip 🎮 Player's lens
Ever noticed that after blocking certain big attacks you always seem able to hit back, but after
blocking others you get hit again? That is frame advantage. The game is quietly telling you whose
turn it is.
:::

## The decision triangle and spacing

Most fighters are built on a rock-paper-scissors core:

- **Strike** beats **throw** (hitting interrupts a grab attempt),
- **Throw** beats **block** (grabs ignore blocking),
- **Block** beats **strike**.

No option is safe all the time, so every moment is a guess informed by what you know about your
opponent. Add **spacing** and the game deepens. The back-and-forth dance at mid-range, where both
players hover just outside each other's reach and wait for someone to whiff, is called
**footsies**. A whiffed attack in range of a quick counter is a punish waiting to happen.

**Combos** are sequences where each hit lands before the opponent can recover. Street Fighter II
(1991) made them famous; as the story is usually told, the ability to cancel one move into another
started as an unintended quirk that the designers decided to keep. Combos reward practice, but most
modern designers agree that **decisions**, not long combo strings, are what make a fighter deep.

::: info 🛠️ Designer's note
Hit-stop (freezing both characters for a few frames on impact) and hit-stun (the time the victim
cannot act) are tuned together. Hit-stop sells the weight of a blow; hit-stun defines which combos
are possible. Change one and the whole game's rhythm shifts.
:::

## Netcode: the invisible feature

Fighting games depend on frame-precise timing, so online lag is especially damaging. Older games
used **delay-based** netcode: the game waits for the other player's input, so your own button
presses feel sluggish whenever the connection wobbles. **Rollback** netcode instead predicts the
opponent's input, runs the game immediately, and corrects ("rolls back") on the rare occasions the
prediction was wrong. Your own inputs stay responsive. The GGPO library, created by Tony Cannon,
popularized the approach from the mid-2000s, and by the 2020s rollback had become an expectation for
major releases. It is a good example of an invisible system defining how a genre feels.

## The wider family

| Sub-genre | What changes | Feeling | Examples |
| --- | --- | --- | --- |
| **2D fighter** | Side view, characters on a plane | Precise spacing, readable footsies | Street Fighter, Guilty Gear |
| **3D fighter** | Sidestepping and movement in depth | Positional mind games | Virtua Fighter, Tekken, Soulcalibur |
| **Platform fighter** | Knock opponents off a stage; damage raises knockback | Chaotic, party-friendly, still deep | Super Smash Bros., Brawlhalla |
| **Beat 'em up** | Walk through levels fighting crowds of enemies, often co-op | Power fantasy, couch co-op | Double Dragon, Streets of Rage |
| **Character action** | Single-player combos against groups and bosses, ranked by style | Expressive mastery | Devil May Cry, Bayonetta |

**Beat 'em ups** (also called brawlers) emerged in the mid-1980s; Kung-Fu Master (1984) and Renegade
(1986) are often cited as forerunners, and Technōs Japan's Double Dragon (1987) made the scrolling,
two-player co-op format a hit. Final Fight (1989) and Sega's Streets of Rage (1991) refined it. The
genre faded with arcades and has enjoyed a revival thanks to games like Streets of Rage 4 (2020).

**Character action** is the bridge between fighters and action-adventure. Devil May Cry (2001)
took fighting-game ideas (cancels, juggles, combos) and put them in a single-player game that grades
how *stylishly* you fight. Bayonetta (2009) added "Witch Time", a slow-motion reward for dodging at
the last instant. You will meet these again in
[Action-adventure, hack-and-slash & stealth](/modules/01-action/04-action-adventure).

## A short history (brief)

- **Karate Champ (1984)** — an early one-on-one martial arts game, often cited as a forerunner.
- **Street Fighter II (1991)** — Capcom's arcade smash defined the modern fighter: a varied roster,
  special moves, combos and a competitive scene.
- **Mortal Kombat (1992)** — digitized actors and graphic violence; its controversy contributed to
  the creation of the ESRB age-rating system in North America.
- **Virtua Fighter (1993)** and **Tekken (1994)** — brought fighting into 3D.
- **Super Smash Bros. (1999)** — the platform fighter, built around ring-outs instead of health bars.
- **Rollback era (2010s–2020s)** — rollback netcode becomes a standard expectation for online play.

## ▶ Core loop

<CoreLoop
  title="The fighting loop: read, space, commit, punish, adapt"
  center="Fighting game"
  :steps="[
    { label: 'Read opponent', icon: '🧠', say: 'You watch your opponent for habits. Do they jump a lot, block a lot, or always attack after a knockdown?' },
    { label: 'Control space', icon: '↔️', say: 'You move in and out of range, hovering at the edge of their reach. Spacing decides which attacks can land at all.' },
    { label: 'Commit', icon: '👊', say: 'You choose an option: strike, throw, block or wait. Every choice beats something and loses to something else.' },
    { label: 'Punish or pay', icon: '⚡', say: 'If you guessed right, you land a combo or punish a missed attack. If you guessed wrong, they do. Frame data decides whose turn it is.' },
    { label: 'Adapt', icon: '🔁', say: 'Both players update their read. The habit that worked last round is now predictable, so the mind game starts again one level deeper.' },
  ]"
/>

The **adapt** step is why fighting games stay fresh after thousands of matches. The mechanics never
change, but your opponent does. It is also why losing to a better player is so informative: each
punish shows you a habit you did not know you had.

## Genre DNA

<GenreRadar title="Fighters, brawlers and character action" :genres="[
  { name: 'Fighting', values: [5, 4, 1, 0, 1, 4] },
  { name: 'Platform fighter', values: [5, 3, 1, 0, 1, 5] },
  { name: 'Beat-em-up', values: [4, 1, 2, 1, 1, 3] },
  { name: 'Character action', values: [5, 3, 3, 2, 3, 0] },
]" />

Classic fighters pair maximum reflexes with surprisingly high **Strategy**: reading and adapting is
the game. Platform fighters trade a little of that precision for party chaos, so Social goes up.
Beat 'em ups are simpler and more cooperative: fewer decisions, more friends on the couch. Character
action is the single-player branch: story and progression (new moves to buy) rise, Social drops to
zero.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Double Dragon | 1987 | Made the co-op scrolling beat 'em up an arcade hit |
| Street Fighter II | 1991 | The template for the modern competitive fighter |
| Streets of Rage | 1991 | A defining console brawler, revived in 2020 |
| Tekken | 1994 | A long-running pillar of 3D fighting |
| Super Smash Bros. | 1999 | Defined the platform fighter |
| Devil May Cry | 2001 | Fighting-game combos in a single-player action game |

## Common misconceptions

::: warning "Fighting games are about memorizing long combos"
Combos matter, but matches are mostly won by decisions: spacing, guessing, punishing. Many modern
fighters add simplified control schemes precisely because the designers want newcomers to reach the
interesting decisions faster.
:::

::: warning "Button-mashing is a real strategy"
Mashing can beat another beginner, but any move with long recovery is a free punish for someone who
blocks and waits. Training modes with frame data exist to replace mashing with knowledge.
:::

::: warning "Beat 'em ups are just simple fighting games"
They share combat, but the design goals differ. Fighters are balanced duels; beat 'em ups are about
crowd control, power fantasy and cooperation. A beat 'em up enemy is designed to lose stylishly, not
to out-think you.
:::

## Quiz

<Quiz :questions="[
  { q: 'An attack has very long recovery. What does this mean for the player who uses it?', options: ['It does more damage automatically', 'If it misses or is blocked, they are open to a punish', 'It cannot be blocked', 'It starts faster than other attacks'], answer: 1, explain: 'Recovery is the vulnerable tail of an attack. Long recovery after a whiff or block gives the opponent a window to punish.' },
  { q: 'Why does a throw beat a player who is blocking?', options: ['Throws do the most damage', 'Throws ignore blocking, which keeps defence from being safe all the time', 'Throws are always faster than strikes', 'Throws cannot miss'], answer: 1, explain: 'The strike, throw, block triangle ensures no option is safe forever. If blocking beat everything, players would just block.' },
  { q: 'What problem does rollback netcode solve?', options: ['It removes the need for an internet connection', 'It keeps your own inputs responsive by predicting the opponent and correcting mistakes', 'It makes the game run at a higher resolution', 'It prevents cheating'], answer: 1, explain: 'Delay-based netcode waits for remote input, so your own controls feel laggy. Rollback runs immediately and corrects the rare wrong predictions.' },
  { q: 'Which change would turn a one-on-one fighter most clearly into a beat-em-up?', options: ['Adding frame data to the training mode', 'Replacing the single opponent with crowds of enemies across scrolling levels, playable in co-op', 'Adding rollback netcode', 'Removing special moves'], answer: 1, explain: 'Beat-em-up games are defined by many weaker enemies, level progression and cooperative play rather than balanced duels.' },
  { q: 'In the fighting loop, why is the adapt step what keeps the genre fresh?', options: ['The game randomizes moves every round', 'Opponents change their habits, so the pattern that won yesterday becomes predictable', 'Characters level up between matches', 'New stages unlock'], answer: 1, explain: 'The mechanics stay fixed but the human opponent evolves. Each player must keep updating their read, which creates endless depth.' },
]" />

## Key takeaways

- Fighting games make combat structure **visible**: every attack has **startup, active and recovery**
  frames.
- **Frame advantage** decides whose turn it is; **punishing** long recovery is the core skill.
- The **strike / throw / block** triangle and **spacing (footsies)** mean no option is ever safe.
- **Rollback netcode** keeps online play responsive and is now an expected feature.
- The family spans **2D and 3D fighters, platform fighters, beat 'em ups and character action**,
  each trading duel purity for chaos, co-op or style.
- The loop is **read → space → commit → punish or be punished → adapt**.
