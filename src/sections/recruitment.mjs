// The first event of the reboot: recruitments, open from the launch on 14 December until 30 December.
// Shared by the Events page and the Home page so both always say the same thing.
import { launchDate, recruitmentEnds } from '../data/calendar.mjs';
import { dateParts, arrow } from '../lib.mjs';

const recStart = dateParts(launchDate), recEnd = dateParts(recruitmentEnds);
// The daily rebuild flips this off after the deadline, which removes the card and the home tile.
export const recruiting = new Date().toISOString().slice(0, 10) <= recruitmentEnds;
export const recruitmentCard = !recruiting ? '' : `
<article class="card event c-blue reveal" id="recruitments">
  <div class="date-block"><b>${recStart.d}</b><span>${recStart.mon} ${recStart.y}</span></div>
  <div>
    <div class="ev-meta"><span class="chip blue">Recruitment drive</span><span>${recStart.d} ${recStart.mon} – ${recEnd.d} ${recEnd.mon}</span><span>Online · takes 2 minutes</span></div>
    <h3>Core Team Applications open</h3>
    <p>The first event of the reboot. Apply for the core team, or join as a member or volunteer, and be part of the first batch that shapes the club.</p>
    <div class="ev-tags"><span class="chip green">Free</span><span class="chip">All branches</span><span class="chip">Beginner friendly</span></div>
  </div>
  <div class="ev-act"><a class="btn btn-ink" href="join.html#core">Apply now ${arrow}</a><div class="seats"><span>Open until ${recEnd.d} ${recEnd.mon}</span></div></div>
</article>`;
