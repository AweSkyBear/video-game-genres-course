# Sports games

> After this lesson you can explain how sports games translate a real (or invented) sport into a
> game, place any sports game on the spectrum from simulation to arcade, and describe how annual
> releases, licences and ultimate-team modes shape the genre as much as the sport itself does.

## Why it matters

It is the last minute of a close match. You have the ball, a defender is closing, and you have
about half a second to decide: pass to the open teammate or take the shot yourself. You shoot. It
curls just inside the post, and you jump off the sofa as if you had kicked it yourself.

Sports games borrow something no other genre can: **rules, stakes and emotions that players already
understand**. Nobody needs a tutorial to know that scoring is good and that a last-minute winner is
thrilling. That head start makes sports games some of the best-selling titles in the world year
after year, and among the easiest games to share with people who do not consider themselves
"gamers".

They also pose an interesting design problem. Real sports are already balanced, tested games
refined over decades. The designer's job is not to invent a game but to **translate** one: to turn
the body, the team and the season into buttons, cameras and menus, and to decide what to keep, what
to compress and what to exaggerate.

## Defining traits

A sports game is a game that **simulates or stylizes an athletic competition**, usually with its rules,
scoring and structure (matches, seasons, leagues).

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Rules and scoring drawn from a sport (real or invented) | Official licences: real teams, players, stadiums | A long authored story |
| Competitive matches with a clear winner | Season, career and franchise modes | Exploration |
| Control of athletes, a team, or both | Online play and ranked modes | Permanent death or survival mechanics |
| Readable presentation (cameras, scoreboards, commentary) | Ultimate-team or card-collecting modes | Combat outside the sport's rules |

There is a useful distinction between **playing** the sport and **running** it:

| Branch | You control | Feel | Examples |
| --- | --- | --- | --- |
| **Simulation sports** | Athletes on the field, with realistic rules and physics | Authenticity, TV-style spectacle | EA Sports FC (formerly FIFA), Madden NFL, NBA 2K |
| **Arcade sports** | Athletes, with exaggerated abilities and simplified rules | Instant fun, big moments | NBA Jam, Mario Strikers |
| **Management sims** | The club: tactics, transfers, finances | Strategy, long-term planning | Football Manager |
| **Extreme / action sports** | A single athlete performing tricks | Flow, style, self-expression | Tony Hawk's Pro Skater, SSX |
| **Invented sports** | A sport that only exists in the game | Familiar structure, new physics | Rocket League |

## From table tennis to TV broadcast

**Pong (1972)** — Atari's arcade hit, engineered by Allan Alcorn — was essentially table tennis
reduced to two paddles and a ball. Earlier experiments existed, notably *Tennis for Two* (1958) on
a laboratory oscilloscope and the tennis game on the Magnavox Odyssey (1972), so Pong was not the
first electronic sports game, but it was the one that launched an industry. The point for designers:
sport was there at the very beginning of video games because its rules were already familiar.

Over the next decades sports games moved steadily toward **broadcast realism**. John Madden Football
(1988) began EA's long-running American football series. FIFA International Soccer (1993) started a
football franchise that ran for three decades under the FIFA name before EA, after its licensing
deal with FIFA ended, rebranded it EA Sports FC in 2023. NBA 2K (1999), developed by Visual Concepts
for Sega's Dreamcast, became the leading basketball sim. Modern entries borrow TV camera angles,
graphics overlays and commentary so that a match *looks* like the real broadcast you would watch.

At the same time, the **arcade** tradition never disappeared. NBA Jam (1993, Midway) gave you
two-on-two basketball with impossible dunks and a ball that caught fire. Wii Sports (2006) used
motion controls to make bowling and tennis instantly understandable to people who had never held a
controller.

::: tip 🎮 Player's lens
Think about how long a "full" match lasts in a football game you have played. Probably 8–12
minutes, not 90. Sports games compress time ruthlessly while keeping the *shape* of a match: early
probing, momentum swings, a tense finish. They simulate the drama, not the clock.
:::

## Management, extreme and invented sports

