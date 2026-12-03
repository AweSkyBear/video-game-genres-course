# Casual, match-3 & hypercasual

> After this lesson you can explain what "casual" really means in the games industry, break down why
> a match-3 cascade feels so satisfying, and tell the difference between monetization that respects
> players and design that exploits them.

## Why it matters

You are waiting for a bus. You open a game on your phone, swap two candies, and a chain reaction
clears half the board while the screen fills with sparkles and a cheerful voice. Three minutes later
the bus arrives, you put the phone away, and you have finished a level. Tomorrow, at the next bus
stop, you will play another one.

That small moment is one of the most commercially successful patterns in entertainment history.
Puzzle and casual games are played by enormous audiences, many of whom would never describe
themselves as "gamers". Studying them teaches you some of the sharpest craft in the medium: how to
onboard someone in seconds, how to make a single tap feel rewarding, and how to design for sessions
measured in minutes.

It also forces you to think about **ethics**. Because many casual games are free and earn money from
a small share of players, they have been a testing ground for monetization techniques, some generous
and some manipulative. A designer needs to recognise both.

## "Casual" is a market, not a judgment

The word *casual* is often used as an insult ("that is not a real game"). In the industry it means
something more useful: games designed for **low friction and high reach**. Game researcher Jesper Juul,
in his book *A Casual Revolution* (2010), describes casual design traits such as positive fiction,
low assumed knowledge, short play sessions, and lenient punishment for failure.

| Design trait | What it means | Example |
| --- | --- | --- |
| **Instant readability** | You understand the goal from one screenshot | Match three of the same colour |
| **One-input control** | A tap, swipe or drag does everything | Swapping two tiles |
| **Interruptible sessions** | You can stop at any moment without losing much | Two-minute levels, autosave |
| **Lenient failure** | Losing costs little and teaches something | Retry the level with one fewer life |
| **Juicy feedback** | Every action is rewarded with sound, motion and particles | Cascades, combo voices, screen shake |

None of this makes a game shallow. Tetris, Solitaire and Minesweeper are all "casual" by these
measures, and people have played them for decades. Casual describes **how a game meets its player**,
not how much depth it hides. Many players of so-called casual games put in hundreds of hours and
master strategies as deep as any hardcore title.

::: tip 🎮 Player's lens
Think of a game you have played on a phone in a queue. How long did it take before you knew what to
do? Did the game ever show you a text tutorial? The best casual games put you in control within
seconds, then teach everything else by letting you play.
:::

## The match-3 machine

Match-3 games ask you to swap or move tiles so that three or more of the same kind line up and clear.
Its lineage is debated: Sega's Columns (1990) matched falling gems, and the DOS game Shariki (1994) is
often credited with the swap-to-match idea. PopCap's **Bejeweled** (2001) turned it into a web and PC
phenomenon, and King's **Candy Crush Saga** (on Facebook in 2012, then mobile later that year) turned
it into one of the most profitable games ever made.

What makes it work:

- **Cascades.** When tiles clear, new ones fall in, sometimes forming new matches by themselves. You
  made one move and the board rewarded you with three. The cascade is a little jackpot.
- **Special pieces.** Matching four or five creates power-ups (striped candies, bombs) that reward
  pattern recognition and planning a move or two ahead.
- **Level goals and move limits.** Saga-style games replaced endless play with hand-designed levels:
  clear the jelly in 20 moves, bring the ingredients down. A move limit turns a relaxing toy into a
  puzzle.
