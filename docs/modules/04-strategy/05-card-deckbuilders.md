# Card games & deckbuilders

> After this lesson you can explain the difference between a collectible card game and a
> deckbuilder, read a mana curve, say why removing cards can make a deck stronger, and describe the
> loop that made roguelike deckbuilders one of the busiest genres on PC.

## Why it matters

You are offered three cards after a fight. One is a big, flashy attack. One is a modest card that
does something small but interesting. One is a card you would normally never take. You stare at
them for a full minute — and then you take the *strange* one, because you can suddenly see how it
would combine with two cards already in your deck. Three fights later, that combo is wiping out
enemies in a single turn and you feel like a genius.

That "I can see how these fit together" moment is the heart of card-based strategy. Cards are a
wonderful strategic medium: each one is a self-contained rule, a deck is a set of rules you have
chosen, and a shuffle guarantees that no two games play out the same way. **You build the system,
then the system surprises you.**

Card games also show the clearest form of a distinction that runs through all strategy design:
the difference between **randomness you plan around** (what you draw) and **choices you control**
(what goes into your deck in the first place).

## Defining traits

"Card game" covers several families that share a medium but not a loop:

| Family | Where the deck comes from | Main skill | Examples |
| --- | --- | --- | --- |
| **Collectible card game (CCG)** | Built before play from a collection you acquire over time | Deck construction and play against other players | Magic: The Gathering, Hearthstone, Marvel Snap |
| **Deckbuilder (tabletop style)** | Built *during* play from a shared market | Buying the right cards in the right order | Dominion, Ascension |
| **Roguelike deckbuilder** | Starts small, grows during a run, resets afterwards | Drafting and refining a deck for one run | Slay the Spire, Monster Train |
| **Card-driven hybrids** | Cards are one layer in another genre | Varies | Inscryption, Balatro (poker-hand roguelike) |

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Actions represented as cards with rules on them | A resource (mana, energy) limiting plays per turn | Real-time reflex challenges |
| Drawing from a shuffled deck | Card rarities and upgrades | Exploration of a large world |
| Choosing which cards to play from a hand | Synergies between card types or keywords | Direct spatial movement as the main verb |

## The design levers

| Lever | What it means | Why it matters |
| --- | --- | --- |
| **Mana / energy curve** | How many cheap, medium and expensive cards your deck holds | Too many expensive cards and you do nothing early; too many cheap ones and you run out of power |
| **Synergy** | Cards that become stronger together | The source of combos and the joy of deckbuilding |
| **Deck thinning** | Removing weak cards so you draw your best cards more often | A smaller, focused deck is often stronger than a big one |
| **Card advantage** | Having more useful cards available than your opponent | A classic measure of who is ahead in a CCG |
| **Drafting** | Picking one card from a small offer | Every pick is a decision about your future plan |
| **Tempo** | Using your resources efficiently each turn | Wasted mana is wasted opportunity |

**Deck thinning** is the lever that surprises newcomers most. Adding a good card to your deck
feels like progress, but it also makes every *other* card less likely to be drawn. If your deck
has a brilliant combo of three cards, a 12-card deck finds it far more often than a 30-card deck.
That is why removing cards is a reward in many deckbuilders.

::: tip 🎮 Player's lens
If you have ever taken every card offered and watched your deck become sluggish and inconsistent,
you have met deck dilution. The best deckbuilder players say "no" to most offers. Skipping a card
is a decision too.
:::

::: info 🛠️ Designer's note
The shuffle is **input randomness**: you see your hand, then decide what to do with it. That is
why card games can be highly random yet highly skill-based. Players do not control what they draw,
but they control what is *in the deck*, and they decide how to play each hand. Compare the missed
95% shot in [Turn-based tactics](/modules/04-strategy/03-tactics), which is output randomness.
:::

## A short history

- **Magic: The Gathering (1993)** — designed by Richard Garfield and published by Wizards of the
  Coast, Magic created the collectible card game: players buy randomized packs, build their own
  decks from their collections, and play against each other. Its systems — a resource that grows
  each turn, creatures and spells, a deck built before play — are the foundation of almost every
  CCG since.
- **Digital CCGs** — Magic itself went digital several times, but **Hearthstone (2014)** by
  Blizzard became the breakout digital CCG. It simplified the resource system (mana grows by one
  each turn automatically) and used the digital medium for effects impossible on paper, such as
  generating random cards.
- **Dominion (2008)** — Donald X. Vaccarino's tabletop game introduced the **deckbuilder**: every
  player starts with the same small deck and buys new cards from a shared market during the game.
  Building the deck *is* the game.
- **Slay the Spire (2019)** — Mega Crit's game (in early access from 2017) fused the deckbuilder
  with a roguelike run: start with a weak deck, fight up a branching map, draft one card after each
  fight, and lose everything when you die. Its designers have cited the earlier indie game *Dream
  Quest* (2014) as an inspiration.
- **The deckbuilder boom** — Slay the Spire's success triggered a wave of roguelike deckbuilders and
  card-driven hybrids: Monster Train (2020), Inscryption (2021) and Balatro (2024), which applied
  the same run structure to poker hands. Marvel Snap (2022) showed a fast, short-match take on the
  CCG.

For the run structure itself — permadeath, meta-progression, "one more run" — see
[Roguelikes & roguelites](/modules/09-named-genres/01-roguelikes).

## ▶ Core loop

