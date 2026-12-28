import { escape, table, empty } from './ui.js';
import { openRecord } from './register-actions.js';
const money = n => Number.isSafeInteger(n) ? (n/100).toLocaleString('en-US',{style:'currency',currency:'USD'}) : 'Unavailable';
const text = v => escape(v == null || v === '' ? '—' : v);
const field = (label,key,format=text) => [label,r=>format(r[key])];
const orderColumns=[['Order',r=>text(r.reference||r.id)],field('Customer','customerName'),field('Stage','stage'),field('Fulfillment','fulfillmentDate'),['Read',r=>r.read?'Read':'Unread'],['History',r=>r.isTest?'Marked test':'Unclassified'],['Attention',r=>text(r.attentionReasons?.join(' · '))]];
const orders=(label,extra)=>[label,'business/orders','orders',orderColumns,50,extra];
const byOrder=(title,hint)=>({title,hint,views:[orders('Orders',{view:'records'}),orders('Archived',{view:'records',archive:'archived'})]});
export const registers={
 invoices:byOrder('Invoices','Open an order for its saved invoice. Issue a new invoice through the reviewed quote and agreement.'),
 contracts:byOrder('Contracts','Open an order to review the agreement, signatures and signing evidence.'),
 payments:byOrder('Payments','Open an order for its customer payment link, status, reminders and Square reconciliation. Refunds are handled through Square.'),
 labels:byOrder('Label Maker','Open an order and choose Product labels.'),

 orders:{title:'Orders',views:[orders('Active',{view:'orders'}),orders('All',{}),orders('Archived',{archive:'archived'})]},
 records:{title:'Records',views:[orders('Order records',{view:'records'}),orders('Archived',{view:'records',archive:'archived'})]},
 attention:{title:'Needs Attention',views:[orders('Orders needing review',{attention:'1'})]},
};
export function registerQuery(view,q,offset){const [,path,,,size,extra]=view;return path+(size?'?'+new URLSearchParams({...extra,q,offset:String(offset)}):'');}
export function registerResult(view,data,offset){const [,,,columns,size]=view;const rows=data[view[2]];if(data.ok!==true||!Array.isArray(rows))throw Error('Unexpected record response.');const next=Number.isSafeInteger(data.nextOffset)&&data.nextOffset>offset?data.nextOffset:data.more===true&&size?offset+size:null;return {rows,next,html:rows.length?table(columns.map(c=>c[0]),rows.map(r=>columns.map(c=>c[1](r)))):empty('No matching saved records.')};}
export function connectedRegister(main,id,api){
 const spec=registers[id];if(!Object.hasOwn(registers,id))return false;
 const host=document.createElement('section');main.replaceChildren(host);

 host.innerHTML=`<h1>${spec.title}</h1><p class="text-secondary">${spec.hint||''} Historical tests are retained. Order activity is excluded from verified sales reporting.</p><div class="btn-list mb-3">${spec.views.map((v,i)=>`<button class="btn" data-view="${i}">${v[0]}</button>`).join('')}</div><form class="d-flex gap-2 mb-3"><input class="form-control" type="search" maxlength="120" aria-label="Search saved records"><button class="btn">Search</button><button type="button" class="btn" data-refresh>Refresh</button></form><p role="status" data-status></p><div data-results></div><div class="btn-list mt-3"><button class="btn" data-prev>Previous</button><button class="btn" data-next>Next</button></div>`;
 const get=s=>host.querySelector(s);let index=0,offset=0,next=null,sequence=0,q='';const prev=get('[data-prev]'),forward=get('[data-next]'),input=get('input');

 async function load(){const n=++sequence,view=spec.views[index];prev.disabled=forward.disabled=true;input.disabled=!view[4];get('[data-status]').textContent='Loading saved records…';get('[data-results]').replaceChildren();host.querySelectorAll('[data-view]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));try{const data=await api.register(registerQuery(view,q,offset));if(n!==sequence||!host.isConnected)return;const result=registerResult(view,data,offset);next=result.next;get('[data-results]').innerHTML=result.html;
 const rows=get('[data-results]').querySelectorAll('tbody tr');
 result.rows.forEach((row,i)=>{
   const target=['packet',row.id];
   if(!target)return;
   const b=document.createElement('button');
   b.className='btn btn-link p-0 text-start text-break';
   b.textContent=rows[i].cells[0].textContent||'Open';
   b.onclick=()=>openRecord(api,load,...target,row);
   rows[i].cells[0].replaceChildren(b);
 });
 get('[data-status]').textContent=`${result.rows.length} records on this page · Offset ${offset}`;prev.disabled=offset===0;forward.disabled=next===null;}catch(e){if(n!==sequence||!host.isConnected)return;get('[data-status]').textContent='Records unavailable: '+e.message;}}
 host.querySelectorAll('[data-view]').forEach((b,i)=>b.onclick=()=>{index=i;offset=0;q=input.value='';load();});get('form').onsubmit=e=>{e.preventDefault();q=input.value.trim();offset=0;load();};get('[data-refresh]').onclick=load;prev.onclick=()=>{offset=Math.max(0,offset-spec.views[index][4]);load();};forward.onclick=()=>{if(next!==null){offset=next;load();}};load();return true;
}
