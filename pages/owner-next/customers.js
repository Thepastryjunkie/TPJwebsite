import {escape,table,empty} from './ui.js';
import {openRecord} from './register-actions.js';
export async function customers(main,api){
 main.innerHTML='<h1>Customers</h1><p>Contact details from submitted requests, including historical tests. Each row opens the original order.</p><input class="form-control mb-3" type="search" aria-label="Search contact details"><div data-directory role="status">Reading order history…</div>';
 const box=main.querySelector('[data-directory]'),input=main.querySelector('input');
 const records=await api.directory();
 function refresh(){
   const q=input.value.trim().toLowerCase();
   const rows=records.filter(r=>[r.customerEmail,r.customerPhone,r.customerName,r.reference].some(s=>s?.toLowerCase().includes(q)));
   box.innerHTML=rows.length?table(['Customer','Email','Phone','Order'],rows.map(r=>[escape(r.customerName),escape(r.customerEmail),escape(r.customerPhone),'<button class="btn btn-sm">'+escape(r.reference||r.id)+'</button>'])):empty('No matching contacts.');
   box.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>openRecord(api,refresh,'packet',rows[i].id,rows[i]));
 }
 input.oninput=refresh;refresh();
}