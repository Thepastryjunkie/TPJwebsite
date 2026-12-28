import { preference } from './settings.js';
import { escape, link, icon, panel, empty } from './ui.js';
import { samples, fixture, signIn } from './record-api.js';

const shortcuts = [['shopping-bag','Orders','orders'],['package','Products','items'],['photo','Image Library','images'],['folders','Records','records'],['calendar-event','Calendar','calendar'],['bell','Needs attention','attention']];
const days = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
const unavailable = '<span class="tpj-home-unavailable">Unavailable</span>';
const metricValue = value => samples ? escape(value) : unavailable;

function cardHeader(title, target, detail) {
  return `<div class="tpj-home-cardhead"><div><h2 class="card-title mb-1">${escape(title)}</h2><div class="text-secondary small">${escape(detail)}</div></div>${link(target, '<span class="visually-hidden">View ' + escape(title) + '</span>↗', 'btn btn-sm btn-icon btn-ghost-secondary tpj-home-cardlink')}</div>`;
}
function metric(label, value, glyph, target, note, accent = '') {
  return `<article class="card tpj-home-metric ${accent}"><div class="card-body"><div class="d-flex align-items-start justify-content-between gap-2"><span class="tpj-home-metric-label">${escape(label)}</span><span class="tpj-home-icon">${icon(glyph)}</span></div><div class="tpj-home-value">${value}</div><div class="tpj-home-metric-foot"><span class="small text-secondary">${escape(note)}</span>${link(target, 'View details ↗', 'stretched-link small fw-semibold')}</div></div></article>`;
}
function chart(title, first, second, target, span, dateLabels=days, detail=null, available=false) {
  const valid=available && Array.isArray(first) && first.length===7 && first.every(Number.isFinite) && (!second || second.length===7 && second.every(Number.isFinite));
  if (!valid) return `<article class="card ${span}"><div class="card-body">${cardHeader(title,target,detail || "Last seven days")}<div class="tpj-home-nochart text-secondary" role="status">Verified chart data unavailable.</div></div></article>`;
  if ([...first,...(second||[])].some(v=>v<0)) return `<article class="card ${span}"><div class="card-body">${cardHeader(title,target,detail || "Last seven days")}<div class="table-responsive"><table class="table table-sm"><thead><tr><th>Date</th><th>Current</th>${second?"<th>Previous</th>":""}</tr></thead><tbody>${first.map((v,i)=>`<tr><td>${escape(dateLabels[i])}</td><td>${cash(v*100)}</td>${second?`<td>${cash(second[i]*100)}</td>`:""}</tr>`).join("")}</tbody></table></div><p class="small text-secondary mb-0">Signed amounts shown because refunds produce negative net sales.</p></div></article>`;
  const max = Math.max(1, ...first, ...(second || []));
  const format = samples ? money : n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
  const labels = second ? [format, format] : [String, String];
  const legend = second ? '<span><i class="tpj-home-swatch current"></i>'+ (samples?'This week':'Current period') +'</span><span><i class="tpj-home-swatch previous"></i>'+ (samples?'Previous week':'Previous period') +'</span>' : '<span><i class="tpj-home-swatch previous"></i>Daily orders</span><span><i class="tpj-home-swatch current"></i>Peak day</span>';
  return `<article class="card ${span}"><div class="card-body">${cardHeader(title, target, detail || (second ? 'Last seven days · USD' : 'Last seven days · Orders received'))}
  ${valid ? `<div class="tpj-home-legend">${legend}</div><div class="tpj-home-chart" role="img" aria-label="${escape(title + ': ' + dateLabels.map((d,i) => d + ' ' + labels[0](first[i]) + (second ? ', previous ' + labels[1](second[i]) : '')).join('; '))}"><div class="tpj-home-chart-grid" aria-hidden="true">${[1, 0.75, 0.5, 0.25, 0].map(f => `<div><span>${second ? money(Math.round(max*f)) : Math.round(max*f)}</span></div>`).join('')}</div><div class="tpj-home-plot" aria-hidden="true">${first.map((v,i) => `<div class="tpj-home-day"><div class="tpj-home-bararea">${second ? `<span class="tpj-home-bar previous" style="height:${100*second[i]/max}%" title="${dateLabels[i]} previous: ${labels[1](second[i])}"></span>` : ''}<span class="tpj-home-bar ${second || v===max ? 'current' : 'previous'}" style="height:${100*v/max}%" title="${dateLabels[i]}: ${labels[0](v)}"><small>${labels[0](v)}</small></span></div><span class="tpj-home-daylabel">${dateLabels[i]}</span></div>`).join('')}</div></div>` : '<div class="tpj-home-nochart text-secondary" role="status">No verified chart data is available in this preview.</div>'}</div></article>`;
}
export function home() {
  const hour = Number(new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',hourCycle:'h23'}).format(new Date()));
  const greeting = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
  return `<div class="tpj-home">
  <section class="welcome tpj-home-welcome" aria-labelledby="tpj-home-greeting">
    <div class="tpj-home-sprinkle-field" aria-hidden="true"></div><img class="tpj-art tpj-welcome" src="/pages/owner-next/images/brand/tpj-dashboard-welcome.png" alt="" aria-hidden="true">
    <div class="tpj-home-intro"><h1 id="tpj-home-greeting">Good ${greeting}, ${escape(preference('My account', 'Display name', 'Baker'))}!</h1><p class="mb-3">Here’s what’s cooking today.</p><div class="tpj-home-intro-actions">${link('orders','View orders','btn btn-primary')}${link('calendar','Open calendar','btn btn-outline-primary')}</div><p class="tpj-home-mode mb-0" id="tpj-home-mode" role="status">Owner records · Financial reporting unavailable</p></div>
  </section>
<button class="btn btn-ghost-secondary btn-sm" id="tpj-home-refresh">Refresh</button>
  <div id="tpj-home-data">${connectedGrid({})}</div></div>`;
}
const count = n => Number.isSafeInteger(n) && n >= 0 ? String(n) : 'Unavailable';
const e = v => escape(v ?? 'Unavailable');
const day = d => /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}) : 'Date unavailable';
const today = () => new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const shift = (d,n) => new Date(Date.parse(d+'T00:00:00Z')+n*86400000).toISOString().slice(0,10);
const labels = {payment:'Payment reviews',cancellation:'Cancellation requests',notification:'Delivery issues',inquiry:'New inquiries'};
const list = value => Array.isArray(value) ? value : null;
const sum = values => values.reduce((a,b)=>a+b,0);
function attentionCounts(data) {
  const c = data?.counts;
  return c && Object.keys(labels).every(k=>Number.isSafeInteger(c[k]) && c[k]>=0) ? c : null;
}
function pct(n, max) { return Number.isFinite(n) && Number.isFinite(max) && max>0 ? Math.min(100,Math.max(0,100*n/max)) : 0; }
function progress(value,max,color='primary',label='Progress') {
  const p=pct(value,max);
  return `<div class="progress progress-sm"><div class="progress-bar bg-${color}" role="progressbar" aria-label="${e(label)}" aria-valuenow="${p.toFixed(1)}" aria-valuemin="0" aria-valuemax="100" style="width:${p}%"></div></div>`;
}
function status(message) { return `<p class="text-secondary small mb-0" role="status">${e(message)}</p>`; }
function rows(items, message) {
  if (!Array.isArray(items)) return status('Data unavailable.');
  if (!items.length) return status(message);
  return `<div class="list-group list-group-flush">${items.slice(0,5).map(([title,description,tag])=>`<div class="list-group-item px-0 py-2"><div class="d-flex gap-2 align-items-start"><div class="flex-fill min-w-0"><div class="fw-medium">${e(title)}</div><div class="small text-secondary">${e(description)}</div></div>${tag?`<span class="badge bg-secondary-lt text-secondary text-wrap">${e(tag)}</span>`:''}</div></div>`).join('')}</div>`;
}

