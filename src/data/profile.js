// Everything the site shows lives in this file. Edit here, not in the components.
// Kept in step with github.com/LynzTighers: the profile README and each project's repo.
// Anything left as '' is hidden on the site.

const RAW = 'https://raw.githubusercontent.com/LynzTighers'

export const agent = {
  callsign: 'LynzTighers',
  name: 'Lyna Tighersine',
  role: 'Computer Engineering Student',
  agentClass: 'Initiator', // Duelist / Initiator / Controller / Sentinel: pick your vibe
  origin: 'Columbus, OH',
  // Extra rows on the dossier card
  facts: [
    { label: 'Focus', value: 'Full-stack web, IoT, embedded' },
    { label: 'Training', value: 'Ohio State, B.S. ECE (Computer Eng.), May 2027' },
    { label: 'Languages', value: 'English, French, Arabic' },
    { label: 'Certification', value: 'AWS Cloud Practitioner (Dec 2026)' },
  ],
  tagline: 'Curious by nature, analytical by habit, developer by choice.',
  bio: [
    'Computer Engineering student at Ohio State. I love figuring out how things work, building thoughtful solutions, and turning random questions into new skills. From full-stack web apps to IoT systems and embedded controllers, I tinker in my room.',
    "Right now I'm strengthening my full-stack skills and exploring cloud computing with AWS. I'm looking to collaborate on full-stack apps, creative IoT projects and technology that solves real problems. Bonus points if it blends different disciplines.",
  ],
  links: {
    github: 'https://github.com/LynzTighers',
    linkedin: 'https://linkedin.com/in/lynatighersine',
    email: '', // optional contact email
    resume: '', // optional, e.g. '/resume.pdf' in public/
  },
}

// Abilities: your four signature strengths, in C / Q / E / X (ultimate) order.
export const abilities = [
  {
    key: 'C',
    name: 'Decompile',
    text: 'Reads compiled game code to find the exact class and method to patch before writing a line.',
  },
  {
    key: 'Q',
    name: 'Split Push',
    text: 'Ships a front end and a separate REST API as two deployments that talk over a real domain.',
  },
  {
    key: 'E',
    name: 'Hardware Link',
    text: 'Builds ESP32 controllers that keep working on their own: GPS time, limit switches and a jam lockout.',
  },
  {
    key: 'X',
    name: 'Full Party',
    text: 'Ultimate: grows online parties in Outward from 2 to 4 players with shared loot, pings and party map markers.',
    ult: true,
  },
]

