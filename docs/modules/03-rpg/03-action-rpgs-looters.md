# Action RPGs & looters

> After this lesson you can explain why a pile of randomly generated items can keep people playing
> for thousands of hours, describe how rarity, affixes and endgame systems are built, and spot the
> difference between a satisfying loot treadmill and an exhausting one.

## Why it matters

A monster explodes and a beam of orange light shoots up from the floor. You know that colour. You
stop everything, run over, and hover your cursor over the item with the tiny hope that *this* is
the one — the exact weapon, with the exact stats, that your build has been waiting for. It is not.
But the next one might be.

That small gamble, repeated hundreds of times an hour, is the engine of the **action RPG** and its
cousin the **looter**. It combines the moment-to-moment satisfaction of action combat with the
long-term pull of RPG progression and the anticipation of a slot machine. Understanding it teaches
you about **reward schedules**, one of the most powerful (and most ethically debated) tools in game
design.

## Defining traits

"Action RPG" is a broad umbrella: any RPG where you control combat directly in real time. Inside it,
the **Diablo-style action RPG** (sometimes called a "hack-and-slash" or "ARPG") and the
**looter-shooter** form a tight family built around loot.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Real-time combat controlled directly | Isometric camera (Diablo-style) or first-person (looter-shooters) | Turn-based combat |
| Character growth via levels, skills and gear | Randomly generated items with rarity tiers | Deep branching story |
| Frequent item drops | Procedurally generated dungeons | Dialogue skill checks |
| | Co-op multiplayer and seasonal resets | A fixed ending you stop at |

Broader action RPGs include games such as *Secret of Mana* (1993), *Kingdom Hearts* (2002), *The
Witcher 3* (2015) and *Monster Hunter* (from 2004), where loot matters less or works differently.
Souls-style games are action RPGs too, with their own named genre in
[Soulslikes](/modules/09-named-genres/03-soulslikes). This lesson focuses on the loot-driven branch.

## The Diablo lineage

- **Diablo** (Blizzard North, released at the very end of 1996) — took ideas from turn-based
  roguelikes (random dungeons, random items, permanent risk; see
  [Roguelikes & roguelites](/modules/09-named-genres/01-roguelikes)) and made them real-time: click
  on a monster to attack it. Its randomly generated items with magical properties were an instant
  hook.
- **Diablo II** (2000) — expanded the item system with more rarity tiers and set items (its 2001 expansion added runewords),
  plus skill trees and online play. It defined the genre for a decade.
- **Torchlight** (Runic Games, 2009) and **Path of Exile** (Grinding Gear Games, 2013) — carried the
  torch; Path of Exile's free-to-play model and its enormous passive skill tree made build-crafting
  a hobby in itself.
- **Diablo III** (2012) — launched with a real-money auction house for items, which many players
  felt undermined the joy of finding gear. Blizzard removed it in 2014 and reworked loot, a
  much-discussed lesson in how economy design affects fun.
- **Looter-shooters** — *Borderlands* (Gearbox, 2009) merged the Diablo loop with first-person
  shooting and procedurally generated guns. *Destiny* (Bungie, 2014) and *The Division* (2016)
  moved it into persistent online worlds.

## Anatomy of loot

Loot systems are built from a few reusable parts.

| Part | What it is | Why it works |
| --- | --- | --- |
| **Base item** | A sword, a helmet, a shotgun | Defines the slot and core numbers |
| **Rarity tier** | Common, magic, rare, legendary... often colour-coded | You read value at a glance; rare colours trigger anticipation |
| **Affixes** | Random modifiers (prefixes and suffixes) such as "+15% fire damage" | Infinite combinations; every drop must be evaluated |
| **Item level** | How strong the item can roll, based on where it dropped | Harder content drops better loot |
| **Uniques / legendaries** | Hand-designed items with special effects | Build-defining "chase" items |
| **Sets** | Groups of items with bonuses for wearing several | Long-term collection goals |

