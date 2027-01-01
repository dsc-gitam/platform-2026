// Central site config. Edit here; everything else reads from it.
import { readFileSync } from 'node:fs';

// Content published by the backend (admin panel -> GitHub commit -> deploy). Missing files = use the defaults below.
const generated = (name, fallback) => {
  if ((typeof process !== 'undefined' ? process.env.GDG_IGNORE_GENERATED : '') === '1') return fallback; // used by `deno task seed` to read the defaults below
  try { return JSON.parse(readFileSync(new URL(`./generated/${name}.json`, import.meta.url), 'utf8')); } catch { return fallback; }
};
const env = (k) => (typeof process !== 'undefined' ? process.env[k] : '') || '';
const json = (s) => { try { return s ? JSON.parse(s) : null; } catch { return null; } };

export const site = {
  name: 'GDG on Campus GITAM',
  short: 'GDG GITAM',
  tagline: 'Learn it. Build it. Ship it — together.',
  // TODO: replace with the real domain before launch (used for canonical URLs, sitemap, OG tags).
  url: env('SITE_URL') || 'https://gdg-gitam.web.app',
  email: 'gdg@gitam.example.edu',
  location: 'GITAM (Deemed to be University), Visakhapatnam',
  // Social links — placeholders
  social: {
    instagram: 'https://www.instagram.com/gdgoncampusgitam/',
    linkedin: 'https://linkedin.com/company/gdgoc-gitam-vizag',
    // youtube: '#',
    // x: '#',
    // discord: '#',
    whatsapp: 'https://chat.whatsapp.com/LfLD5HrJh3cHvpoxB236Qk?s=cl&p=i&iam=2',
    github: 'https://github.com/dsc-gitam',
    community: 'https://gdg.community.dev/gdg-on-campus-gandhi-institute-of-technology-and-management-visakhapatnam-india/' // gdg.community.dev chapter page
  },
  // When true, sample/placeholder sections show a small "Sample" tag so nothing fake looks real.
  showPlaceholderTags: true,
  // Client-side config (exposed to the browser as window.GDG_CONFIG)
  client: {
    // Paste a Google Apps Script web-app URL / Formspree / any POST endpoint to receive form submissions.
    // While empty, submissions are kept in the visitor's localStorage so the flow can be demoed.
    formEndpoint: '',
    // Same idea for the community board (Firebase / Supabase / Apps Script). Empty = local-only preview mode.
    forumEndpoint: '',
    // Backend API (Deno + Prisma + Supabase). Set GDG_API_BASE at build time, e.g. https://gdg-gitam-api.deno.dev
    apiBase: env('GDG_API_BASE'),
    // Firebase web app config (public, not a secret). Set FIREBASE_WEB_CONFIG at build time to the JSON from the Firebase console;
    // optional `vapidKey` enables push notifications.
    // Falls back to src/data/firebase.web.json (the public web config for the gdg-gitam project). Add "vapidKey" for push.
    // FIREBASE_WEB_CONFIG=none switches Firebase off (used with GDG_DEV_AUTH for local testing).
    firebase: env('FIREBASE_WEB_CONFIG') === 'none' ? null : json(env('FIREBASE_WEB_CONFIG')) || generated('../firebase.web', null) || null,
    // Local testing only: sign in without Firebase (the backend must run with DEV_AUTH=1).
    devAuth: env('GDG_DEV_AUTH') === '1'
  }
};

// Default event-specific questions (the rest of the registration details come from the member's profile).
export const DEFAULT_QUESTIONS = [
  { id: 'level', label: 'Your experience with this topic', type: 'radio', options: ['Total beginner', 'Tried a bit', 'Pretty comfortable'], required: true },
  { id: 'note', label: 'Anything we should know?', type: 'textarea', options: [], required: false }
];