const cash = cents => Number.isFinite(cents) ? new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100) : 'Unavailable';
function value(v) { return v==='Unavailable' ? unavailable : escape(v); }
function connectedCard(title,target,detail,span,body){return `<article class="card ${span} tpj-home-summary"><div class="card-body">${cardHeader(title,target,detail)}${body}</div></article>`;}
function connectedTraffic(data){
  if(!data) return status('Traffic data unavailable.');
  if(!data.enabled) return status('Website analytics are not enabled.');
  let result;try{result=globalThis.TPJHomeInsights.trafficRows(data.views);}catch{return status('Traffic summary unavailable.');}
  if(!result.total)return status('No recorded page loads this month.');
  const colors=['#a32756','#eab6cc','#986b53','#7b6974','#d8bda6'];let offset=0;
  const stops=result.rows.map((r,i)=>{const from=offset;offset+=r.share;return `${colors[i]} ${from}% ${offset}%`;}).join(',');
  return `<div class="tpj-home-traffic"><div class="tpj-home-ring" style="background:conic-gradient(${stops})" role="img" aria-label="Recorded page-load share"><div><strong>${result.total}</strong><span>page loads</span></div></div><div class="tpj-home-sources">${result.rows.map((r,i)=>`<div class="tpj-home-source"><span><i class="tpj-home-swatch" style="background:${colors[i]}"></i>${e(r.page)}</span><strong>${r.share.toFixed(1)}%</strong><div class="progress progress-sm"><div class="progress-bar" style="width:${pct(r.share,100)}%;background:${colors[i]}" role="progressbar" aria-label="${e(r.page)}" aria-valuenow="${r.share.toFixed(1)}" aria-valuemin="0" aria-valuemax="100"></div></div></div>`).join('')}</div></div><p class="small text-secondary mt-2 mb-0">Referral sources are not recorded by this analytics system.</p>`;
}
function connectedGrid(data){
  const h=data.home, totals=h?.salesEvidence?.totals, ac=attentionCounts(data.attention), balance=h?.revenueBalance;
  const volumeRows=list(h?.volume),through=h?.volumeThrough;
  const validVolume=volumeRows && /^\d{4}-\d{2}-\d{2}$/.test(through||'') && volumeRows.every(r=>typeof r.day==='string'&&Number.isSafeInteger(r.count)&&r.count>=0);
  const dates=validVolume?Array.from({length:7},(_,i)=>shift(through,i-6)):days;
  const volumes=validVolume?dates.map(d=>volumeRows.find(r=>r.day===d)?.count??0):null;
  const cur=list(h?.salesEvidence?.rows), prev=list(data.previous?.rows);
  const validSales=cur&&prev&&cur.length===prev.length&&cur.length>=7&&cur.every(r=>Number.isFinite(r.net_sales_cents))&&prev.every(r=>Number.isFinite(r.net_sales_cents));
  const salesDates=validSales?cur.slice(-7).map(r=>day(r.period)):days;
  const nowSales=validSales?cur.slice(-7).map(r=>r.net_sales_cents/100):null, pastSales=validSales?prev.slice(-7).map(r=>r.net_sales_cents/100):null;
  const ops=data.operations, inventory=list(data.inventory?.stock);
  const low=inventory?.filter(s=>Number.isFinite(s.quantity_milli)&&s.quantity_milli<=0);
  const calendar=list(data.calendar?.bookings)&&list(data.calendar?.events)?[...data.calendar.bookings.map(r=>[r.date,count(r.count)+' order record(s)','Booking']),...data.calendar.events.map(r=>[r.date,r.title||'Event',r.publication||'Status unknown'])].sort((a,b)=>String(a[0]).localeCompare(String(b[0]))).map(([d,t,tag])=>[day(d),t,tag]):null;
  const activity=list(ops?.activity)?.map(r=>[r.reference||r.area||'Activity',r.action||'Activity recorded',r.area]);
  const campaigns=list(ops?.campaigns)?.map(r=>[r.name||'Campaign',r.starts_at?day(String(r.starts_at).slice(0,10)):'Date unavailable',r.state]);
  const tickets=ops?.tickets;
  return `<div class="grid grid-bento tpj-home-grid">
    <section class="tpj-span-8 tpj-home-metrics" aria-label="Business overview">
      ${metric('Net sales · month to date',value(cash(totals?.net_sales_cents)),'chart-bar','reports',totals?.incomplete?'Recorded evidence incomplete':'Verified sales unavailable','tpj-home-sales')}
      ${metric('Active orders',value(count(data.orders?.active)),'shopping-bag','orders',Number.isSafeInteger(data.orders?.scheduled)?data.orders.scheduled+' scheduled separately':'Unmarked active records')}
      ${metric('Revenue balance',value(cash(balance?.cents)),'wallet','payments',balance?.statement_at?'Last confirmed · '+day(balance.statement_at.slice(0,10)):'No confirmed balance available')}
      ${metric('Needs attention',value(count(data.attention?.total)),'bell','attention',ac?'Unresolved action items':'Action queue unavailable','tpj-home-attention')}
    </section>
    <article class="card tpj-span-4 tpj-home-quick"><div class="card-body"><h2 class="card-title mb-1">Quick actions</h2><p class="text-secondary small mb-3">Create, plan and keep baking.</p><div class="tpj-home-shortcuts">${shortcuts.map(([glyph,label,id])=>link(id,icon(glyph)+'<span>'+escape(label)+'</span>','btn btn-outline-primary btn-animate-icon btn-animate-icon-pulse flex-column')).join('')}</div></div></article>
    ${chart('Order volume',volumes,null,'orders','tpj-span-7',dates.map(day),'Last seven UTC days · order requests',Boolean(validVolume))}
    ${chart('Net sales comparison',nowSales,pastSales,'reports','tpj-span-5',salesDates,'Latest seven matched days of equal reporting periods'+(totals?.incomplete||data.previous?.totals?.incomplete?' · incomplete evidence':''),Boolean(validSales))}
    ${connectedCard('Website traffic','reports','Share of recorded page loads · month to date','tpj-span-5',connectedTraffic(data.traffic))}
    ${connectedCard('Upcoming schedule','calendar','Next seven days · active order history','tpj-span-4',rows(calendar,'No upcoming active order records.')+(Number.isSafeInteger(ops?.productionCount)?`<p class="small text-secondary mt-2 mb-0">${ops.productionCount} planned production tasks</p>`:''))}
    ${connectedCard('Inventory health','inventory','Tracked stock · zero or negative quantity','tpj-span-3',inventory?`<strong class="tpj-home-summary-value">${low.length} out of stock</strong>${rows(low.map(s=>[s.name,`${s.quantity_milli/1000} ${s.unit||''}`,'Review']),inventory.length?'No out-of-stock records.':'No tracked stock records.')}${link('recipes','Recipe Manager →','btn btn-sm btn-ghost-primary mt-2')}`:status('Stock quantities unavailable.'))}
    ${connectedCard('Recent activity','orders','Active order register','tpj-span-4',rows(activity,'No recorded activity.'))}
    ${connectedCard('Upcoming campaigns','seasonal','Draft and published campaigns','tpj-span-4',rows(campaigns,'No upcoming campaigns.'))}
    ${connectedCard('Event performance','events','Paid tickets and check-ins','tpj-span-4',tickets&&Number.isSafeInteger(tickets.issued)&&Number.isSafeInteger(tickets.checked_in)?`<strong class="tpj-home-summary-value">${tickets.issued} tickets issued</strong><p class="small text-secondary mb-2">${tickets.checked_in} checked in</p>${progress(tickets.checked_in,tickets.issued,'primary','Check-in share')}`:status('Ticket performance unavailable.'))}
  </div>`;
}