Colour coding varies between games, but a common convention runs white (common) → blue (magic) →
yellow (rare) → orange or gold (legendary/unique), with green often used for set items. Players
learn to scan the floor for colours, so a rare colour drop becomes a small spike of excitement
before you even see the stats.

::: tip 🎮 Player's lens
Notice how you feel when a rare colour drops *before* you check its stats. That anticipation is the
reward. Often the item turns out worse than what you have — and you are still happy, because the
**possibility** paid out.
:::

## The loot treadmill and endgame

Once you reach the level cap, the game needs a reason for you to keep playing. Looters answer with
an **endgame**: harder versions of content that drop better loot, which lets you tackle even harder
content.

- **Difficulty tiers** — scaled-up modes with better drops (torment levels, greater rifts, maps).
- **Build optimization** — chasing the perfect affix rolls for a specific build.
- **Seasons or leagues** — periodic fresh starts with new rules, where everyone begins from level 1
  on a level playing field. Diablo II's ladder and Path of Exile's leagues popularized the idea.
- **Raids and dungeons** — in looter-shooters, group activities with exclusive rewards.

This creates the **loot treadmill**: every upgrade makes you stronger, which unlocks harder content,
which drops upgrades. Done well, the treadmill feels like constant progress. Done badly, it feels
like running in place — especially if new expansions make your hard-won gear obsolete overnight
(**power creep**).

::: info 🛠️ Designer's note
Random drops work on a **variable reward schedule**: you do not know which kill will pay out.
Psychology research links unpredictable rewards to persistent behaviour, which is why loot is so
compelling — and why the same mechanism inside paid loot boxes is controversial and regulated in
some countries. See [Business models & genre](/modules/12-genre-design/03-business-models). Many
games add **pity timers** or **smart loot** (drops weighted toward your class) to keep luck from
becoming cruelty.
:::

## ▶ Core loop

<CoreLoop
  title="The loot loop: kill, loot, compare, equip"
  center="Loot loop"
  :steps="[
    { label: 'Kill', icon: '⚔️', say: 'You fight through waves of enemies. Combat is fast, and every kill is a tiny chance at something good.' },
    { label: 'Loot', icon: '💎', say: 'Items burst onto the floor. Colours tell you at a glance which ones might be worth a look.' },
    { label: 'Compare', icon: '⚖️', say: 'You hover over the new item and compare its numbers and affixes with what you are wearing. Is this an upgrade for your build?' },
    { label: 'Equip', icon: '🛡️', say: 'You equip the upgrade, or salvage the item for crafting materials. Either way, you are a little further along.' },
    { label: 'Get stronger', icon: '💪', say: 'Your damage and defence go up. Enemies that were a threat now melt.' },
    { label: 'Harder content', icon: '🔥', say: 'So you push into a harder area or difficulty, where the enemies are tougher and the loot is better, and the loop begins again.' },
  ]"
/>

A second, slower loop wraps around it: the **endgame and season loop**.

<CoreLoop
  title="The looter meta loop: seasons and builds"
  center="Season"
  :steps="[
    { label: 'New season', icon: '🌱', say: 'A new season or league starts. Everyone begins again at level one, often with a new rule or mechanic to explore.' },
    { label: 'Pick a build', icon: '🧠', say: 'You choose a build to try, perhaps one you read about or one you invent.' },
    { label: 'Level & farm', icon: '📈', say: 'You race through levelling and start farming the endgame for key items.' },
    { label: 'Optimize', icon: '🔧', say: 'You chase perfect rolls and fine-tune your skills until the build feels complete.' },
    { label: 'Plateau', icon: '🏆', say: 'Upgrades become rare and you have done what you set out to do. You rest until the next season arrives with something new.' },
  ]"
/>

## Genre DNA

<GenreRadar title="Action RPG vs its neighbours" :genres="[
  { name: 'Action RPG / looter', values: [4, 3, 2, 3, 5, 2] },
  { name: 'Looter-shooter', values: [5, 3, 2, 3, 5, 3] },
  { name: 'Roguelike', values: [3, 4, 1, 3, 4, 0] },
  { name: 'Western RPG', values: [2, 4, 5, 5, 5, 1] },
]" />

