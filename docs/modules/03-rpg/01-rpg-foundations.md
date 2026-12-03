# RPG foundations & western RPGs

> After this lesson you can explain what actually makes a game an "RPG" (and why the label is
> stretched so thin), trace the genre from tabletop dice to modern computer RPGs, and name the
> design levers behind choice, consequence and character growth.

## Why it matters

You have been playing for an hour, and the ogre in the cave has been too strong every time. You
give up, wander off, help a farmer, clear a few wolves, and come back. Same ogre. This time you win
easily. Nothing about your hands changed. **Your character did.**

That is the heart of the role-playing game: the character's abilities, not just the player's
skill, decide what is possible — and you decide what kind of character that is. Add a world that
reacts to your choices, and you get the feeling RPG fans chase: *this is my story, and it would not
have gone this way for anyone else.*

RPGs matter far beyond their own shelf. Experience points, levels, skill trees, loot and dialogue
choices have spread into shooters, sports games, puzzle games and even productivity apps. Learning
how RPGs work is learning the most borrowed toolkit in game design.

## Defining traits

What does "RPG" mean? There is no single agreed definition, but most definitions combine three
ingredients:

1. **Stats** — numbers describe the character (strength, health, intelligence), and those numbers,
   not only your reflexes, decide outcomes.
2. **Progression** — the character grows over time: experience points (XP), levels, new skills,
   better gear.
3. **Role** — you shape *who* the character is: their build, their choices, their relationships.

| Must have | Often has | Rarely has |
| --- | --- | --- |
| Character stats that affect outcomes | Quests and a large world | A fixed character with no growth |
| Long-term progression (XP, levels, skills or gear) | A party of companions | Pure reflex challenge with no numbers |
| Player choices about how the character develops | Dialogue trees and choice & consequence | Short, self-contained sessions |
| | Inventory and equipment | Score-attack goals |

Many modern games borrow one ingredient (a skill tree, say) without being RPGs. A game becomes an RPG
when **character growth and choice are central**, not decorative.

## From tabletop to screen

**Tabletop roots.** *Dungeons & Dragons* (Gary Gygax and Dave Arneson, published by TSR in 1974)
grew out of miniature wargaming. Each player controlled a single character with numeric attributes,
a referee (the Dungeon Master) ran the world, and dice resolved uncertain actions. Classes, levels,
hit points and experience all come from here.

**Early computer RPGs.** University mainframe games, especially on the PLATO system in the
mid-1970s, adapted D&D almost immediately. Commercial home-computer RPGs followed: *Ultima* (Richard
Garriott, 1981) offered an overhead world to roam, and *Wizardry* (Sir-Tech, 1981) offered a
first-person dungeon crawl with a party. Both were huge influences, including — as you will see in
[JRPGs & turn-based combat](/modules/03-rpg/02-jrpgs) — on Japanese designers. *Ultima IV* (1985)
went further by measuring the player's *virtues* rather than just strength, an early move toward
moral choice.

**The CRPG golden age and beyond.** "CRPG" (computer RPG) is often used for the party-based,
choice-heavy western tradition.

- **Fallout** (Interplay, 1997) — a post-apocalyptic world where quests could be solved with
  combat, persuasion, stealth or science, and where the world remembered what you did.
- **Baldur's Gate** (BioWare, 1998) — brought D&D rules, a party of talkative companions and
  real-time-with-pause combat to a wide audience.
- **The Elder Scrolls** (Bethesda; *Arena* 1994, *Morrowind* 2002, *Oblivion* 2006, *Skyrim* 2011)
  — vast first-person open worlds where you can go almost anywhere and become almost anything.
- **Mass Effect** (BioWare, 2007) — cinematic conversations with a dialogue wheel, and choices
  imported across a trilogy.
- **Disco Elysium** (ZA/UM, 2019) — no traditional combat; your skills are voices in the detective's
  head, and dice-based skill checks drive the story.
- **Baldur's Gate 3** (Larian Studios, 2023) — a turn-based, D&D 5th-edition RPG whose enormous
  reactivity and critical and commercial success reignited interest in big CRPGs.

