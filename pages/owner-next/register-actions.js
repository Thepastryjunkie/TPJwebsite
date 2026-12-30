import {destination,openBusinessRecord} from './business-record.js';
export {destination};
import {documents,orderService} from './order-service.js';
import { escape as esc, panel } from './ui.js';

const money = n => Number.isSafeInteger(n) ? (n/100).toLocaleString('en-US',{style:'currency',currency:'USD'}) : 'Unavailable';
const uid = () => crypto.randomUUID();
const field = (name,label,v='',attrs='required') => `<label class="form-label mb-2">${label}<input class="form-control" name="${name}" value="${esc(v??'')}" ${attrs}></label>`;


const note = field('note','Reason','','required minlength="3" maxlength="180"');


const form = (name,label,fields) => `<form class="card card-body mb-3" data-task="${name}">${fields}<button class="btn btn-primary">${label}</button></form>`;
const list = (title,rows,render) => `<h3 class="mt-3">${title}</h3>${rows?.length?rows.map(r=>'<div class="border-bottom py-2 text-break">'+render(r)+'</div>').join(''):rows?'No entries':'Unavailable'}`;
const summary = entries => `<dl class="row">${Object.entries(entries).map(([k,v])=>`<dt class="col-5">${k}</dt><dd class="col-7 text-break">${esc(v??'Unavailable')}</dd>`).join('')}</dl>`;

export async function openRecord(api,refresh,kind,id,row){
  if(kind!=='packet')return openBusinessRecord(api,refresh,kind,id,row);
  panel('Order record','<div data-body></div><output role="alert" class="text-danger"></output>');
  const root=document.querySelector('#dialog [data-body]'),error=root.nextElementSibling;
  root.closest('.modal-dialog').classList.add('modal-xl');
  const find=s=>root.querySelector(s);
  let busy=false;

  function task(name,fn){
    const el=find('[data-task="'+name+'"]');
    if(!el)return;
    const key=uid();

    el[el.tagName==='FORM'?'onsubmit':'onclick']=async event=>{
      event.preventDefault();
      if(busy)return;
      busy=root.inert=true;
      error.textContent='';
      try{
        await fn(el.tagName==='FORM'?Object.fromEntries(new FormData(el)):{},key,el);
      }catch(e){error.textContent=e.message;error.scrollIntoView({block:'nearest'});}
      finally{busy=root.inert=false;}
    };
  }
  async function show(){
    const d=await api.operation('packet',id);
    if(!root.isConnected)return;
    const reload=async()=>{
      if(!root.isConnected)return;
      const operation=root.querySelector('[data-service]')?.dataset.result;
      refresh();
      root.textContent='Saved. Refreshing record…';
      try{
        await show();
        if(!root.isConnected)return;
        const result=document.createElement('p');
        result.className='alert alert-success';
        result.setAttribute('role','status');
        result.textContent=({fulfill:'Fulfillment recorded with the signed receipt.',reconcile:'Square response processed. Review the updated payment status.',remind:'Reminder queued. Check delivery history for confirmation.',issue:'Agreement saved. Check delivery history for confirmation.',credit:'Credit recorded. Check delivery history for confirmation.'})[operation]||'Record updated.';
        root.prepend(result);
        result.scrollIntoView({block:'nearest'});
      }catch{error.textContent='Saved. Reopen this record to verify the latest details.'}
    };
    orderEditor(root,d,task,async(action,body)=>{await api.operation(action,id,body);await reload()});
    documents(root,d);
    await orderService(root,d,api,reload);
  }
  try{await show()}catch(e){error.textContent=e.message}
}
function orderEditor(root,d,task,save){
  const o=d.order,version=o.version;
  const offerDetails=f=>'<details><summary>Saved agreement and quote</summary>'+
    summary({Environment:f.environment==='sandbox'?'Test · excluded':'Unclassified · excluded',Total:money(f.total_cents),Created:f.created_at,Expires:f.expires_at,Accepted:f.accepted_at,Contract:f.contract_required?'Required':'Optional'})+
    '<pre class="text-wrap text-break">'+esc(JSON.stringify(f.terms,null,2))+'</pre></details>';
  root.innerHTML=summary({Order:o.reference||o.id,Customer:o.customerName,Email:o.customerEmail,Phone:o.customerPhone,Source:o.source,Method:o.fulfillmentMethod,History:d.management?.isTest?"Marked test":"Unclassified · excluded from sales",Stage:o.stage,Status:o.status,Fulfillment:o.fulfillmentDate,Estimated:money(o.estimatedTotalCents),Approved:money(o.approvedTotalCents)})+
    '<details class="mb-2"><summary>Submitted details</summary><pre class="text-wrap text-break">'+esc(JSON.stringify(o.details,null,2))+'</pre></details>'+
    '<div class="btn-list my-3" data-documents><output role="alert"></output></div>'+
    '<div data-service><output role="alert"></output><div data-approval>Checking approval status…</div></div>'+
    (d.fulfillment?'<h3>Handoff</h3>'+summary(JSON.parse(d.fulfillment.record_json).receipt?{Recipient:JSON.parse(d.fulfillment.record_json).recipient,Time:JSON.parse(d.fulfillment.record_json).handedOverAt,Method:JSON.parse(d.fulfillment.record_json).method}:{Recorded:d.fulfillment.created_at}):'')+
    list('Files',d.files,r=>esc(r.name)+' · '+esc(r.role))+
    list('Customer communication history',d.notifications?.filter(r=>r.recipient_type==='customer'),r=>esc(r.event_key)+' · '+esc(r.state))+
    list('Quotes & agreements',d.offers,f=>esc(f.status)+' · '+(f.signature?'Signature on record':'Unsigned')+
      offerDetails(f)+list('Items',f.snapshot?.quote?.lines,l=>esc(l.name||l.title||l.description)+' · '+money(l.totalCents??l.lineTotalCents))+
      list('Payment phases',f.intents,r=>esc(r.phase)+' · '+money(r.paid_cents)+' of '+money(r.amount_cents)))+
    list('History',d.events,r=>esc(r.created_at)+' · '+esc(r.event_type)+' '+esc(JSON.parse(r.details_json||'{}').note||''))+
    form('notes','Save private notes',`<label class="form-label">Private notes<textarea class="form-control" name="internalNotes" maxlength="10000">${esc(o.internalNotes||'')}</textarea></label>`)+
    form('correction','Append correction',note)+
    form('stage','Update internal stage','<label>Dashboard organization only · no customer message, payment or fulfillment<select class="form-select" name="stage">'+['','new','pending','confirmed','fulfilled','canceled'].map(s=>'<option value="'+s+'" '+((d.management?.manualStage||'')===s?'selected':'')+'>'+(s||'Automatic')+'</option>').join('')+'</select></label>')+
    form('manage','Update record','<label>Record status<select name="action" class="form-select"><option value="read">Mark read</option><option value="unread">Mark unread</option><option value="'+(d.management?.archivedAt?'restore':'archive')+'">'+(d.management?.archivedAt?'Restore':'Archive')+'</option></select></label>')+
    '<p class="text-secondary">Internal stage changes do not send messages or process payments.</p>';
  task('notes',v=>save('notes',{version,status:o.status,internalNotes:v.internalNotes}));
  task('correction',v=>save('correction',{version,note:v.note}));
  task('stage',v=>save('stage',{version,stage:v.stage||null}));
  task('manage',v=>save('manage',{version,action:v.action}));
}