<CoreLoop
  title="The roguelike deckbuilder loop: draw, play, resolve, reward, refine"
  center="Deck run"
  :steps="[
    { label: 'Draw', icon: '🃏', say: 'You draw a hand from your shuffled deck. You did not choose this hand, but you chose every card that could appear in it.' },
    { label: 'Play', icon: '⚡', say: 'You spend limited energy to play cards, looking for the best combination and the best order this turn.' },
    { label: 'Resolve', icon: '💥', say: 'Effects happen and the enemy responds. You see which cards carried the fight and which ones sat uselessly in your hand.' },
    { label: 'Reward card', icon: '🎁', say: 'After the fight you are offered a few cards and may take one, or none. Each pick is a bet on the deck you want to have later.' },
    { label: 'Refine deck', icon: '✂️', say: 'You upgrade or remove cards to sharpen your strategy. A focused deck draws its best cards more often, and the next fight begins.' },
  ]"
/>

Notice that steps one to three happen every turn, while steps four and five happen between fights.
The deckbuilder is really **two loops nested together**: a fast tactical loop of playing hands and
a slower strategic loop of shaping the deck.

## Genre DNA

<GenreRadar title="Deckbuilder vs CCG vs roguelike" :genres="[
  { name: 'Deckbuilder', values: [0, 5, 1, 1, 3, 0] },
  { name: 'CCG', values: [1, 5, 1, 0, 4, 4] },
  { name: 'Roguelike', values: [3, 4, 1, 3, 4, 0] },
]" />

The roguelike deckbuilder is almost pure strategy: no reflexes, little story, little exploration
beyond choosing a path on a map, and progression mostly within a run. The CCG adds a strong
**social** side (you play against people) and higher **progression**, because your collection grows
over months. A turn timer adds a sliver of time pressure. The classic roguelike shares the run
structure and meta-progression but adds reflexes and exploration of the dungeon.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Magic: The Gathering | 1993 | Created the collectible card game on paper |
| Dominion | 2008 | Invented the deckbuilder: building the deck is the game |
| Hearthstone | 2014 | Breakout digital CCG built for the screen |
| Slay the Spire | 2019 | Fused deckbuilding with roguelike runs; sparked a boom |
| Inscryption | 2021 | Card game as a vehicle for genre-bending storytelling |
| Balatro | 2024 | Applied roguelike deckbuilding to poker hands; huge crossover hit |

## Common misconceptions

::: warning "Card games are mostly luck"
The draw is random, but who wins over many games is not. Skill lies in building a deck that copes
with bad draws and in playing each hand well. Strong players consistently outperform weaker ones,
even in highly random formats.
:::

::: warning "A bigger deck with more good cards is better"
Every card added dilutes every other card. A smaller, focused deck draws its key cards more often.
Many deckbuilders reward removing cards for exactly this reason.
:::

::: warning "Deckbuilder and CCG mean the same thing"
In a CCG you build your deck before playing, from a collection. In a deckbuilder, building the deck
happens during play and is the main activity. The words are often mixed up, but the loops are
different.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why can removing a card make a deck stronger?', options: ['Smaller decks shuffle faster', 'Fewer cards means your best cards and combos are drawn more often', 'Removed cards come back stronger', 'It lowers the energy cost of other cards'], answer: 1, explain: 'This is deck thinning. Every card in the deck competes for a place in your hand, so cutting weak cards increases the odds of drawing strong ones.' },
  { q: 'Your deck often does nothing for the first few turns. Which lever is most likely the problem?', options: ['Too many cheap cards', 'The mana or energy curve: too many expensive cards', 'Not enough card rarity', 'Too little story'], answer: 1, explain: 'A curve weighted toward expensive cards leaves you with unplayable hands early. Adding cheaper cards smooths the curve.' },
  { q: 'Why is the shuffle considered input randomness?', options: ['Because it happens before you decide what to play, so you plan around it', 'Because it happens after you play a card', 'Because it is controlled by the opponent', 'Because the deck never changes'], answer: 0, explain: 'You see your hand and then decide. The randomness sets the problem; your decisions solve it. That is why card games can be random yet skillful.' },
  { q: 'What is the main difference between Dominion and Magic: The Gathering?', options: ['Dominion has no cards', 'In Dominion you build your deck during the game from a shared market; in Magic you build it beforehand from your collection', 'Magic is cooperative', 'Dominion is played in real time'], answer: 1, explain: 'Dominion made deck construction the game itself. In a CCG like Magic, deck construction happens before play.' },
  { q: 'A roguelike deckbuilder contains two nested loops. Which pair is it?', options: ['Exploring and crafting', 'Playing hands turn by turn, and shaping the deck between fights', 'Buying packs and trading', 'Moving and jumping'], answer: 1, explain: 'The fast loop is tactical play of each hand; the slower loop is strategic deck refinement through rewards, upgrades and removals.' },
]" />

## Key takeaways

- **CCGs** (Magic 1993, Hearthstone 2014) build decks before play; **deckbuilders** (Dominion 2008)
  build them during play; **roguelike deckbuilders** (Slay the Spire 2019) build them during a run.
- Core levers: **mana curve, synergy, deck thinning, drafting, tempo**.
- The shuffle is **input randomness**: luck sets the problem, skill solves it.
- Adding cards dilutes your deck; **saying no** is often the strongest choice.
- Roguelike deckbuilders nest a fast **tactical loop** inside a slow **strategic loop**, which is a
  big part of why they are so replayable.