**Immersive sims.** A close cousin worth knowing: *Ultima Underworld* (1992), *System Shock* (1994)
and *Deus Ex* (2000) combined RPG stats with first-person simulation, letting players solve problems
in many ways using systems that interact. *Dishonored* (2012) and *Prey* (2017) carry the tradition.

## Choice & consequence

The western RPG's signature promise is **reactivity**: the world responds to who you are and what
you did.

| Lever | What it does | Example of the feeling |
| --- | --- | --- |
| **Dialogue trees** | Branching conversations with options | "I can talk my way out of this" |
| **Skill checks** | Options gated or decided by stats, sometimes with visible dice rolls | "My high Charisma opened a door" |
| **Multiple solutions** | Quests solvable through combat, stealth, persuasion or trickery | "I did it *my* way" |
| **Reputation & factions** | Groups remember and react | "The town guards hate me now" |
| **Companions** | Party members with opinions, approval and personal quests | "She left because of what I did" |
| **Open world** | Freedom to choose where to go and in what order | "I wonder what is over that hill" |

::: tip 🎮 Player's lens
Think of a time an RPG let you skip a boss fight by talking. It felt great because your *build*
(investing in speech) paid off in a way a pure action game could not offer. That is role-playing in
the mechanical sense: your choices about the character become choices about the world.
:::

::: info 🛠️ Designer's note
Reactivity is expensive: every alternative path is content most players never see. Designers manage
the cost with the same tricks narrative games use — branch and bottleneck structures and state
flags (see [Interactive fiction & visual novels](/modules/02-adventure-narrative/02-interactive-fiction-vn))
— and by making *small* acknowledgements (a changed line, a nod from a guard) that feel big.
:::

## Character growth levers

Every RPG designer tunes the same handful of numbers:

- **XP curve** — how much experience each level needs. A steepening curve slows levelling down so
  early levels come fast and later ones feel earned.
- **Stat scaling** — how much power each level or point adds. Too much and the game becomes trivial;
  too little and levelling feels pointless.
- **Builds** — combinations of class, skills and gear. Good systems offer several **viable** builds,
  not one correct answer and many traps.
- **Power fantasy vs challenge** — RPGs let you become overwhelmingly strong. Some games scale
  enemies to your level to keep challenge; others let you outgrow areas so you feel your progress.
  Both are valid; both have costs.

## ▶ Core loop

<CoreLoop
  title="The RPG loop: quest, grow, take on harder quests"
  center="RPG"
  :steps="[
    { label: 'Take a quest', icon: '📜', say: 'Someone needs help, or something looks interesting. A quest gives you a goal and a reason to go somewhere new.' },
    { label: 'Explore', icon: '🗺️', say: 'You travel through the world, finding places, people and secrets along the way.' },
    { label: 'Fight or talk', icon: '⚔️', say: 'You face the obstacle with whatever your character is good at: a sword, a spell, a lie, a lockpick.' },
    { label: 'XP & loot', icon: '💰', say: 'Success pays out in experience points, gold and items. Even failure often teaches you what your character lacks.' },
    { label: 'Level up', icon: '⬆️', say: 'You spend points on new skills and equip better gear. This is where you decide who your character is becoming.' },
    { label: 'Harder quest', icon: '🏔️', say: 'Your stronger character can now take on challenges that were impossible before, and a new quest begins.' },
  ]"
/>

The loop's engine is the gap between steps five and six: the moment you realize the ogre that beat
you is now beatable. Growth is only satisfying if you can **feel** it against something that used
to be hard.

## Genre DNA

<GenreRadar title="Western RPG vs its neighbours" :genres="[
  { name: 'Western RPG', values: [2, 4, 5, 5, 5, 1] },
  { name: 'JRPG', values: [1, 4, 5, 3, 5, 0] },
  { name: 'Immersive sim', values: [3, 4, 4, 4, 3, 0] },
  { name: 'Action-adventure', values: [4, 2, 4, 4, 3, 1] },
]" />

