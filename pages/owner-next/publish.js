import {escape,panel} from './ui.js';
import {controls,connection} from './action-ui.js';
const h=v=>escape(v??'');
export async function statusLine(host,api){
 host.textContent='Checking the payment connection…';
 try{host.textContent=connection(await api.business('/api/admin/workflow/status'))}
 catch(e){host.textContent=e.message}
}
export function publishAction(container,api,mode){
 const b=document.createElement('button');
 b.className='btn btn-outline-primary mb-3';b.type='button';
 b.textContent={settings:'Edit business settings',catalog:'Manage menu & availability',dates:'Publish blocked dates & times'}[mode];
 container.prepend(b);
 b.onclick=()=>{
   panel(b.textContent,'<div data-publisher></div>');
   const host=document.querySelector('[data-publisher]');
   host.closest('.modal-dialog').classList.add('modal-xl');
   controls(host);
   let saved=false;
   document.querySelector('#dialog').addEventListener('hidden.bs.modal',()=>{
     if(saved)window.dispatchEvent(new Event('hashchange'));
   },{once:true});
   async function draw(){
     host.textContent='Loading current configuration…';
     try{
       const business=await api('config');
       if(!host.isConnected)return;
       const c=business.config,s=c.settings,targets=business.targets,catalog=window.TPJShopCatalog;
       const notice=document.createElement('p');notice.setAttribute('role','status');
       if(mode==='settings')host.innerHTML='<form id="settingsForm"><label>Business name<input name="businessName" required maxlength="150" value="'+h(s.businessName)+'"></label><label>Business phone<input name="phone" required value="'+h(s.phone)+'"></label><label>DSHS registration number<input name="registrationId" value="'+h(s.registrationId)+'" maxlength="100"></label><fieldset><legend>Standard recipe allergens</legend><p>Select allergens actually present in your usual recipes once. These prefill new quotes; reviewed product profiles can supply product-specific exceptions.</p>'+business.allergens.map(a=>'<label><input data-default-allergen="'+h(a)+'" type="checkbox" '+((s.defaultContains||[]).includes(a)?'checked':'')+'> '+h(a)+'</label>').join('')+'<label>Standard additional allergen / cross-contact information<textarea name="defaultAllergenInfo" maxlength="1500">'+h(s.defaultAllergenInfo||'')+'</textarea></label></fieldset><p>Customer support: baked@thepastryjunkie.com. Automated emails and new-order alerts: orders@thepastryjunkie.com.</p><label>Dessert Menu advance notice (hours; minimum 72)<input name="lead" type="number" min="72" max="720" step="1" value="'+s.shopLeadHours+'" required></label><label>Default sales-tax rate (%)<input name="tax" type="number" min="0" max="8.25" step="0.01" value="'+(s.defaultTaxBps/100).toFixed(2)+'" required></label><p class="muted">Tax is applied only to quote items you mark taxable. Verify each product’s treatment.</p><label><input name="shop" type="checkbox" '+(s.acceptShop?'checked':'')+'> Accept new Menu requests</label><label><input name="cake" type="checkbox" '+(s.acceptCake?'checked':'')+'> Accept new custom cake inquiries</label><p class="muted">Pausing new requests does not cancel accepted agreements or their payment links.</p><button>Save settings</button></form>';
       else if(mode==='catalog'){
         host.innerHTML='<p>Changes apply to new requests. Saved agreements retain their prices and terms.</p><form id="menuForm"><details open><summary>Prices</summary><div class="menu-grid">'+Object.entries(c.prices).map(([k,n])=>'<label>'+h(k.replaceAll(':',' · '))+' ($)<input data-price="'+h(k)+'" type="number" min="0.01" step="0.01" required value="'+(n/100).toFixed(2)+'"></label>').join('')+'</div></details><details><summary>Product names & category descriptions</summary><div class="menu-grid">'+Object.entries(c.names||{}).map(([k,v])=>'<label>'+h(k.replaceAll(':',' · '))+'<input data-name="'+h(k)+'" maxlength="150" required value="'+h(v)+'"></label>').join('')+'</div><h3>Flavor names</h3><div class="menu-grid">'+Object.entries(c.flavors).map(([k,v])=>'<label>'+h(k)+'<input data-flavor="'+h(k)+'" maxlength="100" required value="'+h(v)+'"></label>').join('')+'</div>'+Object.entries(c.descriptions).map(([k,v])=>'<label>'+h(catalog.categories[k].name)+'<textarea data-description="'+h(k)+'" maxlength="1500">'+h(v)+'</textarea></label>').join('')+'</details><details><summary>Available products & flavors</summary>'+targets.map(([k,v])=>'<label><input type="checkbox" data-available="'+h(k)+'" '+(!c.disabled.includes(k)?'checked':'')+'> '+h(v)+'</label>').join('')+'</details><details><summary>Blocked dates</summary><p>One date per line, in YYYY-MM-DD format. These dates are unavailable for new requests.</p><textarea id="blocked" rows="8">'+h(c.blockedDates.join('\n'))+'</textarea></details><details><summary>Recipe allergen & storage profiles</summary><p>Review against your actual recipes and ingredient packaging. These profiles help prepare accurate disclosures for each quote.</p>'+targets.filter(([k])=>/^(product|treat|base|topping|custom):/.test(k)).map(([k,v])=>{const p=c.profiles[k]||{};return '<fieldset data-profile="'+h(k)+'"><legend>'+h(v)+'</legend>'+business.allergens.map(a=>'<label style="display:inline-block;margin-right:12px"><input type="checkbox" data-allergen="'+h(a)+'" '+(p.contains?.includes(a)?'checked':'')+'> '+h(a)+'</label>').join('')+'<label><input type="checkbox" data-cold '+(p.refrigerated?'checked':'')+'> Requires refrigeration</label><label><input type="checkbox" data-reviewed '+(p.reviewed?'checked':'')+'> Recipe/ingredient information reviewed</label>'+
'<label>Additional ingredient / allergen information'+
'<textarea data-profile-info maxlength="1500">'+
h(p.additionalInfo||'')+
'</textarea></label></fieldset>';}).join('')+'</details><button>Publish menu changes</button></form>';
         host.querySelector('#blocked').closest('details').remove();
       }else host.replaceChildren();
       host.prepend(notice);
       if(saved)notice.textContent='Saved. Current configuration reloaded.';
       let saving=false,stale=false;
       const publish=async(path,options)=>{
         if(!host.isConnected||saving||stale)throw Error('Close and reopen the editor.');
         if(!confirm('Publish these changes for new requests? Existing agreements retain their saved terms.')){stale=true;throw Error('Publication canceled. Close and reopen the editor before making another change.');}
         saving=true;host.inert=true;
         try{
           const result=await api.business(path,options);
           if(result.version!==business.version+1)throw Error('Unexpected saved version. Reload before retrying.');
           saved=true;
           return result;
         }catch(error){stale=true;throw Error(error.message+' Close and reopen to check the current configuration.')}finally{host.inert=false;saving=false}
       };
       const form=host.querySelector('form');
       if(form)form.onsubmit=async e=>{
         e.preventDefault();
         try{
           if(mode==='settings'){
             const f=e.target.elements,next=structuredClone(c);next.settings={...s,defaultContains:[...e.target.querySelectorAll('[data-default-allergen]:checked')].map(x=>x.dataset.defaultAllergen),defaultAllergenInfo:f.defaultAllergenInfo.value,businessName:f.businessName.value,phone:f.phone.value,registrationId:f.registrationId.value,shopLeadHours:Number(f.lead.value),defaultTaxBps:Math.round(Number(f.tax.value)*100),acceptShop:f.shop.checked,acceptCake:f.cake.checked};
             await publish('/api/admin/business/config',{method:'PUT',body:{version:business.version,config:next}});
           }else{
             const next=structuredClone(c),form=e.target;form.querySelectorAll('[data-price]').forEach(x=>next.prices[x.dataset.price]=Math.round(Number(x.value)*100));next.names={};form.querySelectorAll('[data-name]').forEach(x=>next.names[x.dataset.name]=x.value);form.querySelectorAll('[data-flavor]').forEach(x=>next.flavors[x.dataset.flavor]=x.value);form.querySelectorAll('[data-description]').forEach(x=>next.descriptions[x.dataset.description]=x.value);next.disabled=[...form.querySelectorAll('[data-available]:not(:checked)')].map(x=>x.dataset.available);next.blockedDates=c.blockedDates;next.profiles={};form.querySelectorAll('[data-profile]').forEach(x=>next.profiles[x.dataset.profile]={contains:[...x.querySelectorAll('[data-allergen]:checked')].map(a=>a.dataset.allergen),additionalInfo:x.querySelector('[data-profile-info]').value,refrigerated:x.querySelector('[data-cold]').checked,reviewed:x.querySelector('[data-reviewed]').checked});
             await publish('/api/admin/business/config',{method:'PUT',body:{version:business.version,config:next}});
           }
           await draw();
         }catch(error){notice.className='alert alert-danger';notice.textContent=error.message;notice.scrollIntoView({block:'nearest'})}
       };
       if(mode!=='settings'){
         const tools=document.createElement('div');host.append(tools);
         window.TPJMenuEditor.mount(tools,business,publish,draw);
         if(mode==='dates')tools.firstElementChild.remove();
         tools.addEventListener('click',e=>{
           if(e.target.closest('button')?.textContent.startsWith('Delete added')&&!confirm('Delete this added catalog item and remove its profile?')){
             e.preventDefault();e.stopImmediatePropagation();
           }
         },true);
       }
     }catch(error){host.textContent=error.message}
   }
   draw();
 };
}
