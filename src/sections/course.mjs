// Small helpers so Events and Home describe a multi-day course the same way.
import { courses, courseDates, coursePage } from '../data/courses.mjs';
import { dateParts, esc } from '../lib.mjs';

// { d: '22–30', mon: 'Dec', text: '22–30 Dec · 8 sessions', n: 8 } for a course event, or null for an ordinary event.
export const courseSpan = (e) => {
  if (!courses[e.id]) return null;
  const ds = courseDates(e.id), a = dateParts(ds[0]), z = dateParts(ds[ds.length - 1]);
  const d = `${a.d}–${z.d}`, mon = a.mon === z.mon ? a.mon : `${a.mon}–${z.mon}`;
  return { d, mon, y: z.y, n: ds.length, text: `${a.d}${a.mon === z.mon ? '' : ' ' + a.mon}–${z.d} ${z.mon} · ${ds.length} sessions` };
};

// The date block of an event card: a single day, or a range for a course.
export const dateBlock = (e, withYear = true) => {
  const s = courseSpan(e);
  if (s) return `<div class="date-block range"><b>${s.d}</b><span>${s.mon}${withYear ? ' ' + s.y : ''}</span></div>`;
  const d = dateParts(e.date);
  return `<div class="date-block"><b>${d.d}</b><span>${d.mon}${withYear ? ' ' + d.y : ''}</span></div>`;
};

// Link to the curriculum page plus one chip per day (each jumps to that day), for a course event; '' otherwise.
export const courseTimeline = (e) => {
  if (!courses[e.id]) return '';
  const ds = courseDates(e.id);
  return `<div class="course-strip"><a class="link" href="${coursePage(e.id)}">See the day-by-day timeline →</a>
    <div class="cs-days" aria-label="Sessions">${ds.map((iso, n) => { const p = dateParts(iso); return `<a class="chip" href="${coursePage(e.id)}#day-${n + 1}" title="${esc(courses[e.id].days[n].title)}">Day ${n + 1} · ${p.d} ${p.mon}</a>`; }).join('')}</div></div>`;
};
