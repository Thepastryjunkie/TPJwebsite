import {contractTemplate,memberEditor,rewardEditor,inquiryEditor} from './owner-tools.js';
import { escape, table, empty } from './ui.js';
import { destination, openRecord } from './register-actions.js';
const money = n => Number.isSafeInteger(n) ? (n/100).toLocaleString('en-US',{style:'currency',currency:'USD'}) : 'Unavailable';
const text = v => escape(v == null || v === '' ? '—' : v);
const field = (label,key,format=text) => [label,r=>format(r[key])];
const orderColumns=[['Order',r=>text(r.reference||r.id)],field('Customer','customerName'),field('Stage','stage'),field('Fulfillment','fulfillmentDate'),['Read',r=>r.read?'Read':'Unread'],['History',r=>r.isTest?'Marked test':'Unclassified'],['Attention',r=>text(r.attentionReasons?.join(' · '))]];
const orders=(label,extra)=>[label,'business/orders','orders',orderColumns,50,extra];
const txColumns=[field('Reference','reference'),field('Customer','customer'),field('Kind','kind'),field('Method','method'),field('Status','status'),field('Amount','amount_cents',money),field('Recorded','occurred_at')];
export const registers = {
 labels:{title:'Label Maker',views:[['Standalone labels','site/standalone-labels','sets',[field('Products','items'),field('Version','version'),field('Saved','created_at')],0]]},
 orders:{title:'Orders',views:[orders('Active',{view:'orders'}),orders('All',{}),orders('Archived',{archive:'archived'})]},
 attention:{title:'Needs Attention',views:[orders('Orders needing review',{attention:'1'})]},
 records:{title:'Records',views:[['Order records','business/orders','orders',orderColumns,50],['Invoices','site/invoices','rows',[field('Reference','reference'),field('Title','title'),field('State','state'),field('Created','created_at')],50],['Contracts','site/contracts','rows',[field('Title','title'),field('Customer','customer_name'),field('State','state')],50]]},
 invoices:{title:'Invoices',views:[['Invoices','site/invoices','rows',[field('Reference','reference'),field('Customer','customer_name'),field('Title','title'),field('State','state'),field('Billed','total_cents',money),field('Net paid','paid_cents',money),field('Refunded','refunded_cents',money),field('Balance','balance',money)],50]]},
 transactions:{title:'Transactions',views:[['Transactions','business/transactions','transactions',txColumns,50]]},
 payments:{title:'Payments',views:[['Payment activity','business/transactions','transactions',txColumns,50,{kind:'payment'}],['Refund activity','business/transactions','transactions',txColumns,50,{kind:'refund'}]]},
 loyalty:{title:'Loyalty',views:[['Members','site/loyalty','rows',[field('Name','name'),field('Email','email'),field('Points','points'),field('Point debt','point_debt'),field('Earning rate','earning_rate')],50,{view:'members'}],['Rewards','site/loyalty','rows',[field('Email','email'),field('Code','code'),field('Claimed','claimed_at'),field('Voided','voided_at')],50,{view:'rewards'}]]},
 contracts:{title:'Contracts',views:[['Order agreements','site/contracts','rows',[field('Title','title'),field('Customer','customer_name'),field('State','state'),field('Signed','signed_at')],50],['Independent contracts','site/contracts/independent','rows',[field('Title','title'),field('Recipient','recipient_name'),field('State','state'),field('Signed','signed_at')],50],['Templates','site/contracts/templates','rows',[field('Title','title'),field('Version','version'),field('Updated','updated_at')],50]]},
 events:{title:'Events & Tickets',views:[['Event activity','site/pages','eventMetrics',[field('Event ID','id'),field('Venue','venue'),field('Starts','starts'),field('Capacity','capacity'),field('Registrations','registrations'),field('Collected','collectedCents',money)],0]]},
};
export function registerQuery(view,q,offset){const [,path,,,size,extra]=view;return path+(size?'?'+new URLSearchParams({...extra,q,offset:String(offset)}):'');}
export function registerResult(view,data,offset){const [,,,columns,size]=view;const rows=data[view[2]];if(data.ok!==true||!Array.isArray(rows))throw Error('Unexpected record response.');const next=Number.isSafeInteger(data.nextOffset)&&data.nextOffset>offset?data.nextOffset:data.more===true&&size?offset+size:null;return {rows,next,html:rows.length?table(columns.map(c=>c[0]),rows.map(r=>columns.map(c=>c[1](r)))):empty('No matching saved records.')};}
export function connectedRegister(main,id,api){
 const spec=registers[id];if(!Object.hasOwn(registers,id))return false;
 const host=document.createElement('section');main.replaceChildren(host);
 const create=api.canCreate&&{orders:['inquiry','New pickup inquiry'],loyalty:['member','New member'],contracts:['template','New template'],invoices:['draft','New invoice'],payments:['newCash','Independent cash'],labels:['labels','New labels']}[id];
 host.innerHTML=`<h1>${spec.title}</h1>${create?'<button class="btn btn-primary mb-3" data-new>'+create[1]+'</button>':''}<p></p><div class="btn-list mb-3">${spec.views.map((v,i)=>`<button class="btn" data-view="${i}">${v[0]}</button>`).join('')}</div><form class="d-flex gap-2 mb-3"><input class="form-control" type="search" maxlength="120" aria-label="Search saved records"><button class="btn">Search</button><button type="button" class="btn" data-refresh>Refresh</button></form><p role="status" data-status></p><div data-results></div><div class="btn-list mt-3"><button class="btn" data-prev>Previous</button><button class="btn" data-next>Next</button></div>`;
 const get=s=>host.querySelector(s);let index=0,offset=0,next=null,sequence=0,q='';const prev=get('[data-prev]'),forward=get('[data-next]'),input=get('input');
 const contract=recordId=>contractTemplate(api,()=>{index=1;offset=0;q=input.value='';load()},recordId,Boolean(recordId),true).catch(e=>get('[data-status]').textContent=e.message);
 if(id==='contracts'){
   const button=document.createElement('button');
   button.className='btn btn-outline-primary mb-3 ms-2';button.textContent='New contract';button.onclick=()=>contract();
   get('[data-new]').after(button);
 }
 const template=id=>contractTemplate(api,()=>{index=spec.views.findIndex(v=>v[1]==='site/contracts/templates');offset=0;q=input.value='';load()},id,Boolean(id)).catch(e=>get('[data-status]').textContent=e.message);
 if(create)get('[data-new]').onclick=()=>id==='orders'?inquiryEditor(api,load):id==='loyalty'?memberEditor(api,load):id==='contracts'?template():openRecord(api,load,create[0]);
 async function load(){const n=++sequence,view=spec.views[index];prev.disabled=forward.disabled=true;input.disabled=!view[4];get('[data-status]').textContent='Loading saved records…';get('[data-results]').replaceChildren();host.querySelectorAll('[data-view]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));try{const data=view[1]==='site/standalone-labels'?await api.operation('labels'):await api.register(registerQuery(view,q,offset));if(n!==sequence||!host.isConnected)return;const result=registerResult(view,data,offset);next=result.next;get('[data-results]').innerHTML=result.html;
 const rows=get('[data-results]').querySelectorAll('tbody tr');
 result.rows.forEach((row,i)=>{
   const target=view[1]==='site/contracts/independent'?['contract',row.id]:view[1]==='site/contracts/templates'?['template',row.id]:destination(view[1],row);
   if(!target)return;
   const b=document.createElement('button');
   b.className='btn btn-link p-0 text-start text-break';
   b.textContent=rows[i].cells[0].textContent||'Open';
   b.onclick=()=>target[0]==='contract'?contract(row.id):view[5]?.view==='rewards'?rewardEditor(api,load,row):view[5]?.view==='members'?memberEditor(api,load,row):target[0]==="template"?template(row.id):openRecord(api,load,...target,row);
   rows[i].cells[0].replaceChildren(b);
 });
 get('[data-status]').textContent=`${result.rows.length} records on this page · Offset ${offset}`;prev.disabled=offset===0;forward.disabled=next===null;}catch(e){if(n!==sequence||!host.isConnected)return;get('[data-status]').textContent='Records unavailable: '+e.message;}}
 host.querySelectorAll('[data-view]').forEach((b,i)=>b.onclick=()=>{index=i;offset=0;q=input.value='';load();});get('form').onsubmit=e=>{e.preventDefault();q=input.value.trim();offset=0;load();};get('[data-refresh]').onclick=load;prev.onclick=()=>{offset=Math.max(0,offset-spec.views[index][4]);load();};forward.onclick=()=>{if(next!==null){offset=next;load();}};load();return true;
}