// Add each person's profile URLs in `links` (leave empty to hide the icon).
export const team = {
  organizers: [
    { name: 'Gagana Bandaru', photo: 'assets/team/gagana.jpg', role: 'Co-Organizer', color: 'blue', blurb: 'Placeholder — a line about Gagana, what they care about and what they are building.', links: { linkedin: 'https://www.linkedin.com/in/gaganabandaru/', github: 'https://github.com/GaganaBandaru' } },
    { name: 'Chaitanya Sameer', photo: 'assets/team/chaitanya.jpg', role: 'Co-Organizer', color: 'red', blurb: 'Placeholder — a line about Chaitanya, what they care about and what they are building.', links: { linkedin: 'https://www.linkedin.com/in/chaitanya-sameer-chalasani-564407377/', github: '' } },
    { name: 'Satwika Rejeti', photo: 'assets/team/satwika.jpg', role: 'Co-Organizer', color: 'green', blurb: 'Placeholder — a line about Satwika, what they care about and what they are building.', links: { linkedin: 'https://www.linkedin.com/in/satwika-rejeti/', github: '' } }
  ],
  mentor: { name: 'Manas Malla', photo: 'assets/team/manasmalla.jpg', role: 'Faculty Advisor & Chapter Mentor', color: 'yellow', blurb: 'Placeholder — a line about Manas, the chapter\'s mentor and faculty advisor.', links: { linkedin: 'https://linkedin.com/in/manasmalla', github: 'https://github.com/ManasMalla' } },
  core: [
    { name: 'Pavan Kumar', role: 'Core Team · Technical', color: 'blue', blurb: 'Placeholder — a line about Pavan, their track and what they are building.', links: { linkedin: 'https://www.linkedin.com/in/cherukuripavankumar369/', github: '' } },
    { name: 'Jaswanth Kumar', role: 'Core Team · Technical', color: 'red', blurb: 'Placeholder — a line about Jaswanth, their track and what they are building.', links: { linkedin: 'https://www.linkedin.com/in/jaswanth-kumar-chettupalli-7b0809333/', github: '' } }
  ],
  // The planned team structure. `filled` = seats taken so far; the rest are open for applications.
  structure: [
    { id: 'advisor', title: 'Faculty Advisor', color: 'yellow', icon: 'graduation-cap', headcount: 1, filled: 1, does: 'Institutional compliance, permissions, and faculty alignment.' },
    { id: 'organizers', title: 'Organizers', color: 'blue', icon: 'flag', headcount: 3, filled: 3, does: 'Strategic direction, event operations, external partnerships.' },
    { id: 'tech', title: 'Technical', color: 'green', icon: 'code-xml', headcount: 3, filled: 2, does: 'Split across Frontend, Backend, and GenAI/ML tracks.' },
    { id: 'design', title: 'Design & Media', color: 'red', icon: 'palette', headcount: 2, filled: 0, does: 'Branding, UI/UX, visual assets, posters, social media presence.' },
    { id: 'research', title: 'Research & Onboarding', color: 'blue', icon: 'compass', headcount: 2, filled: 0, does: 'Student pulse surveys, student sentiment analysis, campus engagement, driving registrations, targeted outreach.' },
    { id: 'docs', title: 'Documentation & Reports', color: 'yellow', icon: 'pen-line', headcount: 1, filled: 0, does: 'Official MoMs, annual reports, internal Wikis, post-event reports, assisted photography.' },
    { id: 'photo', title: 'Photography & Media', color: 'green', icon: 'mic', headcount: 1, filled: 0, does: 'Live event capture, visual coverage and media archiving (assisted by Documentation).' }
  ],
  volunteers: { capacity: '~50', note: 'student volunteers on standby', workflow: "People who want to learn or work in a domain and who help with the club's day-to-day operations: registration desks, crowd flow, technical support at events and more. They are assigned directly by, and report to, the core lead of the relevant domain. Core team members are the experienced ones who lead those domains." }
};

team.openRoles = team.structure.filter(r => r.filled < r.headcount).map(r => ({ id: r.id, title: r.title, color: r.color, desc: r.does, open: r.headcount - r.filled }));