export function mountHome(main,api){
 const refresh=main.querySelector('#tpj-home-refresh'),mode=main.querySelector('#tpj-home-mode'),grid=main.querySelector('#tpj-home-data');
 async function read(){
   refresh.disabled=true;
   try{
     const data=await api.summary();
     if(!grid.isConnected)return;
     grid.innerHTML=connectedGrid(data);
     mode.textContent='Order history includes earlier tests. Sales and balances are withheld until verified.';
   }catch{mode.textContent='Order activity unavailable.';grid.innerHTML=connectedGrid({});}
   finally{refresh.disabled=false;}
 }
 refresh.onclick=read;read();
}
export function connectedSearch(api,names){
  panel('Global search','<input type="search" class="form-control mb-2" aria-label="Search" placeholder="Search workspaces and order history"><p class="small text-secondary" role="status" data-search-status>Type at least two characters to search order records.</p><div class="list-group" data-search-results></div>');
  const dialog=document.querySelector('#dialog'),field=dialog.querySelector('input'),results=dialog.querySelector('[data-search-results]'),statusEl=dialog.querySelector('[data-search-status]');
  let timer,seq=0;
  function local(q){return Object.entries(names).filter(([,name])=>name.toLowerCase().includes(q.toLowerCase())).slice(0,12).map(([id,name])=>[id,name,'Workspace']);}
  function draw(values){if(!results.isConnected)return;results.innerHTML=values.length?values.map(([id,name,kind])=>link(id,`<span class="fw-medium">${e(name)}</span><span class="small text-secondary d-block">${e(kind)}</span>`,'list-group-item list-group-item-action')).join(''):empty('No matches');}

 field.oninput=()=>{
   const q=field.value.trim(),turn=++seq;
   clearTimeout(timer);draw(local(q));statusEl.textContent='Workspaces';
   if(q.length<2)return;
   timer=setTimeout(async()=>{
     try{
       const data=await api.register('business/orders?'+new URLSearchParams({q:q.slice(0,120),offset:0}));
       if(turn!==seq||!results.isConnected)return;
       draw([...local(q),...data.orders.map(r=>['orders',r.reference+' · '+r.customerName,'Order register'])]);
       statusEl.textContent='Workspaces and order history';
     }catch{if(turn===seq)statusEl.textContent='Order search unavailable.';}
   },300);
 };
 field.oninput();
}
export function connectedNotices(api){
 panel('Needs Attention','<div data-attention>Loading…</div>',true);
 const box=document.querySelector('#drawer [data-attention]');
 api.register('business/orders?attention=1&offset=0').then(d=>{
  box.innerHTML=rows(d.orders.map(r=>[r.reference||r.id,r.attentionReasons.join(' · '),r.stage]),'No unresolved orders')+link('attention','See all','btn mt-3');
 }).catch(()=>box.textContent='Order alerts unavailable.');
}
