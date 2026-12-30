import {escape} from './ui.js';
export function websiteInbox(api){
 const dialog=document.createElement('dialog');
 dialog.className='card p-3';
 dialog.style.cssText='width:min(760px,94vw);max-height:90vh;position:fixed;margin:auto;overflow:auto';
 dialog.innerHTML=`<div class="d-flex gap-2 align-items-center"><h2>Website messages</h2><button class="btn ms-auto" data-close>Close</button></div>
 <label class="form-label">Inbox<select class="form-select"><option value="">All messages</option><option value="contact">Contact</option><option value="events">Events</option><option value="orders">Orders</option></select></label>
 <p>Messages are inquiries. They do not create orders or reserve dates.</p>
 <output role="status"></output><section></section>
 <div class="d-flex gap-2 mt-2"><button class="btn" data-back>Previous</button><button class="btn" data-next>Next</button><button class="btn ms-auto" data-refresh>Refresh</button></div>`;
 document.body.append(dialog);
 dialog.onclose=()=>dialog.remove();
 dialog.showModal();
 const q=s=>dialog.querySelector(s),list=q('section'),out=q('output'),select=q('select');
 let offset=0;
 async function load(action){
  dialog.inert=true;out.textContent='Loading messages…';
  list.replaceChildren();
  try{
   if(action)await api.reviewMessage(action.id,!action.reviewed_at);
   const {messages,more}=await api.websiteMessages(select.value,offset);
   out.textContent=messages.length?'Messages '+(offset+1)+'–'+(offset+messages.length):'No messages in this inbox.';
   q('[data-back]').disabled=offset===0;
   q('[data-next]').disabled=!more;
   for(const m of messages){
    const item=document.createElement('details');
    item.className='border rounded p-2 mt-2 text-break';
    item.innerHTML=`<summary>${m.reviewed_at?'Reviewed':'New'} · ${escape(m.heading||m.page_key)} · ${escape(m.destination)} · ${new Date(m.received_at).toLocaleString()}</summary>
    <div class="text-secondary my-2">${escape(m.page_key)} · Revision ${m.revision}</div>
    <dl>${m.fields.map(f=>'<dt>'+escape(f.label)+'</dt><dd class="text-break" style="white-space:pre-wrap">'+escape(f.value||'—')+'</dd>').join('')}</dl>
    <button class="btn btn-sm">Mark as ${m.reviewed_at?'new':'reviewed'}</button>`;
    item.querySelector('button').onclick=()=>load(m);
    list.append(item);
   }
  }catch(err){out.textContent=err.message}
  finally{dialog.inert=false}
 }
 q('[data-close]').onclick=()=>dialog.close();
 q('[data-back]').onclick=()=>{offset=Math.max(0,offset-25);load()};
 q('[data-next]').onclick=()=>{offset+=25;load()};
 q('[data-refresh]').onclick=()=>load();
 select.onchange=()=>{offset=0;load()};
 load();
}
