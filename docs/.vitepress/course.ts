// Single source of truth for the curriculum.
// The sidebar, progress tracking and "next lesson" navigation are all generated from this file.
// Every lesson listed here MUST exist as `docs/<base><slug>.md`.

export interface Lesson {
  slug: string // file name without .md ('index' = overview page)
  title: string
  minutes: number // estimated reading + walkthrough time
}

export interface Module {
  id: string // '01'
  title: string
  base: string // url base, e.g. '/modules/01-action/'
  summary: string
  lab?: boolean // module ends with a Play Lab (lab.md)
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    id: '00',
    title: 'Start Here',
    base: '/start/',
    summary: 'How the course works, what a genre really is, and how to look at a game like a designer.',
    lessons: [
      { slug: 'index', title: 'Welcome & how to learn', minutes: 8 },
      { slug: 'what-is-a-genre', title: 'What is a genre, really?', minutes: 15 },
      { slug: 'anatomy-of-a-game', title: 'Anatomy of a game: loops & MDA', minutes: 18 },
      { slug: 'play-like-a-designer', title: 'Play like a designer', minutes: 15 },
    ],
  },
  {
    id: '01',
    title: 'Action',
    base: '/modules/01-action/',
    summary: 'Platformers, shooters, fighting games and action-adventure: games of timing, aim and nerve.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-platformers', title: 'Platformers', minutes: 18 },
      { slug: '02-shooters', title: 'Shooters (FPS, TPS & shmups)', minutes: 20 },
      { slug: '03-fighting-brawlers', title: "Fighting games & beat 'em ups", minutes: 20 },
      { slug: '04-action-adventure', title: 'Action-adventure, hack-and-slash & stealth', minutes: 18 },
      { slug: 'lab', title: 'Play Lab: feel the controls', minutes: 60 },
    ],
  },
  {
    id: '02',
    title: 'Adventure & Narrative',
    base: '/modules/02-adventure-narrative/',
    summary: 'Point-and-click, interactive fiction, visual novels and narrative exploration games.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-point-and-click', title: 'Point-and-click & puzzle adventures', minutes: 18 },
      { slug: '02-interactive-fiction-vn', title: 'Interactive fiction & visual novels', minutes: 18 },
      { slug: '03-narrative-exploration', title: 'Narrative exploration & walking sims', minutes: 16 },
      { slug: 'lab', title: 'Play Lab: map the branches', minutes: 60 },
    ],
  },
  {
    id: '03',
    title: 'Role-Playing Games',
    base: '/modules/03-rpg/',
    summary: 'Stats, progression and character: western RPGs, JRPGs, action RPGs, looters and MMORPGs.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-rpg-foundations', title: 'RPG foundations & western RPGs', minutes: 20 },
      { slug: '02-jrpgs', title: 'JRPGs & turn-based combat', minutes: 18 },
      { slug: '03-action-rpgs-looters', title: 'Action RPGs & looters', minutes: 18 },
      { slug: '04-mmorpgs', title: 'MMORPGs', minutes: 18 },
      { slug: 'lab', title: 'Play Lab: break down a progression system', minutes: 60 },
    ],
  },
  {
    id: '04',
    title: 'Strategy',
    base: '/modules/04-strategy/',
    summary: 'Real-time strategy, 4X and grand strategy, tactics, tower defense and card games.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-rts', title: 'Real-time strategy', minutes: 18 },
      { slug: '02-4x-grand-strategy', title: '4X & grand strategy', minutes: 20 },
      { slug: '03-tactics', title: 'Turn-based tactics', minutes: 18 },
      { slug: '04-tower-defense-autobattlers', title: 'Tower defense & auto-battlers', minutes: 16 },
      { slug: '05-card-deckbuilders', title: 'Card games & deckbuilders', minutes: 18 },
      { slug: 'lab', title: 'Play Lab: count the decisions', minutes: 60 },
    ],
  },
  {
    id: '05',
    title: 'Simulation & Management',
    base: '/modules/05-simulation/',
    summary: 'Life sims, vehicle sims, builders and tycoons, and the cozy farming boom.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-life-social-sims', title: 'Life & social simulation', minutes: 16 },
      { slug: '02-vehicle-sims', title: 'Vehicle & flight simulation', minutes: 16 },
      { slug: '03-builders-tycoons', title: 'City builders, tycoons & automation', minutes: 20 },
      { slug: '04-cozy-farming', title: 'Cozy games & farming sims', minutes: 16 },
      { slug: 'lab', title: 'Play Lab: trace the economy', minutes: 60 },
    ],
  },
  {
    id: '06',
    title: 'Sports, Racing & Rhythm',
    base: '/modules/06-sports-racing-rhythm/',
    summary: 'Simulated sport, arcade and sim racing, and games played to the beat.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-sports', title: 'Sports games', minutes: 16 },
      { slug: '02-racing', title: 'Racing: arcade to simulation', minutes: 18 },
      { slug: '03-rhythm-music', title: 'Rhythm & music games', minutes: 16 },
      { slug: 'lab', title: 'Play Lab: arcade vs sim', minutes: 45 },
    ],
  },
  {
    id: '07',
    title: 'Puzzle & Casual',
    base: '/modules/07-puzzle-casual/',
    summary: 'Logic and spatial puzzles, match-3 and hypercasual, idle and incremental games.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-logic-puzzles', title: 'Logic & spatial puzzles', minutes: 18 },
      { slug: '02-physics-puzzles', title: 'Physics & puzzle-platformers', minutes: 15 },
      { slug: '03-casual-match3', title: 'Casual, match-3 & hypercasual', minutes: 18 },
      { slug: '04-idle-incremental', title: 'Idle & incremental games', minutes: 15 },
      { slug: 'lab', title: 'Play Lab: design a puzzle on paper', minutes: 60 },
    ],
  },
  {
    id: '08',
    title: 'Survival, Horror & Sandbox',
    base: '/modules/08-survival-horror-sandbox/',
    summary: 'Survival-crafting, horror in all its forms, and open-world sandboxes.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-survival-crafting', title: 'Survival & crafting', minutes: 18 },
      { slug: '02-horror', title: 'Horror: survival, action & psychological', minutes: 18 },
      { slug: '03-sandbox-open-world', title: 'Sandboxes & open worlds', minutes: 18 },
      { slug: 'lab', title: 'Play Lab: tension curves', minutes: 60 },
    ],
  },
  {
    id: '09',
    title: 'Genres Named After Games',
    base: '/modules/09-named-genres/',
    summary: 'Roguelikes, metroidvanias and soulslikes — and how one game becomes a whole genre.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-roguelikes', title: 'Roguelikes & roguelites', minutes: 20 },
      { slug: '02-metroidvanias', title: 'Metroidvanias', minutes: 18 },
      { slug: '03-soulslikes', title: 'Soulslikes', minutes: 18 },
      { slug: '04-how-genres-are-born', title: 'How a game becomes a genre', minutes: 15 },
      { slug: 'lab', title: 'Play Lab: one run, three times', minutes: 60 },
    ],
  },
  {
    id: '10',
    title: 'Multiplayer & Competitive',
    base: '/modules/10-multiplayer/',
    summary: 'MOBAs, battle royales and extraction shooters, hero shooters, party and social games.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-mobas', title: 'MOBAs', minutes: 18 },
      { slug: '02-battle-royale-extraction', title: 'Battle royale & extraction shooters', minutes: 18 },
      { slug: '03-hero-arena-shooters', title: 'Hero & arena shooters', minutes: 16 },
      { slug: '04-party-social', title: 'Party, co-op & social deduction', minutes: 16 },
      { slug: 'lab', title: 'Play Lab: watch the meta', minutes: 60 },
    ],
  },
  {
    id: '11',
    title: 'Platforms & Storefronts',
    base: '/modules/11-platforms/',
    summary: 'How Steam, itch.io, consoles, mobile and VR shape genres — and how stores label them.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-how-stores-label-genres', title: 'How stores label genres: tags & taxonomies', minutes: 16 },
      { slug: '02-steam-pc', title: 'Steam & PC: mods, early access & micro-genres', minutes: 20 },
      { slug: '03-itch-indie', title: 'itch.io: jams, indies & experimental genres', minutes: 18 },
      { slug: '04-consoles-handhelds', title: 'Consoles & handhelds', minutes: 18 },
      { slug: '05-mobile-vr-web', title: 'Mobile, VR & browser games', minutes: 18 },
      { slug: 'lab', title: 'Play Lab: store safari', minutes: 60 },
    ],
  },
  {
    id: '12',
    title: 'Genre Design & Evolution',
    base: '/modules/12-genre-design/',
    summary: 'Hybrids, player motivation, business models, and a history of how genres evolve.',
    lab: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-hybrids-blending', title: 'Hybrids & genre blending', minutes: 18 },
      { slug: '02-player-motivation', title: 'Player motivation & audiences', minutes: 18 },
      { slug: '03-business-models', title: 'Business models & genre', minutes: 18 },
      { slug: '04-history-of-genres', title: 'A short history of genres', minutes: 20 },
      { slug: 'lab', title: 'Play Lab: genre collision', minutes: 60 },
    ],
  },
  {
    id: '13',
    title: 'Capstone: Genre Remix',
    base: '/modules/13-capstone/',
    summary: 'Research a genre, remix it, and pitch an original game concept with a paper prototype.',
    lessons: [
      { slug: 'index', title: 'Capstone overview', minutes: 5 },
      { slug: '01-research', title: 'Research your genre', minutes: 25 },
      { slug: '02-concept', title: 'Write the concept document', minutes: 30 },
      { slug: '03-prototype-pitch', title: 'Paper prototype & pitch', minutes: 30 },
    ],
  },
]

export const reference = {
  title: 'Reference',
  base: '/reference/',
  pages: [
    { slug: 'index', title: 'Reference home' },
    { slug: 'genre-map', title: 'Genre map & decision guide' },
    { slug: 'cheatsheets', title: 'Genre cheat sheets' },
    { slug: 'genre-atlas', title: 'Genre atlas (A–Z, incl. niche genres)' },
    { slug: 'glossary', title: 'Glossary' },
    { slug: 'resources', title: 'Further resources' },
  ],
}

export function lessonPath(m: Module, l: Lesson): string {
  return l.slug === 'index' ? m.base : `${m.base}${l.slug}`
}

export const allLessons = modules.flatMap((m) =>
  m.lessons.map((l) => ({ module: m, lesson: l, path: lessonPath(m, l) })),
)
