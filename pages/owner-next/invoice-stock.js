import {escape as h,table} from './ui.js';

const quantity=n=>Number.isSafeInteger(n)?String(n/1000):'Unavailable';
const rows=(lines,stock)=>table(['Inventory','Quantity','Unit'],lines.map(l=>[
 h(l.name||stock.find(s=>s.id===l.id)?.name||l.id),quantity(l.quantityMilli),h(l.unit||'')
]));
const reason='<label class="form-label">Reason<input class="form-control" required maxlength="500" name="note"></label>';
const acknowledge='<label class="form-check my-2"><input type="checkbox" required class="form-check-input">I verified actual quantities and checked that this movement has not already been recorded.</label>';
export async function invoiceStock(host,id,op,refresh){
 const path='invoiceStock';
 const data=await op(path,id);
 if(!host.isConnected)return;
 const {plan,candidate,canCorrect,canReturn,returns,corrections}=data;
 const stock=candidate?.stock||[];
 host.innerHTML='<h3>Inventory</h3>';
 if(!data.enabled){host.insertAdjacentHTML('beforeend','<p>Invoice inventory is disabled in this payment environment.</p>');return}
 if(plan)host.insertAdjacentHTML('beforeend',`<p>Revision ${plan.revision} · ${h(plan.mode)} · ${h(plan.state)}</p>${plan.reason?'<p class="alert alert-warning">'+h(plan.reason)+'</p>':''}${rows(plan.lines,stock)}`);
 if(corrections.length||returns.length){
  const history=document.createElement('details');
  history.innerHTML='<summary>Corrections and physical returns</summary>'+
   corrections.map(c=>'<p>Revision '+c.expected_revision+' · '+h(c.note)+'</p>'+rows(c.newLines,stock)).join('')+
   returns.map(r=>'<p>'+h(r.work_date)+' · '+h(r.note)+'</p>'+rows(r.lines,stock)).join('');
  host.append(history);
 }
 const status=document.createElement('output');
 status.setAttribute('role','alert');
 status.className='text-danger d-block';
 function action(label,contents,build){
  const form=document.createElement('form'),operationKey=crypto.randomUUID();
  form.className='border rounded p-3 my-2';
  form.innerHTML=contents+acknowledge+'<button class="btn btn-primary">'+label+'</button>';
  form.onsubmit=async e=>{
   e.preventDefault();
   const input=new FormData(form);
   host.inert=true;status.textContent='';
   try{
    await op(path,id,{...build(input),invoiceId:id,acknowledged:true,operationKey});
    refresh();
    await invoiceStock(host,id,op,refresh);
   }catch(err){status.textContent=err.message}
   finally{host.inert=false}
  };
  host.append(form);return form;
 }
 const lines=input=>Array.from(input.entries()).filter(([key,v])=>key.startsWith('stock:')&&Number(v)>0).map(([key,v])=>({id:key.slice(6),quantityMilli:Math.round(Number(v)*1000)}));
 const units=(s,initial,max)=>`<label class="form-label">${h(s.name)} (${h(s.unit)})<input class="form-control" name="stock:${h(s.id)}" type="number" min="0" max="${quantity(max)}" step="${s.unit==='Count'?1:0.001}" value="${quantity(initial)}"></label>`;
 if(data.pending)host.insertAdjacentHTML('beforeend','<p class="alert alert-warning">Payment review is pending. Refresh after it resolves.</p>');
 else if(canReturn){
  const remaining=plan.lines.filter(l=>l.quantityMilli>l.restoredMilli);
  action('Record physical return','<p>Only enter stock physically returned. Leave quantities at zero if nothing was recovered.</p>'+
    remaining.map(l=>units(l,0,l.quantityMilli-l.restoredMilli)).join('')+
    '<label class="form-label">Return date<input required class="form-control" type="date" name="date"></label>'+reason,
    input=>({action:'restore',refundCents:data.refundCents,note:input.get('note'),date:input.get('date'),lines:lines(input)}));
 }else if(candidate&&!data.canceled&&!data.refundCents&&(!plan||canCorrect)){
  const base={action:plan?'correct':'confirm',revision:plan?.revision};
  const form=action(plan?'Correct stock plan':'Confirm stock plan',
   '<p>Stock is deducted once payment is complete. Corrections are available before payment begins.</p>'+
   '<label class="form-label">Mapping<select name="mode" class="form-select"><option value="catalog">Catalog recipes</option><option value="manual">Manual quantities</option></select></label>'+
   '<fieldset data-catalog>'+candidate.issues.map(s=>'<p class="alert alert-warning">'+h(s)+'</p>').join('')+rows(candidate.lines,stock)+'</fieldset>'+
   '<fieldset data-manual><p>Enter the complete quantities for this invoice.</p>'+stock.map(s=>units(s,plan?.lines.find(l=>l.id===s.id)?.quantityMilli||0,1000000000)).join('')+'</fieldset>'+
   (plan?reason:''),input=>{
    const mode=input.get('mode'),result={...base,mode,note:input.get('note')};
    if(mode==='catalog')result.fingerprint=candidate.fingerprint;
    else {
     result.lines=lines(input);
     if(!result.lines.length&&!confirm('Confirm that this invoice uses no tracked inventory?'))throw Error('No stock changes saved.');
    }
    return result;
   });
  const mode=form.elements.mode;
  mode.onchange=()=>{
   const manual=mode.value==='manual';
   form.querySelector('[data-catalog]').hidden=manual;
   const fields=form.querySelector('[data-manual]');fields.disabled=fields.hidden=!manual;
   form.querySelector('button').disabled=!manual&&candidate.issues.length>0;
  };
  mode.onchange();
 }else if(plan?.state==='pending'&&!data.canceled&&!data.refundCents){
  action('Retry stock deduction','',()=>({action:'retry'}));
 }else if(!plan)host.insertAdjacentHTML('beforeend','<p>No confirmed stock plan.</p>');
 host.append(status);
}