// Seeded events (deno task seed imports these into the database). Further events are created in Admin → Events and published
// from there (they arrive as src/data/generated/events.json, which replaces this list). The day-by-day curriculum for
// multi-day courses lives in src/data/courses.mjs, keyed by the event id.
export const events = [
  {
    id: 'cloud-bootcamp', status: 'upcoming', type: 'workshop', color: 'blue', title: 'Cloud 101: Zero to Hero',
    date: '2027-01-08', time: '15:00', end: '17:00', venue: 'Bootcamp Room #2, VDC', seats: 100, free: true,
    speakers: [{ name: team.mentor.name, role: 'Trainer · Faculty Advisor & Chapter Mentor', photo: team.mentor.photo, color: 'yellow' }],
    blurb: 'Eight daily sessions, 8–10 and 18–22 January: cloud fundamentals, data and storage, compute, security, serverless backends with Node.js and Prisma, Firebase, and DevOps. Beginners welcome.',
    tags: ['8 sessions', 'Hands-on', 'Beginner friendly']
  }
];

export const typeLabels = { meetup: 'Meetup', workshop: 'Workshop', studyjam: 'Study Jam', hackathon: 'Hackathon', talk: 'Talk' };

export const updates = [
  { id: 'u1', pinned: true, date: '2026-11-18', tag: 'Announcement', color: 'blue', title: 'We\'re back. The club launches on 14 December.', body: 'GDG GITAM is being rebuilt from the ground up, with students, for students. The full 2026–27 calendar is on the Events page.' },
  { id: 'u2', pinned: false, date: '2026-11-16', tag: 'Applications', color: 'red', title: 'Recruitments are open 14–30 December', body: 'Our first event of the reboot. Member, volunteer or core team: seven roles, no gatekeeping. If you have energy and curiosity, apply. We will help with the rest.' },
  // { id: 'u3', pinned: false, date: '2026-11-12', tag: 'Opportunity', color: 'green', title: 'Call for speakers: share what you learned', body: 'Built something? Cracked an internship? 20 minutes on stage is all it takes.' },
  { id: 'u4', pinned: false, date: '2026-11-08', tag: 'Resource', color: 'yellow', title: 'Starter pack: free Google learning links', body: 'Codelabs, Skills Boost and roadmaps, curated by the team for complete beginners.' }
];

export const forumSeed = [
  // {
  //   id: 'p1', cat: 'ask', author: 'Placeholder Member', ts: '2026-11-19T10:00:00', title: 'Where do I start if I have never written code?', body: 'First year, CSE. I keep watching videos but never build anything. What would you do in my place?', votes: 12,
  //   replies: [{ author: 'Gagana B.', ts: '2026-11-19T11:30:00', body: 'Pick one tiny thing (a to-do app) and build it badly. Come to Android 101 or the kickoff — we\'ll pair you up.' }]
  // },
  // { id: 'p2', cat: 'show', author: 'Placeholder Member', ts: '2026-11-17T18:20:00', title: 'Show & tell: my first Flutter screen', body: 'It is just a login screen, but it runs on my phone. Feedback welcome!', votes: 21, replies: [] },
  // { id: 'p3', cat: 'idea', author: 'Placeholder Member', ts: '2026-11-15T09:10:00', title: 'Idea: a "Study Buddy" matching board for exam weeks', body: 'Could we use the community board to find people learning the same topic? Maybe a project for the first hackathon.', votes: 17, replies: [] },
  // { id: 'p4', cat: 'resource', author: 'Chaitanya S.', ts: '2026-11-14T14:00:00', title: 'Free: Google Cloud Skills Boost beginner path', body: 'Start with "Cloud Digital Leader" content, it makes everything else click. Link in the starter pack.', votes: 9, replies: [] }
];

