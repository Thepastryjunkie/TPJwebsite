import {escape} from './ui.js';
import {connection} from './action-ui.js';
const e=v=>escape(v??'');
 const money=n=>typeof n==='number'?'$'+(n/100).toFixed(2):'Not set';
 function cents(v){const s=String(v).trim();if(!/^\d+(\.\d{1,2})?$/.test(s))throw Error('Enter dollar amounts with at most two decimal places.');const [a,b='']=s.split('.');const n=Number(a)*100+Number(b.padEnd(2,'0'));if(!Number.isSafeInteger(n))throw Error('Amount is too large.');return n;}

export function approval(root,order,settings,data,businessConfig,api,reload,alive,loadStock){
 const q=s=>root.querySelector(s);
 const business=businessConfig;
 const cake=order.source==='cake_builder',offers=data.offers.filter(x=>!x.change),active=offers.find(o=>o.status!=='CLOSED'),o=active||offers[0];
 const sourceTerms=structuredClone(window.TPJOrderTerms[order.source]);
 if(!cake&&sourceTerms)sourceTerms.sections[0].text=sourceTerms.sections[0].text.replace('72 hours',business.config.settings.shopLeadHours+' hours');
 let html='<h3>Approval &amp; payments</h3><p class="text-secondary">'+connection(settings)+'</p><p data-message role="status" aria-live="polite"></p>';
 if(!active&&!offers.some(x=>x.intents.some(i=>i.paid_cents>0))&&!['cancelled','declined','completed'].includes(order.status)){
   if(!sourceTerms)throw Error('Order terms unavailable.');
   if(settings.paymentsEnabled&&settings.locationVerified&&settings.webhookConfigured&&settings.lastWebhook){
    html+='<form class="card card-body" data-issue><h4 class="card-title">Review quote and issue agreement</h4><label>Approved amount BEFORE any rush fee<br><input name="base" type="number" step="0.01" min="0.01" required value="'+(typeof order.estimatedTotalCents==='number'?(order.estimatedTotalCents/100).toFixed(2):'')+'"></label>'+
     '<label>Approved fulfillment date<br><input name="date" type="date" required value="'+e(order.fulfillmentDate)+'"></label> <div class="tpj-time-field"><label for="approvalTime">Central time</label>'+window.TPJOrderTime.field('approvalTime',order.details?.order?.fulfillment?.time||order.details?.fulfillment?.time||'12:00')+'</div>'+
     (cake?'<p><label><input name="rush" type="checkbox"> Rush order</label></p><label>Rush fee in dollars<br><input name="rushFee" type="number" step="0.01" min="0" value="0" required></label><p class="muted">The proposed rush fee is listed separately and counted once. Set any approved amount, including $0 to waive it. Orders accepted seven days or fewer before fulfillment require full payment of the final approved total.</p>':'<input name="rushFee" type="hidden" value="0">')+
     '<label>Your name as business signer<br><input name="businessSigner" placeholder="Business signer" required minlength="2" maxlength="150"></label><label><input name="businessConsent" type="checkbox" required> I adopt this name as my electronic signature and authorize this agreement.</label><p data-plan></p><label>Final approved design/order notes<br><textarea name="description" maxlength="10000" placeholder="Document any approved details that differ from the original inquiry."></textarea></label>'+
          '<p><label><input name="reviewed" type="checkbox" required> I confirm the final charges, fulfillment details and product disclosures are correct and ready to send.</label></p><button class="primary" type="submit">Accept inquiry and send agreement</button></form>';

   }else html+='<p class="alert alert-warning">Issuing an approval requires enabled payments, a verified Square location and a signed webhook.</p>';
 }
 if(o){
   html+='<h4>Agreement · '+e(o.status)+'</h4><p>'+money(o.totalCents)+' total · '+money(o.initialCents)+' initial · '+e(o.fulfillmentDate)+' '+e(window.TPJOrderTime.format(o.fulfillmentTime))+' Central</p><p>Approval expires '+e(o.expiresAt)+(o.balanceDueDate?' · Balance due '+e(o.balanceDueDate):'')+'</p>';
      const business=o.snapshot?.businessAcceptance,customer=o.signature;

    const signedDate=value=>value?new Date(value).toLocaleString('en-US',{
      timeZone:'America/Chicago',
      dateStyle:'long',
      timeStyle:'short'
    }):'';

    const mark=customer?.signature;

    const customerMark=customer?(
      mark?.method==='drawn' &&
      /^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(mark.png||'')
        ? '<img src="'+mark.png+'" width="300" style="max-width:100%;height:auto" alt="Customer signature">'
        : '<p style="font:italic 26px Georgia,serif">'+e(customer.name)+'</p>'
    ):'<p>Awaiting customer signature.</p>';

    html+='<details><summary>Agreement signatures</summary><h4>Business signature</h4>'+
      (business
        ? '<p style="font:italic 26px Georgia,serif">'+e(business.name)+'</p><p>'+e(signedDate(business.signedAt))+' Central</p>'
        : '<p>No business signature was recorded for this earlier approval.</p>')+
      '<h4>Customer signature</h4>'+customerMark+
      (customer
        ? '<p>'+e(customer.name)+' · '+e(signedDate(customer.signedAt))+' Central</p>'
        : '')+
      '</details>';

   for(const offer of offers){
     if(!offer.orderURL||!offer.orderURL.startsWith('https://www.thepastryjunkie.com/pages/order.html#'))continue;
     html+='<a class="btn btn-outline-primary" rel="noreferrer noopener" target="_blank" href="'+e(offer.orderURL)+'">'+(offer.status==='CLOSED'?'View closed agreement':'Customer approval & payment link')+'</a>';
   }
    html+=o.paymentReview?'<p class="error">PAYMENT REVIEW REQUIRED — check Square before preparing or releasing this order.</p>':'';
    if(o.signingRecord){const record=o.signingRecord;html+='<details><summary>Signing evidence and archived agreement</summary><p>Verified email: '+e(o.signature?.verification?.email||'Legacy agreement')+'<br>Signed record fingerprint: '+e(record.evidence_hash)+'<br>PDF archived: '+e(record.archived_at||'Waiting for the customer email queue')+'</p>'+(record.drive_file_id?'<p><a href="https://drive.google.com/file/d/'+e(record.drive_file_id)+'/view" target="_blank" rel="noopener noreferrer">Open private signed PDF</a></p>':'')+'<button type="button" data-evidence>Download signing record</button></details>'; }
    html+=o.intents.map(i=>'<p><strong>'+e(i.phase==='initial'?(o.initialCents<o.totalCents?'Deposit':'Full payment'):'Remaining balance')+'</strong>: '+money(i.amount_cents)+' · '+e(({READY:'Awaiting payment',PAID:'Paid',PROCESSING:'Processing',REVIEW:'Needs review'})[i.status]||i.status)+(i.paid_at?' · Paid '+e(i.paid_at):'')+'</p>').join('');
    if(o.cancellation)html+='<p class="error">Cancellation requested '+e(o.cancellation.received_at)+': '+e(o.cancellation.reason)+'</p><p>'+(cake?'Review the signed cake cancellation terms.':'Within the Shop store-credit timing window: '+(o.cancellation.within_credit_window?'Yes':'No')+'. Store credit remains discretionary.')+'</p>';
    html+='<details><summary>Payment, reminders, cancellation and credits</summary><p><button type="button" data-remind>Send order/payment reminder</button></p><details><summary>Reconcile a Square payment</summary><p>Use this if a result was interrupted. Enter its actual Square payment ID. This checks an existing payment; it does not charge again.</p><form data-reconcile><input name="paymentId" required placeholder="Square payment ID"><button type="submit">Verify payment with Square</button></form><pre class="pre">'+e(JSON.stringify(o.attempts,null,2))+'</pre></details>';
    if(o.status!=='CLOSED'&&order.status!=='completed')html+='<details><summary>Cancel this order</summary><p>Cancels this approval and disables its payment link. Saved agreements and payment records remain available. Refunds and store credit are handled separately.</p><form data-close><label>Cancellation reason to send to the customer<textarea name="reason" required minlength="3" maxlength="2000"></textarea></label><p><label><input name="ack" type="checkbox" required> Confirm cancellation and notify the customer.</label></p><button type="submit">Cancel order and notify customer</button></form></details>';
    html+='<details><summary>Issue discretionary store credit</summary><p>Issuing credit does not refund a card or automatically discount a future order. Apply the agreed discount before issuing a future quote, then record the credit used below.</p><form data-credit><label>Credit amount<br><input name="amount" type="number" min="0.01" step="0.01" required></label><label>Written conditions<textarea name="conditions" required minlength="3" maxlength="3000"></textarea></label><label>Expiration, if applicable<br><input name="expires" type="date"></label><button type="submit">Issue credit and email its conditions</button></form></details>';
    html+='<h4>Store credit records</h4>'+(o.credits.length?o.credits.map(c=>'<div class="item"><strong>'+e(c.code)+'</strong> · '+e(c.environment)+'<p>Issued '+money(c.amount_cents)+' · Remaining '+money(c.remaining_cents)+(c.expires_on?' · Expires '+e(c.expires_on):'')+'</p><p>'+e(c.conditions)+'</p><form data-use="'+e(c.id)+'"><label>Amount already applied to another order<br><input name="amount" type="number" min="0.01" step="0.01" required></label><label>Order/reference<br><input name="reference" required minlength="3" maxlength="500"></label><button type="submit">Record credit used</button></form></div>').join(''):'<p>No credit issued.</p>');
    html+='</details>';

 }
 root.innerHTML=html;
 const message=q('[data-message]');
 let saving=false;
 const busy=async(button,work)=>{
   if(saving||!alive())return;
   saving=true;root.inert=true;
   message.textContent='Submitting…';
   try{await work();if(alive())await reload();}
   catch(error){message.className='error';message.textContent=error.message;message.scrollIntoView({block:'nearest'});}
   finally{saving=false;root.inert=false}
 };
   const issue=q('[data-issue]');
   if(issue){
    const quoteUI=window.TPJOwnerQuote.mount(issue,order,business);
    let manualStock=[];
    if(cake&&settings.environment==='production'){
      issue.querySelector('button[type="submit"]').insertAdjacentHTML('beforebegin',`<label class="form-label">Inventory recipe mapping<select class="form-select" name="builderRecipeMode"><option value="whole">Whole configuration recipe</option><option value="components">Individual component recipes</option><option value="order">Order-specific stock assignment</option></select></label><div data-manual-stock hidden class="card card-body mb-3"><p class="text-secondary">Enter total quantities required for this entire order, in the listed inventory units. Leave unused records blank.</p><button type="button" class="btn btn-outline-secondary" data-load-stock>Load inventory</button><p data-stock-status role="status"></p><input type="search" class="form-control mb-2" data-stock-search placeholder="Find inventory by name" aria-label="Find inventory"><div data-stock-lines></div></div><label class="form-check"><input class="form-check-input" type="checkbox" name="unchangedDesign"><span data-mapping-confirm>I verified the original Cake Builder design is unchanged and the selected recipes cover this order.</span></label>`);
      const panel=issue.querySelector('[data-manual-stock]'),mode=issue.elements.builderRecipeMode,confirm=issue.elements.unchangedDesign;
      mode.addEventListener('change',()=>{panel.hidden=mode.value!=='order';panel.querySelectorAll('input,button').forEach(el=>el.disabled=panel.hidden);confirm.checked=false;confirm.required=mode.value==='order';issue.querySelector('[data-mapping-confirm]').textContent=mode.value==='order'?'I confirm these quantities cover the complete approved order.':'I verified the original Cake Builder design is unchanged and the selected recipes cover this order.';});
      panel.querySelector('[data-load-stock]').onclick=async event=>{
        const button=event.currentTarget,status=panel.querySelector('[data-stock-status]');button.disabled=true;status.textContent='Loading inventory…';
        try{const result=await loadStock();if(!alive())return;manualStock=result.stock;confirm.checked=false;pending=null;
          panel.querySelector('[data-stock-lines]').innerHTML=manualStock.map((r,i)=>`<label class="form-label mb-2" data-stock-row="${i}">${e(r.name)} (${e(r.unit)}) · ${e(r.stockType||r.kind)}<input class="form-control" type="number" min="0" max="1000000" step="${r.unit==='Count'?1:0.001}" name="manualStock${i}" placeholder="0"></label>`).join('');
          panel.querySelectorAll('input').forEach(el=>el.disabled=panel.hidden);
          status.textContent=manualStock.length?`${manualStock.length} inventory records loaded.`:'No inventory records available. Create stock in Inventory first.';
        }catch(error){status.textContent=error.message;}finally{button.disabled=false;}
      };
      panel.querySelector('[data-stock-search]').oninput=event=>{const search=event.target.value.toLowerCase();panel.querySelectorAll('[data-stock-row]').forEach(el=>{const r=manualStock[Number(el.dataset.stockRow)];el.hidden=!`${r.name} ${r.unit} ${r.stockType||r.kind}`.toLowerCase().includes(search);});};
      panel.addEventListener('input',event=>{if(event.target.name?.startsWith('manualStock'))confirm.checked=false;});
    }
    let pending=null;const plan=q('[data-plan]');
    const preview=()=>{pending=null;quoteUI.sync();try{
     const base=cents(issue.elements.base.value),fee=cents(issue.elements.rushFee.value),total=base+fee;
     const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const f=k=>parts.find(x=>x.type===k).value;const today=f('year')+'-'+f('month')+'-'+f('day');
     const days=Math.round((Date.parse(issue.elements.date.value+'T00:00:00Z')-Date.parse(today+'T00:00:00Z'))/86400000);
     if(cake&&(days<=7||fee>0))issue.elements.rush.checked=true;
     const initial=!cake||days<=7?total:Math.ceil(total/2);
     plan.textContent='Final total including rush fee: '+money(total)+' · Initial payment: '+money(initial)+(initial<total?' · Remaining balance: '+money(total-initial)+' due seven calendar days before fulfillment.':' · Full payment required.');
    }catch{plan.textContent='Enter the final amounts and fulfillment date.';}};
    issue.oninput=preview;issue.onchange=preview;preview();
    issue.onsubmit=event=>{event.preventDefault();if(!issue.reportValidity())return;busy(issue.querySelector('button[type="submit"]'),async()=>{
     if(!pending){const fee=cents(issue.elements.rushFee.value);pending={quote:quoteUI.read(),confirmBuilderInventory:issue.elements.unchangedDesign?.checked===true,builderRecipeMode:issue.elements.builderRecipeMode?.value??'whole',...(issue.elements.builderRecipeMode?.value==='order'?{orderInventory:readManualInventory(manualStock,issue.elements)}:{}),operationKey:crypto.randomUUID(),businessSigner:issue.elements.businessSigner.value,businessConsent:issue.elements.businessConsent.checked,version:order.version,totalCents:cents(issue.elements.base.value)+fee,rushFeeCents:fee,rushOrder:cake&&issue.elements.rush.checked,fulfillmentDate:issue.elements.date.value,fulfillmentTime:window.TPJOrderTime.parse(issue.elements.time.value),approvedDescription:issue.elements.description.value,priceConfirmed:issue.elements.reviewed.checked,terms:{version:window.TPJOrderTerms.version,...sourceTerms}};}
     await api('/api/admin/workflow/requests/'+encodeURIComponent(order.id)+'/issue',{method:'POST',body:pending});
    });};
   }
   if(o){
    const exportButton=q('[data-evidence]');if(exportButton)exportButton.onclick=()=>{const record=o.signingRecord,blob=new Blob([JSON.stringify({evidence:JSON.parse(record.evidence_json),evidenceHash:record.evidence_hash,pdfSHA256:record.pdf_sha256,archivedAt:record.archived_at},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=o.id+'-signing-record.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
    const post=(action,body)=>api('/api/admin/workflow/offers/'+encodeURIComponent(o.id)+'/'+action,{method:'POST',body});
    q('[data-remind]').onclick=event=>busy(event.target,()=>post('remind',{operationKey:crypto.randomUUID()}));
    const reconcile=q('[data-reconcile]');reconcile.onsubmit=event=>{event.preventDefault();if(reconcile.reportValidity())busy(reconcile.querySelector('button'),()=>post('reconcile',{paymentId:reconcile.elements.paymentId.value.trim()}));};
    const close=q('[data-close]');if(close)close.onsubmit=event=>{event.preventDefault();if(close.reportValidity())busy(close.querySelector('button'),()=>post('close',{reason:close.elements.reason.value,acknowledged:close.elements.ack.checked}));};
    const credit=q('[data-credit]');let creditBody=null;credit.oninput=()=>{creditBody=null;};credit.onsubmit=event=>{event.preventDefault();if(credit.reportValidity())busy(credit.querySelector('button'),()=>{if(!creditBody)creditBody={operationKey:crypto.randomUUID(),amountCents:cents(credit.elements.amount.value),conditions:credit.elements.conditions.value,expiresOn:credit.elements.expires.value};return post('credit',creditBody);});};
    root.querySelectorAll('[data-use]').forEach(form=>{let body=null;form.oninput=()=>{body=null;};form.onsubmit=event=>{event.preventDefault();if(form.reportValidity())busy(form.querySelector('button'),()=>{if(!body)body={operationKey:crypto.randomUUID(),amountCents:cents(form.elements.amount.value),reference:form.elements.reference.value};return api('/api/admin/workflow/credits/'+encodeURIComponent(form.dataset.use)+'/use',{method:'POST',body});});};});
   }

}
export function readManualInventory(stock,elements){
 const lines=[];
 for(const [i,r] of stock.entries()){
   const raw=String(elements['manualStock'+i]?.value??'').trim();if(!raw)continue;
   if(!/^\d+(?:\.\d{1,3})?$/.test(raw))throw Error('Enter quantities with at most three decimal places.');
   const [whole,fraction='']=raw.split('.'),quantityMilli=Number(whole)*1000+Number(fraction.padEnd(3,'0'));
   if(!Number.isSafeInteger(quantityMilli)||quantityMilli>1000000000||(r.unit==='Count'&&quantityMilli%1000))throw Error('Enter valid quantities using the listed units.');
   if(quantityMilli)lines.push({id:r.id,quantityMilli});
 }
 if(!lines.length||lines.length>100)throw Error('Assign between 1 and 100 inventory records before issuing the agreement.');
 return lines;
}