// Arsenal: proficiency and usage are 0-100. Tune them honestly; recruiters do ask.
export const arsenal = [
  {
    slot: 'Sidearms',
    note: 'Languages',
    items: [
      { name: 'JavaScript', proficiency: 80, usage: 90, detail: 'Daily driver for front end and Node back ends.' },
      { name: 'TypeScript', proficiency: 70, usage: 75, detail: 'The bakery site and its Express API are both TypeScript.' },
      { name: 'Java', proficiency: 70, usage: 55, detail: 'Coursework: software development, data structures and algorithms.' },
      { name: 'C/C++', proficiency: 65, usage: 55, detail: 'ESP32-S3 coop door firmware (Arduino framework, PlatformIO).' },
      { name: 'C#', proficiency: 50, usage: 60, detail: 'BepInEx/Harmony modding for Expedition.' },
      { name: 'PHP', proficiency: 45, usage: 30, detail: 'Server-side web scripting.' },
      { name: 'SQL', proficiency: 60, usage: 60, detail: 'Postgres and MySQL queries and migrations.' },
      { name: 'HTML/CSS', proficiency: 80, usage: 90, detail: 'Responsive layouts, hand-written CSS like this site.' },
      { name: 'Bash', proficiency: 55, usage: 50, detail: 'Scripts and the command line on Linux.' },
    ],
  },
  {
    slot: 'Rifles',
    note: 'Frameworks & libraries',
    items: [
      { name: 'React', proficiency: 75, usage: 85, detail: 'Component UIs, this site included.' },
      { name: 'Next.js', proficiency: 70, usage: 75, detail: 'Chez Hayet front end with an /api proxy to Express.' },
      { name: 'Node.js', proficiency: 70, usage: 75, detail: 'Server-side JavaScript behind the bakery API.' },
      { name: 'Express', proficiency: 70, usage: 70, detail: 'REST API with zod validation, sessions and admin routes.' },
      { name: 'Tailwind CSS', proficiency: 65, usage: 60, detail: 'Styling for the Chez Hayet site.' },
      { name: 'Vite', proficiency: 70, usage: 70, detail: 'Dev server and build tool for React apps, this site included.' },
      { name: '.NET', proficiency: 50, usage: 55, detail: 'Class libraries and xUnit tests for Expedition.' },
      { name: 'Unity', proficiency: 45, usage: 50, detail: "Working inside a shipped Unity game's systems." },
    ],
  },
  {
    slot: 'Snipers',
    note: 'Game modding',
    items: [
      { name: 'BepInEx', proficiency: 60, usage: 60, detail: 'Plugin loader and config system for Unity mods.' },
      { name: 'Harmony', proficiency: 55, usage: 55, detail: "Runtime patching of a Unity game's methods." },
      { name: '.NET RE', proficiency: 60, usage: 55, detail: 'Reverse engineering compiled game assemblies with REA.' },
    ],
  },
  {
    slot: 'SMGs',
    note: 'Embedded & hardware',
    items: [
      { name: 'ESP32', proficiency: 70, usage: 65, detail: 'Coop door controller: state machine, GPS schedule, jam lockout.' },
      { name: 'Arduino', proficiency: 65, usage: 60, detail: 'Arduino framework for the ESP32 firmware.' },
      { name: 'PlatformIO', proficiency: 60, usage: 60, detail: 'Builds and flashes the coop door firmware.' },
      { name: 'Raspberry Pi', proficiency: 55, usage: 45, detail: "Ran the team's camera and predator-detection AI." },
      { name: 'Onshape', proficiency: 60, usage: 50, detail: 'Modeled the door mechanism with custom FeatureScript features.' },
      { name: 'TI LaunchPad', proficiency: 50, usage: 35, detail: 'Microcontroller labs in coursework.' },
    ],
  },
  {
    slot: 'Heavies',
    note: 'Data & cloud',
    items: [
      { name: 'PostgreSQL', proficiency: 65, usage: 60, detail: 'Neon Postgres with Drizzle ORM migrations.' },
      { name: 'MySQL', proficiency: 55, usage: 45, detail: 'Relational databases in coursework.' },
      { name: 'AWS', proficiency: 50, usage: 40, detail: 'Studying for AWS Certified Cloud Practitioner.' },
      { name: 'Docker', proficiency: 55, usage: 50, detail: 'Compose runs the API, Postgres and Mailpit together.' },
      { name: 'Vercel', proficiency: 70, usage: 70, detail: 'Hosts the bakery site, its API and this portfolio.' },
    ],
  },
  {
    slot: 'Utility',
    note: 'Tools',
    items: [
      { name: 'Git & GitHub', proficiency: 75, usage: 95, detail: 'Releases, public repos, GitHub Pages and Actions.' },
      { name: 'Linux', proficiency: 60, usage: 60, detail: 'Command line, Raspberry Pi OS.' },
      { name: 'VS Code', proficiency: 80, usage: 95, detail: 'Main editor.' },
      { name: 'Figma', proficiency: 50, usage: 40, detail: 'Layouts and mockups before building.' },
      { name: 'Eclipse', proficiency: 60, usage: 40, detail: 'Java coursework IDE.' },
      { name: 'NuGet', proficiency: 50, usage: 45, detail: '.NET package management for mod builds.' },
    ],
  },
  {
    slot: 'Tactical',
    note: 'AI & dev practice',
    items: [
      { name: 'Claude Code', proficiency: 75, usage: 85, detail: 'AI-assisted coding, debugging and reverse engineering.' },
      { name: 'MCP', proficiency: 60, usage: 60, detail: 'Tool integrations such as Firecrawl and PostHog.' },
      { name: 'Agent workflows', proficiency: 60, usage: 60, detail: 'Multi-step AI agent setups for development work.' },
      { name: 'Agile/Kanban', proficiency: 60, usage: 55, detail: 'Capstone team workflow.' },
    ],
  },
]

