# Genre map & decision guide

Every genre covered in the course, grouped by family, plus a decision guide for choosing a starting
genre from a feeling or a verb. Families are a convenience, not a law: many genres could sit in two
places, and hybrids sit between several. For niche genres without a full lesson, see the
[genre atlas](/reference/genre-atlas).

## The map at a glance

The course moves from the most **physical** genres (execution under time pressure) through the most
**systemic** (planning, economies) to the most **social** (other players as the content).

```text
PHYSICAL ◄────────────────────────────────────────────────────────────────► SOCIAL
                                  SYSTEMIC
Action          Adventure &      RPGs        Strategy      Simulation     Multiplayer &
Sports/Racing   Narrative                                  & Management   Competitive
Rhythm          Puzzle & Casual  Survival / Horror / Sandbox
                Named genres (roguelike, metroidvania, soulslike) cut across families
```

## Families and genres

### Action — execution under time pressure
| Genre | Core verb | Lesson |
| --- | --- | --- |
| Platformer | Jump | [Platformers](/modules/01-action/01-platformers) |
| Shooter (FPS, TPS, shmup) | Aim | [Shooters](/modules/01-action/02-shooters) |
| Fighting game & beat 'em up | Attack, read the opponent | [Fighting games & beat 'em ups](/modules/01-action/03-fighting-brawlers) |
| Action-adventure, hack-and-slash, stealth | Explore and fight (or sneak) | [Action-adventure](/modules/01-action/04-action-adventure) |

### Adventure & Narrative — understanding and story
| Genre | Core verb | Lesson |
| --- | --- | --- |
| Point-and-click & puzzle adventure | Look, combine, solve | [Point-and-click](/modules/02-adventure-narrative/01-point-and-click) |
| Interactive fiction & visual novel | Read, choose | [IF & visual novels](/modules/02-adventure-narrative/02-interactive-fiction-vn) |
| Walking sim & investigative game | Explore, notice, deduce | [Narrative exploration](/modules/02-adventure-narrative/03-narrative-exploration) |

### Role-Playing Games — character growth and choice
| Genre | Core verb | Lesson |
| --- | --- | --- |
| Western RPG / CRPG | Choose, build, quest | [RPG foundations & WRPGs](/modules/03-rpg/01-rpg-foundations) |
| JRPG | Battle (turn-based), follow the story | [JRPGs](/modules/03-rpg/02-jrpgs) |
| Action RPG & looter | Kill, loot, equip | [Action RPGs & looters](/modules/03-rpg/03-action-rpgs-looters) |
| MMORPG | Quest and group with others | [MMORPGs](/modules/03-rpg/04-mmorpgs) |

### Strategy — interesting decisions
| Genre | Core verb | Lesson |
| --- | --- | --- |
| Real-time strategy | Gather, build, command | [RTS](/modules/04-strategy/01-rts) |
| 4X & grand strategy | Explore, expand, exploit, exterminate | [4X & grand strategy](/modules/04-strategy/02-4x-grand-strategy) |
| Turn-based tactics | Position, act | [Tactics](/modules/04-strategy/03-tactics) |
| Tower defense & auto-battler | Place, upgrade, watch | [Tower defense & auto-battlers](/modules/04-strategy/04-tower-defense-autobattlers) |
| Card game & deckbuilder | Draw, play, refine the deck | [Card games & deckbuilders](/modules/04-strategy/05-card-deckbuilders) |

### Simulation & Management — systems to tend
| Genre | Core verb | Lesson |
| --- | --- | --- |
| Life & social sim | Care for, arrange | [Life & social sims](/modules/05-simulation/01-life-social-sims) |
| Vehicle & flight sim | Operate | [Vehicle sims](/modules/05-simulation/02-vehicle-sims) |
| City builder, tycoon, colony sim, automation | Build, optimize | [Builders & tycoons](/modules/05-simulation/03-builders-tycoons) |
| Cozy & farming sim | Tend, routine | [Cozy & farming](/modules/05-simulation/04-cozy-farming) |

### Sports, Racing & Rhythm — stylized performance
| Genre | Core verb | Lesson |
| --- | --- | --- |
| Sports | Play the sport (or manage it) | [Sports games](/modules/06-sports-racing-rhythm/01-sports) |
| Racing (arcade to sim) | Drive the line | [Racing](/modules/06-sports-racing-rhythm/02-racing) |
| Rhythm & music | Hit on the beat | [Rhythm & music](/modules/06-sports-racing-rhythm/03-rhythm-music) |