export const domains = [
  { id: 'mobile', name: 'Mobile & Apps', color: 'green', glyph: 'smartphone', tools: ['Kotlin', 'Jetpack Compose', 'Flutter', 'Dart'], what: 'Apps that live in pockets. Android with Kotlin and Compose, or cross-platform with Flutter.', first: 'Build a tip-calculator app and run it on your own phone.', outcome: 'Publish-ready apps, a Play Store-quality portfolio.' },
  { id: 'web', name: 'Web & Chrome', color: 'blue', glyph: 'globe', tools: ['HTML/CSS/JS', 'Angular', 'Firebase', 'Chrome DevTools'], what: 'The open web: fast, accessible, beautiful sites and web apps used by everyone.', first: 'Ship a personal page on Firebase Hosting in an afternoon.', outcome: 'Deployed projects and a site you are proud to share.' },
  { id: 'ai', name: 'AI & Gemini', color: 'red', glyph: 'sparkles', tools: ['Gemini API', 'Python', 'TensorFlow', 'Colab'], what: 'Use and build with modern AI: prompts, APIs, small models and real products.', first: 'Make a tiny Gemini-powered study helper in Colab.', outcome: 'AI-enabled projects and a clear mental model of how it all works.' },
  { id: 'cloud', name: 'Cloud & DevOps', color: 'yellow', glyph: 'cloud', tools: ['Google Cloud', 'Cloud Run', 'Docker', 'GitHub Actions'], what: 'Where software actually runs. Deploy, scale and keep things healthy.', first: 'Containerise a small app and deploy it to Cloud Run.', outcome: 'Cloud-ready skills and industry-recognised badges.' },
  { id: 'data', name: 'Data & Analytics', color: 'green', glyph: 'chart-column', tools: ['SQL', 'Python', 'BigQuery', 'Looker Studio'], what: 'Turn messy numbers into answers: queries, dashboards and stories with data.', first: 'Analyse a public dataset and publish a one-page dashboard.', outcome: 'A portfolio of insights, not just charts.' },
  { id: 'design', name: 'Design (UI/UX)', color: 'red', glyph: 'palette', tools: ['Figma', 'Material Design', 'Prototyping', 'User research'], what: 'Make products people love to use, from sketches to tested prototypes.', first: 'Redesign one screen of an app you hate using.', outcome: 'Case studies that show your thinking.' },
  { id: 'security', name: 'Security', color: 'blue', glyph: 'shield-check', tools: ['CTFs', 'Web security', 'Linux', 'OWASP'], what: 'Think like an attacker so you can build like a defender. Capture-the-flag friendly.', first: 'Solve three beginner CTF challenges together.', outcome: 'Safer habits and a start on security careers.' },
  { id: 'dsa', name: 'DSA & Open Source', color: 'yellow', glyph: 'braces', tools: ['Data structures', 'Algorithms', 'Git', 'Open source'], what: 'The fundamentals that interviews love and the open-source habits that get you noticed.', first: 'Make your first pull request to a friendly project.', outcome: 'Strong problem-solving and a visible GitHub.' }
];

export const timeline = [
  { year: '2017', color: 'blue', title: 'The first spark', text: 'GDG First Spark: the chapter begins at GITAM, and a student community around Google technologies starts to form.' },
  { year: '2022', color: 'yellow', title: 'DevFest begins', text: 'DevFest comes to campus for the first time and becomes a fixture of the club\'s year.' },
  { year: '2024', color: 'red', title: 'First flagship event: WOW', text: 'WOW is our first flagship event, and the largest thing the club had attempted so far.' },
  { year: '2025', color: 'green', title: 'A quiet year', text: 'The club goes quiet. The community is still here, waiting for someone to pick it back up.' },
  { year: '2026', color: 'blue', title: 'Reboot: 14 December', text: 'A new crew steps up and relaunches the club on 14 December. Not for numbers, for impact.' }
];

export const achievements = [
  { n: '48+', label: 'Members placed in tech roles', color: 'blue' },
  { n: '5+', label: 'Solution Challenge finalists', color: 'red' },
  { n: '60+', label: 'Workshops run over the years', color: 'yellow' },
  { n: 'TBA', label: 'Member now at a Google office', color: 'green' }
];

