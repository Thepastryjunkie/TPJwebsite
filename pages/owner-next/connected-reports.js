import { escape, stats, table, panel } from './ui.js';
const money = n => Number.isSafeInteger(n) ? new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n/100) : 'Unavailable';
export function reportEvidence(data){
 const evidence=data?.salesEvidence;
 if(data?.ok!==true || !evidence || !Array.isArray(evidence.rows) || !evidence.totals || !evidence.rows.every(r=>typeof r.period==='string'&&Number.isSafeInteger(r.net_sales_cents)&&Number.isSafeInteger(r.sales))) return null;
 return evidence;
}
export async function connectedReports(main,api){
 main.innerHTML='<h1>Reports</h1><section class="card card-body" data-sales>Checking sales evidence...</section>';
 const sales=main.querySelector('[data-sales]');
 try{
  const data=await api('salesReport'), evidence=reportEvidence(data);
  if(!evidence)throw Error('Incomplete report');
  salesWorkspace(sales,api,data);
 }catch{sales.textContent='Verified sales unavailable.'}
 const traffic=document.createElement('section');
 traffic.className='card card-body mt-3';
 main.append(traffic);
 async function loadTraffic(){
  try{
   const data=await api.traffic(),c=data.carts;
   traffic.innerHTML='<h2>Website traffic</h2><p>'+escape(data.from)+' through '+escape(data.through)+' Central time. Collection is '+(data.enabled?'on':'off')+'. Page loads are not unique visitors. Draft cart counts reflect their current status for carts started in this period.</p>'+
    (data.views.length?table(['Page','Loads'],data.views.map(r=>[escape(r.page),r.views])):'<p>No recorded page loads.</p>')+
    (c.started?table(['Started','Active','Submitted','Emptied','Expired without submission'],[[c.started,c.active,c.submitted,c.emptied,c.expired_unsubmitted]]):'<p>No recorded carts.</p>')+
    '<p>Optional analytics record public page paths and random cart references. Browser privacy signals suppress collection. Turning collection off retains previous counts.</p>'+
    '<div><button class="btn" data-traffic>Turn collection '+(data.enabled?'off':'on')+'</button> <button class="btn" data-refresh>Refresh</button></div><output role="status"></output>';
   traffic.querySelector('[data-refresh]').onclick=loadTraffic;
   traffic.querySelector('[data-traffic]').onclick=async()=>{
    if(!confirm(data.enabled?'Stop recording new page and cart activity?':'Enable aggregate page and draft cart reporting for this environment?'))return;
    traffic.inert=true;
    try{await api.setTraffic(data.version,!data.enabled);await loadTraffic()}
    catch(err){traffic.querySelector('output').textContent=err.message}
    finally{traffic.inert=false}
   };
  }catch{traffic.textContent='Website traffic unavailable.'}
 }
 await loadTraffic();
 const labor=document.createElement('section');
 labor.className='card card-body mt-3';
 main.append(labor);
 const central=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago'}).format(new Date());
 labor.innerHTML=`<h2>Labor &amp; direct results</h2><p>Owner compensation is included in recorded labor. Recipe estimates, unrecorded expenses and tax are excluded. Missing evidence leaves the direct result unavailable.</p><form class="row g-2"><label class="col form-label">From<input type="date" name="from" class="form-control" value="${central.slice(0,7)}-01" required></label><label class="col form-label">Through<input type="date" name="to" class="form-control" value="${central}" required></label><label class="col form-label">Group<select name="group" class="form-select"><option value="order">Order</option><option value="day">Day</option><option value="week">Week</option><option value="product">Product</option></select></label><div class="col-auto"><button class="btn btn-primary mt-3">Apply</button></div></form><output class="text-danger" role="alert"></output><div data-direct-results></div>`;
 const directForm=labor.querySelector('form'),directHost=labor.querySelector('[data-direct-results]');let directOffset=0;
 async function direct(){try{const data=await api.directResults({...Object.fromEntries(new FormData(directForm)),offset:directOffset}),product=data.group==='product';directHost.innerHTML='<p>'+escape(data.environment)+' · '+escape(data.from)+' through '+escape(data.to)+' · '+escape(data.basis)+'</p>'+(data.rows.length?table(product?['Product','Units','Revenue','Allocated direct result']:['Order or period','Handoffs','Revenue','Recorded labor','Owner share','Ingredients','Packaging','Direct result'],data.rows.map(r=>product?[escape(r.reference),r.orders,money(r.revenue_cents),money(r.direct_result_cents)]:[escape(r.reference),r.orders,...[r.revenue_cents,r.labor_cents,r.owner_cents,r.ingredient_cents,r.packaging_cents,r.direct_result_cents].map(money)])):'<p>No comparable recorded handoffs in this period.</p>')+`<div class="btn-list"><button class="btn" data-direct-prev ${directOffset?'':'disabled'}>Previous</button><button class="btn" data-direct-next ${data.more?'':'disabled'}>Next</button></div>`;directHost.querySelector('[data-direct-prev]').onclick=()=>{directOffset=Math.max(0,directOffset-100);direct()};directHost.querySelector('[data-direct-next]').onclick=()=>{directOffset+=100;direct()};}catch(e){labor.querySelector('output').textContent=e.message;}}
 directForm.onsubmit=e=>{e.preventDefault();directOffset=0;direct()};await direct();
 const ledger=document.createElement('section');
 ledger.className='card card-body mt-3';
 main.append(ledger);
 try{
  const data=await api('cashReport');
  ledger.innerHTML='<h2>Independent cash ledger</h2><p>'+escape(data.environment)+' · Last 24 months with activity, UTC. Separate from verified sales.</p>'+
    (data.rows.length?table(['Month','Received','Returned','Net'],data.rows.map(r=>[escape(r.month),money(r.received),money(r.returned),money(r.received-r.returned)])):'No independent receipts or returns.');
 }catch{ledger.textContent='Cash ledger unavailable.'}
 const profitability=document.createElement('section');
 profitability.className='card card-body mt-3';
 main.append(profitability);
 try{
  const data=await api('directCosts');
  profitability.innerHTML='<h2>Product-level direct results</h2>'+
    '<p>Estimated allocation of documented direct results by product title. It excludes taxes, tips, overhead, unrecorded costs and unlinked work.</p>'+
    (data.rows?.length?table(['Product','Handoff quantity','Revenue','Allocated direct result'],data.rows.map(r=>[escape(r.reference),r.orders,money(r.revenue_cents),money(r.direct_result_cents)])):'No comparable handoff activity in this period.');
 }catch{profitability.textContent='Product profitability unavailable until verified handoff records are available.'}
 const section=document.createElement('section');
 section.className='card card-body mt-3';
 section.textContent='Checking historical order classification...';
 main.append(section);
 try{
   const records=await api.directory();
   const tests=records.filter(o=>o.isTest===true);
   section.innerHTML='<h2>Order history excluded from financial reporting</h2><p>The frozen historical list and owner test flags exclude these orders.</p>'+
     table(['Order classification','Requests'],[['Marked test',tests.length],['Other requests',records.length-tests.length]])+
     (tests.length?table(['Test order','Date received','Stage'],tests.map(o=>[escape(o.reference||o.id),escape(o.createdAt),escape(o.stage)])):'')+
     '<p>Only settled evidence supports sales reporting.</p>';
 }catch{section.textContent='Order classification unavailable.'}
}
const sources={'':'All sources',shop:'Menu',cake_builder:'Cake Builder',independent_invoice:'Invoices',independent_card:'Independent cards',independent_cash:'Independent cash',event:'Events',gift_card_load:'Gift card loads'};
const views=['Sales Summary','Net Sales','Item Sales','Category Sales','Sales Tax','Collections & Fees','Reconciliation','Activity Log'];
function salesWorkspace(root,api,initial){
 let data=initial,view=0;
 root.innerHTML=`<h2>Verified sales</h2><form class="row g-2 mb-3 align-items-end">
 ${['from','to'].map(k=>`<label class="col-md form-label text-capitalize">${k}<input class="form-control" type="date" required name="${k}" value="${data[k]}"></label>`).join('')}
 <label class="col-md form-label">Group by<select class="form-select" name="group"><option value="day">Day</option><option value="week">Week</option><option value="month">Month</option><option value="year">Year</option></select></label>
 <label class="col-md form-label">Source<select class="form-select" name="source">${Object.entries(sources).map(([v,label])=>`<option value="${v}">${label}</option>`).join('')}</select></label>
 <label class="col-md form-label">Week starts<select name="weekStart" class="form-select">${['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map((d,i)=>`<option value="${i}" ${i===1?'selected':''}>${d}</option>`).join('')}</select></label>
 <label class="col-md form-label">Compare<select name="compare" class="form-select"><option value="">None</option><option value="previous">Previous period</option><option value="year">Previous year</option></select></label>
 <label class="col-md form-label">Item ranking<select name="rank" class="form-select"><option value="top">Most sold</option><option value="least">Least sold</option></select></label>
 <div class="col-auto"><button class="btn btn-primary mb-2">Apply filters</button></div></form>
 <output class="text-danger" role="alert"></output>
 <div class="nav-overflow"><div class="nav nav-tabs">${views.map((v,i)=>`<button class="nav-link" data-sales-view="${i}">${v}</button>`).join('')}</div></div>
 <div data-result class="pt-3"></div>`;
 const form=root.querySelector('form'),result=root.querySelector('[data-result]'),out=root.querySelector('output');
 const grid=(cols,rows)=>rows.length?table(cols,rows):'<p>No matching records for this period.</p>';
 const source=k=>escape(sources[k]||k);
 function render(){
  const {totals:t,items,categories,tax,rows,moreItems}=data.salesEvidence;
  root.querySelectorAll('[data-sales-view]').forEach((b,i)=>{
   b.classList.toggle('active',view===i);
   b.setAttribute('aria-pressed',String(view===i));
  });
  let html=`<p>${escape(data.environment)} · ${source(data.source)} · ${data.from} through ${data.to} · Central time${data.group==='week'?' · Weeks start '+['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][data.weekStart??1]:''}</p>`;
  if(data.environment==='sandbox')html+='<div class="alert alert-warning">Sandbox activity only. Excluded from production sales.</div>';
  if(t.incomplete)html+='<div class="alert alert-warning">Reconciliation pending. Unmatched receipts, disputed amounts and unresolved returns can affect these totals.</div>';
  if(data.comparison)html+=`<p>Comparison ${escape(data.comparison.from)} – ${escape(data.comparison.to)}: ${money(data.comparison.totals.net_sales_cents)} net recognized sales${data.comparison.totals.incomplete?' (reconciliation pending)':''}.</p>`;
  if(view===0){
   html+=stats([['Recognized sales',t.sales,'chart-bar'],['Gross sales',money(t.gross_cents),'wallet'],['Net sales',money(t.net_sales_cents),'wallet'],['Net tax',money(t.net_tax_cents),'chart-bar']]);
   html+=table(['Sales Summary','Amount'],[
    ['Items',money(t.items_cents)],['Services',money(t.service_cents)],['Discounts and comps',money(t.discount_cents)],
    ['Included comps',t.unknown_comps||t.missing_discount?'Unavailable':money(t.comps_cents??0)],
    ['Returns',money(t.returns_cents)],['Deferred',money(t.deferred_cents)],['Redeemed deposits',money(t.redeemed_deposits_cents)],['Unallocated',money(t.unallocated_cents)]
   ])+'<p class="mt-2">Operating profit is unavailable without complete expense records.</p>';
  }else if(view===1){
   const max=Math.max(1,...rows.map(r=>Math.abs(r.net_sales_cents)));
   html+='<h3>Net Sales</h3>'+grid(['Period starting','Sales','Returns','Net sales','Relative amount'],rows.map(r=>[escape(r.period),r.sales,r.unresolved_refunds?'Review required':money(r.returns_cents),money(r.net_sales_cents),
   `<div class="progress" style="min-width:100px" aria-hidden="true"><div class="progress-bar ${r.net_sales_cents<0?'bg-red':'bg-pink'}" style="width:${100*Math.abs(r.net_sales_cents)/max}%"></div></div>`]));
  }else if(view===2||view===3){
   html+='<p>Recognized line amounts before returns. Refunds are shown separately in Sales Summary.</p>';
   const item=view===2;
   html+=grid(['Source','Category',...(item?['Item','Sales']:[]),'Quantity','Amount'],(item?items:categories).map(r=>[source(r.source),escape(r.category||'Uncategorized'),...(item?[escape(r.title),r.sales]:[]),r.quantity,money(r.cents)]));
   if(item&&(data.offset||moreItems))html+=`<div class="mt-2"><button class="btn" data-step="-100" ${data.offset?'':'disabled'}>Previous</button> Page ${data.offset/100+1} <button class="btn" data-step="100" ${moreItems?'':'disabled'}>Next</button></div>`;
  }else if(view===4){
   if(t.admissions_without_separate_tax)html+='<p>Admission tax was not recorded separately.</p>';
   html+=grid(['Period starting','Source','Payment method','Recognized tax','Refunded tax','Net tax'],tax.map(r=>[
    escape(r.period),source(r.source),escape(r.method||'Unspecified'),money(r.recognized_tax_cents),r.unknown_refunds?'Review required':money(r.refunded_tax_cents),r.unknown_refunds?'Unavailable':money(r.recognized_tax_cents-r.refunded_tax_cents)]));
  }else if(view===5){
   const rows=data.collections||[],sum=k=>rows.reduce((n,r)=>n+(r[k]||0),0);
   html+=stats([['Collected',money(sum('payments')),'wallet'],['Refunded',money(sum('refunds')),'wallet'],['Pending',money(sum('pending')),'clock'],['Recorded net tips',money(sum('tips')),'wallet']]);
   html+='<p>Collections are not earned sales. Gift loads and deposits remain separate; current available balance requires a recorded statement.</p>'+grid(['Period','Source','Method','Status','Count','Collected','Refunded','Pending','Net tips'],rows.map(r=>[escape(r.period),source(r.source),escape(r.method),escape(r.status),r.entries,money(r.payments),money(r.refunds),money(r.pending),money(r.tips)]));
   html+='<h3 class="mt-3">Verified provider fees</h3>'+grid(['Effective period','Source','Fee type','Entries','Amount'],(data.fees||[]).map(r=>[escape(r.period),source(r.source),escape(r.type),r.entries,money(r.cents)]));
   const c=data.salesEvidence.coverage;if(c)html+=`<p>Cash rounding receipts documented: ${c.rounding_known} of ${c.cash_entries} · ${money(c.rounding_cents)}. Third-party fees documented: ${c.third_party_known} of ${c.card_entries} · ${money(c.third_party_cents)}.</p>`;
   html+='<p>Unknown fees remain unknown; they are not treated as zero or deducted twice.</p>';
  }else if(view===6){
   const e=data.salesEvidence,action=(kind,i,text)=>`<button type="button" class="btn btn-sm btn-outline-primary" data-review="${kind}" data-index="${i}">${text}</button>`;
   const pager=kind=>`<div class="btn-list my-2"><button class="btn btn-sm" data-review-page="${kind}" data-delta="-100" ${(data.paging?.[kind]||0)?'':'disabled'}>Previous</button><small>Page ${(data.paging?.[kind]||0)/100+1}</small><button class="btn btn-sm" data-review-page="${kind}" data-delta="100" ${e.pages?.[kind]?'':'disabled'}>Next</button></div>`;
   html+='<p>Use actual receipt or statement evidence. Recorded classifications are immutable. Enter an explicit zero only when your records confirm zero.</p><h3>Counter receipts</h3>'+grid(['Receipt','Source','Principal','Status','Action'],(e.counterReview||[]).map((r,i)=>[escape(r.reference),source(r.source),money(r.principal_cents),escape(r.classification||'Needs review'),r.classification?'Recorded':action('counter',i,'Classify receipt')]))+pager('counter');
   html+='<h3>Returns and refunded tax</h3>'+grid(['Receipt','Source','Principal','Return','Tax','Other','Action'],(e.refundReview||[]).map((r,i)=>[escape(r.reference),source(r.source),money(r.principal_cents),money(r.return_cents),money(r.tax_cents),money(r.other_cents),r.return_cents==null?action('refund',i,'Allocate refund'):'Recorded']))+pager('refund');
   html+='<h3>Discount and comp allocation</h3>'+grid(['Sale','Source','Discount total','Comps','Action'],(e.compReview||[]).map((r,i)=>[escape(r.sale_id),source(r.source),money(r.discount_cents),money(r.comp_cents),r.comp_cents==null?action('comp',i,'Allocate comps'):'Recorded']))+pager('comp');
   html+='<h3>Tender evidence</h3>'+grid(['Receipt','Method','Amount','Rounding','Third-party fee','Action'],(e.tenders||[]).map((r,i)=>[escape(r.reference),escape(r.method),money(r.amount_cents),money(r.cash_rounding_cents),money(r.third_party_fee_cents),r.evidence_reference?'Recorded':action('tender',i,'Record evidence')]))+pager('tender');
   html+='<h3>Balance statements</h3><button type="button" class="btn btn-primary mb-2" data-review="balance">Record statement</button>'+grid(['Date','Type','Amount','Evidence'],(e.balances||[]).map(r=>[escape(r.statement_at),escape(r.kind),money(r.cents),escape(r.evidence_reference)]));
  }else{html+='<h3>Operations activity</h3><p>Latest 100 recorded events in the selected period. No actions are invented for missing history.</p>'+grid(['Date','Area','Action','Reference'],(data.activity||[]).map(r=>[escape(r.stamp),escape(r.area),escape(r.action),escape(r.reference||'')]));}
  result.innerHTML=html;
 }
 function openReview(kind,index){
  const e=data.salesEvidence,r=kind==='balance'?{}:e[{counter:'counterReview',refund:'refundReview',comp:'compReview',tender:'tenders'}[kind]][index];if(!r)return;
  const amount=(name,label,min='0',max='500000')=>`<label class="form-label">${label}<input name="${name}" type="number" class="form-control" step=".01" min="${min}" max="${max}" required></label>`;
  const reason=(name,label)=>`<label class="form-label">${label}<textarea class="form-control" name="${name}" required minlength="3" maxlength="${name==='reason'?300:180}"></textarea></label>`;
  let fields='',title='Record verified evidence';
  if(kind==='counter'){title='Classify counter receipt';fields=`<p>${escape(r.reference)} · Principal ${money(r.principal_cents)}</p><label class="form-label">Classification<select name="classification" class="form-select"><option value="sale">Sale</option><option value="non_sale">Not a sale</option></select></label>${amount('itemsCents','Item revenue after discounts ($)')}${amount('serviceCents','Services after discounts ($)')}${amount('taxCents','Collected sales tax ($)')}${amount('discountCents','Original discounts ($)')}${reason('reason','Receipt evidence / reason')}`;}
  else if(kind==='refund'){fields=`<p>${escape(r.reference)} · Refunded principal ${money(r.principal_cents)}</p>${amount('returnCents','Product or service return ($)')}${amount('taxCents','Refunded sales tax ($)')}${amount('otherCents','Other refunded amount ($)')}${reason('reason','Original refund evidence')}`;}
  else if(kind==='comp'){fields=`<p>${escape(r.sale_id)} · Total discount ${money(r.discount_cents)}</p>${amount('compCents','Complimentary portion ($)','0',(r.discount_cents/100).toFixed(2))}${reason('reason','Discount evidence')}`;}
  else if(kind==='tender'){fields=`<p>${escape(r.reference)} · ${money(r.amount_cents)}</p>${r.method==='cash'?amount('cents','Cash rounding ($, signed)','-.04','.04'):amount('cents','Separate third-party fee ($)','0',(r.amount_cents/100).toFixed(2))}${reason('evidenceReference','Receipt or provider statement reference')}`;}
  else if(kind==='balance'){fields=`<label class="form-label">Statement type<select name="kind" class="form-select"><option value="available">Available balance</option><option value="settled">Settled balance</option></select></label><label class="form-label">Statement timestamp (device time)<input class="form-control" name="statementAt" type="datetime-local" required></label>${amount('cents','Recorded balance ($)','-10000000','10000000')}${reason('evidenceReference','Original statement reference')}`;}
  const modal=panel(title,`<form data-report-evidence>${fields}<p class="text-secondary">No payment, refund or payout will be initiated.</p><label class="form-check"><input name="ack" type="checkbox" class="form-check-input" required> I checked the original evidence and understand the saved record is immutable.</label><output role="alert" class="text-danger d-block"></output><button type="submit" class="btn btn-primary">Save evidence</button></form>`);
  const form=document.querySelector('[data-report-evidence]');
  if(kind==='counter')form.elements.classification.onchange=()=>{const none=form.elements.classification.value==='non_sale';for(const n of ['itemsCents','serviceCents','taxCents','discountCents']){form.elements[n].disabled=none;if(none)form.elements[n].value='0';}};
  form.onsubmit=async ev=>{ev.preventDefault();if(!form.reportValidity())return;const v=Object.fromEntries(new FormData(form));const body={acknowledged:true,...(kind==='comp'?{saleId:r.sale_id}:kind==='balance'?{}:{transactionId:r.id})};for(const [k,val] of Object.entries(v))if(k!=='ack')body[k]=k.endsWith('Cents')||k==='cents'?Math.round(Number(val)*100):k==='statementAt'?new Date(val).toISOString():val;if(kind==='counter'&&v.classification==='non_sale')Object.assign(body,{itemsCents:0,serviceCents:0,taxCents:0,discountCents:0});form.inert=true;try{if(['counter','refund','comp'].includes(kind))await api.reportClassify({...body,action:kind});else await api.reportReconcile({...body,action:kind==='balance'?'balance':r.method==='cash'?'rounding':'thirdPartyFee'});modal.hide();await load(data);}catch(err){form.querySelector('output').textContent=err.message;}finally{form.inert=false;}};
 }
 async function load(params){
  out.textContent='';root.inert=true;
  try{
   const next=await api.salesBreakdown(params);
   if(!reportEvidence(next))throw Error('Incomplete report');
   data=next;render();
  }catch(err){out.textContent=err.message+' The previous report is still displayed.'}
  finally{root.inert=false}
 }
 form.onsubmit=e=>{e.preventDefault();load({...Object.fromEntries(new FormData(form)),offset:0,paging:{counter:0,refund:0,rank:0,tender:0,comp:0}})};
 root.onclick=e=>{
  if(e.target.dataset.salesView!==undefined){view=Number(e.target.dataset.salesView);render()}
  if(e.target.dataset.step){const offset=(data.paging?.rank||0)+Number(e.target.dataset.step);load({...data,offset,paging:{...data.paging,rank:offset}});}
  if(e.target.dataset.review)openReview(e.target.dataset.review,Number(e.target.dataset.index));
  if(e.target.dataset.reviewPage){const k=e.target.dataset.reviewPage;load({...data,paging:{...data.paging,[k]:(data.paging?.[k]||0)+Number(e.target.dataset.delta)}});}
 };
 render();
}