**Management sims** remove the reflexes entirely. Football Manager (from 2004, by Sports Interactive,
which earlier made the Championship Manager series from 1992) puts you in the manager's office. The
match is something you watch and influence through tactics; the real game is the squad, the
transfers and the season. It sits closer to [Simulation & Management](/modules/05-simulation/) than
to action.

**Extreme sports** games turned skateboarding, snowboarding and BMX into games of flow and style.
Tony Hawk's Pro Skater (1999, Neversoft) built its loop around chaining tricks into combos within a
two-minute run, with goals hidden in each level. It is as much a **score-attack** game as a sports
game, and its combo system influenced action games far beyond sports.

**Invented sports** use the familiar structure of sport with physics that could never exist.
Rocket League (2015, Psyonix) is football played with rocket-powered cars. It grew out of Psyonix's
earlier Supersonic Acrobatic Rocket-Powered Battle-Cars (2008) and became free-to-play in 2020.
Because the sport is new, everyone starts equal, and the skill ceiling (aerial hits, wall play) has
proved remarkably deep.

## The levers: realism, assists and readability

| Lever | What it controls | Trade-off |
| --- | --- | --- |
| **Simulation vs arcade** | How closely physics, fatigue and rules follow reality | Authenticity vs instant fun |
| **Player ratings** | Each athlete's numbers (speed, shooting, passing) | Fidelity to real players vs balance between teams |
| **Assists** | Auto-passing, shot guidance, AI teammate positioning | Accessibility vs player control |
| **Camera** | Broadcast view, behind-the-player, top-down | Spectacle vs tactical overview |
| **Time compression** | Match length, simulated weeks and seasons | Session length vs realism |
| **Momentum / AI difficulty** | How the AI adapts to the score | Close, dramatic matches vs perceived fairness |

::: info 🛠️ Designer's note
Sports games face a unique balancing problem: the game must be **fair** to two players, yet also
**faithful** to the real sport, where some teams are simply better. Most solve it with player
ratings that reflect reality and game mechanics that still give a skilled player with a weaker team
a fighting chance.
:::

## Annual releases, licences and ultimate team

Sports games have a business model unlike any other genre, and it shapes design:

- **Licences.** Official leagues, teams and player likenesses are a major selling point and a
  barrier to competitors. Losing a licence can force a franchise to rebrand, as the FIFA series did.
- **Annual releases.** Major series release yearly, tied to the real season and updated rosters.
  Critics argue that some years bring only small changes; defenders note that the roster update is
  what fans want.
- **Ultimate-team modes.** Introduced in FIFA 09 (as add-on content in 2009), Ultimate Team has
  players collect athletes in card packs to build a dream squad. These modes became central to the
  genre's revenue. Because packs are randomized and can be bought with real money, they have drawn
  scrutiny from regulators in several countries, and some countries have restricted paid loot boxes.

Business models and their effect on genres are explored in
[Business models & genre](/modules/12-genre-design/03-business-models).

## ▶ Core loop

<CoreLoop
  title="The sports loop: read, position, execute, score, progress"
  center="Sports match"
  :steps="[
    { label: 'Read the play', icon: '👀', say: 'You scan the field: where your teammates are, where the opponents are, and where the space is opening up.' },
    { label: 'Position', icon: '🧭', say: 'You move your athlete or switch to the right one, choosing the angle for a pass, a shot or a tackle.' },
    { label: 'Execute', icon: '⚽', say: 'You time the action: a pass, a shot, a block. Ratings set what is possible, but your timing decides how well it goes.' },
    { label: 'Score or concede', icon: '🥅', say: 'The play ends in a goal, a save, a turnover or a foul. The scoreboard updates and the momentum of the match shifts.' },
    { label: 'Season progress', icon: '📈', say: 'Each match feeds a larger loop of league tables, player growth and squad building, which sends you back onto the field with something new at stake.' },
  ]"
/>

The match loop is short and intense; the season loop is long and strategic. Most sports games
need **both**. A great match engine with nothing to play for gets repetitive, and a deep career
mode cannot save a dull match.

