const days = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
import { $, escape, link, table, stats, panel, toast, empty } from './ui.js';
import { switcher } from './shared.js';
import { preference } from './settings.js';
export function calendar(host,api){
  let daily={},generation=0;
  let entries=[];
  let cursor = new Date(),
    focus = new Date(),
    view = 'Month';
  const iso = (d) =>
    [
      String(d.getFullYear()).padStart(4, '0'),
      String(d.getMonth() + 1).padStart(2, '0'),
      String(d.getDate()).padStart(2, '0'),
    ].join('-');
  const shift = (d, n) => {
    const next = new Date(d);
    next.setDate(next.getDate() + n);
    return next;
  };
  host.innerHTML = `<div class="d-flex gap-2 flex-wrap align-items-center mb-2"><button class="btn" aria-label="Previous month">‹</button><strong id="month"></strong><button class="btn" aria-label="Next month">›</button>
 <input class="form-control w-auto ms-auto" aria-label="Choose date" type="date"></div><div class="btn-group mb-3" role="group" aria-label="Schedule view">${['Day', 'Week', 'Month', 'List'].map((v) => `<button class="btn" data-period="${v}">${v}</button>`).join('')}</div>
<div class="calendar-grid card mb-2"></div><div data-agenda></div>
 <p data-capacity aria-live="polite">${api?'Reading calendar…':'Calendar unavailable'}</p>`;
  if(api){
    const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    focus=new Date(today+'T12:00:00');
    cursor=new Date(focus.getFullYear(),focus.getMonth(),1);
    $('input',host).value=iso(focus);
  }
  const monday = preference('Calendar & Capacity', 'Week starts on', 'Sunday') === 'Monday';
  function day(date) {
    if(api){
      const d=daily[date];
      if(!d)return;
      const rows=d.rules.map(r=>[escape(r.category),escape(r.starts+' – '+r.ends),r.occupied,r.capacity]);
      panel(escape(date),`<p>${d.blocked.allDay?'Blocked all day':d.blocked.windows.length+' blocked windows'} · ${d.bookings.length} order records</p>
        ${d.conflicts.map(c=>'<p class="alert alert-warning">'+escape(c.label)+'</p>').join('')}
        ${rows.length?table(['Category','Window','Occupied','Limit'],rows):empty('Capacity limits unavailable')}
        ${d.bookings.map(b=>'<p>'+escape(b.time)+' · '+escape(b.reference||b.request_id)+'</p>').join('')}
        ${d.events.map(e=>'<p>'+escape(e.title||'Event')+'</p>').join('')}`,true);
      return;
    }
  }
  async function draw() {
    const year = cursor.getFullYear(),
      month = cursor.getMonth();
    if(api){
      const n=++generation, status=$('[data-capacity]',host);
      const from=view==='Week'?shift(focus,-((focus.getDay()+(monday?6:0))%7)):view==='Day'?focus:cursor;
      const to=view==='Week'?shift(from,6):view==='Day'?focus:new Date(year,month+1,0);
      status.textContent='Reading calendar…';
      $('.calendar-grid',host).replaceChildren();
      $('[data-agenda]',host).replaceChildren();
      daily={};
      try{
        const result=await api.calendar(iso(from),iso(to));
        if(n!==generation||!host.isConnected)return;
        daily=result.daily;
        entries=result.bookings.map(r=>({date:r.date,label:r.count+" order(s)"})).map(r=>[r.date,escape(r.label),'']);
        status.textContent=Object.values(daily).reduce((s,d)=>s+d.bookings.length,0)+' order records · Central time · Historical tests included';
      }catch{if(n===generation)status.textContent='Calendar unavailable. Select the period to retry.';return;}
    }
    $('#month').textContent = cursor.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
    const compact = ['Week', 'Day'].includes(view);
    host.querySelectorAll('[data-period]').forEach((b) => {
      b.setAttribute('aria-pressed', view === b.dataset.period);
      b.classList.toggle('btn-primary', view === b.dataset.period);
    });
    $('.calendar-grid', host).hidden = view !== 'Month';
    const agenda = $('[data-agenda]', host);
    agenda.hidden = view === 'Month';
    for (const [i, b] of Array.from(host.querySelectorAll('button:not([data-period],[data-date])'))
      .slice(0, 2)
      .entries())
      b.setAttribute(
        'aria-label',
        (i ? 'Next ' : 'Previous ') + (compact ? view.toLowerCase() : 'month'),
      );
    if (view !== 'Month') {
      const first =
        view === 'Week' ? shift(focus, -((focus.getDay() + (monday ? 6 : 0)) % 7)) : focus;
      const dates = compact
        ? Array.from({ length: view === 'Day' ? 1 : 7 }, (_, i) => iso(shift(first, i)))
        : [
            ...new Set(
              entries.filter(([d]) => d.startsWith(iso(cursor).slice(0, 7))).map(([d]) => d),
            ),
          ];
      if (compact)
        $('#month').textContent = dates[0] + (dates.length > 1 ? ' – ' + dates.at(-1) : '');
      agenda.innerHTML = dates.length
        ? `<div class="list-group mb-3">${dates
            .map(
              (date) =>
                `<div class="list-group-item"><div class="row align-items-center g-2"><div class="col-sm-4"><button class="btn btn-sm" data-date="${date}">${new Date(date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}</button></div><div class="col">${
                  entries
                    .filter((r) => r[0] === date)
                    .map(([, name, id]) => api?'<span class="d-block">'+name+'</span>':link(id, name, 'd-block'))
                    .join('') || 'No bookings'
                }</div><div class="col-auto text-secondary">${api?'Order history':'Capacity unavailable'}</div></div></div>`,
            )
            .join('')}</div>`
        : empty('No bookings this month.');
      return;
    }
    const start = (cursor.getDay() + (monday ? 6 : 0)) % 7;
    const count = new Date(year, month + 1, 0).getDate();
    $('.calendar-grid').innerHTML =
      Array.from(
        { length: 7 },
        (_, i) => `<strong>${days[(i + (monday ? 2 : 1)) % 7]}</strong>`,
      ).join('') +
      '<span></span>'.repeat(start) +
      Array.from({ length: count }, (_, i) => {
        const date = [
          year,
          String(month + 1).padStart(2, '0'),
          String(i + 1).padStart(2, '0'),
        ].join('-');
        const event = entries.find((r) => r[0] === date);
        return `<button data-date="${date}" aria-label="${date} ${event?.[1] || ''}">${i + 1}${event ? `<span class="badge bg-pink-lt d-block text-truncate">${event[1]}</span>` : ''}</button>`;
      }).join('');
  }
  host.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.period) {
      view = b.dataset.period;
      draw();
      return;
    }
    if (b.dataset.date) {
      focus = new Date(b.dataset.date + 'T12:00:00');
      cursor = new Date(focus.getFullYear(), focus.getMonth(), 1);
      return day(b.dataset.date);
    }
    if (['Day', 'Week'].includes(view)) {
      focus = shift(
        focus,
        (view === 'Week' ? 7 : 1) * (b.getAttribute('aria-label').startsWith('Previous') ? -1 : 1),
      );
      cursor = new Date(focus.getFullYear(), focus.getMonth(), 1);
      draw();
      return;
    }
    cursor.setMonth(
      cursor.getMonth() + (b.getAttribute('aria-label').startsWith('Previous') ? -1 : 1),
    );
    focus = new Date(cursor);
    draw();
  };
  $('input', host).onchange = async (e) => {
    if (!e.target.value) return;
    cursor = new Date(e.target.value + 'T12:00:00');
    focus = new Date(cursor);
    cursor.setDate(1);
    const date=e.target.value;
    await draw();
    if(date===e.target.value&&host.isConnected)day(date);
  };
  draw();
}
