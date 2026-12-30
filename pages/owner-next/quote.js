/* Owner-reviewed, itemized quotes. The Worker independently validates all amounts. */
window.TPJOwnerQuote=(()=>{
function tpjCakeDiscountBasis(context,price,targets){
  const components=context.details?.builderDiscountComponents;
  if(!targets?.length)return {unit:price,quantity:1,capacity:Math.max(0,price-1)};
  if(!Array.isArray(components)||!components.length){const matched=targets.includes('builder:'+context.details?.builderState?.cakeProductId);return {unit:matched?price:0,quantity:matched?1:0,capacity:matched?Math.max(0,price-1):0};}
  const matched=components.filter(c=>targets.includes(c.key)),weight=matched.reduce((n,c)=>n+c.weight,0),total=components.reduce((n,c)=>n+c.weight,0);
  const unit=total>0?Math.floor(price*weight/total):0;
  return {unit,quantity:matched.reduce((n,c)=>n+c.count,0),capacity:Math.max(0,Math.min(unit,price-1))};
}
function tpjManualQuoteDiscount(offer, choice, lines, context, now = new Date()) {
  const reject = message => { throw new Error(message); };
  const mode=offer?.applicationMode||'code',saved=context?.source==='cake_builder'&&context.details?.builderDiscount;
  if (!offer || (mode!=='manual'&&(!saved||saved.code!==offer.code||saved.rule?.code!==offer.code)) || !offer.enabled || offer.code !== choice.code) reject('Select an eligible saved discount.');
  const source = context?.details?.order, cake=context?.source==='cake_builder';
  const scope=offer.scope||'menu';
  if(cake){
    if(scope!=='cake_builder'||!context.details?.builderState?.cakeProductId||!context.details.builderState.publishedPricingVersion)reject('Select a Cake Builder discount for a verified cake inquiry.');
    if(offer.itemIds?.length&&!offer.itemIds.some(k=>(context.details.builderDiscountComponents||[{key:'builder:'+context.details.builderState.cakeProductId}]).some(c=>c.key===k)))reject('This discount does not apply to the selected cake or add-ons.');
    if(lines.length!==1||lines[0].quantity!==1||lines[0].labelProduct===false)reject('Cake Builder discounts require one original cake configuration per quote.');
  }else if(scope!=='menu'||context?.source!=='shop'||!source?.items?.length||source.discount||context.details.saleClaims?.length)reject('Manual discounts require a Menu order without a previously applied discount or sale pack.');
  if (offer.customerEmail && offer.customerEmail !== String(context.customerEmail || source?.customer?.email || '').trim().toLowerCase()) reject('This discount is restricted to a different customer.');
  const iso=now.toISOString();
  if (iso < offer.starts || iso >= offer.ends) reject('This discount is outside its scheduled dates.');
  if (offer.weekly) {
    const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
    const slot=offer.weekly[parts.weekday],time=parts.hour+':'+parts.minute;
    if(!slot||time<slot.start||time>=slot.end)reject('This discount is outside its scheduled hours.');
  }
  if(!cake&&(lines.length!==source.items.length||lines.some((x,i)=>x.labelProduct===false||x.title!==source.items[i].title||x.quantity!==source.items[i].quantity||JSON.stringify(x.details||[])!==JSON.stringify(source.items[i].details||[]))))reject('Manual discounts require the original item names, quantities and selections. Edit prices or tax settings only.');
  const bases=lines.map((x,i)=>cake?tpjCakeDiscountBasis(context,x.unitCents,offer.itemIds):window.TPJShopModel.discountBasis(source.items[i],x.unitCents,offer.itemIds));
  const subtotal=lines.reduce((n,x,i)=>n+bases[i].unit*x.quantity,0),quantity=bases.reduce((n,x)=>n+x.quantity,0);
  if(offer.maximumSpend!=null&&subtotal>offer.maximumSpend)reject('This order exceeds the maximum eligible spend.');
  if(!quantity||quantity<(offer.minimumQuantity||1)||subtotal<offer.minimum)reject('This order does not meet the eligible item quantity or minimum spend.');
  const type=offer.amountType||'percentage',variable=type.startsWith('variable_'),fixed=type==='fixed'||type==='variable_fixed';
  const value=variable?choice.value:(fixed?offer.fixedCents:offer.percent);
  if(!Number.isSafeInteger(value)||value<1||value>(fixed?5000000:99))reject(fixed?'Enter a positive dollar amount with at most two decimal places.':'Enter a whole percentage from 1 to 99.');
  if(!variable&&choice.value!=null)reject('A fixed discount amount cannot be overridden.');
  const capacity=lines.reduce((n,x,i)=>n+bases[i].capacity*x.quantity,0),limit=Math.min(capacity,offer.maximumCents??Number.MAX_SAFE_INTEGER);
  const saving=Math.min(limit,fixed?value:Math.round(subtotal*value/100));
  if(saving<1)reject('This discount does not reduce the order price.');if(offer.rewardId&&saving!==offer.fixedCents)reject('The confirmed quote must support the full converted reward.');
  if(offer.afterTax)return {lines,discount:{code:offer.code,name:offer.name,applicationMode:mode,amountType:type,value,cents:saving,afterTax:true}};
  // Allocate exact cents across eligible units, preserving the original title and details.
  const allocations=lines.map(()=>({unit:0,extra:0}));let remaining=saving;
  const groups=new Map();
  for(const [i,line] of lines.entries())if(bases[i].capacity){const key=bases[i].capacity,g=groups.get(key)||{quantity:0,indices:[]};g.quantity+=line.quantity;g.indices.push(i);groups.set(key,g);}
  for(const [cap,g] of [...groups].sort((a,b)=>b[0]-a[0])){const amount=Math.min(remaining,cap*g.quantity),unit=Math.floor(amount/g.quantity);let extra=amount%g.quantity;remaining-=amount;for(const i of g.indices){const n=Math.min(extra,lines[i].quantity);allocations[i]={unit,extra:n};extra-=n;}}
  const result=[];
  for(const [i,line] of lines.entries()){const {unit,extra}=allocations[i];const append=(qty,reduction)=>{if(qty){const unitCents=line.unitCents-reduction;result.push({...line,quantity:qty,unitCents,totalCents:qty*unitCents});}};append(extra,unit+1);append(line.quantity-extra,unit);}
  if(result.length>100)reject('This discount would require too many quote lines.');
  return {lines:result,discount:{code:offer.code,name:offer.name,applicationMode:mode,amountType:type,value,cents:saving}};
}


 const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const cents=v=>{const s=String(v).trim();if(!/^\d+(\.\d{1,2})?$/.test(s))throw Error('Use amounts with at most two decimal places.');return Math.round(Number(s)*100);};
 function mount(form,order,business){
  const settings=business.config.settings,source=order.details?.order,isChange=form.hasAttribute('data-change');
  let rows=(source?.items||[]).map(x=>({title:x.title,quantity:x.quantity,unitCents:x.unitCents,details:x.details||[],taxable:false}));
  const cake=order.source==='cake_builder';
  const manualEligible=cake?!!(order.details?.builderState?.cakeProductId&&order.details.builderState.publishedPricingVersion):order.source==='shop'&&source?.items?.length&&!source.discount&&!order.details?.saleClaims?.length;
  const promotion=!isChange&&cake?order.details?.builderDiscount:null;
  const manualOffers=promotion?[promotion.rule]:!isChange&&manualEligible?[...(business.config.discountCodes||[]),...(business.loyaltyOffers||[])].filter(x=>x.applicationMode==='manual'&&x.enabled&&(x.scope||'menu')===(cake?'cake_builder':'menu')&&(!cake||!x.itemIds?.length||x.itemIds.some(k=>(order.details.builderDiscountComponents||[{key:'builder:'+order.details.builderState.cakeProductId}]).some(c=>c.key===k)))&&(!x.customerEmail||x.customerEmail===String(order.customerEmail||source?.customer?.email||'').trim().toLowerCase())):[];

  const estimate=Math.max(0,Number(order.estimatedTotalCents)||0);
  const dollarsToCents=v=>Number.isFinite(Number(v))&&Number(v)>=0?Math.round(Number(v)*100):0;
  const proposedRush=cake?Math.min(estimate,dollarsToCents(order.details?.pricing?.rushFee)):0;
  const proposedDelivery=cake?Math.min(estimate-proposedRush,dollarsToCents(order.details?.pricing?.deliveryFee)):0;
  if(cake){form.elements.rushFee.value=(proposedRush/100).toFixed(2);form.elements.rush.checked=proposedRush>0;}
  if(!rows.length)rows=[{title:isChange?'Approved order change':'Custom cake order',labelProduct:!isChange,quantity:1,unitCents:Math.max(0,estimate-proposedRush-proposedDelivery),details:[],taxable:false}];
  const block=document.createElement('section');block.dataset.quote='';form.querySelector('h4').after(block);
  form.elements.base.closest('label').hidden=true;
  const draw=()=>{
   block.innerHTML=`
    <div class="card-header px-0"><h3 class="card-title">Itemized quote</h3><button class="btn btn-outline-primary ms-auto" type="button" data-add>Add item</button></div>
    <div data-lines>${rows.map((r,i)=>`<fieldset class="card card-body my-2" data-line="${i}">
     <legend class="subheader">Item ${i+1}</legend>
     <label class="form-label">Product or service<input class="form-control" data-title required maxlength="300" value="${h(r.title)}"></label>
     <label class="form-label">Quantity<input class="form-control" data-qty type="number" min="1" max="1000" required value="${h(r.quantity)}"></label>
     <label class="form-label">Unit price ($)<input class="form-control" data-price type="number" min="0" step=".01" required value="${(r.unitCents/100).toFixed(2)}"></label>
     ${isChange?'<label class="form-check"><input class="form-check-input" data-label-product type="checkbox" '+(r.labelProduct?'checked':'')+'> Include on labels and handoff receipt</label>':''}
     <label class="form-check"><input class="form-check-input" data-taxable type="checkbox" ${r.taxable?'checked':''}> Taxable</label>
     <button type="button" class="btn btn-outline-danger" data-remove="${i}">Remove item</button></fieldset>`).join('')}</div>
    ${manualOffers.length?`<details class="card card-body mb-2" open><summary>Discount</summary><label class="form-label">${promotion?'Saved cake promotion':'Manual discount'}<select class="form-select" data-manual><option value="">${promotion?'Do not apply (reason required)':'None'}</option>${manualOffers.map(o=>`<option value="${h(o.code)}" ${promotion?.code===o.code?'selected':''}>${h(o.name)}</option>`).join('')}</select></label>${promotion?`<label class="form-label" data-promotion-omission hidden>Reason not applied<textarea data-promotion-reason maxlength="500" class="form-control"></textarea></label><p>Saved estimated savings $${(promotion.cents/100).toFixed(2)}. Review against final price.</p>`:''}<label class="form-label" data-manual-amount hidden>Discount amount<input class="form-control" data-manual-value type="number" disabled></label><p data-manual-status role="status"></p></details>`:''}
    <div class="row"><label class="col-sm-6 form-label">Delivery ($)<input data-delivery type="number" min="0" step=".01" required value="${((cake?proposedDelivery:(source?.deliveryCents||0))/100).toFixed(2)}"></label>
    <label class="col-sm-6 form-label">Sales tax (%)<input data-rate type="number" min="0" max="8.25" step=".01" required value="${(settings.defaultTaxBps/100).toFixed(2)}"></label></div>
    <label><input data-delivery-tax type="checkbox"> Tax delivery</label><label><input data-rush-tax type="checkbox"> Tax rush fee</label>
    <p class="alert alert-info" aria-live="polite" data-quote-total></p><p data-allergen-summary></p>
    <details><summary>Allergens and storage</summary>
    <p>Reviewed product profiles take precedence over standard allergens. Review any recipe exceptions.</p>
    <div class="row">${business.allergens.map(a=>`<label class="col-sm-6 form-check"><input class="form-check-input" type="checkbox" data-allergen="${h(a)}">${h(a)}</label>`).join('')}</div>
    <label class="form-label">Additional allergen information<textarea data-allergen-info maxlength="2000"></textarea></label>
    <label><input data-cold type="checkbox" ${['jars','apples'].some(cat=>source?.items?.some(i=>i.category===cat))?'checked':''}> Requires refrigeration</label></details>`;
   if(block.querySelector('[data-manual]')){block.querySelector('[data-manual]').addEventListener('change',manualVisibility);manualVisibility();}
   block.querySelector('[data-add]').onclick=()=>{readLines();const remembered=extras();rows.push({title:'Additional item',labelProduct:!isChange,quantity:1,unitCents:0,details:[],taxable:false});draw();restore(remembered);form.dispatchEvent(new Event('input',{bubbles:true}));};
   block.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{if(rows.length===1)return;readLines();const remembered=extras();rows.splice(Number(b.dataset.remove),1);draw();restore(remembered);form.dispatchEvent(new Event('input',{bubbles:true}));});
  };
  const q=s=>block.querySelector(s);
  function readLines(){rows=[...block.querySelectorAll('[data-line]')].map((node,i)=>({...rows[i],title:node.querySelector('[data-title]').value,quantity:Number(node.querySelector('[data-qty]').value),unitCents:cents(node.querySelector('[data-price]').value),taxable:node.querySelector('[data-taxable]').checked,labelProduct:node.querySelector('[data-label-product]')?.checked??true}));return rows;}
  function manualVisibility(){const select=q('[data-manual]');if(!select)return;if(promotion){if(promotion.rewardId){select.value=promotion.code;select.querySelector('option[value=""]')?.remove();}const omit=!select.value;q('[data-promotion-omission]').hidden=!omit;q('[data-promotion-reason]').required=omit;q('[data-promotion-reason]').disabled=!omit;}const offer=manualOffers.find(o=>o.code===select.value),type=offer?.amountType||'',variable=type.startsWith('variable_'),input=q('[data-manual-value]');input.disabled=!variable;input.required=variable;input.min=type==='variable_percentage'?'1':'0.01';input.max=type==='variable_percentage'?'99':'50000';input.step=type==='variable_percentage'?'1':'0.01';q('[data-manual-amount]').hidden=!variable;q('[data-manual-amount]').firstChild.textContent=type==='variable_percentage'?'Discount percentage (%)':'Discount amount ($)';}
  function extras(){return {manual:q('[data-manual]')?.value||'',omission:q('[data-promotion-reason]')?.value||'',manualValue:q('[data-manual-value]')?.value||'',delivery:q('[data-delivery]').value,rate:q('[data-rate]').value,dt:q('[data-delivery-tax]').checked,rt:q('[data-rush-tax]').checked,cold:q('[data-cold]').checked,review:form.elements.reviewed.checked,info:q('[data-allergen-info]').value,contains:[...block.querySelectorAll('[data-allergen]:checked')].map(x=>x.dataset.allergen)};}
  function restore(v){if(q('[data-manual]')){q('[data-manual]').value=v.manual;q('[data-manual-value]').value=v.manualValue;if(promotion)q('[data-promotion-reason]').value=v.omission;manualVisibility();}q('[data-allergen-info]').value=v.info||'';q('[data-delivery]').value=v.delivery;q('[data-rate]').value=v.rate;q('[data-delivery-tax]').checked=v.dt;q('[data-rush-tax]').checked=v.rt;q('[data-cold]').checked=v.cold;form.elements.reviewed.checked=v.review;block.querySelectorAll('[data-allergen]').forEach(x=>x.checked=v.contains.includes(x.dataset.allergen));}
  function read(){
   const lines=readLines(),extra=extras(),deliveryCents=cents(extra.delivery),taxRateBps=cents(extra.rate),rushFeeCents=cents(form.elements.rushFee.value);
   let priced=lines,manualDiscount=null,discountCents=0,postTaxCents=0;if(extra.manual){const offer=manualOffers.find(o=>o.code===extra.manual),type=offer?.amountType||'';manualDiscount={code:extra.manual,...(type.startsWith('variable_')?{value:type==='variable_fixed'?cents(extra.manualValue):Number(extra.manualValue)}:{})};const result=tpjManualQuoteDiscount(offer,manualDiscount,lines,order,promotion?new Date(promotion.evaluatedAt):new Date());priced=result.lines;discountCents=result.discount.cents;if(result.discount.afterTax)postTaxCents=discountCents;}if(!isChange&&source?.discount?.afterTax){if(manualDiscount||lines.length!==source.items.length||lines.some((l,i)=>l.labelProduct===false||l.title!==source.items[i].title||l.quantity!==source.items[i].quantity||JSON.stringify(l.details)!==JSON.stringify(source.items[i].details||[])))throw Error('Keep original item names, quantities and selections when approving a saved after-tax discount.');postTaxCents=source.discount.cents;}if(q('[data-manual-status]'))q('[data-manual-status]').textContent=discountCents?'Discount applied: $'+(discountCents/100).toFixed(2):'';
   const products=priced.reduce((n,x)=>n+x.quantity*x.unitCents,0),taxable=priced.reduce((n,x)=>n+(x.taxable?x.quantity*x.unitCents:0),0)+(extra.dt?deliveryCents:0)+(extra.rt?rushFeeCents:0),tax=Math.round(taxable*taxRateBps/10000);
   q('[data-allergen-summary]').textContent='Contains across this order: '+(extra.contains.join(', ')||'No allergens selected — set your standards in Settings or review this recipe.')+' Shared-kitchen cross-contact is possible.';
   if(postTaxCents>=products&&postTaxCents>0)throw Error('Approved products must exceed the saved discount.');
   form.elements.base.value=((products+deliveryCents+tax-postTaxCents)/100).toFixed(2);
   q('[data-quote-total]').textContent='Products $'+(products/100).toFixed(2)+' · Delivery $'+(deliveryCents/100).toFixed(2)+' · Rush $'+(rushFeeCents/100).toFixed(2)+' · Tax $'+(tax/100).toFixed(2)+(postTaxCents?' · After-tax discount −$'+(postTaxCents/100).toFixed(2):'')+' · Total $'+((products+deliveryCents+rushFeeCents+tax-postTaxCents)/100).toFixed(2);
   return {lines,...(manualDiscount?{manualDiscount}:{}),...(promotion&&!manualDiscount?{builderDiscountOmission:extra.omission.trim()}:{}),deliveryCents,taxRateBps,deliveryTaxable:extra.dt,rushTaxable:extra.rt,reviewed:extra.review,disclosure:{contains:extra.contains,additionalInfo:extra.info,refrigerated:extra.cold,reviewed:extra.review}};
  }
  draw();
  q('[data-allergen-info]').value=settings.defaultAllergenInfo||'';
  block.querySelectorAll('[data-allergen]').forEach(x=>x.checked=(settings.defaultContains||[]).includes(x.dataset.allergen));
  const keys=[];for(const item of source?.items||[]){if(item.category==='custom')keys.push('custom:'+item.product);else if(item.category==='half')keys.push('product:cakes:'+item.one,'product:cakes:'+item.two);else if(item.category==='chocolate')for(const piece of item.pieces||[])keys.push('treat:'+piece.type,'base:'+piece.base,'topping:'+piece.topping);else if(item.mix)for(const flavor of Object.keys(item.mix))keys.push('product:'+item.category+':'+flavor);else keys.push('product:'+item.category+':'+item.flavor);}
  const profiles=keys.map(k=>business.config.profiles[k]);if(profiles.length&&profiles.every(p=>p?.reviewed)){const contains=new Set(profiles.flatMap(p=>p.contains));block.querySelectorAll('[data-allergen]').forEach(input=>input.checked=contains.has(input.dataset.allergen));q('[data-cold]').checked=profiles.some(p=>p.refrigerated);}
  const snapshots=order.details?.modifierDisclosures;
  const selectedCount=(source?.items||[]).reduce((n,i)=>n+(i.modifierSelections?.length||0),0)+(order.details?.builderState?.builderModifierSelections?.length||0);
  if(selectedCount){
   const records=Array.isArray(snapshots)?snapshots:[],reviewed=records.filter(p=>p.reviewed===true),known=new Set(reviewed.flatMap(p=>p.contains||[]));
   block.querySelectorAll('[data-allergen]').forEach(input=>{if(known.has(input.dataset.allergen))input.checked=true;});
   if(reviewed.some(p=>p.refrigerated))q('[data-cold]').checked=true;
   const details=[...new Set(reviewed.map(p=>p.additionalInfo).filter(Boolean))],info=q('[data-allergen-info]'),combined=[info.value,...details].filter(Boolean).join('\n');
   if(combined.length<=2000)info.value=combined;
   const note=document.createElement('section');note.className='catalog-edit-section';const heading=document.createElement('strong');heading.textContent='Selected modifier allergen review';note.append(heading);
   for(const profile of records){const line=document.createElement('p');line.textContent=profile.name+' · '+profile.option+' · '+(profile.reviewed?'Saved reviewed profile: '+(profile.contains.join(', ')||'No additional major allergens declared')+(profile.refrigerated?' · Refrigeration required':'')+(profile.additionalInfo?' · '+profile.additionalInfo:''):'Not reviewed — check actual ingredients');note.append(line);}
   if(records.length!==selectedCount||records.some(p=>!p.reviewed)||combined.length>2000){const warning=document.createElement('p');warning.textContent='Some modifier disclosure information is missing, unreviewed or too long to prefill. Review every selected option and enter the actual combined disclosure before approving.';note.append(warning);}
   block.after(note);
  }
  return {read,sync(){try{read();}catch(err){form.elements.base.value='';q('[data-quote-total]').textContent=err.message||'Complete the quote amounts.';}}};
 }
 return {mount};
})();
