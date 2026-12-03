# Module 10 — Multiplayer & Competitive

> MOBAs, battle royales and extraction shooters, hero and arena shooters, party and social games:
> the genres where other players are the content.

## What you'll learn

- How a **MOBA** match works — lanes, last-hitting, roles, items, snowballing and comebacks — and
  why the genre is hard to enter.
- Why **battle royales** keep players coming back when almost everyone loses, and how **extraction
  shooters** turn "keep what you carry" into dread.
- How **arena shooters** make the map a weapon and **hero shooters** make the team a puzzle of
  abilities, composition and counter-picks.
- How **party, co-op and social deduction** games are designed for laughter, communication and
  lying rather than mastery.
- The shared levers of multiplayer design: **matchmaking and skill rating (Elo/MMR), balance and the
  meta, roles, session structure, comebacks, communication and toxicity, seasons, and
  spectatorship**.

## Why these genres matter

In most genres you have met so far, the designer builds the challenge. In multiplayer genres, the
designer builds the **arena** and the **rules**, and other players provide the challenge, the
surprise and the story. No two matches are the same because no two opponents (or teammates) are the
same.

That makes these genres extraordinarily replayable — some players spend thousands of hours in a
single game — and enormously influential. They gave rise to esports, shaped the free-to-play and
seasonal business models (see [Business models & genre](/modules/12-genre-design/03-business-models)),
and turned watching games into a pastime as big as playing them.

They also bring design problems that single-player genres never face:

| Problem | Design levers |
| --- | --- |
| Matching players of similar skill | Elo-style ratings, MMR, ranked tiers, separate casual queues |
| Keeping the game fair and fresh | Balance patches, a healthy **meta**, new heroes or maps |
| Giving every player a meaningful job | Roles, role queue, complementary abilities |
| Making losing bearable | Short matches, fast re-queue, comeback mechanics, placement rewards |
| Helping strangers cooperate | Ping systems, quick chat, voice, positive reinforcement |
| Reducing toxicity | Reporting, chat filters, muting, behaviour systems, avoiding design that breeds blame |
| Keeping players returning | Seasons, battle passes, rotating modes, ranked resets |
| Making it fun to watch | Readable visuals, clear objectives, dramatic swings, spectator tools |

## Lessons

| # | Lesson | In one line |
| --- | --- | --- |
| 1 | [MOBAs](/modules/10-multiplayer/01-mobas) | From StarCraft and Warcraft III mods to League of Legends and Dota 2 |
| 2 | [Battle royale & extraction shooters](/modules/10-multiplayer/02-battle-royale-extraction) | The drop, the loot, the circle — and keep what you carry |
| 3 | [Hero & arena shooters](/modules/10-multiplayer/03-hero-arena-shooters) | Map control and item timing; abilities, composition and counter-picks |
| 4 | [Party, co-op & social deduction](/modules/10-multiplayer/04-party-social) | Laughter, communication and lying as core mechanics |
| Lab | [Play Lab: watch the meta](/modules/10-multiplayer/lab) | Watch two high-level matches, play one, and propose a balance change |

## Family comparison

<GenreRadar title="Multiplayer genres side by side" :genres="[
  { name: 'MOBA', values: [4, 5, 0, 0, 2, 5] },
  { name: 'Battle royale', values: [5, 3, 0, 3, 2, 5] },
  { name: 'Hero shooter', values: [5, 4, 1, 0, 2, 5] },
  { name: 'Party/social deduction', values: [2, 2, 1, 0, 0, 5] },
]" />

Every genre here maxes out **Social** — that is what defines the family. The differences lie
elsewhere: MOBAs lead on **Strategy**, battle royales add **Exploration** with a fresh drop every
match, hero shooters combine top **Reflexes** with team strategy, and party games deliberately keep
skill demands low so anyone can join. **Progression** is low across the board because most of these
games reset every match; long-term growth lives in ranks, cosmetics and your own skill.

## Prerequisites

- [Module 00 — Start Here](/start/), especially [Anatomy of a game: loops & MDA](/start/anatomy-of-a-game).
- [Module 01 — Action](/modules/01-action/), especially [Shooters](/modules/01-action/02-shooters).
- [Module 04 — Strategy](/modules/04-strategy/), especially [Real-time strategy](/modules/04-strategy/01-rts),
  the ancestor of the MOBA.

## Play Lab teaser

In [Play Lab: watch the meta](/modules/10-multiplayer/lab) you will watch **two high-level
matches** of a competitive game (free streams or VODs) and play **one free match** yourself, noting
roles, comebacks and dominant strategies. Then, on paper, you will propose a **balance change** and
predict its second-order effects — the way live game designers do every patch.
