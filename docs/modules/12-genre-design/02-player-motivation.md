# Player motivation & audiences

> After this lesson you can use four well-known models of player motivation, explain their strengths
> and limits, match genres to the motivations they serve, and treat accessibility as a way of
> deciding who your game is for.

## Why it matters

Two friends play the same open-world RPG. One has cleared every map marker and optimized a build
to the decimal point. The other has done three main quests and spent forty hours decorating a house
and chatting to villagers. Both say they love the game. Both are right — they are just playing it for
**different reasons**.

Genres are, in part, packages of motivation. A competitive shooter promises the thrill of beating
other people. A visual novel promises story. A city builder promises the pleasure of designing a
system and watching it work. When you understand *why* people play, you can see why some genres feel
irresistible to one friend and boring to another — and you can design for a specific audience instead
of an imaginary average player.

## Bartle's player types (1996)

Richard Bartle, co-creator of the early text-based multiplayer game *MUD*, published a short paper in
1996 describing four kinds of players he observed in multi-user dungeons:

| Type | Enjoys | In genre terms |
| --- | --- | --- |
| **Achievers** | Points, levels, completion, status | Progression-heavy RPGs, completionist games |
| **Explorers** | Discovering the world and how it works | Open worlds, metroidvanias, sandboxes |
| **Socializers** | Interacting with other players | MMOs, social VR, party games |
| **Killers** | Imposing themselves on others, usually through competition | PvP, competitive shooters, MOBAs |

Bartle's types are memorable and still useful as a quick checklist. But they have **limits**:

- They were based on observations of **one kind of game** (text-based multiplayer worlds), not on
  surveys across all genres.
- Real players mix motivations, and their motivations shift with mood and over time.
- Single-player motivations like story and creativity are barely represented.

Use Bartle as a first sketch, not a diagnosis.

## Self-Determination Theory: three basic needs

**Self-Determination Theory (SDT)**, developed by psychologists Edward Deci and Richard Ryan, proposes
that people are intrinsically motivated when three needs are met. Researchers have applied it to games
with useful results:

| Need | What it feels like | How games meet it |
| --- | --- | --- |
| **Competence** | "I am getting better; I can do this" | Clear feedback, fair challenge, visible improvement |
| **Autonomy** | "I chose this; it is my way" | Meaningful choices, builds, open paths, self-set goals |
| **Relatedness** | "I matter to others; I am connected" | Co-op, guilds, characters who react to you, community |

SDT is powerful because it applies to **every genre**. A platformer serves competence through mastery
of a jump. A sandbox serves autonomy through freedom. A co-op game serves relatedness through shared
success. A narrative game can serve relatedness through characters you care about, even with no other
humans involved.

::: tip 🎮 Player's lens
Think of a game you quit. Which need stopped being met? Often it is competence (stuck, or bored
because nothing is improving) or autonomy (you felt railroaded or pushed around by systems). The
complaint "it feels like a chore" is very often an autonomy problem.
:::

## The Quantic Foundry motivation model

The research company **Quantic Foundry**, co-founded by Nick Yee, built a motivation model from
survey responses by hundreds of thousands of gamers. It identifies **twelve motivations grouped into
six pairs**:

| Group | Motivations | Genres that serve it strongly |
| --- | --- | --- |
| **Action** | Destruction, Excitement | Shooters, action games, arcade racing |
| **Social** | Competition, Community | MOBAs, competitive shooters, MMOs, party games |
| **Mastery** | Challenge, Strategy | Soulslikes, fighting games, 4X, tactics |
| **Achievement** | Completion, Power | RPGs, looters, idle games, collectathons |
| **Immersion** | Fantasy, Story | RPGs, visual novels, narrative adventures |
| **Creativity** | Design, Discovery | Sandboxes, builders, open worlds |

Because it comes from large surveys across genres, this model is better suited than Bartle's to
modern single-player and multiplayer games alike. Its key lesson for designers is that **motivations
cluster**: people who enjoy strategy often enjoy challenge too, while people who enjoy excitement often
like destruction. A genre is effectively a bundle of motivations, and a hybrid is a new bundle.