export const stories = [
  // { name: 'Placeholder Alum', batch: 'Batch of 20XX', color: 'blue', now: 'Software Engineer, Company', before: 'Had never opened a terminal before a GDG workshop.', after: 'Built three Android apps, one of them used by 2,000 students. Landed an offer through a referral from a club friend.', quote: 'The club gave me the first people who believed I could build things.' },
  // { name: 'Placeholder Member', batch: 'Batch of 20XX', color: 'red', now: 'Design Intern', before: 'Thought design was "making things pretty".', after: 'Ran the design track for a hackathon and turned two sprints into a portfolio.', quote: 'I learnt to show my work, not just talk about it.' },
  // { name: 'Placeholder Member', batch: 'Batch of 20XX', color: 'green', now: 'ML Research Assistant', before: 'Curious about AI, scared of the math.', after: 'Joined a Study Jam, finished the learning path, and gave their first ever talk.', quote: 'Teaching it once made me understand it for good.' }
];

// Key moments & milestones — shown in the Legacy sections.
export const milestones = [
  { id: 'm1', year: '2022', color: 'yellow', label: 'DevFest 22: the whole crew', size: 'sq', src: 'assets/gallery/devfest22-group.jpg' },
  { id: 'm2', year: '2022', color: 'green', label: 'DevFest 22 main stage', size: 'sq', src: 'assets/gallery/devfest22-stage.jpg' },
  { id: 'm3', year: '2024', color: 'red', label: 'WOW 24: our first flagship event', size: 'sq', src: 'assets/gallery/wow24-team.jpg' },
  { id: 'm4', year: '', color: 'blue', label: 'TechSprint hackathon', size: 'sq', src: 'assets/gallery/techsprint.jpg' },
  { id: 'm5', year: '2025', color: 'yellow', label: 'DevFest 2025, Vizag', size: 'sq', src: 'assets/gallery/devfest25-group.jpg' }
];

// Everyday moments — shown in the Gallery (different from the milestones above).
export const gallery = [
  { id: 'g1', color: 'red', label: 'Heads down, building', size: 'tall', src: 'assets/gallery/late-night-coding.jpg' },
  { id: 'g2', color: 'yellow', label: 'A packed hall', size: 'wide', src: 'assets/gallery/packed-hall.jpg' },
  { id: 'g3', color: 'green', label: 'Pair programming', size: 'sq', src: 'assets/gallery/pair-programming.jpg' },
  { id: 'g4', color: 'blue', label: 'Hardware demo', size: 'sq', src: 'assets/gallery/hardware-demo.jpg' },
  { id: 'g5', color: 'red', label: 'The crew', size: 'wide', src: 'assets/gallery/crew-photo.jpg' },
  { id: 'g6', color: 'green', label: 'Discussion room', size: 'tall', src: 'assets/gallery/discussion-room.jpg' },
  { id: 'g7', color: 'yellow', label: 'Exploring the Google AI suite', size: 'sq', src: 'assets/gallery/google-ai-suite.jpg' },
  { id: 'g8', color: 'blue', label: 'Christmas hack table', size: 'sq', src: 'assets/gallery/christmas-hack-table.jpg' },
  { id: 'g9', color: 'green', label: 'Lighting the lamp', size: 'sq', src: 'assets/gallery/lamp-lighting.jpg' },
  { id: 'g10', color: 'red', label: 'Team photo', size: 'wide', src: 'assets/gallery/big-group.jpg' },
  { id: 'g11', color: 'blue', label: 'Live demo walk-through', size: 'sq', src: 'assets/gallery/live-demo.jpg' },
  { id: 'g12', color: 'yellow', label: 'Volunteers at the desk', size: 'sq', src: 'assets/gallery/volunteer-desk.jpg' },
  { id: 'g13', color: 'red', label: 'Hello from the team', size: 'wide', src: 'assets/gallery/hello-wall.jpg' },
  { id: 'g14', color: 'blue', label: 'Conversation with a Googler', size: 'sq', src: 'assets/gallery/evening-chat.jpg' },
  { id: 'g15', color: 'yellow', label: 'Certificate handover', size: 'sq', src: 'assets/gallery/certificate-handover.jpg' },
  { id: 'g16', color: 'green', label: 'Whiteboard session', size: 'sq', src: 'assets/gallery/whiteboard.jpg' },
  { id: 'g17', color: 'red', label: 'Brainstorming around one table', size: 'tall', src: 'assets/gallery/table-brainstorm.jpg' },
  { id: 'g18', color: 'blue', label: 'Speaker session', size: 'wide', src: 'assets/gallery/speaker-session.jpg' },
  { id: 'g19', color: 'yellow', label: 'Sticker swap', size: 'sq', src: 'assets/gallery/sticker-swap.jpg' }
];

