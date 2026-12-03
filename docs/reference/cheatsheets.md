# Genre cheat sheets

One compact card per genre: the core verb, the core loop in one line, its Genre DNA, three landmark
games, the single most important design lever, and where to learn more. Use these as a quick
refresher, a starting point for Play Lab ratings, or a menu when choosing a capstone host genre.

**How to read the DNA line:** six scores from 0 to 5 in a fixed order:
**Reflexes · Strategy · Story · Exploration · Progression · Social**. Values follow the course's
reference table; genres without a reference value are estimates and are marked *(est.)*. See
[What is a genre, really?](/start/what-is-a-genre) for what each axis means.

<GenreRadar title="Sample: four cards side by side" :genres="[
  { name: 'Roguelike', values: [3, 4, 1, 3, 4, 0] },
  { name: 'Survival-crafting', values: [3, 3, 1, 5, 4, 3] },
  { name: 'Visual novel', values: [0, 1, 5, 1, 1, 0] },
  { name: 'Battle royale', values: [5, 3, 0, 3, 2, 5] },
]" />

## Action

### Platformer
- **Core verb:** jump
- **Loop:** read the room → jump → land or fall → retry instantly → master and advance
- **DNA:** 5 · 1 · 1 · 2 · 2 · 1
- **Landmarks:** Super Mario Bros. (1985), Super Mario 64 (1996), Celeste (2018)
- **Key lever:** the jump arc and invisible forgiveness (coyote time, input buffering)
- **Lesson:** [Platformers](/modules/01-action/01-platformers)

### FPS (campaign)
- **Core verb:** aim
- **Loop:** spot → aim → fire → feedback → reposition
- **DNA:** 5 · 2 · 3 · 2 · 2 · 1
- **Landmarks:** Wolfenstein 3D (1992), Doom (1993), Half-Life (1998)
- **Key lever:** weapon feel (recoil, sound, hit feedback) and encounter pacing
- **Lesson:** [Shooters](/modules/01-action/02-shooters)

### Competitive FPS
- **Core verb:** aim, under pressure from people
- **Loop:** spawn → take position → win or lose the duel → regroup → round or match ends
- **DNA:** 5 · 3 · 0 · 1 · 3 · 5
- **Landmarks:** Quake (1996), Counter-Strike (1999, as a Half-Life mod), Call of Duty 4: Modern Warfare (2007)
- **Key lever:** time-to-kill (TTK) and map design
- **Lesson:** [Shooters](/modules/01-action/02-shooters), [Hero & arena shooters](/modules/10-multiplayer/03-hero-arena-shooters)

### Shoot 'em up (shmup)
- **Core verb:** dodge and shoot
- **Loop:** weave through patterns → shoot → power up → survive the boss → next stage
- **DNA:** 5 · 1 · 1 · 1 · 2 · 1 *(est.)*
- **Landmarks:** Space Invaders (1978), Gradius (1985), DoDonPachi (1997)
- **Key lever:** bullet patterns and a small, readable hitbox
- **Lesson:** [Shooters](/modules/01-action/02-shooters)

