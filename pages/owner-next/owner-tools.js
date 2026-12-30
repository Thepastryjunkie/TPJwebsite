import {escape, panel, table, empty, link} from './ui.js';
import {discountManager} from './discount-manager.js';
import {riskWorkspace,disputeWorkspace} from './risk-disputes.js';
const h=value=>escape(String(value??''));
const input=(key,label,value='',attrs='required')=>`<label class="form-label mb-3">${label}<input class="form-control" name="${key}" value="${h(value)}" ${attrs}></label>`;

function editor(title,html,save,refresh){
 const dialog=panel(title,`<form data-owner-edit>${html}<output role="alert" class="text-danger"></output><button class="btn btn-primary d-block">Save</button></form>`);
 const form=document.querySelector('#dialog [data-owner-edit]');
 form.onsubmit=async event=>{
  event.preventDefault();
  if(form.inert)return;
  form.inert=true;
  try{await save(Object.fromEntries(new FormData(form)),form);dialog.hide();refresh()}
  catch(e){form.querySelector('output').textContent=e.message}
  finally{form.inert=false}
 };
 return form;
}

export async function contractTemplate(api,refresh,id=crypto.randomUUID(),existing=false,independent=false){
 const operationKey=crypto.randomUUID();
 const packet=independent&&existing?await api.operation('contract',id):null;
 const data=packet?packet.contract:existing?(await api.operation('template',id)).template:{version:0,clauses:[{}]};
 const clause=c=>`<fieldset class="card card-body mb-2">${input('heading','Clause heading',c.title,'required maxlength="160"')}<label class="form-label">Terms<textarea required maxlength="5000" rows="5" name="terms" class="form-control">${h(c.text)}</textarea></label><button type="button" class="btn btn-outline-danger" data-remove>Remove clause</button></fieldset>`;
 if(independent&&(data.issued_at||data.archived_at||data.canceled_at)){
  const status=packet.recipient?'Signed':data.canceled_at?'Cancelled':data.archived_at?'Archived':'Issued';
  const content='<h2>'+h(data.title)+'</h2><p>'+h(data.recipient_name)+' · '+h(data.recipient_email)+'</p><p>Reference '+h(id)+' · '+h(status)+' · Issued '+h(data.issued_at||'Not issued')+'</p>'+data.clauses.map(c=>'<h3>'+h(c.title)+'</h3><p class="text-break" style="white-space:pre-wrap">'+h(c.text)+'</p>').join('')+'<h3>Recorded signature evidence</h3><p>Business: '+h(packet.business?packet.business.name+' · '+packet.business.signed_at:'Not signed')+'</p><p>Recipient: '+h(packet.recipient?packet.recipient.name+' · '+packet.recipient.signed_at:'Not signed')+'</p>'+(packet.recipient?'<p>Evidence hash: <code>'+h(packet.recipient.evidence_hash)+'</code></p>':'');
  const modal=panel('Contract','<article data-contract>'+content+'<div class="btn-list">'+(data.issued_at&&!data.canceled_at?'<button class="btn btn-outline-primary" data-action="download">Download printable contract</button>':'')+'<button class="btn" data-action="'+(data.archived_at?'restore':'archive')+'">'+(data.archived_at?'Restore':'Archive')+'</button>'+(!data.canceled_at&&!data.archived_at&&!packet.recipient?'<button class="btn btn-outline-danger" data-action="cancel">Cancel</button>':'')+'</div><h3 class="mt-3">History</h3>'+table(['Action','Revision','Recorded'],(packet.events||[]).map(e=>[h(e.action),h(e.version),h(e.created_at)]))+'<output role="alert"></output></article>');
  const article=document.querySelector('[data-contract]');
  for(const button of article.querySelectorAll('[data-action]'))button.onclick=async()=>{
   const action=button.dataset.action;if(!confirm(action==='download'?'Record download and save a printable copy?':action+' this contract? No external message is sent.'))return;button.disabled=true;
   try{await api.operation('contract',id,{id,operationKey:crypto.randomUUID(),action,version:data.version,acknowledged:true});if(action==='download'){const html='<!doctype html><html lang="en"><meta charset="utf-8"><title>'+h(data.title)+'</title><style>body{font:16px Georgia,serif;margin:2rem auto;max-width:700px;padding:1rem;color:#35201d}h1,h2,h3{break-after:avoid}p{overflow-wrap:anywhere}@media print{body{margin:0;max-width:none;padding:0}}</style><body><h1>The Pastry Junkie</h1>'+content+'</body></html>';const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='TPJ-Contract-'+id+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}modal.hide();refresh()}
   catch(e){article.querySelector('output').textContent=e.message;button.disabled=false;}
  };
  return;
 }
 const recipient=independent?input('recipientName','Recipient',data.recipient_name)+input('recipientEmail','Recipient email',data.recipient_email,'required type="email"'):'';
 const form=editor(independent?'Contract draft':existing?'Edit contract template':'New contract template',recipient+input('title',independent?'Contract title':'Template title',data.title,'required maxlength="160"')+data.clauses.map(clause).join('')+'<button type="button" data-add class="btn mb-3">Add clause</button>',(v,f)=>api.operation(independent?'contract':'template',id,{...(independent?{operationKey,action:'save',recipientName:v.recipientName,recipientEmail:v.recipientEmail}:{}),id,version:data.version,title:v.title,clauses:[...f.querySelectorAll('fieldset')].map(el=>({title:el.querySelector('input').value,text:el.querySelector('textarea').value}))}),refresh);
 if(independent&&existing){
  const issue=document.createElement('button');
  issue.className='btn mt-2';issue.type='button';issue.textContent='Issue saved revision '+data.version;
  issue.onclick=async()=>{
   if(!confirm('Freeze the last saved revision without sending email?'))return;
   try{await api.operation('contract',id,{action:'issue',operationKey,id,version:data.version,acknowledged:true});refresh();tabler.Modal.getInstance(document.querySelector('#dialog')).hide()}
   catch(e){form.querySelector('output').textContent=e.message}
  };
  form.addEventListener('input',()=>issue.disabled=true);
  form.append(issue);
 }
 form.onclick=e=>{
  if(e.target.matches('[data-add]'))e.target.insertAdjacentHTML('beforebegin',clause({}));
  if(e.target.matches('[data-remove]')&&form.querySelectorAll('fieldset').length>1)e.target.closest('fieldset').remove();
 };
}