### Puzzle & Casual — the "aha" and the low-friction session
| Genre | Core verb | Lesson |
| --- | --- | --- |
| Logic & spatial puzzle | Deduce, arrange | [Logic puzzles](/modules/07-puzzle-casual/01-logic-puzzles) |
| Physics puzzle & puzzle-platformer | Set up, release | [Physics puzzles](/modules/07-puzzle-casual/02-physics-puzzles) |
| Casual, match-3 & hypercasual | Swap, tap | [Casual & match-3](/modules/07-puzzle-casual/03-casual-match3) |
| Idle & incremental | Wait, invest | [Idle & incremental](/modules/07-puzzle-casual/04-idle-incremental) |

### Survival, Horror & Sandbox — scarcity, dread and self-set goals
| Genre | Core verb | Lesson |
| --- | --- | --- |
| Survival-crafting | Gather, craft, survive | [Survival & crafting](/modules/08-survival-horror-sandbox/01-survival-crafting) |
| Horror (survival, action, psychological) | Endure, flee | [Horror](/modules/08-survival-horror-sandbox/02-horror) |
| Sandbox & open world | Experiment, roam | [Sandboxes & open worlds](/modules/08-survival-horror-sandbox/03-sandbox-open-world) |

### Genres named after games — cross-family
| Genre | Core verb | Lesson |
| --- | --- | --- |
| Roguelike & roguelite | Run, die, retry | [Roguelikes](/modules/09-named-genres/01-roguelikes) |
| Metroidvania | Explore, unlock, backtrack | [Metroidvanias](/modules/09-named-genres/02-metroidvanias) |
| Soulslike | Learn, die, overcome | [Soulslikes](/modules/09-named-genres/03-soulslikes) |

### Multiplayer & Competitive — other players are the content
| Genre | Core verb | Lesson |
| --- | --- | --- |
| MOBA | Lane, farm, team-fight | [MOBAs](/modules/10-multiplayer/01-mobas) |
| Battle royale & extraction shooter | Drop, loot, survive | [Battle royale & extraction](/modules/10-multiplayer/02-battle-royale-extraction) |
| Hero & arena shooter | Coordinate, use abilities | [Hero & arena shooters](/modules/10-multiplayer/03-hero-arena-shooters) |
| Party, co-op & social deduction | Laugh, cooperate, accuse | [Party & social](/modules/10-multiplayer/04-party-social) |

## Four anchor genres

These four sit near the corners of the genre space. Almost every other genre's shape is a blend of
two or more of them.

<GenreRadar title="Four anchors of the genre space" :genres="[
  { name: 'Platformer', values: [5, 1, 1, 2, 2, 1] },
  { name: 'Western RPG', values: [2, 4, 5, 5, 5, 1] },
  { name: '4X', values: [0, 5, 2, 4, 3, 2] },
  { name: 'MOBA', values: [4, 5, 0, 0, 2, 5] },
]" />

- **Platformer** — the physical corner: almost pure Reflexes.
- **Western RPG** — the world-and-story corner: Story, Exploration and Progression.
- **4X** — the systemic corner: Strategy with no time pressure.
- **MOBA** — the social corner: Strategy and Reflexes against other people.

## Decision guide

Start from the **feeling** you want players to have or the **verb** you want them to perform, then
look at the genre that has refined it for decades. Use the suggestion as a host to remix, not a box
to fill.

### Start from a feeling