### Fighting game
- **Core verb:** read the opponent
- **Loop:** read → space → commit → punish or be punished → adapt
- **DNA:** 5 · 4 · 1 · 0 · 1 · 4
- **Landmarks:** Street Fighter II (1991), Tekken (1994), Super Smash Bros. (1999)
- **Key lever:** frame data (startup, active, recovery) and netcode
- **Lesson:** [Fighting games & beat 'em ups](/modules/01-action/03-fighting-brawlers)

### Beat 'em up
- **Core verb:** punch through crowds
- **Loop:** walk right → crowd arrives → crowd control → clear → boss
- **DNA:** 4 · 1 · 1 · 1 · 1 · 3 *(est.)*
- **Landmarks:** Double Dragon (1987), Final Fight (1989), Streets of Rage 4 (2020)
- **Key lever:** enemy variety and crowd control moves; couch co-op
- **Lesson:** [Fighting games & beat 'em ups](/modules/01-action/03-fighting-brawlers)

### Character action / hack-and-slash
- **Core verb:** combo
- **Loop:** engage a group → chain attacks and dodges → style rank → upgrade moves → harder fight
- **DNA:** 5 · 2 · 2 · 1 · 2 · 0 *(est.)*
- **Landmarks:** Devil May Cry (2001), God of War (2005), Bayonetta (2009)
- **Key lever:** animation canceling and dodge timing
- **Lesson:** [Action-adventure](/modules/01-action/04-action-adventure)

### Action-adventure
- **Core verb:** explore and fight
- **Loop:** explore → encounter → fight, sneak or solve → key item → new area
- **DNA:** 4 · 2 · 4 · 4 · 3 · 1
- **Landmarks:** The Legend of Zelda (1986), Ocarina of Time (1998), Breath of the Wild (2017)
- **Key lever:** gating the world with items and abilities
- **Lesson:** [Action-adventure](/modules/01-action/04-action-adventure)

### Stealth
- **Core verb:** sneak
- **Loop:** observe patrols → plan a route → move unseen → get spotted or slip past → next area
- **DNA:** 3 · 3 · 3 · 3 · 2 · 0 *(est.)*
- **Landmarks:** Metal Gear (1987), Thief: The Dark Project (1998), Hitman: Codename 47 (2000)
- **Key lever:** readable AI alert states and detection meters
- **Lesson:** [Action-adventure](/modules/01-action/04-action-adventure)

## Adventure & Narrative

### Point-and-click adventure
- **Core verb:** combine
- **Loop:** look → talk → collect → combine → unlock
- **DNA:** 0 · 3 · 5 · 3 · 1 · 0
- **Landmarks:** Maniac Mansion (1987), The Secret of Monkey Island (1990), Grim Fandango (1998)
- **Key lever:** fair puzzle logic (avoiding "moon logic") and no dead ends
- **Lesson:** [Point-and-click](/modules/02-adventure-narrative/01-point-and-click)

### Interactive fiction
- **Core verb:** read and type or choose
- **Loop:** read → choose → consequence → state change → new passage
- **DNA:** 0 · 2 · 5 · 2 · 1 · 0 *(est.)*
- **Landmarks:** Colossal Cave Adventure (1976), Zork (1980 home release), 80 Days (2014)
- **Key lever:** tracking state (flags and variables) so choices echo later
- **Lesson:** [IF & visual novels](/modules/02-adventure-narrative/02-interactive-fiction-vn)

### Visual novel
- **Core verb:** read
- **Loop:** read → choose → route shifts → new scene → ending, then replay a new route
- **DNA:** 0 · 1 · 5 · 1 · 1 · 0
- **Landmarks:** Phoenix Wright: Ace Attorney (2001), Steins;Gate (2009), Doki Doki Literature Club (2017)
- **Key lever:** route structure and pacing of choices
- **Lesson:** [IF & visual novels](/modules/02-adventure-narrative/02-interactive-fiction-vn)

### Walking sim / narrative exploration
- **Core verb:** notice
- **Loop:** explore → notice → piece together → new question → explore
- **DNA:** 0 · 0 · 5 · 4 · 0 · 0
- **Landmarks:** Dear Esther (2012), Gone Home (2013), What Remains of Edith Finch (2017)
- **Key lever:** environmental storytelling
- **Lesson:** [Narrative exploration](/modules/02-adventure-narrative/03-narrative-exploration)

### Investigative / deduction game
- **Core verb:** deduce
- **Loop:** gather clues → form a theory → test it → confirm or revise → new mystery
- **DNA:** 0 · 3 · 4 · 4 · 1 · 0 *(est.)*
- **Landmarks:** Her Story (2015), Return of the Obra Dinn (2018), Outer Wilds (2019)
- **Key lever:** knowledge as the only progression
- **Lesson:** [Narrative exploration](/modules/02-adventure-narrative/03-narrative-exploration)

## Role-Playing Games

### Western RPG / CRPG
- **Core verb:** choose
- **Loop:** quest → explore → fight or talk → XP and loot → level up → harder quest
- **DNA:** 2 · 4 · 5 · 5 · 5 · 1
- **Landmarks:** Ultima (1981), Baldur's Gate (1998), Baldur's Gate 3 (2023)
- **Key lever:** choice and consequence, skill checks
- **Lesson:** [RPG foundations & WRPGs](/modules/03-rpg/01-rpg-foundations)

### JRPG
- **Core verb:** battle (turn-based)
- **Loop:** explore → encounter → battle → XP and gold → equip → story beat
- **DNA:** 1 · 4 · 5 · 3 · 5 · 0
- **Landmarks:** Dragon Quest (1986), Final Fantasy VII (1997), Persona 5 (2016)
- **Key lever:** battle system and party roles
- **Lesson:** [JRPGs](/modules/03-rpg/02-jrpgs)

### Action RPG / looter
- **Core verb:** loot
- **Loop:** kill → loot → compare → equip → stronger → harder content
- **DNA:** 4 · 3 · 2 · 3 · 5 · 2
- **Landmarks:** Diablo (1996), Borderlands (2009), Path of Exile (2013)
- **Key lever:** loot rarity tables and affixes
- **Lesson:** [Action RPGs & looters](/modules/03-rpg/03-action-rpgs-looters)

### MMORPG
- **Core verb:** group up
- **Loop:** log in → quests and dailies → group content → gear and reputation → social status
- **DNA:** 3 · 3 · 3 · 4 · 5 · 5
- **Landmarks:** Ultima Online (1997), EverQuest (1999), World of Warcraft (2004)
- **Key lever:** the holy trinity of roles (tank, healer, DPS) and persistent progress
- **Lesson:** [MMORPGs](/modules/03-rpg/04-mmorpgs)

## Strategy

### Real-time strategy
- **Core verb:** command
- **Loop:** gather → build → train → scout and attack → expand
- **DNA:** 4 · 5 · 1 · 2 · 2 · 4
- **Landmarks:** Dune II (1992), StarCraft (1998), Age of Empires II (1999)
- **Key lever:** economy versus army tempo; fog of war
- **Lesson:** [RTS](/modules/04-strategy/01-rts)

### 4X
- **Core verb:** expand
- **Loop:** explore → expand → exploit → research → compete → next turn
- **DNA:** 0 · 5 · 2 · 4 · 3 · 2
- **Landmarks:** Civilization (1991), Master of Orion (1993), Stellaris (2016)
- **Key lever:** "one more turn" pacing and late-game snowball control
- **Lesson:** [4X & grand strategy](/modules/04-strategy/02-4x-grand-strategy)

### Grand strategy
- **Core verb:** rule
- **Loop:** assess the realm → set policy and diplomacy → events unfold → react → time advances
- **DNA:** 0 · 5 · 3 · 3 · 3 · 2 *(est.)*
- **Landmarks:** Europa Universalis (2000), Crusader Kings II (2012), Hearts of Iron IV (2016)
- **Key lever:** interlocking systems that produce emergent stories
- **Lesson:** [4X & grand strategy](/modules/04-strategy/02-4x-grand-strategy)

### Turn-based tactics
- **Core verb:** position
- **Loop:** plan → position → act → enemy turn → assess
- **DNA:** 0 · 5 · 3 · 1 · 4 · 0
- **Landmarks:** Fire Emblem (1990), X-COM: UFO Defense (1994), Into the Breach (2018)
- **Key lever:** information (hit chances, telegraphed enemy moves) and cover
- **Lesson:** [Tactics](/modules/04-strategy/03-tactics)

### Tower defense
- **Core verb:** place
- **Loop:** build → wave arrives → watch → earn → upgrade or rebuild
- **DNA:** 2 · 4 · 0 · 0 · 2 · 0
- **Landmarks:** Desktop Tower Defense (2007), Plants vs. Zombies (2009), Kingdom Rush (2011)
- **Key lever:** path design (fixed lanes versus player mazing)
- **Lesson:** [Tower defense & auto-battlers](/modules/04-strategy/04-tower-defense-autobattlers)

### Auto-battler
- **Core verb:** draft
- **Loop:** shop → draft units → position → watch the fight → earn and adapt
- **DNA:** 0 · 4 · 0 · 0 · 2 · 4 *(est.)*
- **Landmarks:** Dota Auto Chess (2019), Teamfight Tactics (2019), Super Auto Pets (2021)
- **Key lever:** shop economy and unit synergies
- **Lesson:** [Tower defense & auto-battlers](/modules/04-strategy/04-tower-defense-autobattlers)

### Deckbuilder (roguelike)
- **Core verb:** draw and play
- **Loop:** draw → play → resolve → reward card → refine the deck
- **DNA:** 0 · 5 · 1 · 1 · 3 · 0
- **Landmarks:** Dominion (2008, tabletop), Slay the Spire (2019), Balatro (2024)
- **Key lever:** synergies and deck thinning
- **Lesson:** [Card games & deckbuilders](/modules/04-strategy/05-card-deckbuilders)

### Collectible card game (CCG)
- **Core verb:** build a deck, outplay
- **Loop:** collect cards → build deck → play a match → earn rewards → refine
- **DNA:** 0 · 5 · 1 · 0 · 3 · 4 *(est.)*
- **Landmarks:** Magic: The Gathering (1993, paper), Hearthstone (2014), Marvel Snap (2022)
- **Key lever:** the mana curve and the evolving metagame
- **Lesson:** [Card games & deckbuilders](/modules/04-strategy/05-card-deckbuilders)

## Simulation & Management

### Life & social sim
- **Core verb:** care for
- **Loop:** observe needs → plan → act → mood and relationships change → new goals
- **DNA:** 0 · 2 · 3 · 2 · 3 · 1
- **Landmarks:** Tamagotchi (1996), The Sims (2000), Animal Crossing (2001)
- **Key lever:** needs meters that generate stories
- **Lesson:** [Life & social sims](/modules/05-simulation/01-life-social-sims)

### Vehicle & flight sim
- **Core verb:** operate
- **Loop:** plan route → operate → handle events → arrive → earn and unlock
- **DNA:** 3 · 2 · 0 · 2 · 1 · 1
- **Landmarks:** Microsoft Flight Simulator (1982), Euro Truck Simulator 2 (2012), Kerbal Space Program (2015)
- **Key lever:** fidelity versus accessibility (the simcade dial)
- **Lesson:** [Vehicle sims](/modules/05-simulation/02-vehicle-sims)

### City builder / tycoon
- **Core verb:** zone and build
- **Loop:** build → simulate → observe problems → optimize → expand
- **DNA:** 0 · 5 · 0 · 2 · 3 · 0
- **Landmarks:** SimCity (1989), RollerCoaster Tycoon (1999), Cities: Skylines (2015)
- **Key lever:** readable feedback on invisible systems (traffic, happiness, budget)
- **Lesson:** [Builders & tycoons](/modules/05-simulation/03-builders-tycoons)

### Automation / factory
- **Core verb:** connect
- **Loop:** mine → build a production line → find the bottleneck → scale up → unlock new tech
- **DNA:** 0 · 5 · 0 · 3 · 4 · 1 *(est.)*
- **Landmarks:** Factorio (2020, 1.0), Shapez (2020), Satisfactory (2024, 1.0)
- **Key lever:** throughput and bottlenecks
- **Lesson:** [Builders & tycoons](/modules/05-simulation/03-builders-tycoons)

### Colony sim
- **Core verb:** manage people
- **Loop:** assign work → colonists act on their own → crisis → respond → colony grows or falls
- **DNA:** 0 · 5 · 2 · 2 · 3 · 0 *(est.)*
- **Landmarks:** Dwarf Fortress (2006), RimWorld (2018), Oxygen Not Included (2019)
- **Key lever:** autonomous agents and a storyteller that paces crises
- **Lesson:** [Builders & tycoons](/modules/05-simulation/03-builders-tycoons)

### Cozy / farming sim
- **Core verb:** tend
- **Loop:** plant → tend → harvest → sell → upgrade → next day
- **DNA:** 1 · 2 · 2 · 3 · 4 · 1
- **Landmarks:** Harvest Moon (1996), Stardew Valley (2016), Animal Crossing: New Horizons (2020)
- **Key lever:** the calendar and daily energy, with low stakes
- **Lesson:** [Cozy & farming](/modules/05-simulation/04-cozy-farming)

## Sports, Racing & Rhythm

### Sports
- **Core verb:** play (or manage) the sport
- **Loop:** read the play → position → execute → score or concede → season progress
- **DNA:** 4 · 3 · 1 · 0 · 3 · 4
- **Landmarks:** Pong (1972), Tony Hawk's Pro Skater (1999), Rocket League (2015)
- **Key lever:** the arcade versus simulation balance
- **Lesson:** [Sports games](/modules/06-sports-racing-rhythm/01-sports)

### Arcade racing
- **Core verb:** drive fast
- **Loop:** line up → boost or drift → overtake → item or shortcut → next lap
- **DNA:** 5 · 1 · 1 · 1 · 2 · 3
- **Landmarks:** OutRun (1986), Super Mario Kart (1992), Burnout 3: Takedown (2004)
- **Key lever:** rubber-banding and drift systems
- **Lesson:** [Racing](/modules/06-sports-racing-rhythm/02-racing)

### Sim racing
- **Core verb:** take the racing line
- **Loop:** line up → brake → apex → accelerate → overtake → next corner
- **DNA:** 5 · 3 · 0 · 0 · 2 · 3
- **Landmarks:** Gran Turismo (1997), iRacing (2008), Assetto Corsa (2014)
- **Key lever:** physics fidelity and assists
- **Lesson:** [Racing](/modules/06-sports-racing-rhythm/02-racing)

### Rhythm game
- **Core verb:** hit on the beat
- **Loop:** see cue → anticipate → hit on beat → judgment → combo and score
- **DNA:** 5 · 0 · 1 · 0 · 2 · 2
- **Landmarks:** PaRappa the Rapper (1996), Dance Dance Revolution (1998), Beat Saber (2019)
- **Key lever:** timing windows and chart readability
- **Lesson:** [Rhythm & music](/modules/06-sports-racing-rhythm/03-rhythm-music)

## Puzzle & Casual

### Logic & spatial puzzle
- **Core verb:** deduce
- **Loop:** observe → hypothesize → test → fail or "aha" → next rule
- **DNA:** 0 · 4 · 1 · 1 · 1 · 0
- **Landmarks:** Sokoban (1982), Tetris (1984), Baba Is You (2019)
- **Key lever:** one new idea per level
- **Lesson:** [Logic puzzles](/modules/07-puzzle-casual/01-logic-puzzles)

### Physics puzzle
- **Core verb:** set up and release
- **Loop:** set up → release → physics plays out → evaluate → adjust
- **DNA:** 2 · 4 · 1 · 1 · 1 · 0 *(est.)*
- **Landmarks:** Lemmings (1991), Portal (2007), Angry Birds (2009)
- **Key lever:** deterministic, readable physics
- **Lesson:** [Physics puzzles](/modules/07-puzzle-casual/02-physics-puzzles)

### Match-3
- **Core verb:** swap
- **Loop:** swap → match → cascade → goal progress → next level
- **DNA:** 1 · 2 · 1 · 0 · 4 · 1
- **Landmarks:** Bejeweled (2001), Puzzle Quest (2007), Candy Crush Saga (2012)
- **Key lever:** level goals and cascades (and, ethically, how monetization is handled)
- **Lesson:** [Casual & match-3](/modules/07-puzzle-casual/03-casual-match3)

### Idle / incremental
- **Core verb:** invest
- **Loop:** click or wait → earn → buy a generator → grow faster → prestige
- **DNA:** 0 · 2 · 0 · 1 · 5 · 0
- **Landmarks:** Cookie Clicker (2013), AdVenture Capitalist (2014), Universal Paperclips (2017)
- **Key lever:** exponential growth and the prestige reset
- **Lesson:** [Idle & incremental](/modules/07-puzzle-casual/04-idle-incremental)

## Survival, Horror & Sandbox

### Survival-crafting
- **Core verb:** gather and craft
- **Loop:** gather → craft → build shelter → survive the night → explore farther
- **DNA:** 3 · 3 · 1 · 5 · 4 · 3
- **Landmarks:** Minecraft (2011), Don't Starve (2013), Valheim (2021)
- **Key lever:** needs meters and the crafting tree
- **Lesson:** [Survival & crafting](/modules/08-survival-horror-sandbox/01-survival-crafting)

### Survival horror
- **Core verb:** endure
- **Loop:** explore → dread → threat → flee or fight → safe-room relief
- **DNA:** 3 · 2 · 4 · 3 · 2 · 0
- **Landmarks:** Alone in the Dark (1992), Resident Evil (1996), Silent Hill (1999)
- **Key lever:** scarcity and the tension-release curve
- **Lesson:** [Horror](/modules/08-survival-horror-sandbox/02-horror)

### Sandbox / open world
- **Core verb:** experiment
- **Loop:** set your own goal → explore → experiment → emergent outcome → new goal
- **DNA:** 2 · 3 · 0 · 5 · 3 · 3
- **Landmarks:** Grand Theft Auto III (2001), Minecraft (2011), Breath of the Wild (2017)
- **Key lever:** systemic interactions rather than scripted content
- **Lesson:** [Sandboxes & open worlds](/modules/08-survival-horror-sandbox/03-sandbox-open-world)

## Genres named after games

### Roguelike / roguelite
- **Core verb:** run
- **Loop:** enter run → fight and explore → build → die or win (meta: unlock → upgrade → new run)
- **DNA:** 3 · 4 · 1 · 3 · 4 · 0
- **Landmarks:** Rogue (1980), Spelunky (2008), Hades (2020)
- **Key lever:** procedural generation plus permadeath, and how much carries over between runs
- **Lesson:** [Roguelikes](/modules/09-named-genres/01-roguelikes)

### Metroidvania
- **Core verb:** unlock routes
- **Loop:** explore → hit a gate → find ability → backtrack → open a new area
- **DNA:** 4 · 2 · 2 · 5 · 4 · 0
- **Landmarks:** Metroid (1986), Castlevania: Symphony of the Night (1997), Hollow Knight (2017)
- **Key lever:** ability gates and the map as a reward
- **Lesson:** [Metroidvanias](/modules/09-named-genres/02-metroidvanias)

### Soulslike
- **Core verb:** learn patterns
- **Loop:** approach → learn pattern → die → retrieve → overcome → shortcut or checkpoint
- **DNA:** 5 · 3 · 2 · 4 · 3 · 2
- **Landmarks:** Demon's Souls (2009), Dark Souls (2011), Elden Ring (2022)
- **Key lever:** stamina-based combat and the cost of death
- **Lesson:** [Soulslikes](/modules/09-named-genres/03-soulslikes)

## Multiplayer & Competitive

### MOBA
- **Core verb:** team-fight
- **Loop:** lane → farm → fight → objective → item spike → push
- **DNA:** 4 · 5 · 0 · 0 · 2 · 5
- **Landmarks:** Defense of the Ancients (2003), League of Legends (2009), Dota 2 (2013)
- **Key lever:** snowballing and comeback mechanics
- **Lesson:** [MOBAs](/modules/10-multiplayer/01-mobas)

### Battle royale
- **Core verb:** survive
- **Loop:** drop → loot → rotate → fight → survive the circle → win or die → queue
- **DNA:** 5 · 3 · 0 · 3 · 2 · 5
- **Landmarks:** PlayerUnknown's Battlegrounds (2017), Fortnite Battle Royale (2017), Apex Legends (2019)
- **Key lever:** the shrinking circle
- **Lesson:** [Battle royale & extraction](/modules/10-multiplayer/02-battle-royale-extraction)

### Extraction shooter
- **Core verb:** get out alive
- **Loop:** gear up → deploy → loot → fight or avoid → extract or lose it all → stash
- **DNA:** 5 · 4 · 0 · 4 · 4 · 4 *(est.)*
- **Landmarks:** Escape from Tarkov (2017, beta), Hunt: Showdown (2019), Arc Raiders (2025)
- **Key lever:** keep-what-you-carry risk
- **Lesson:** [Battle royale & extraction](/modules/10-multiplayer/02-battle-royale-extraction)

### Hero shooter
- **Core verb:** coordinate abilities
- **Loop:** pick → coordinate → engage → use abilities → win or lose the fight → regroup
- **DNA:** 5 · 4 · 1 · 0 · 2 · 5
- **Landmarks:** Team Fortress 2 (2007), Overwatch (2016), Valorant (2020)
- **Key lever:** team composition and counter-picking
- **Lesson:** [Hero & arena shooters](/modules/10-multiplayer/03-hero-arena-shooters)

### Arena shooter
- **Core verb:** control the map
- **Loop:** spawn → grab items on timers → duel → frag or die → respawn
- **DNA:** 5 · 3 · 0 · 1 · 1 · 5 *(est.)*
- **Landmarks:** Doom (1993, deathmatch), Quake III Arena (1999), Unreal Tournament (1999)
- **Key lever:** item timing and movement tech
- **Lesson:** [Hero & arena shooters](/modules/10-multiplayer/03-hero-arena-shooters)

### Party & social deduction
- **Core verb:** laugh, accuse
- **Loop:** gather → round → chaos or accusation → reveal → laugh → next round
- **DNA:** 2 · 2 · 1 · 0 · 0 · 5
- **Landmarks:** Mario Party (1998), The Jackbox Party Pack (2014), Among Us (2018)
- **Key lever:** communication as a mechanic, and designing for spectators
- **Lesson:** [Party & social](/modules/10-multiplayer/04-party-social)

### Co-op
- **Core verb:** cooperate
- **Loop:** split roles → communicate → chaos → recover together → next level
- **DNA:** 3 · 2 · 2 · 1 · 1 · 5 *(est.)*
- **Landmarks:** Left 4 Dead (2008), Overcooked (2016), It Takes Two (2021)
- **Key lever:** interdependence: tasks no one can do alone
- **Lesson:** [Party & social](/modules/10-multiplayer/04-party-social)