- **The saga map.** A winding path of hundreds of levels gives a visible sense of progress, social
  comparison (friends' faces on the map) and a constant stream of new goals.
- **The meta layer.** Later hits such as Playrix's Gardenscapes and Homescapes wrapped match-3 levels
  in a decorating story: earn stars by playing, spend them renovating a house.

Randomness matters too. Because new tiles fall unpredictably, the same level plays differently each
time. That variety keeps levels fresh, but it also means some attempts are simply luckier than
others, which matters for how the game is monetized.

## Hypercasual: one tap, ad-funded

**Hypercasual** games push casual design to its extreme: a single mechanic, understandable without any
instructions, playable in seconds. Flappy Bird (2013) is the famous ancestor; publishers such as
Voodoo and Ketchapp released waves of them in the late 2010s (Helix Jump, Hole.io and many others).

Hypercasual games are usually **funded by advertising** rather than purchases. They are designed to be
cheap to make, quick to test (studios often prototype many ideas and keep only the ones that perform
well in market tests) and played by huge numbers of people for a short time. The genre is a lesson in
pure onboarding, and a lesson in how a business model shapes design: when money comes from ads, the
loop is built around frequent short sessions.

## Monetization: respectful design versus dark patterns

Most free casual games make money from in-app purchases, ads, or both. This is not inherently bad:
it lets millions of people play without paying, and in most free games only a small fraction of
players ever spend money. The design question is **how** a game asks.

Common systems include **lives or energy** (you can fail a limited number of times before waiting or
paying), **boosters** (items that make a level easier), **extra moves** offered when you fail, and
**ads** for rewards. Each can be designed respectfully or exploitatively.

| System | Respectful version | Dark pattern version |
| --- | --- | --- |
| **Lives / energy** | Generous limits that encourage breaks; full game reachable without paying | Tight limits timed to interrupt you at your most engaged |
| **Extra moves** | Offered occasionally with clear prices | Offered when you are one move from winning, exploiting near-miss frustration |
| **Currencies** | Prices shown in real money or simple bundles | Layered premium currencies that obscure what you actually spend |
| **Difficulty** | Levels tuned for fun; hard levels are rare and fair | Deliberate "wall" levels designed to push purchases |
| **Ads** | Optional rewarded ads the player chooses to watch | Frequent unskippable interstitials, or ads disguised as gameplay |
| **Urgency** | Events with reasonable windows | Countdown timers and fear of missing out on every screen |

A **dark pattern** is a design that works against the player's own interests by exploiting a known
quirk of psychology, such as loss aversion or the sunk cost effect. Players, journalists and
regulators have increasingly pushed back; for example, several countries have examined or restricted
randomized paid rewards (loot boxes), and platforms now require clearer disclosure of their odds.

::: info 🛠️ Designer's note
A useful test: would this mechanic still make sense if you explained exactly how it works to the
player? "You get five lives so you take breaks" survives that test. "We make level 147 nearly
impossible so you buy boosters" does not. You will look at business models in more depth in
[Business models & genre](/modules/12-genre-design/03-business-models).
:::

## ▶ Core loop

<CoreLoop
  title="The match-3 loop: swap, match, cascade, progress"
  center="Match-3"
  :steps="[
    { label: 'Swap', icon: '👆', say: 'You scan the board and swap two tiles. One simple input is the whole control scheme.' },
    { label: 'Match', icon: '✨', say: 'Three or more identical tiles line up and clear with a burst of sound and colour. Matching four or five creates a special piece.' },
    { label: 'Cascade', icon: '🌊', say: 'New tiles fall into the gaps and may form new matches by themselves. One move can trigger a chain reaction, which feels like a small jackpot.' },
    { label: 'Goal progress', icon: '🎯', say: 'Each clear moves you toward the level goal, such as clearing jelly or collecting items, while the move counter ticks down.' },
    { label: 'Next level', icon: '🗺️', say: 'Hit the goal and you earn stars and advance one step along the map. A new level, with a slightly new twist, is waiting, and the loop begins again.' },
  ]"
/>

Around this loop sits a **meta loop** of maps, stars, events and, in free games, the monetization
systems above. The inner loop is what makes a match-3 fun; the meta loop is what keeps people
returning, and where ethical choices are made.

## Genre DNA

<GenreRadar title="Match-3 vs its neighbours" :genres="[
  { name: 'Match-3', values: [1, 2, 1, 0, 4, 1] },
  { name: 'Hypercasual', values: [3, 0, 0, 0, 1, 0] },
  { name: 'Logic puzzle', values: [0, 4, 1, 1, 1, 0] },
]" />

