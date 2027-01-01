// One page per course: a day-by-day curriculum with the calendar date of every session.
import { courses, courseDates, coursePage } from '../data/courses.mjs';
import { site } from '../data/site.mjs';
import { icon } from '../icons.mjs';
import { esc, dateParts, ctaBand, arrow } from '../lib.mjs';

const COLORS = ['blue', 'red', 'yellow', 'green'];

const dayCard = (d, n, date) => {
  const c = COLORS[n % 4], p = dateParts(date);
  return `<article class="card course-day c-${c} reveal" id="day-${n + 1}">
  <header>
    <div class="date-block"><b>${p.d}</b><span>${p.mon}</span></div>
    <div><p class="eyebrow" style="margin:0 0 4px"><i class="dot"></i>Day ${n + 1} · ${p.dow}</p><h3 style="margin:0">${esc(d.title)}</h3></div>
  </header>
  <div class="cd-blocks">${d.blocks.map((b) => `<section><h4>${esc(b.h)}${b.online ? ' <span class="chip yellow">Online session</span>' : ''}</h4><ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></section>`).join('')}</div>
</article>`;
};

const page = ([id, c]) => {
  const dates = courseDates(id), a = dateParts(dates[0]), z = dateParts(dates[dates.length - 1]);
  const range = `${a.d}${a.mon === z.mon ? '' : ' ' + a.mon}–${z.d} ${z.mon} ${z.y}`;
  const body = `
<section class="page-hero ph-blue">
  <div class="container">
    <p class="crumb"><a href="events.html#${esc(id)}">${icon('arrow-left', 16)} Events</a></p>
    <p class="eyebrow"><i class="dot"></i>Course · ${dates.length} sessions</p>
    <h1>${esc(c.title)}</h1>
    <p class="lead">${esc(c.lead)}</p>
    <div class="ev-facts">
      <span>${icon('calendar', 18)} ${range}</span>
      <span>${icon('clock', 18)} ${dates.length} sessions of ${esc(c.sessionLength)}</span>
      <span>${icon('map-pin', 18)} ${esc(c.venue)}</span>
      <span>${icon('users', 18)} Free · beginners welcome</span>
    </div>
    <p style="margin-top:20px"><a class="btn btn-ink" href="events.html#${esc(id)}">Register ${arrow}</a></p>
  </div>
  <div class="hero-shapes" aria-hidden="true"><i class="s s1"></i><i class="s s2"></i><i class="s s3"></i></div>
</section>

<nav class="ev-subnav" aria-label="Days"><div class="container">${c.days.map((d, n) => `<a href="#day-${n + 1}">Day ${n + 1}</a>`).join('')}</div></nav>

<section class="section">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow"><i class="dot"></i>Curriculum</p><h2>Eight days, <span class="hl">zero to deployed</span>.</h2>
      <p>Each session runs for ${esc(c.sessionLength)}. The first days build the mental model; the last days put a real backend on Google Cloud and Firebase.</p></div>
    <div class="course-days">${c.days.map((d, n) => dayCard(d, n, dates[n])).join('')}</div>
  </div>
</section>

${ctaBand({ title: 'Reserve your seat.', text: 'Free, hands-on and beginner friendly. Register once and your ticket covers every session.', primary: ['events.html#' + id, 'Register'], secondary: ['events.html#calendar', 'See the full calendar'] })}
`;
  return {
    path: coursePage(id), nav: 'events', title: c.title,
    description: `${c.title} at GDG on Campus GITAM: ${dates.length} daily sessions, ${range}, ${c.venue}. Full day-by-day curriculum.`,
    body,
    jsonld: [{
      '@context': 'https://schema.org', '@type': 'Course', name: c.title, description: c.lead,
      provider: { '@type': 'Organization', name: site.name, url: site.url },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', startDate: dates[0], endDate: dates[dates.length - 1], location: { '@type': 'Place', name: c.venue, address: site.location } }
    }]
  };
};

export default Object.entries(courses).map(page);