The action RPG keeps the RPG's maxed-out **progression** but swaps much of the story for
**reflexes**. Looter-shooters push reflexes and social play higher with aiming and group activities.
Roguelikes, the genre's ancestor, share random generation and itemization but reset progress each
run. Next to the western RPG, the trade is clear: less story and choice, more combat and loot.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Diablo | 1996 | Real-time, click-to-attack roguelike ideas with random loot |
| Diablo II | 2000 | Rarity tiers, set items, skill trees, online ladder (runewords came with its expansion) |
| Borderlands | 2009 | The Diablo loop fused with first-person shooting |
| Path of Exile | 2013 | Free-to-play ARPG with a vast passive tree and seasonal leagues |
| Destiny | 2014 | Looter-shooter in a persistent online world with raids |
| Diablo III (auction house removal) | 2014 | A cautionary tale about economies undermining loot |

## Common misconceptions

::: warning "Looters are mindless clicking"
The moment-to-moment combat can be simple, but the real depth is often in **build-crafting**:
combining skills, passives and affixes into synergies. Players spend hours planning builds outside
the game.
:::

::: warning "More loot is always better"
Flooding the screen with drops makes each one meaningless. Designers balance drop rates so that
rare items stay exciting, and filters or auto-salvage keep the noise manageable.
:::

::: warning "Randomness is unfair"
Randomness creates surprise and replayability. It becomes unfair when the player has no way to
influence it, which is why games add crafting, targeted farming and pity systems.
:::

## Quiz

<Quiz :questions="[
  { q: 'Why do randomly rolled affixes keep players evaluating every drop?', options: ['They make items heavier', 'They create huge numbers of combinations, so any item might be the perfect upgrade', 'They remove the need for stats', 'They reduce the number of items'], answer: 1, explain: 'Random modifiers mean the same base item can be junk or treasure, so every drop holds a possibility.' },
  { q: 'Players report that drops feel exciting at first but meaningless later. Which change helps most?', options: ['Drop more items', 'Reduce the drop rate of high tiers and add loot filters or smart loot so meaningful drops stand out', 'Remove rarity colours', 'Make all items identical'], answer: 1, explain: 'Scarcity keeps rare drops special, and filters and smart loot reduce noise so attention goes to the items that matter.' },
  { q: 'What is the loot treadmill?', options: ['A fitness minigame', 'The cycle where upgrades let you take on harder content that drops further upgrades', 'A type of dungeon', 'A trading system'], answer: 1, explain: 'It is the engine of the endgame. It feels good when progress is felt, and exhausting when new content makes old gear obsolete too quickly.' },
  { q: 'Why did removing the real-money auction house from Diablo III matter for design?', options: ['It saved server costs', 'Buying gear had undermined the joy of finding it, so removing it restored the loot loop', 'It added PvP', 'It made the game offline'], answer: 1, explain: 'If the best way to get gear is shopping, killing monsters stops being rewarding. Economy design can make or break a loot game.' },
  { q: 'What do seasons or leagues add to a looter?', options: ['A story ending', 'Periodic fresh starts with new rules, renewing the reason to level and farm', 'Turn-based combat', 'Fewer items'], answer: 1, explain: 'Seasons reset progress on a level playing field and introduce new mechanics, restarting the loop for players who had plateaued.' },
]" />

## Key takeaways

- Action RPGs put RPG **progression** under **real-time combat**; the Diablo-style branch and
  **looter-shooters** are built around **random loot**.
- Loot is assembled from **base items, rarity tiers, affixes, item levels, uniques and sets**, with
  colour coding to signal value at a glance.
- The **loot treadmill** and **endgame** (difficulty tiers, builds, seasons, raids) keep the loop
  going after the story ends.
- Random drops are a **variable reward schedule**: powerful, and worth handling responsibly with
  pity systems, smart loot and fair economies.
- Depth often lives in **build-crafting**, not in moment-to-moment clicking.