export const roadmap = [
  { q: 'Q1', months: 'Dec – Feb', title: 'Reboot', color: 'blue', goals: ['Relaunch on 14 December and run the recruitment drive', 'Run 6 events, each with a beginner track', 'Reach 150 active members, not just sign-ups', 'Open the community board and onboarding path'] },
  { q: 'Q2', months: 'Mar – May', title: 'Build', color: 'red', goals: ['Launch project squads across 4 domains', 'First campus hackathon with external judges', 'Mentor-a-junior programme begins', 'Publish 10 member-built projects'] },
  { q: 'Q3', months: 'Jun – Aug', title: 'Grow', color: 'yellow', goals: ['Summer bootcamps and open-source month', 'Collaborate with 3 other campus clubs', 'Train the next batch of core team leads', 'Join forces with nearby GDG chapters'] },
  { q: 'Q4', months: 'Sep – Nov', title: 'Shine', color: 'green', goals: ['Host DevFest GITAM', 'Demo day for every squad', 'Alumni talk series and placements corner', 'Handover to a bigger, stronger team'] }
];

export const values = [
  { t: 'Impact over numbers', d: 'We would rather help 50 people ship something real than collect 500 sign-ups.', color: 'blue' },
  { t: 'Beginners first', d: 'Every event has a path for someone who has never done this before. No gatekeeping.', color: 'red' },
  { t: 'Build in public', d: 'We share what we make, what broke, and what we learnt. It helps the next person.', color: 'yellow' },
  { t: 'Kind & curious', d: 'Questions are celebrated. Mistakes are material. Nobody is the smartest person in the room.', color: 'green' }
];

export const expectations = {
  fromUs: ['Honest, beginner-friendly events with real outcomes', 'Mentors who actually reply', 'A space to try, fail and try again', 'Credit and visibility for your work'],
  fromYou: ['Show up, even when you are unsure', 'Ask questions and answer them too', 'Share one thing you learnt, however small', 'Be kind. That is the whole code of conduct.']
};