export async function ownerTools(main,api,name){
 const host=document.createElement('section');
 main.replaceChildren(host);
 let offset=0,sequence=0;
 async function draw(){
  const turn=++sequence;
  host.innerHTML='<div class="spinner-border" role="status"></div>';
  try{
   if(name==='risk'){await riskWorkspace(host,api);return;}
   if(name==='disputes'){await disputeWorkspace(host,api);return;}
   if(name==='communications'){
    host.innerHTML='<h1>Communications</h1><p>Recorded notification delivery history. An uncertain delivery requires review. Local testing never sends a new customer message.</p><form class="row g-2 mb-3"><label class="col form-label">Search order or error<input name="q" class="form-control" maxlength="200"></label><label class="col form-label">Delivery state<select name="state" class="form-select"><option value="">All</option><option>pending</option><option>processing</option><option>sent</option><option>failed</option><option>uncertain</option></select></label><label class="col form-label">Recipient<select name="recipient" class="form-select"><option value="">All</option><option>customer</option><option>owner</option></select></label><label class="col form-label">From<input type="date" class="form-control" name="from"></label><label class="col form-label">Through<input type="date" class="form-control" name="to"></label><div class="col-auto"><button class="btn btn-primary mt-3">Apply</button></div></form><output role="alert" class="text-danger"></output><div data-delivery></div>';
    const filters=host.querySelector('form'),delivery=host.querySelector('[data-delivery]');let pageOffset=0,serial=0;
    async function read(){const turn=++serial;try{const d=await api.notifications({...Object.fromEntries(new FormData(filters)),offset:pageOffset});if(turn!==serial||!host.isConnected)return;delivery.innerHTML=(d.notifications.length?table(['Order','Recipient','Status','Attempts','Created','Sent','Error'],d.notifications.map(n=>[n.request_id,n.recipient_type,n.state,n.attempts,n.created_at,n.sent_at||'Not sent',n.last_error||''].map(h))):empty('No matching notifications'))+'<div class="btn-list mt-3"><button class="btn" data-prev '+(!pageOffset?'disabled':'')+'>Previous</button><button class="btn" data-next '+(!d.more?'disabled':'')+'>Next</button></div>';delivery.querySelector('[data-prev]').onclick=()=>{pageOffset=Math.max(0,pageOffset-100);read()};delivery.querySelector('[data-next]').onclick=()=>{pageOffset+=100;read()};}catch(e){host.querySelector('output').textContent=e.message;}}
    filters.onsubmit=e=>{e.preventDefault();pageOffset=0;read()};await read();return;
   }
   if(name==='announcements'){
    const {pages}=await api('pages');
    const rows=pages.filter(p=>p.template==='announcement');
    host.innerHTML='<h1>Announcements</h1>'+link('new-announcement','New announcement','btn btn-primary mb-3')+' '+link('website','Open Website Studio','btn mb-3')+
     (rows.length?table(['Title','Slug','Draft','Published'],rows.map(p=>[JSON.parse(p.content).title,p.slug,p.draft_revision,p.live_revision??'Unpublished'].map(h))):empty('No announcements'));
    return;
   }
   if(name==='discounts'){
    await discountManager(host,api);
    return;
   }
   const d=await api.operation(name,String(offset));
   if(!host.isConnected||turn!==sequence)return;
   if(name==='gift'){
    const cash=n=>Number.isSafeInteger(n)?'$'+(n/100).toFixed(2):'Unavailable';
    const edit=(g={})=>{
     const id=g.id||crypto.randomUUID(),modes=['single','multiple','group','bulk','sms'];
     editor('Gift card design',input('name','Design name',g.name,'required maxlength="100"')+input('amounts','Dollar amounts, separated by commas',g.amounts?.map(v=>v/100).join(', ')||'25, 50')+input('background','Background',g.background||'#512d28','type="color"')+input('accent','Accent',g.accent||'#ffe6cc','type="color"')+input('maxCards','Maximum cards per purchase',g.maxCards||1,'required type="number" min="1" max="100"')+modes.map(k=>`<label class="form-check"><input type="checkbox" class="form-check-input" name="${k}" ${(g[k]??k==='single')?'checked':''}>${h(({single:'Single card',multiple:'Multiple cards',group:'Group purchase',bulk:'Bulk purchase',sms:'SMS delivery preference'})[k])}</label>`).join('')+`<label class="form-label">Policy<textarea class="form-control mb-3" name="policy" maxlength="5000">${h(g.policy)}</textarea></label><p class="small text-secondary">Saving a design makes it a private draft. Purchasing and delivery require the separately enabled provider workflow.</p>`,v=>api.operation('gift',id,{...g,...v,...Object.fromEntries(modes.map(k=>[k,!!v[k]])),maxCards:Number(v.maxCards),id,version:g.version||0,amounts:v.amounts.split(',').map(x=>Math.round(Number(x)*100))}),draw);
    };
    const summary=d.summary||{};
    host.innerHTML='<h1>E-Gift Cards</h1><p>'+ (d.commerceConnected?'Sandbox purchasing and redemption enabled for configured test recipients.':'Purchasing and redemption are not connected in this environment. Designs can be prepared locally.')+'</p><div class="card card-body mb-3"><h2>Gift card activity</h2>'+table(['Metric','Recorded amount'],[['Activations',summary.activations??'Unavailable'],['Loaded face value',cash(summary.loaded)],['Collected amount',cash(summary.charged)],['Purchase discounts',cash(summary.purchaseDiscounts)],['Redeemed',cash(summary.redeemed)],['Restored',cash(summary.restored)],['Remaining stored value',cash(summary.balance)],['Refunded loads',cash(summary.loadRefunded)],['Frozen balance',cash(summary.frozenBalance)],['Unresolved purchases',summary.unresolved??'Unavailable']])+'<p class="text-secondary">Gift-card loads are not earned dessert sales.</p></div><button class="btn btn-primary mb-3" data-new-gift>New design</button><div class="row g-3">'+d.designs.map((g,i)=>`<article class="col-md-4"><div class="card card-body" style="background:${h(g.background)};color:${h(g.accent)}"><h2>${h(g.name)}</h2><p>${g.amounts.map(v=>cash(v)).join(' · ')}</p><p>${g.published?'Published in sandbox':'Private draft'} · Revision ${g.version}</p><button class="btn btn-light" data-design="${i}">Edit design</button>${d.commerceConnected?`<button class="btn btn-light mt-2" data-gift-publish="${i}">${g.published?'Hide design':'Publish sandbox design'}</button>`:''}</div></article>`).join('')+'</div><output class="d-block text-danger" role="alert"></output>';
    host.querySelector('[data-new-gift]').onclick=()=>edit();
    host.querySelectorAll('[data-design]').forEach(b=>b.onclick=()=>edit(d.designs[b.dataset.design]));
    host.querySelectorAll('[data-gift-publish]').forEach(b=>b.onclick=async()=>{const g=d.designs[b.dataset.giftPublish];if(!confirm((g.published?'Hide':'Publish')+' this sandbox design? No payment is initiated.'))return;try{await api.operation('gift',g.id,{id:g.id,version:g.version,action:'publish',published:!g.published});await draw();}catch(e){host.querySelector('output').textContent=e.message;}});
    if(d.commerceConnected){
      const approvals=document.createElement('details');approvals.className='card card-body mt-3';approvals.innerHTML='<summary>Sandbox manual discount approvals</summary><p>Test recipient only. An approval token is not a payment, email, or gift-card issuance.</p><div data-approval-list></div>';host.append(approvals);
      approvals.addEventListener('toggle',async()=>{if(!approvals.open)return;const area=approvals.querySelector('[data-approval-list]');try{const [records,business]=await Promise.all([api.giftApprovals(),api('config')]);const rules=(business.config.discountCodes||[]).filter(r=>r.scope==='gift_card'&&r.applicationMode==='manual'&&r.enabled),designs=d.designs.filter(g=>g.published);
       area.innerHTML=table(['Test recipient','Rule','Expires','Status','Action'],records.approvals.map((a,i)=>[h(a.email),h(a.rule_code),h(a.expires_at),h(a.purchase_id?'Used':a.revoked_at?'Revoked':'Available'),a.purchase_id||a.revoked_at?'—':`<button class="btn btn-sm" data-revoke="${i}">Revoke</button>`]))+'<output class="d-block text-danger" role="status"></output>';
       area.querySelectorAll('[data-revoke]').forEach(b=>b.onclick=async()=>{if(!confirm('Revoke this unused sandbox approval?'))return;try{await api.giftApprovals({action:'revoke',id:records.approvals[Number(b.dataset.revoke)].id});approvals.open=false;approvals.open=true;}catch(e){area.querySelector('output').textContent=e.message;}});
       if(!rules.length||!designs.length){area.insertAdjacentHTML('afterbegin','<p>Publish a sandbox design and save an eligible manual Gift card rule first.</p>');return;}
       const form=document.createElement('form');form.innerHTML=input('email','Configured sandbox test email','','required type="email"')+`<label class="form-label">Published design<select name="designId" class="form-select">${designs.map(g=>`<option value="${h(g.id)}">${h(g.name)}</option>`).join('')}</select></label><label class="form-label">Face amount<select name="amountCents" class="form-select"></select></label>`+input('quantity','Number of cards',1,'required type="number" min="1" max="100"')+`<label class="form-label">Mode<select name="mode" class="form-select"></select></label><label class="form-label">Manual rule<select name="ruleCode" class="form-select">${rules.map(r=>`<option value="${h(r.code)}">${h(r.name||r.code)}</option>`).join('')}</select></label>`+input('value','Variable value (dollars or percent from rule)','','type="number" min=".01" step=".01"')+input('reason','Approval reason','','required maxlength="500"')+'<button class="btn btn-primary">Issue sandbox approval</button><output class="d-block text-break" role="status"></output>';
       const sync=()=>{const g=designs.find(x=>x.id===form.elements.designId.value),r=rules.find(x=>x.code===form.elements.ruleCode.value);form.elements.amountCents.replaceChildren(...g.amounts.map(n=>new Option(cash(n),n)));form.elements.mode.replaceChildren(...['single','multiple','group','bulk'].filter(k=>g[k]).map(k=>new Option(k,k)));form.elements.quantity.max=g.maxCards;form.elements.value.disabled=!r.amountType?.startsWith('variable_');form.elements.value.required=!form.elements.value.disabled;};form.elements.designId.onchange=sync;form.elements.ruleCode.onchange=sync;sync();form.onsubmit=async ev=>{ev.preventDefault();if(!form.reportValidity()||!confirm('Issue an approval token for this sandbox test purchase? No money or mail is sent.'))return;const v=Object.fromEntries(new FormData(form)),g=designs.find(x=>x.id===v.designId),r=rules.find(x=>x.code===v.ruleCode);form.inert=true;try{const issued=await api.giftApprovals({action:'issue',email:v.email,designId:g.id,version:g.version,amountCents:Number(v.amountCents),quantity:Number(v.quantity),mode:v.mode,ruleCode:r.code,reason:v.reason,...(!form.elements.value.disabled?{value:r.amountType==='variable_fixed'?Math.round(Number(v.value)*100):Number(v.value)}:{})});form.querySelector('output').textContent='Test approval token: '+issued.approvalToken+' · Verified discount '+cash(issued.discountCents)+' · Expires '+issued.expiresAt;}catch(e){form.querySelector('output').textContent=e.message;}finally{form.inert=false;}};area.prepend(form);
      }catch(e){area.textContent=e.message;}});
    }

    return;
   }
   host.innerHTML=empty('No records in this workspace.');
  }catch(e){host.innerHTML='<p class="alert alert-danger">'+h(e.message)+'</p><button class="btn">Retry</button>';host.querySelector('button').onclick=draw}
 }
 await draw();
}