// Match history: your projects, newest first. status drives the colored result banner.
// status: 'victory' (done or live), 'overtime' (released, still iterating), 'live' (in progress)
// readmes are fetched live from GitHub, so the site always shows the current README.
export const matches = [
  {
    title: 'Automatic Chicken Coop Door',
    map: 'Embedded // Capstone',
    status: 'victory',
    result: 'Completed',
    year: 'Dec 2026',
    summary:
      'A solar-powered coop door that opens and closes on a GPS schedule, closes when a camera sees a predator, and can be watched and controlled from a website. OSU ECE senior capstone, team of four.',
    cover: { src: `${RAW}/automatic-chicken-coop-door/main/media/photos/full-prototype.jpg`, alt: 'The full prototype: door, rack, camera and solar panel on a plywood wall' },
    gallery: [
      { src: `${RAW}/automatic-chicken-coop-door/main/media/photos/control-box-inside.jpg`, alt: 'Inside the control box: ESP32-S3, GPS antenna, motor driver, charge controller and Raspberry Pi' },
      { src: `${RAW}/automatic-chicken-coop-door/main/media/photos/door-mechanism.jpg`, alt: 'The built door with its rack, motor mount and track' },
      { src: `${RAW}/automatic-chicken-coop-door/main/media/photos/gps-module.jpg`, alt: 'GPS module and antenna on the breadboard' },
      { src: `${RAW}/automatic-chicken-coop-door/main/media/photos/cad-model.jpg`, alt: 'Onshape model of the door mechanism' },
      { src: `${RAW}/automatic-chicken-coop-door/main/media/photos/dashboard-chicken-detection.jpg`, alt: 'Dashboard showing the live camera with a chicken in a green box and the door status' },
    ],
    stats: [
      { label: 'Board', value: 'ESP32-S3' },
      { label: 'Trip', value: '9-13 s' },
      { label: 'Team', value: '4' },
    ],
    details: [
      'My part: the ESP32-S3 controller (control logic, wiring, GPS timekeeping and their tests) and the door mechanism modeled in Onshape.',
      'A four-state machine (closed, opening, open, closing) runs a 6 a.m. / 6 p.m. GPS schedule with no internet and no light sensor.',
      'Normally closed limit switches, a 20-second motor limit with one retry, and a lockout if both switches read pressed.',
      "Our team's Raspberry Pi camera uses AI to spot predators and can ask the ESP32 to close; a web app shows the camera and door status.",
    ],
    stack: ['C++', 'ESP32-S3', 'PlatformIO', 'GPS', 'Onshape', 'Raspberry Pi'],
    links: [
      { label: 'Live simulator', href: 'https://lynztighers.github.io/automatic-chicken-coop-door/' },
      { label: 'Source', href: 'https://github.com/LynzTighers/automatic-chicken-coop-door' },
      { label: 'Presentation', href: 'https://github.com/LynzTighers/automatic-chicken-coop-door/blob/main/docs/final-presentation.pdf' },
      { label: 'Dashboard', href: 'https://chicken-coop-observation.vercel.app/' },
      { label: 'CAD model', href: 'https://cad.onshape.com/documents/e8cfc05a87e29f0d4e452059/w/d644112ce222ffe401f05c87/e/36215b23c55766e2477a3104' },
    ],
    readmes: [{ label: 'README', repo: 'LynzTighers/automatic-chicken-coop-door' }],
  },
  {
    title: 'Expedition',
    map: 'Game mod // Networking',
    status: 'overtime',
    result: 'Alpha v0.3.0',
    year: '2026',
    summary:
      'A co-op expansion mod for Outward Definitive Edition that grows online parties from 2 to 4 players and adds shared loot, shared quest rewards, party pings and party markers on the map.',
    cover: { src: `${RAW}/Expedition/main/images/ping-preview.svg`, alt: 'Drawing of party pings in party colours, with name and distance' },
    coverNote: 'Design drawing, not a screenshot',
    gallery: [],
    stats: [
      { label: 'Party', value: '2 → 4' },
      { label: 'Tested', value: '3 players' },
      { label: 'License', value: 'MIT' },
    ],
    details: [
      'BepInEx 5 plugin that patches the Unity game at runtime with Harmony; pure C# logic lives in a separate core library with xUnit tests.',
      'Shares quest rewards, splits looted silver evenly and gives every player their own copy of chest and enemy loot.',
      'Press G to ping: a marker in your party colour with your name and distance, pinned to the screen edge when off screen, and shown on the big map.',
      'Every feature can be switched off in the BepInEx config file.',
    ],
    stack: ['C#', 'BepInEx 5', 'Harmony', 'Photon', 'Unity', 'xUnit'],
    links: [
      { label: 'Download', href: 'https://github.com/LynzTighers/Expedition/releases/latest' },
      { label: 'Source', href: 'https://github.com/LynzTighers/Expedition' },
    ],
    readmes: [{ label: 'README', repo: 'LynzTighers/Expedition' }],
  },
  {
    title: 'Chez Hayet Bakery',
    map: 'Web // Full-stack',
    status: 'victory',
    result: 'Live',
    year: '2026',
    summary:
      'A full-stack website for a home bakery: customers browse the menu and send orders or messages, and the baker logs in to a private dashboard to manage orders and reply by email.',
    cover: { src: '/images/chez-hayet-home.png', alt: 'Home page of chezhayetoh.com: "Life is better with something sweet" next to a pink drip cake' },
    gallery: [],
    stats: [
      { label: 'Repos', value: '2' },
      { label: 'Database', value: 'Postgres' },
      { label: 'Auth', value: 'bcrypt' },
    ],
    details: [
      'Next.js + Tailwind front end on Vercel; a TypeScript Express API with Postgres (Neon) and Drizzle ORM.',
      'The site forwards /api/* to the API, so the login cookie stays on one domain and no CORS setup is needed.',
      'zod checks every form, and problems show up next to the field they belong to.',
      'Baker login with bcrypt, httpOnly session cookies stored only as a hash, and a 15-minute lockout after 5 wrong passwords.',
      'Docker Compose runs the API, Postgres and Mailpit locally, so testing never emails real people.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Express', 'PostgreSQL', 'Docker'],
    links: [
      { label: 'Live site', href: 'https://www.chezhayetoh.com' },
      { label: 'Frontend', href: 'https://github.com/LynzTighers/chez-hayet-bakery' },
      { label: 'API', href: 'https://github.com/LynzTighers/chez-hayet-bakery-api' },
    ],
    readmes: [
      { label: 'Frontend README', repo: 'LynzTighers/chez-hayet-bakery' },
      { label: 'API README', repo: 'LynzTighers/chez-hayet-bakery-api' },
    ],
  },
]