The western RPG is one of the broadest shapes on the whole course: high **story**, **exploration**
and **progression**, solid **strategy**, and modest reflexes. JRPGs share the story and progression
but usually offer a more guided world. Immersive sims trade some progression for systemic freedom
and a bit more reflex. [Action-adventures](/modules/01-action/04-action-adventure) look similar on
the surface but put your hands, not your character's numbers, in charge.

## Landmark games

| Game | Year | Why it matters |
| --- | --- | --- |
| Dungeons & Dragons (tabletop) | 1974 | Stats, classes, levels and XP: the genre's foundations |
| Ultima / Wizardry | 1981 | Overworld exploration and party dungeon crawling on home computers |
| Fallout | 1997 | Multiple solutions and a world that remembers |
| Baldur's Gate | 1998 | Party RPG with D&D rules and companion banter |
| The Elder Scrolls III: Morrowind | 2002 | A vast, strange open world to inhabit |
| Mass Effect | 2007 | Cinematic dialogue wheel and choices carried across games |
| Disco Elysium | 2019 | Skills as voices; an RPG built almost entirely on dialogue and skill checks |
| Baldur's Gate 3 | 2023 | Massive reactivity in a turn-based CRPG; a mainstream hit |

## Common misconceptions

::: warning "RPG means fantasy with swords"
Fallout is post-apocalyptic, Mass Effect is science fiction, Disco Elysium is a detective story.
RPGs are defined by stats, progression and role, not by elves.
:::

::: warning "Any game with XP is an RPG"
Shooters, sports and racing games borrow XP and unlocks. That is **RPG mechanics**, not an RPG.
The test is whether character growth and choice are central to the experience.
:::

::: warning "More choices always mean a better RPG"
Choices that are never acknowledged feel hollow, and too many trivial ones dilute the important
ones. Fewer, well-acknowledged decisions often feel more meaningful.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which combination best captures what most definitions mean by RPG?', options: ['Fantasy setting, swords, dragons', 'Stats that affect outcomes, long-term progression, and player choice about the character', 'A large open world', 'Turn-based combat'], answer: 1, explain: 'Setting and combat style vary widely. Stats, progression and role are the common core.' },
  { q: 'A player beats a quest by persuading the villain instead of fighting. Which RPG lever made that possible?', options: ['Random encounters', 'Skill checks and multiple solutions', 'Input buffering', 'A steeper XP curve'], answer: 1, explain: 'Gating dialogue options on stats rewards builds that invest in non-combat skills, which is classic western RPG reactivity.' },
  { q: 'Playtesters say levelling up feels pointless. Which change would most directly help?', options: ['Scale every enemy exactly to the player level', 'Let players revisit earlier challenges they can now beat easily, so growth is felt', 'Remove the skill tree', 'Double the XP needed per level'], answer: 1, explain: 'Growth only feels real against something that used to be hard. Full level scaling can erase that feeling.' },
  { q: 'Why is reactivity expensive for RPG developers?', options: ['It needs better graphics', 'Every alternative path is content that many players will never see', 'It requires online servers', 'It makes games shorter'], answer: 1, explain: 'Writing and testing many branches costs time. Designers use bottlenecks, flags and small acknowledgements to manage it.' },
  { q: 'A shooter adds XP, levels and weapon unlocks. Is it now an RPG?', options: ['Yes, XP makes any game an RPG', 'Not necessarily: it uses RPG mechanics, but character growth and choice may not be central', 'Only if it has a fantasy setting', 'Only if it is turn-based'], answer: 1, explain: 'Borrowing RPG systems is common. Genre depends on what is central to the experience.' },
]" />

## Key takeaways

- An RPG combines **stats** that affect outcomes, **progression** over time, and **role**: player
  choice about who the character is.
- The genre descends from **Dungeons & Dragons (1974)** via mainframe games, **Ultima** and
  **Wizardry (1981)**, to CRPGs like **Fallout**, **Baldur's Gate** and their modern heirs.
- Western RPGs emphasize **choice & consequence**: dialogue trees, skill checks, multiple solutions,
  factions and companions.
- Growth is tuned through **XP curves, stat scaling, builds** and the balance between **power
  fantasy and challenge**.
- **RPG mechanics** appear everywhere; an **RPG** is a game where growth and choice are the point.
