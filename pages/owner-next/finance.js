import {weeklyHours,productionPlanner} from './schedule.js';
const days = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
import { $, escape, link, table, stats, panel, toast, empty } from './ui.js';
import { switcher } from './shared.js';
import { preference } from './settings.js';
export function calendar(host,api){
  let daily={},generation=0;
  let entries=[];
  const planning=productionPlanner(host,api,draw);
  const labels={menu_delivery:'Menu delivery',menu_pickup:'Menu pickup',rush:'Rush',cake_builder:'Cake Builder'};
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago'}).format(new Date());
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
<div class="d-flex gap-2 flex-wrap mb-3"><button class="btn" data-today>Today</button><button class="btn" data-hours>Weekly business hours</button>
 <select class="form-select w-auto" aria-label="Calendar filter" data-filter><option value="">All entries</option><option value="orders">Reservations</option><option value="tasks">Production tasks</option><option value="events">Events</option><option value="closures">Closures and conflicts</option></select></div>
 <div data-summary></div><div class="calendar-grid card mb-2"></div><div data-agenda></div>
 <div data-planning></div><p data-capacity aria-live="polite">${api?'Reading calendar…':'Calendar unavailable'}</p>`;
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
      const rows=d.rules.map(r=>[escape(labels[r.category]),escape(r.starts+' – '+r.ends),r.occupied,r.capacity,Math.max(0,r.capacity-r.occupied)]);
      const drawer=panel(escape(date),`<p>${d.blocked.allDay?'Blocked all day':d.blocked.windows.length+' blocked windows'} · ${d.bookings.length} order records</p>
        ${d.conflicts.map(c=>'<p class="alert alert-warning">'+escape(c.label)+'</p>').join('')}
        ${rows.length?table(['Category','Window','Occupied','Limit','Remaining'],rows):empty('No capacity limits set')}
        ${Object.entries(d.hours).map(([k,h])=>'<p class="text-capitalize">'+k+' '+(h===null?'unrestricted':h.map(w=>w.start+' - '+w.end).join(', ')||'closed')+'</p>').join('')}
        ${d.tasks.map(t=>'<p>'+t.starts+' - '+t.ends+' '+escape(t.title)+'</p>').join('')}
        <form data-limit class="card card-body my-3">
         <h3>Production capacity</h3><p>Full windows prevent new requests and approvals. Existing reservations remain in place.</p>
         <label class="form-label">Repeat<select name="scope" class="form-select"><option value="date">This date only</option><option value="weekly">Every ${new Date(date+'T12:00:00').toLocaleDateString('en-US',{weekday:'long'})}</option></select></label>
         <select aria-label="Order type" name="category" class="form-select mb-2"><option value="cake_builder">Cake Builder</option><option value="menu_pickup">Menu pickup</option><option value="menu_delivery">Delivery</option><option value="rush">Rush</option></select>
         <label>Start<input class="form-control" required type="time" name="starts" value="09:00"></label>
         <label>End<input class="form-control" required type="time" name="ends" value="17:00"></label>
         <label>Maximum orders<input class="form-control" required type="number" min="0" max="1000" name="capacity"></label>
         <button class="btn btn-primary mt-2">Save capacity limit</button>
         ${d.rules.map((r,i)=>'<button type="button" class="btn mt-2" data-edit="'+i+'">Edit '+escape(labels[r.category]+' '+r.starts+'-'+r.ends)+'</button><button type="button" class="btn mt-2" data-remove="'+i+'">Remove '+escape(labels[r.category]+' '+r.starts+'–'+r.ends)+(r.weekday!=null?' (weekly)':'')+'</button>').join('')}
         <output role="alert"></output>
        </form>
        ${d.bookings.map(b=>'<p>'+escape(b.time)+' · '+escape(b.reference||b.request_id)+' '+escape(b.booking)+' '+escape(labels[b.category])+'</p>').join('')}
        ${d.events.map(e=>'<p>'+escape(e.title||'Event')+'</p>').join('')}`,true);
      const form=document.querySelector('#drawer [data-limit]');
      const save=async body=>{
        form.inert=true;
        try{await api.operation('capacity','',body);drawer.hide();toast('Capacity updated');await draw()}
        catch(e){form.querySelector('output').textContent=e.message}
        finally{form.inert=false}
      };
      let editing;
      form.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{
        editing=d.rules[b.dataset.edit];
        for(const k of ['category','starts','ends','capacity'])form.elements[k].value=editing[k];
        form.elements.scope.value=editing.date?'date':'weekly';
        form.querySelector('button:not([type])').textContent='Update capacity limit';
        form.elements.scope.focus();
      });
      form.onsubmit=e=>{
        e.preventDefault();
        const {scope,...v}=Object.fromEntries(new FormData(form));
        const weekly=scope==='weekly',weekday=weekly?new Date(date+'T12:00:00').getDay():null;
        const rule=editing||d.rules.find(r=>r.weekday===weekday&&r.category===v.category&&r.starts===v.starts&&r.ends===v.ends);
        if((weekly||rule?.weekday!=null)&&!confirm('Apply this change to the repeating capacity schedule?'))return;
        save({...v,date:weekly?null:date,weekday,capacity:Number(v.capacity),...(rule?{action:'edit',id:rule.id,expected:rule,expectedCapacity:rule.capacity}:{action:'set'})});
      };
      form.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
        const rule=d.rules[b.dataset.remove];
        if(confirm('Remove the selected capacity rule?'))save({action:'remove',id:rule.id,expectedCapacity:rule.capacity});
      });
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
        const [result,plan]=await Promise.all([api.calendar(iso(from),iso(to)),api.operation('productionPlan',iso(from)+'/'+iso(to))]);
        if(n!==generation||!host.isConnected)return;
        daily=result.daily;
        const dates=Object.values(daily),filter=$('[data-filter]',host).value;
        entries=[];
        for(const d of dates){
          d.tasks=plan.tasks.filter(t=>t.date===d.date);
          const add=(kind,label,color)=>{if(!filter||filter===kind)entries.push([d.date,escape(label),color])};
          for(const b of d.bookings)add('orders',b.time+' '+labels[b.category]+' '+(b.reference||b.request_id),'pink');
          for(const t of d.tasks)add('tasks',t.starts+' '+t.title,'blue');
          for(const e of d.events)add('events',(e.continuesFrom?' ... ':'')+(e.title||'Event')+(e.continuesTo?' ...':'')+' ('+e.publication+')','green');
          if(d.blocked.allDay||d.blocked.windows.length)add('closures',d.blocked.allDay?'Blocked all day':d.blocked.windows.map(w=>w.start+'-'+w.end).join(', '),'red');
          for(const c of d.conflicts)add('closures',c.label,'red');
        }
        $('[data-summary]',host).innerHTML=stats([['Reservations',dates.flatMap(d=>d.bookings).length,'calendar'],['Scheduled tasks',plan.tasks.filter(t=>t.date).length,'clock'],['Events',new Set(result.events.map(e=>e.page_id)).size,'calendar'],['Conflicts',dates.flatMap(d=>d.conflicts).length,'clock']]);
        planning($('[data-planning]',host),plan,daily,()=>iso(focus));
        $('input',host).value=iso(focus);
        status.textContent=Object.values(daily).reduce((s,d)=>s+d.bookings.length,0)+' order records · Central time · Historical orders excluded';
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
                    .join('') || 'No entries'
                }</div><div class="col-auto text-secondary">${'View day'}</div></div></div>`,
            )
            .join('')}</div>`
        : empty('No matching entries this month.');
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
        const events = entries.filter((r) => r[0] === date);
        return `<button data-date="${date}" aria-pressed="${date===iso(focus)}" ${date===today?'aria-current="date"':''} aria-label="${date} ${events.length} entries">${i+1}${events.slice(0,3).map(([,title,color])=>`<span class="badge bg-${color}-lt d-block text-truncate">${title}</span>`).join('')}${events.length>3?'+'+(events.length-3):''}</button>`;
      }).join('');
  }
  host.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if(b.hasAttribute('data-hours'))return weeklyHours(api,draw);
    if(b.hasAttribute('data-today')){focus=new Date(today+'T12:00:00');cursor=new Date(focus.getFullYear(),focus.getMonth(),1);return draw()}
    if (b.dataset.period) {
      view = b.dataset.period;
      draw();
      return;
    }
    if (b.dataset.date) {
      focus = new Date(b.dataset.date + 'T12:00:00');
      cursor = new Date(focus.getFullYear(), focus.getMonth(), 1);
      $('input',host).value=b.dataset.date;
      host.querySelectorAll('[data-date]').forEach(x=>x.setAttribute('aria-pressed',x===b));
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
  $('[data-filter]',host).onchange=draw;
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