## Genre DNA

<GenreRadar title="Playing the sport vs running it" :genres="[
  { name: 'Sports sim', values: [4, 3, 1, 0, 3, 4] },
  { name: 'Arcade sports', values: [5, 1, 0, 0, 1, 4] },
  { name: 'Sports management', values: [0, 5, 1, 1, 4, 1] },
]" />

Simulation sports balance reflexes with tactics, and social play is central (couch matches and
online leagues). Arcade sports push reflexes higher and strip strategy and progression for instant
fun. Management sims are almost a mirror image: no reflexes at all, maximum strategy and long-term
progression, mostly played alone.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Pong | 1972 | Table tennis reduced to its essence; launched the arcade industry |
| NBA Jam | 1993 | Arcade sports at their most exaggerated and social |
| FIFA International Soccer | 1993 | Began the football series now called EA Sports FC |
| Tony Hawk's Pro Skater | 1999 | Trick combos turned extreme sports into a flow and score-attack game |
| Football Manager | 2004 | Defined the modern sports management sim (after Championship Manager) |
| Wii Sports | 2006 | Motion controls made sports games instantly understandable to non-players |
| Rocket League | 2015 | An invented sport with a deep skill ceiling |

## Common misconceptions

::: warning "Sports games are just yearly roster updates"
The match engines, physics and presentation change considerably over time, even when individual
years feel similar. The annual model is a business decision; the design work underneath is real.
:::

::: warning "The most realistic sports game is the best one"
Real sports contain long stretches of low action. Games compress time, exaggerate key moments and
add assists. NBA Jam and Rocket League show that stylization can be the whole appeal.
:::

::: warning "Sports games are only for sports fans"
Invented sports, arcade sports and motion-controlled games regularly reach people who never watch
sport on TV. The familiar structure (two sides, a goal, a score) is the hook, not the licence.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why do sports games have an unusual head start compared with most genres?', options: ['They are cheaper to make', 'Players already understand the rules, stakes and emotions of the sport', 'They never need tutorials for controls', 'They have no competition'], answer: 1, explain: 'The sport supplies familiar rules and drama. The designer translates them rather than teaching a new game from scratch.' },
  { q: 'A football game plays a full match in ten minutes. What is the design goal?', options: ['To save server costs', 'To keep the shape and drama of a match while fitting a play session', 'To make the AI easier', 'To meet licensing rules'], answer: 1, explain: 'Time compression keeps early probing, momentum swings and a tense finish without demanding 90 minutes.' },
  { q: 'Which change would move a sports game most clearly toward the arcade end of the spectrum?', options: ['Adding player fatigue and injury simulation', 'Exaggerated abilities and simplified rules, like impossible dunks', 'More accurate licensed stadiums', 'A deeper transfer market'], answer: 1, explain: 'Arcade sports trade authenticity for instant fun and spectacle by exaggerating abilities and simplifying rules.' },
  { q: 'Football Manager has almost no reflex demands. Why is it still a sports game?', options: ['It has a ball', 'It simulates the competition, structure and decisions of a sport, from the manager seat', 'It is not a sports game at all', 'It uses real stadium music'], answer: 1, explain: 'Sports games can simulate either playing or running the sport. Management sims model the club, tactics and season.' },
  { q: 'What has made ultimate-team modes controversial?', options: ['They remove licensed players', 'Randomized card packs can be bought with real money, resembling loot boxes', 'They only work offline', 'They replace the match engine'], answer: 1, explain: 'Randomized packs bought with real money have drawn regulatory scrutiny in several countries.' },
]" />

## Key takeaways

- Sports games **translate** an existing, already-balanced game; the familiar rules are their head
  start.
- The family spans **simulation, arcade, management, extreme and invented sports**.
- Key levers: **simulation vs arcade, ratings, assists, camera, time compression**.
- Business shapes design: **licences, annual releases and ultimate-team modes** are part of the genre.
- Two loops work together: the short **match loop** and the long **season loop**.
- The match loop is **read the play → position → execute → score or concede → season progress**.