Saga-style match-3 games score low on reasoning compared with pure logic puzzles but high on
**Progression**: the map, stars and meta layers are central. Their social score is a light touch
(leaderboards, friends on the map, gifting lives). Hypercasual games strip almost everything away
except a moment of timing, which is why they spike slightly on reflexes and sit near zero elsewhere.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Microsoft Solitaire | 1990 | Bundled with Windows 3.0; one of the most played games ever |
| Bejeweled | 2001 | Made swap-to-match a web and PC phenomenon |
| Puzzle Quest: Challenge of the Warlords | 2007 | Fused match-3 with RPG progression |
| Candy Crush Saga | 2012 | Level maps, move limits, lives and boosters: the free-to-play match-3 template |
| Flappy Bird | 2013 | One-tap simplicity; a forerunner of hypercasual |
| Gardenscapes (mobile match-3 version) | 2016 | Popularised the decorating meta layer around match-3 levels |

## Common misconceptions

::: warning "Casual games are for people who are not good at games"
Casual describes accessibility and session design, not the skill of the audience. Many casual
players invest huge amounts of time and develop sophisticated strategies.
:::

::: warning "Free-to-play means manipulative"
Free-to-play is a business model, not a moral category. Some free games are generous and respectful;
some paid games use manipulative tricks. Judge the specific design, not the price tag.
:::

::: warning "Simple to learn means simple to make"
Instant readability is extremely hard to achieve. Casual hits are the result of intense iteration on
feedback, pacing and level tuning; hypercasual studios discard most of their prototypes.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why does a cascade in a match-3 game feel especially rewarding?', options: ['It costs real money', 'One move produces several rewards the player did not have to plan, like a small jackpot', 'It ends the level immediately', 'It removes the move limit'], answer: 1, explain: 'Cascades give more than the player put in. That surprise bonus, with escalating sound and effects, is a core pleasure of the genre.' },
  { q: 'Which description best matches how the industry uses the word casual?', options: ['Games with no depth', 'Games designed for low friction and broad reach: readable, interruptible, forgiving', 'Games only for children', 'Games without any monetization'], answer: 1, explain: 'Casual is about how a game meets its player. Tetris and Solitaire are casual by these measures and still deep.' },
  { q: 'A game offers extra moves for money only when the player is one move away from winning. Why is this considered a dark pattern?', options: ['It is technically difficult', 'It exploits near-miss frustration and loss aversion at the moment the player is least able to judge the purchase calmly', 'It gives the player too many moves', 'It is only possible on mobile'], answer: 1, explain: 'The timing targets a psychological weak spot rather than offering value the player would choose with a clear head.' },
  { q: 'Hypercasual games are usually funded by ads. How does this shape their design?', options: ['They are built around long, story-rich sessions', 'They focus on instant onboarding and frequent short sessions', 'They require subscriptions', 'They avoid any feedback effects'], answer: 1, explain: 'When revenue comes from ad views, the design favours a single, instantly understood mechanic played in many short bursts.' },
  { q: 'Which change would make a lives system more respectful of players?', options: ['Shorter lives timers combined with countdown pop-ups', 'Generous limits that encourage breaks, with the whole game reachable without paying', 'Hiding the price of lives behind two currencies', 'Making failures more frequent'], answer: 1, explain: 'A lives system can support healthy session lengths. It becomes exploitative when tuned to interrupt and pressure players into paying.' },
]" />

## Key takeaways

- **Casual** means low friction and high reach: readable, interruptible, forgiving. It says nothing
  about depth or the skill of players.
- Match-3 works through **one-input control, cascades, special pieces, move limits and level maps**.
- **Hypercasual** strips games to one instantly understood mechanic, usually funded by ads.
- The loop is **swap → match → cascade → goal progress → next level**, wrapped in a meta loop of
  maps, events and monetization.
- Monetization is not automatically harmful, but **dark patterns** exploit psychology against the
  player. Ask whether a mechanic would survive being explained honestly.
