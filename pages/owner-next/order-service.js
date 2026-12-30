import {approval} from './approval.js';
import {controls} from './action-ui.js';
import {escape} from './ui.js';
const h=v=>escape(v??'');
 const today=(delta=0)=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()),p=k=>parts.find(v=>v.type===k).value;return new Date(Date.parse(p('year')+'-'+p('month')+'-'+p('day')+'T12:00:00Z')+delta*86400000).toISOString().slice(0,10);};
 async function photo(file){if(!file)return null;if(!['image/png','image/jpeg'].includes(file.type)||file.size>15000000)throw Error('Choose a JPG or PNG under 15 MB.');const bitmap=await createImageBitmap(file);try{const scale=Math.min(1,1200/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);let data;for(const quality of [.8,.65,.5,.35]){data=canvas.toDataURL('image/jpeg',quality).split(',')[1];if(data.length<=450000)return {mime:'image/jpeg',base64:data};}throw Error('Choose a smaller photo.');}finally{bitmap.close();}}
const drive=src=>/^https:\/\/drive\.google\.com\//.test(src||'');
export function documents(root,packet){
 const r=packet.order,ref=r.reference||r.id;
 const host=root.querySelector('[data-documents]');
 function button(label,run){
   const b=document.createElement('button');b.type='button';b.className='btn btn-outline-primary';b.textContent=label;
   b.onclick=()=>{try{run()}catch(e){host.querySelector('output').textContent=e.message}};
   host.append(b);
 }
 const docs=window.TPJRecordDocuments,records=window.TPJRecords;
 button('View record',()=>docs.viewHTML(records.html(packet),ref+' · Complete record'));
 button('Download record',()=>records.download(records.html(packet),ref+'-record.html'));
 button('Export JSON',()=>records.download(JSON.stringify(packet,(k,v)=>['orderURL','rootURL'].includes(k)?undefined:v,2),ref+'-record.json','application/json'));
 if(packet.offers.length)for(const kind of ['invoice','agreement']){
   button('View '+kind,()=>docs.view(packet,kind));
   button('Download '+kind,()=>docs.download(packet,kind));
 }
 button('Handoff receipt',()=>window.TPJHandoff.open(packet));
 button('Product labels',()=>window.TPJLabels.open(packet));
 const files=[...packet.files];
 if(packet.fulfillment){
   const receipt=JSON.parse(packet.fulfillment.record_json);
   if(receipt.photo)files.push({name:'Signed receipt',private_url:receipt.photo.url});
 }
 for(const file of files)if(drive(file.private_url)){
   const a=document.createElement('a');a.className='btn btn-outline-secondary';a.href=file.private_url;
   a.textContent=file.name;a.rel='noopener noreferrer';a.target='_blank';host.append(a);
 }
}
export async function orderService(root,packet,client,reload){
 const r=packet.order,host=root.querySelector('[data-service]'),alive=()=>host.isConnected;
 if(packet.management?.archivedAt||packet.management?.isTest){
   host.textContent='Archived or test records are available for review only here.';return;
 }
 controls(host);
 const quoteHistory=document.createElement('section');
 quoteHistory.className='card card-body mb-3';
 quoteHistory.innerHTML='<h3>Inquiry & quote history</h3>'+
 (packet.offers?.length?`<div class="list-group list-group-flush">${packet.offers.map((offer,i)=>`<div class="list-group-item"><strong>${h(offer.status==='CLOSED'?'Closed':offer.status==='SIGNED'?'Signed':'Open')} quote ${i+1}</strong><div>${h(offer.snapshot?.change?'Change order':'Original order')} · ${h(offer.fulfillmentDate||offer.snapshot?.fulfillment?.date||'')}</div><div>Quoted ${h((offer.totalCents/100).toFixed(2).replace(/\.00$/,''))}</div></div>`).join('')}</div>`:'<p class="text-secondary">No saved quotes or agreements yet.</p>')+
 (packet.events?.length?`<details class="mt-2"><summary>Technical and activity history</summary><div class="list-group list-group-flush">${packet.events.map(e=>`<div class="list-group-item"><small class="text-secondary">${h(e.created_at)}</small><div>${h(e.event_type)}</div>${e.details_json&&e.details_json!=='{}'?`<pre class="mb-0">${h(e.details_json)}</pre>`:''}</div>`).join('')}</div></details>`:'');
 host.append(quoteHistory);
 const output=host.querySelector('output');
 const api=async(path,options)=>{
   if(!alive())throw Error('Reopen the order.');
   if(options?.method==='POST'){
     const type=path.split('/').at(-1);
     const prompts={issue:'Send the reviewed quote, agreement and payment link?',remind:'Queue an order reminder for this customer?',credit:'Issue store credit and notify this customer?',use:'Record the use of this credit?',decline:'Decline and notify the customer?',changes:'Issue the additional charge for approval?',void:'Void this change and notify the customer?',fulfill:'Complete the handoff and store the signed receipt?'};
     if(prompts[type]&&!confirm(prompts[type]))throw Error('Action canceled.');
   }
   const result=await client.business(path,options);
   if(options?.method==='POST')host.dataset.result=path.split('/').at(-1);
   return result;
 };
 const action=async(button,work)=>{
   if(button.disabled)return;
   button.disabled=true;output.textContent='';
   try{await work()}catch(err){output.textContent=err.message;output.scrollIntoView({block:'nearest'})}
   finally{button.disabled=false}
 };
 const detail=host;
 function drawInquiryActions(r){
  const el=document.createElement('section');el.innerHTML=['cancelled','declined'].includes(r.status)?'<button data-reopen>Reopen inquiry</button><p class="muted">Any canceled approval stays closed. Accepting again sends a new agreement link.</p>':'<details><summary>Decline this inquiry</summary><form data-decline><label>Reason to send to the customer<textarea name="reason" required minlength="3" maxlength="2000"></textarea></label><button>Decline and notify customer</button></form></details>';detail.append(el);
  const reopen=el.querySelector('[data-reopen]');if(reopen)reopen.onclick=()=>action(reopen,async()=>{await api('/api/admin/business/orders/'+r.id+'/reopen',{method:'POST',body:{version:r.version}});await reload();});
  const form=el.querySelector('[data-decline]');if(form)form.onsubmit=e=>{e.preventDefault();action(e.submitter||form.querySelector('button'),async()=>{await api('/api/admin/business/orders/'+r.id+'/decline',{method:'POST',body:{version:r.version,reason:form.elements.reason.value}});await reload();});};
 }
 async function photo(file){if(!file)return null;if(!['image/png','image/jpeg'].includes(file.type)||file.size>15000000)throw Error('Choose a JPG or PNG under 15 MB.');const bitmap=await createImageBitmap(file);try{const scale=Math.min(1,1200/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);let data;for(const quality of [.8,.65,.5,.35]){data=canvas.toDataURL('image/jpeg',quality).split(',')[1];if(data.length<=450000)return {mime:'image/jpeg',base64:data};}throw Error('Choose a smaller photo.');}finally{bitmap.close();}}
 function drawFulfillment(r){
  const el=document.createElement('section');el.innerHTML='<details><summary>Mark order Fulfilled</summary><form data-fulfilled><label>Handoff method<select name="method"><option value="pickup">Pickup</option><option value="delivery">Delivery</option></select></label><label>Received by<input name="recipient" required minlength="2" maxlength="150" value="'+h(r.customerName)+'"></label><label>Actual handoff date and time<input name="at" type="datetime-local" step="60" required></label><p class="muted">Enter Dallas/Central time.</p><label>Production date<input name="made" type="date" required value="'+today()+'"></label><label>Legible photo of the signed business receipt<input name="photo" type="file" accept="image/jpeg,image/png" capture="environment" required></label><label>Business representative name<input name="businessRepresentative" required minlength="2" maxlength="150"></label><label><input name="signedCopies" type="checkbox" required> The recipient and business representative signed both receipt copies, and the uploaded photo clearly shows the complete signed business copy.</label><label><input name="customerCopy" type="checkbox" required> The customer received their signed receipt copy and product care/storage information.</label><label><input name="handed" type="checkbox" required> I confirm the order was handed to the customer or their designated recipient.</label><button>Save fulfillment record</button></form></details>';detail.append(el);
  const form=el.querySelector('form');form.elements.method.value=r.fulfillmentMethod;let pending=null;form.oninput=()=>{pending=null;};form.onsubmit=e=>{e.preventDefault();action(e.submitter||form.querySelector('button'),async()=>{if(!pending){const local=form.elements.at.value,[date,time]=local.split('T');pending={version:r.version,operationKey:crypto.randomUUID(),method:form.elements.method.value,recipient:form.elements.recipient.value,productionDate:form.elements.made.value,handedOverLocal:{date,time},notes:'',handedOver:true,signedCopiesConfirmed:form.elements.signedCopies.checked,customerCopyProvided:form.elements.customerCopy.checked,businessRepresentative:form.elements.businessRepresentative.value,photo:await photo(form.elements.photo.files[0])};}await api('/api/admin/business/orders/'+r.id+'/fulfill',{method:'POST',body:pending});await reload();});};
 }
 const latest=packet.offers.find(o=>o.status!=='CLOSED');
 const full=latest?.status==='SIGNED'&&!latest.payment_review&&latest.intents.length&&latest.intents.every(i=>i.status==='PAID'&&i.paid_cents>=i.amount_cents);
 if(full&&packet.orderTotals&&!packet.orderTotals.pendingChanges&&!packet.orderTotals.outstandingCents&&!packet.orderTotals.paymentReview&&!packet.fulfillment&&!['cancelled','completed'].includes(r.status))drawFulfillment(r);
 if(!latest&&!packet.offers.some(o=>o.intents.some(i=>i.paid_cents>0))&&r.status!=='completed')drawInquiryActions(r);
 const pane=host.querySelector('[data-approval]');
 try{
   const [status,data,business]=await Promise.all([api('/api/admin/workflow/status'),api('/api/admin/workflow/requests/'+r.id),client('config')]);
   if(!alive())return;
   if(!['production','sandbox'].includes(status.environment)||data.offers.some(o=>o.environment!==status.environment))throw Error('Approval and payment environments differ. Review the saved agreement.');
   approval(pane,r,status,data,business,api,reload,alive,()=>client('stock'));
   await window.TPJOrderChanges.mount(host,packet,business,api,reload);
 }catch(error){pane.textContent=error.message;}
}