## Flow and difficulty

Psychologist Mihaly Csikszentmihalyi described **flow**: a state of deep focus that appears when a
challenge matches your skill. Too hard and you feel anxious; too easy and you feel bored. Games are
unusually good at producing flow because they can adjust challenge as you improve.

Genres manage the flow channel differently:

| Technique | How it keeps you in flow | Genres that use it |
| --- | --- | --- |
| **Hand-tuned difficulty curve** | Each level slightly harder than the last | Platformers, puzzle games |
| **Player-chosen difficulty** | You set the level of challenge | Most action and RPG games |
| **Dynamic difficulty** | The game quietly adjusts to your performance | Some shooters, racing games with rubber-banding |
| **Skill-based matchmaking** | Opponents of your level | Competitive multiplayer |
| **Progression as a safety valve** | Grinding or upgrades lower the challenge if you are stuck | RPGs, roguelites |

::: info 🛠️ Designer's note
Notice that progression systems are partly **difficulty tools**. In a roguelite, permanent upgrades
let struggling players eventually succeed without a difficulty menu. In a soulslike, levelling up does
the same thing quietly. Motivation (achievement) and flow (challenge) are tuned together.
:::

## Matching genres to motivations

Putting the models together gives you a practical tool. Ask: **which motivations does my genre promise,
and which does my target audience have?**

| If your audience mostly wants... | Consider genres like... | Watch out for... |
| --- | --- | --- |
| Competence + challenge | Soulslike, fighting, precision platformer | Barriers that stop people before they improve |
| Autonomy + creativity | Sandbox, city builder, automation | Lack of direction for players who want goals |
| Relatedness + community | Co-op survival, MMO, social VR | Toxicity, dependence on a healthy player base |
| Immersion + story | Visual novel, narrative adventure, RPG | Gameplay that interrupts the story |
| Achievement + completion | Looter, idle, collectathon | Grind that turns into obligation |

## Accessibility as audience design

**Accessibility** — options that let disabled players and others with different needs play — is not
an add-on at the end. It is a decision about **who your audience is**. Remappable controls, subtitles
and caption options, colourblind-friendly design, adjustable game speed, and assist modes (like
Celeste's, described in [Platformers](/modules/01-action/01-platformers)) widen who can reach
competence and enjoy autonomy.

Accessibility also reshapes genres: hold-to-press toggles, aim assist, story modes and fully
skippable puzzles have become common conventions because they let more people engage with a genre's
core promise.

## ▶ Core loop

<CoreLoop
  title="The motivation loop"
  center="Why we play"
  :steps="[
    { label: 'Motivation', icon: '💭', say: 'A player brings a want into the evening: to feel skilful, to relax, to see what happens next, to spend time with friends.' },
    { label: 'Genre choice', icon: '🎯', say: 'They pick a game whose genre promises that feeling, because genres are bundles of motivation.' },
    { label: 'Engagement', icon: '🎮', say: 'The core loop delivers on the promise moment to moment, keeping challenge and skill in balance.' },
    { label: 'Mastery or meaning', icon: '🏆', say: 'Over time the player gains competence, makes choices that feel their own, or feels connected to people and characters.' },
    { label: 'New motivation', icon: '🌱', say: 'Satisfied needs change what the player wants next: a harder challenge, a new story, a different genre. The loop starts again.' },
  ]"
/>

The final step explains genre journeys: many players move from one genre to its neighbour as their
motivations evolve — from a story-led action game to a soulslike, from a farming sim to an automation
game.

## Genre DNA

<GenreRadar title="Four genres, four motivation bundles" :genres="[
  { name: 'Soulslike (mastery)', values: [5, 3, 2, 4, 3, 2] },
  { name: 'Visual novel (story)', values: [0, 1, 5, 1, 1, 0] },
  { name: 'Sandbox (creativity)', values: [2, 3, 0, 5, 3, 3] },
  { name: 'Party (social)', values: [2, 2, 1, 0, 0, 5] },
]" />