export function memberEditor(api,refresh,r={}){
 const form=editor(r.email?'Edit loyalty member':'New loyalty member',
   input('name','Name',r.name)+input('email','Email',r.email,'required type="email" '+(r.email?'readonly':''))+
   input('phone','Phone',r.phone,'maxlength="40"')+input('points','Points',r.points||0,'type="number" min="0" required')+
   '<label class="form-check"><input type="checkbox" class="form-check-input" name="applied" '+(r.applied?'checked':'')+'> Active membership</label>',
   v=>api.operation('member',v.email,{...v,action:'saveMember',version:r.version||0,points:Number(v.points),applied:!!v.applied}),refresh);
 if(r.email){
  const earning=document.createElement('details');earning.className='card card-body mt-3';earning.innerHTML=`<summary>Earning policy and point history</summary><p>Current rate: ${h(r.earning_rate||0)} points per dollar · Debt ${h(r.point_debt||0)} · Holds ${h(r.point_holds||0)}. New policies are prospective; historical sales are never fabricated.</p>${input('earningRate','Points earned per dollar (0 disables future accrual)',r.earning_rate||0,'type="number" min="0" max="1000" required')}<div class="btn-list"><button type="button" class="btn btn-primary" data-policy>Save prospective rate</button><button type="button" class="btn" data-sync>Sync verified earnings</button><button type="button" class="btn" data-history>View point history</button><button type="button" class="btn btn-outline-danger" data-remove-member>Retire member</button></div><output role="alert" class="d-block text-danger"></output><div data-history-list></div>`;form.after(earning);
  const out=earning.querySelector('output'),rate=earning.querySelector('[name=earningRate]');
  const act=async(body)=>{earning.inert=true;try{const d=await api.loyaltyAction({email:r.email,version:r.version,...body});out.textContent=body.action==='syncEarnings'?`Posted ${d.posted} verified earning updates${d.more?' · More records remain':''}`:'Saved';form.inert=true;refresh();}catch(err){out.textContent=err.message;}finally{earning.inert=false;}};
  earning.querySelector('[data-policy]').onclick=()=>{if(rate.reportValidity()&&confirm('Set this prospective member earning policy?'))act({action:'saveEarningPolicy',id:crypto.randomUUID(),rate:rate.valueAsNumber,confirmed:true});};
  earning.querySelector('[data-sync]').onclick=()=>act({action:'syncEarnings'});
  earning.querySelector('[data-remove-member]').onclick=()=>{if(confirm('Retire this member? Historical points and redemptions remain recorded.'))act({action:'removeMember'});};
  earning.querySelector('[data-history]').onclick=async()=>{const host=earning.querySelector('[data-history-list]');try{const [points,events]=await Promise.all([api.loyaltyView({view:'points',email:r.email}),api.loyaltyView({view:'earning',email:r.email})]);host.innerHTML='<h4>Point ledger</h4>'+table(['Date','Activity','Change','Balance'],points.rows.map(x=>[h(x.recorded_at),h(x.kind),h(x.delta),h(x.balance)]))+'<h4>Verified earning history</h4>'+table(['Sale','Prior points','Target points','Recorded'],events.rows.map(x=>[h(x.sale_id),h(x.prior_points),h(x.target_points),h(x.recorded_at)]));}catch(err){out.textContent=err.message;}};
 }
 if(!r.applied)return;
 const section=document.createElement('details');
 section.className='card card-body mt-3';
 section.innerHTML='<summary>Convert saved points to a reward</summary><p>Uses the saved balance of '+h(r.points)+' points.</p>'+
  input('amount','Points to convert','','type="number" min="1" required')+
  input('rate','Points per dollar','','type="number" min="1" required')+
  input('minimum','Minimum purchase ($)','','type="number" min=".01" step=".01" required')+
  input('days','Valid days','','type="number" min="1" max="365" required')+
  '<button type="button" class="btn btn-primary">Convert points</button><output class="d-block" role="status"></output>';
 form.after(section);
 const id=crypto.randomUUID();
 section.querySelector('button').onclick=async()=>{
  const values={};
  for(const f of section.querySelectorAll('input')){if(!f.reportValidity())return;values[f.name]=f.valueAsNumber}
  if(!confirm('Convert '+values.amount+' points into a $'+(values.amount/values.rate).toFixed(2)+' reward for '+r.email+'?'))return;
  section.inert=true;
  const out=section.querySelector('output');
  try{
   const result=await api.operation('reward',id,{action:'convertPoints',id,email:r.email,version:r.version,points:values.amount,pointsPerDollar:values.rate,minimumSpend:Math.round(values.minimum*100),validDays:values.days,confirmed:true});
   form.inert=true;section.querySelector('button').disabled=true;out.textContent='Reward issued · '+result.code;refresh();
  }catch(e){out.textContent=e.message}finally{section.inert=false}
 };
}