export const faqs = [
  // Getting started
  { cat: 'Getting started', q: 'Do I need to know coding to join?', a: 'No. Most of our events start from zero. There are also design, content, events, research and community roles that need no code at all.' },
  { cat: 'Getting started', q: 'When do recruitments close?', a: 'Recruitments are our first event: they open on 14 December and close on 30 December 2026. Apply as a member, volunteer or core team from the Join page. It takes a couple of minutes.' },
  { cat: 'Getting started', q: 'Is it free?', a: 'Yes. Membership and almost all events are free for GITAM students.' },
  { cat: 'Getting started', q: 'I am not from GITAM. Can I attend?', a: 'Some events are open to other colleges. Each event page says who can register.' },
  { cat: 'Getting started', q: 'Is this only for CSE and IT students?', a: 'No. All branches are welcome. Design, media, writing, research, operations and community work matter as much as code, and every domain has a beginner path.' },
  { cat: 'Getting started', q: 'I am a first-year and a complete beginner. Will I feel lost?', a: 'Every event has a beginner-friendly track and you can ask the "silly" question. Start with an event, try the Find your place quiz on the home page, or explore the Tech Atlas to see what sounds interesting.' },
  { cat: 'Getting started', q: 'How much time will it take?', a: 'As little as one event a month, as much as you want. Volunteers give a few hours a month, and core roles need roughly 4–6 hours a week.' },
  { cat: 'Getting started', q: 'Who runs the club?', a: 'Students. A team of co-organizers and core members runs everything day to day, with a faculty advisor and chapter mentor backing them. You can meet everyone in "The team" section above.' },

  // Volunteer or core team
  { cat: 'Volunteer or core team?', q: 'What is the difference between a volunteer and a core team member?', a: 'Volunteers are students who are interested in learning or working in a domain and who help with the club\'s operational tasks, like registration desks, crowd flow and technical support at events. Core team members are the experienced, skilled ones who can lead a domain: they own a track, mentor others and run events. Volunteers report to the core lead of their domain.' },
  { cat: 'Volunteer or core team?', q: 'Can I volunteer if I have no experience?', a: 'Yes, that is exactly who volunteering is for. You need interest and a few hours a month, and you learn a domain by helping with real work.' },
  { cat: 'Volunteer or core team?', q: 'How do I become a core team member?', a: 'Apply from the Join page (Core team tab) for the role you are strong in, and tell us what you have built, organised or led. Many core members started as volunteers, so volunteering is also a good way in. See "How the team is built" above for the roles and how many seats are open.' },
  { cat: 'Volunteer or core team?', q: 'Can I be a volunteer in one domain and learn another?', a: 'Yes. Tell us what you are curious about and where you can help when you apply. Moving between domains as you learn is normal.' },
  { cat: 'Volunteer or core team?', q: 'How do I speak at an event or suggest a session?', a: 'Use the Speak or Suggest a session tabs on the Join page. A rough title and a few bullet points is enough, and we help you shape the talk.' },

  // Events and tickets
  { cat: 'Events and tickets', q: 'How do I register for an event?', a: 'Open the event and press Register. Sign in with Google for one-click registration, or fill the short guest form if you would rather not sign in. You get a QR ticket straight away.' },
  { cat: 'Events and tickets', q: 'I registered as a guest. How do I see my ticket on another device?', a: 'Open the registration dialog and choose "Already have a ticket? Access it here". Enter the same email you registered with and we send a sign-in link. Opening it shows your tickets, with no password needed.' },
  { cat: 'Events and tickets', q: 'What do I show at the event?', a: 'Your QR ticket. On the day of the event the "Save your seat" button on the home page turns into "Access ticket", and your tickets also live on your profile page. The organizers scan it to check you in.' },
  { cat: 'Events and tickets', q: 'What if I cannot make it after registering?', a: 'No problem. Seats are limited, so please let an organizer know through the community board so someone else can take your place.' },

  // Your account
  { cat: 'Your account', q: 'What do I get by signing in?', a: 'One-click registration, your tickets in one place, points and badges, a leaderboard, and your Tech Atlas picks saved to your profile.' },
  { cat: 'Your account', q: 'How do points, badges and the leaderboard work?', a: 'Checking in at an event gives 10 points. During sessions the organizers can award extra points for things like great questions or winning an icebreaker. Badges unlock as you attend events, explore the Tech Atlas and collect points, and the leaderboard on your profile ranks members by points.' },
  { cat: 'Your account', q: 'What details do you ask for, and why?', a: 'Google gives us your name, email and photo. The first time you register we ask your year (and, optionally, branch, registration number and WhatsApp number) so we can run the event well. You can change them any time from your profile.' },
  { cat: 'Your account', q: 'Why does the site ask about notifications?', a: 'So we can tell you about new events and reminders. It is optional and you can turn it off in your browser settings whenever you like.' }
];

// ---- Overrides from backend-published content (src/data/generated/*.json) ----
{
  const genEvents = generated('events', []);
  if (genEvents.length) { events.length = 0; events.push(...genEvents); }
  for (const e of events) if (e.status === 'upcoming' && !e.questions?.length) e.questions = DEFAULT_QUESTIONS;
  const genTeam = generated('team', {});
  if (genTeam.organizers?.length) team.organizers = genTeam.organizers;
  if (genTeam.core?.length) team.core = genTeam.core;
  team.volunteers = genTeam.volunteers || [];
  const genStories = generated('stories', []);
  if (genStories.length) stories.unshift(...genStories.map((x) => ({ ...x, real: true })));
}