The six radar axes are not motivations themselves, but they map onto them closely. **Reflexes and
Strategy** serve mastery, **Story** serves immersion, **Exploration** serves discovery, **Progression**
serves achievement, and **Social** serves competition and community. Reading a radar this way tells you
which audiences a genre is built for.

## Landmark ideas

| Idea | Year | Why it matters |
| --- | --- | --- |
| Flow (Csikszentmihalyi) | 1970s onward | Explained why matched challenge feels absorbing |
| Self-Determination Theory (Deci & Ryan) | 1980s onward | Competence, autonomy and relatedness as universal needs |
| Bartle's player types | 1996 | First widely used vocabulary for player differences |
| Quantic Foundry motivation model | 2010s | Survey-based model of twelve motivations across genres |
| Celeste's Assist Mode | 2018 | Showed accessibility options as part of a game's design identity |

## Common misconceptions

::: warning "Every player is one fixed type"
Motivation shifts with mood, life stage, company and the specific game. The same person can want a
relaxing farm on Monday and ranked matches on Friday. Use types to describe motivations, not people.
:::

::: warning "Design for everyone"
A game that tries to satisfy every motivation equally usually satisfies none strongly. Choose a core
audience and serve their motivations deeply; let secondary motivations play supporting roles.
:::

::: warning "Accessibility makes games easier and less meaningful"
Accessibility removes barriers that have nothing to do with the intended challenge, and optional
assists let players choose their own path to competence. The intended experience remains for those
who want it.
:::

## Quiz

<Quiz :questions="[
  { q: 'A player says a game feels like a chore because it keeps telling them exactly what to do next. Which SDT need is most likely unmet?', options: ['Competence', 'Autonomy', 'Relatedness', 'None; it is a technical problem'], answer: 1, explain: 'Feeling pushed around by the game is a classic autonomy problem. Meaningful choice and self-set goals help restore it.' },
  { q: 'What is the main limitation of the Bartle player types?', options: ['They are too mathematical', 'They came from observing one kind of multiplayer game and do not capture motivations like story or creativity well', 'They only apply to mobile games', 'They were invented after 2020'], answer: 1, explain: 'Bartle described players in text-based multiplayer worlds. Useful as a sketch, but limited for single-player and story-driven genres.' },
  { q: 'In a roguelite, permanent upgrades let struggling players eventually win. Which idea does this best illustrate?', options: ['Loop conflict', 'Progression used as a difficulty tool to keep players in the flow channel', 'Skill-based matchmaking', 'Socializer motivation'], answer: 1, explain: 'Upgrades lower the effective challenge for players who keep trying, keeping challenge and skill closer together without a difficulty menu.' },
  { q: 'Your audience mostly wants autonomy and creativity. Which genre direction fits best, and what should you watch for?', options: ['A precision platformer; watch for low challenge', 'A sandbox or builder; watch for players who need some goals or direction', 'A visual novel; watch for too many choices', 'A competitive shooter; watch for long matches'], answer: 1, explain: 'Sandboxes and builders serve design and discovery motivations. Their typical risk is a blank-canvas feeling for players who want guidance.' },
  { q: 'Why is accessibility described as audience design?', options: ['It is required only by law', 'Choosing which barriers to remove decides who can reach the core experience of the game', 'It only affects marketing', 'It replaces difficulty settings'], answer: 1, explain: 'Every accessibility decision widens or narrows who can play. That is a decision about who the game is for.' },
]" />

## Key takeaways

- **Bartle's types** (1996) — achievers, explorers, socializers, killers — are a useful sketch with clear
  limits.
- **Self-Determination Theory**: games motivate when they meet **competence, autonomy and relatedness**.
- The **Quantic Foundry** model groups twelve motivations into six pairs; genres are **bundles of
  motivation**.
- **Flow** comes from matching challenge to skill; genres use curves, options, matchmaking and
  progression to stay in the channel.
- **Accessibility** is audience design: it decides who can reach a genre's core promise.