export function rewardEditor(api,refresh,r){
 if(r.claimed_at||r.voided_at||r.reserved_purchase||r.member_deleted){
  panel('Reward history','<p>'+h(r.code)+' · '+h(r.claimed_at?'Claimed '+r.claimed_at:r.voided_at?'Restored '+r.voided_at:'Unavailable for restoration')+'</p>');return;
 }
 editor('Restore unused reward','<p>'+h(r.code)+' · '+h(r.points)+' points for '+h(r.email)+'</p>'+input('reason','Reason')+'<label class="form-check"><input type="checkbox" required> Void this reward and restore its points</label>',
  v=>api.operation('reward',r.id,{id:r.id,action:'voidReward',email:r.email,version:r.current_version,reason:v.reason,confirmed:true}),refresh);
}

export async function eventEditor(api,id){
 const {event,tickets,sandboxEnabled,inventory,attention}=await api.operation('event',id);
 const e=event||{};
 const date=(name,label,key)=>input(name,label,e[key]?new Date(Date.parse(e[key])-new Date(e[key]).getTimezoneOffset()*60000).toISOString().slice(0,16):'','required type="datetime-local"');
 const ticket=t=>'<fieldset class="card card-body mb-2" data-ticket="'+h(t.id)+'">'+input('ticket','Ticket type',t.name)+input('price','Price ($)',t.price_cents/100||'','type="number" min=".01" step=".01" required')+input('limit','Seats per purchase',t.max_per_purchase||1,'type="number" min="1" required')+input('seats','Seats available for this type',t.capacity,'type="number" min="1"')+'<button type="button" class="btn btn-outline-danger" data-remove-ticket>Remove ticket type</button></fieldset>';
 const form=editor('Event & ticket settings','<p>Times use this device’s time zone. '+(sandboxEnabled?'Sandbox ticket purchases enabled.':'No ticket checkout connected in this environment.')+'</p>'+(inventory?'<p>Sold '+h(inventory.sold)+' · Reserved '+h(inventory.reserved)+' · Awaiting review '+h(attention?.length||0)+'</p>':'')+input('venue','Venue',e.venue)+input('capacity','Capacity',e.capacity,'type="number" required min="1"')+date('eventStarts','Event starts','event_starts')+date('eventEnds','Event ends','event_ends')+date('salesStart','Sales start','sales_start')+date('salesEnd','Sales end','sales_end')+'<label class="form-label">Terms<textarea name="terms" class="form-control mb-3" required>'+h(e.terms)+'</textarea></label>'+(tickets.length?tickets:[{}]).map(ticket).join('')+'<button type="button" class="btn mb-2" data-type>Add ticket type</button>',(v,f)=>{
  const data={version:e.version||0,venue:v.venue,terms:v.terms,capacity:Number(v.capacity)};
  for(const name of ['eventStarts','eventEnds','salesStart','salesEnd'])data[name]=new Date(v[name]).toISOString();
  data.tickets=[...f.querySelectorAll('fieldset')].map(el=>{const value=k=>el.querySelector('[name='+k+']').value;return {id:el.dataset.ticket,name:value('ticket'),priceCents:Math.round(Number(value('price'))*100),maxPerPurchase:Number(value('limit')),capacity:value('seats')?Number(value('seats')):null}});
  return api.operation('event',id,data);
 },()=>{});
 if(event){
  const section=document.createElement('section');
  section.className='card card-body mb-3';
  section.innerHTML='<h3>Event check-in</h3><label class="form-label">Ticket code<input class="form-control" autocomplete="off" maxlength="64"></label><div class="btn-list"><button type="button" class="btn" data-review>Review</button><button type="button" class="btn btn-primary" data-admit hidden></button></div><span role="status"></span>';
  form.prepend(section);
  const code=section.querySelector('input'),admit=section.querySelector('[data-admit]'),status=section.querySelector('span');
  code.oninput=()=>{admit.hidden=true;status.textContent=''};
  async function check(action){
   section.inert=true;admit.hidden=true;
   try{
    const {ticket}=await api.operation('admission',id,{eventId:id,code:code.value.trim(),action});
    status.textContent='Seat '+ticket.seat_number+(ticket.checked_in_at?' · Checked in '+new Date(ticket.checked_in_at).toLocaleString():' · Eligible for admission')+(ticket.checked_in_by?' · '+ticket.checked_in_by:'');
    admit.textContent=ticket.checked_in_at?'Undo check-in':'Check in';
    admit.hidden=false;
    admit.onclick=()=>{if(!ticket.checked_in_at||confirm('Undo this admission?'))check(ticket.checked_in_at?'undo':'check_in')};
   }catch(e){status.textContent=e.message}finally{section.inert=false}
  }
  section.querySelector('[data-review]').onclick=()=>check('review');
  code.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check('review')}};
 }
 form.querySelector('[data-type]').onclick=e=>{if(form.querySelectorAll('[data-ticket]').length<20)e.target.insertAdjacentHTML('beforebegin',ticket({}));};form.addEventListener('click',e=>{if(e.target.matches('[data-remove-ticket]')&&form.querySelectorAll('[data-ticket]').length>1)e.target.closest('[data-ticket]').remove();});
}

export function inquiryEditor(api,refresh){
 const operationKey=crypto.randomUUID();
 editor('New pickup inquiry',
  '<p>Save a private order request. No message or payment request will be sent.</p>'+
  input('name','Customer')+input('email','Email','','type="email" required')+
  input('phone','Phone','','type="tel" required')+input('date','Pickup date','','type="date" required')+
  input('time','Central time','','type="time" required')+input('title','Requested item')+
  input('quantity','Quantity',1,'type="number" min="1" max="1000" required')+
  input('price','Estimated unit price ($)','','type="number" min=".01" step=".01" required'),
  v=>api.operation('inquiry',operationKey,{...v,operationKey,quantity:Number(v.quantity),unitCents:Math.round(Number(v.price)*100)}),refresh);
}