| If you want players to feel… | Start from | Why | Lesson |
| --- | --- | --- | --- |
| Mastery through repetition | Precision platformer, soulslike | Cheap retries and learnable patterns | [Platformers](/modules/01-action/01-platformers), [Soulslikes](/modules/09-named-genres/03-soulslikes) |
| Clever, the "aha" | Logic puzzle | Clear rules, one idea at a time | [Logic puzzles](/modules/07-puzzle-casual/01-logic-puzzles) |
| Curiosity and discovery | Metroidvania, investigative game | The map and knowledge as rewards | [Metroidvanias](/modules/09-named-genres/02-metroidvanias), [Narrative exploration](/modules/02-adventure-narrative/03-narrative-exploration) |
| Dread and tension | Survival horror | Scarcity, vulnerability, safe rooms | [Horror](/modules/08-survival-horror-sandbox/02-horror) |
| Calm, comfort, routine | Cozy/farming sim | Low stakes, abundance, calendars | [Cozy & farming](/modules/05-simulation/04-cozy-farming) |
| Power growing over time | Action RPG/looter, idle | Steep progression curves | [Action RPGs](/modules/03-rpg/03-action-rpgs-looters), [Idle](/modules/07-puzzle-casual/04-idle-incremental) |
| Emotional weight from a story | Visual novel, narrative adventure | Narrative as the main reason to play | [IF & visual novels](/modules/02-adventure-narrative/02-interactive-fiction-vn) |
| Agency through choices | Western RPG / CRPG | Choice and consequence | [RPG foundations](/modules/03-rpg/01-rpg-foundations) |
| Ruling an empire, "one more turn" | 4X, grand strategy | Long-horizon decisions | [4X & grand strategy](/modules/04-strategy/02-4x-grand-strategy) |
| Satisfaction of an efficient machine | Automation, city builder | Throughput and bottlenecks | [Builders & tycoons](/modules/05-simulation/03-builders-tycoons) |
| Rhythm and flow in the body | Rhythm game | Timing windows, music as level design | [Rhythm & music](/modules/06-sports-racing-rhythm/03-rhythm-music) |
| Speed and control on the edge | Racing | The racing line, braking, drift | [Racing](/modules/06-sports-racing-rhythm/02-racing) |
| Freedom to make your own goals | Sandbox | Systems without mandatory objectives | [Sandboxes](/modules/08-survival-horror-sandbox/03-sandbox-open-world) |
| Variety, "one more run" | Roguelite | Procedural runs plus meta-progression | [Roguelikes](/modules/09-named-genres/01-roguelikes) |
| Teamwork and shared triumph | Co-op, MMO raid, MOBA | Roles and interdependence | [Party & co-op](/modules/10-multiplayer/04-party-social), [MMORPGs](/modules/03-rpg/04-mmorpgs) |
| Rivalry and outplaying a person | Fighting game, competitive shooter | Symmetric skill contests | [Fighting games](/modules/01-action/03-fighting-brawlers), [Hero shooters](/modules/10-multiplayer/03-hero-arena-shooters) |
| Laughter in a room of friends | Party game, social deduction | Chaos, bluffing, spectacle | [Party & social](/modules/10-multiplayer/04-party-social) |
| Survival against the odds | Survival-crafting, battle royale | Scarcity and shrinking safety | [Survival](/modules/08-survival-horror-sandbox/01-survival-crafting), [Battle royale](/modules/10-multiplayer/02-battle-royale-extraction) |

### Start from a verb

| If your core verb is… | Start from | Lesson |
| --- | --- | --- |
| Jump | Platformer | [Platformers](/modules/01-action/01-platformers) |
| Aim / shoot | Shooter | [Shooters](/modules/01-action/02-shooters) |
| Strike, combo, block | Fighting game / character action | [Fighting games](/modules/01-action/03-fighting-brawlers) |
| Sneak | Stealth action-adventure | [Action-adventure](/modules/01-action/04-action-adventure) |
| Read / choose | Visual novel, interactive fiction | [IF & visual novels](/modules/02-adventure-narrative/02-interactive-fiction-vn) |
| Combine items | Point-and-click | [Point-and-click](/modules/02-adventure-narrative/01-point-and-click) |
| Level up / build a character | RPG | [RPG foundations](/modules/03-rpg/01-rpg-foundations) |
| Command units | RTS or tactics | [RTS](/modules/04-strategy/01-rts), [Tactics](/modules/04-strategy/03-tactics) |
| Place defenses | Tower defense | [Tower defense](/modules/04-strategy/04-tower-defense-autobattlers) |
| Build a deck | Deckbuilder | [Card games & deckbuilders](/modules/04-strategy/05-card-deckbuilders) |
| Build a city / factory | City builder / automation | [Builders & tycoons](/modules/05-simulation/03-builders-tycoons) |
| Drive / fly | Racing or vehicle sim | [Racing](/modules/06-sports-racing-rhythm/02-racing), [Vehicle sims](/modules/05-simulation/02-vehicle-sims) |
| Plant / tend | Farming sim | [Cozy & farming](/modules/05-simulation/04-cozy-farming) |
| Match / swap | Match-3 | [Casual & match-3](/modules/07-puzzle-casual/03-casual-match3) |
| Craft | Survival-crafting | [Survival](/modules/08-survival-horror-sandbox/01-survival-crafting) |
| Hide / flee | Run-and-hide horror | [Horror](/modules/08-survival-horror-sandbox/02-horror) |
| Talk / deceive | Social deduction | [Party & social](/modules/10-multiplayer/04-party-social) |

::: tip Remix, do not copy
The decision guide gives you a *host*. The [capstone](/modules/13-capstone/) asks you to graft
something onto it: a verb, a loop or an aesthetic from another family. See
[Hybrids & genre blending](/modules/12-genre-design/01-hybrids-blending).
:::
