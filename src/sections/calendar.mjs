// Academic calendar 2026–27: key dates, a legend with the sessions per track, and one grid per month.
// Everything is derived from src/data/calendar.mjs, so updating that file updates this section.
import { calendarDays, calendarTracks, keyDates } from '../data/calendar.mjs';
import { esc, dateParts } from '../lib.mjs';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SHORT = MONTHS.map((m) => m.slice(0, 3));
const LIGHT_TEXT = new Set(['cloud', 'web', 'flutter', 'genai', 'github', 'discuss', 'event', 'summer']); // tracks whose colour is dark enough for white text

// date -> track, so a month grid can look up any day in one step
const byDate = new Map();
for (const [track, list] of Object.entries(calendarDays)) for (const d of list) byDate.set(d, track);

// "2026-12-22" -> { y, m (0-based), d }
const parts = (iso) => { const [y, m, d] = iso.split('-').map(Number); return { y, m: m - 1, d }; };

// Compress sorted ISO dates into "Dec 22–25, 28–29 · Jan 7–8": consecutive days become a range, grouped by month.
const rangeText = (list) => {
  const groups = new Map(); // month key -> [[from, to], ...]
  let prev = null;
  for (const iso of list) {
    const p = parts(iso), key = p.y * 12 + p.m;
    if (!groups.has(key)) groups.set(key, []);
    const arr = groups.get(key);
    const last = arr[arr.length - 1];
    if (prev && prev.key === key && prev.d === p.d - 1) last[1] = p.d; else arr.push([p.d, p.d]);
    prev = { key, d: p.d };
  }
  return [...groups].map(([key, arr]) => `${SHORT[key % 12]} ${arr.map(([a, b]) => (a === b ? a : `${a}–${b}`)).join(', ')}`).join(' · ');
};

const keyDateCard = (k) => {
  const s = dateParts(k.date), e = k.end ? dateParts(k.end) : null;
  const when = e ? (e.mon === s.mon ? `${s.d}–${e.d} ${s.mon}` : `${s.d} ${s.mon} – ${e.d} ${e.mon}`) : `${s.d} ${s.mon}`;
  return `<div class="card cal-key c-${k.color} reveal"><b>${esc(when)}</b><span>${esc(k.label)}</span>${k.note ? `<small>${esc(k.note)}</small>` : ''}</div>`;
};

const monthGrid = (year, month) => {
  const first = new Date(year, month, 1), days = new Date(year, month + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7; // Monday-first: how many empty cells before the 1st
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push('<td></td>');
  for (let d = 1; d <= days; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const t = byDate.get(iso);
    cells.push(t
      ? `<td class="has t-${t}${LIGHT_TEXT.has(t) ? ' on-dark' : ''}" style="--c:${calendarTracks[t].color}" title="${d} ${SHORT[month]}: ${esc(calendarTracks[t].label)}"><span>${d}</span><span class="sr"> ${esc(calendarTracks[t].label)}</span></td>`
      : `<td><span>${d}</span></td>`);
  }
  while (cells.length % 7) cells.push('<td></td>');
  const rows = []; for (let i = 0; i < cells.length; i += 7) rows.push(`<tr>${cells.slice(i, i + 7).join('')}</tr>`);
  return `<div class="cal-m card reveal"><h3>${MONTHS[month]} <small>${year}</small></h3>
    <table class="cal-t"><thead><tr>${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
};

export const academicCalendar = (tint = true) => {
  // months to draw: from the first to the last marked day
  const all = [...byDate.keys()].sort();
  const a = parts(all[0]), z = parts(all[all.length - 1]);
  const grids = [];
  for (let k = a.y * 12 + a.m; k <= z.y * 12 + z.m; k++) grids.push(monthGrid(Math.floor(k / 12), k % 12));
  const legend = Object.entries(calendarTracks).filter(([t]) => calendarDays[t]?.length).map(([t, def]) =>
    `<li><i style="background:${def.color}"></i><div><b>${esc(def.label)}</b>${t === 'blocked' ? '' : `<span>${esc(rangeText(calendarDays[t]))}</span>`}</div></li>`).join('');
  return `
<section class="section${tint ? ' tint' : ''}" id="calendar">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow"><i class="dot"></i>Academic calendar 2026–27</p>
      <h2>Mark your <span class="hl">calendar</span>.</h2>
      <p>The whole year at a glance: workshop tracks, discussion rooms, pitch-build days and hackathons. Each marked day is a two-hour session.</p>
    </div>
    <div class="cal-keys">${keyDates.map(keyDateCard).join('')}</div>
    <div class="cal-grid">${grids.join('')}</div>
    <div class="card cal-legend reveal"><h3>Tracks and dates</h3><ul>${legend}</ul>
      <p class="p-note">Design (online) sessions are planned too; dates to be announced. Dates may shift, so check back here before you plan around one.</p></div>
  </div>
</section>`;
};
