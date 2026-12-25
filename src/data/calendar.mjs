// GDG on Campus GITAM: academic calendar 2026–27.
// Source: "GDG AY Calendar 2026-2027" (month grids; colour = track, every marked day = one 2-hour session).
// Dates are ISO strings (YYYY-MM-DD), grouped by track; the track definitions below give each one a label and colour.

export const launchDate = '2026-12-14';        // the club relaunches, and recruitments (the first event) open the same day
export const recruitmentEnds = '2026-12-30';   // recruitments close at the end of this day

export const calendarTracks = {
  cloud:    { label: 'Google Cloud Bootcamp', color: '#4285F4', note: 'Eight daily sessions' },
  web:      { label: 'Web',                   color: '#34A853', note: 'Workshop sessions' },
  flutter:  { label: 'Flutter',               color: '#12B5CB', note: 'Workshop sessions' },
  genai:    { label: 'Gen AI',                color: '#A142F4', note: 'Workshop sessions' },
  github:   { label: 'GitHub',                color: '#45818E', note: 'Workshop sessions' },
  discuss:  { label: 'Discussion room',       color: '#FA7B17', note: 'Open discussion and doubt-clearing' },
  build:    { label: 'Pitch-build day',       color: '#FBBC04', note: 'Pitch your idea, then build it' },
  event:    { label: 'Hackathon / SL event',  color: '#EA4335', note: 'Student-led events and hackathons' },
  infinite: { label: 'Infinite 2027 (probable)', color: '#E6B8AF', note: 'Probable dates, to be confirmed' },
  summer:   { label: 'Summer break ends',     color: '#134F5C', note: '' },
  blocked:  { label: 'No sessions',           color: '#D9D9D9', note: 'Blocked on the calendar' }
};

export const calendarDays = {
  cloud: ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08', '2027-01-18', '2027-01-19', '2027-01-20'],
  web: ['2027-01-07', '2027-01-08', '2027-01-18', '2027-01-19', '2027-01-20', '2027-01-21'],
  flutter: ['2027-02-10', '2027-02-11', '2027-02-12', '2027-02-17', '2027-02-18', '2027-02-19', '2027-02-25'],
  genai: ['2027-03-03', '2027-03-04', '2027-03-05', '2027-03-11', '2027-03-12', '2027-03-17', '2027-03-18', '2027-03-19', '2027-03-24'],
  github: ['2027-03-31', '2027-04-01'],
  discuss: ['2027-01-09', '2027-02-06', '2027-02-27', '2027-03-13', '2027-03-27', '2027-05-04', '2027-05-12', '2027-05-19', '2027-05-26'],
  build: ['2027-02-26', '2027-03-25', '2027-05-01', '2027-05-22'],
  event: ['2027-02-20', '2027-02-21', '2027-05-08', '2027-05-09'],
  infinite: ['2027-06-05', '2027-06-06', '2027-06-12', '2027-06-13', '2027-06-19', '2027-06-20', '2027-06-26', '2027-06-27', '2027-07-03', '2027-07-04', '2027-07-10', '2027-07-11', '2027-07-17', '2027-07-18', '2027-07-24', '2027-07-25'],
  summer: ['2027-06-21'],
  blocked: ['2026-12-18', '2026-12-19', '2026-12-20', '2027-01-11', '2027-01-12', '2027-01-13', '2027-01-14', '2027-01-15', '2027-01-22', '2027-01-23', '2027-01-24', '2027-01-25', '2027-01-26', '2027-01-27', '2027-01-28', '2027-01-29', '2027-01-30', '2027-01-31', '2027-02-01', '2027-02-02', '2027-02-03', '2027-02-04', '2027-02-05', '2027-03-10', '2027-03-26', '2027-04-09', '2027-04-10', '2027-04-11', '2027-04-12', '2027-04-13', '2027-04-14', '2027-04-15', '2027-04-16', '2027-04-17', '2027-04-18', '2027-04-19', '2027-04-20', '2027-04-21', '2027-04-22', '2027-04-23', '2027-04-24', '2027-04-25', '2027-04-26', '2027-04-27', '2027-04-28', '2027-04-29', '2027-04-30'],
};

// Headline dates shown above the month grids (the tracks and sessions are derived from calendarDays).
export const keyDates = [
  { date: '2026-12-14', end: '2026-12-30', label: 'Recruitments (first event)', color: 'blue', note: 'Open from the club launch on 14 Dec' },
  { date: '2026-12-24', label: 'Christmas event', color: 'green' },
  { date: '2027-01-04', end: '2027-01-20', label: 'Google Cloud Bootcamp', color: 'blue', note: '8 daily sessions · Bootcamp Room #2, VDC' },
  { date: '2027-02-20', end: '2027-02-21', label: 'TechSprint hackathon', color: 'yellow', note: 'Organised by the TechSprint 2027 team' },
  { date: '2027-05-08', end: '2027-05-09', label: 'Online hackathon', color: 'red' },
  { date: '2027-06-05', end: '2027-07-25', label: 'Infinite 2027', color: 'blue', note: 'Probable dates: weekends' }
];
