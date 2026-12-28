import { $, escape, table, toast, empty, link } from './ui.js';
import { recipes as mappedRecipes } from './recipes.js';
import {planning,revisions} from './costing.js';
const esc=v=>escape(String(v??''));
const opt=(v,n,selected)=>`<option value="${esc(v)}" ${v===selected?'selected':''}>${esc(n)}</option>`;
const money=n=>Number.isFinite(n)?'$'+(n/100).toFixed(2):'Not recorded';
export function recipeLinesPerUnit(lines,yieldCount,stockById){
 if(!Number.isSafeInteger(yieldCount)||yieldCount<1||!lines.length)throw Error('Enter a positive batch yield and ingredients.');
 return lines.map(l=>{
   const s=stockById.get(l.ingredientId);
   if(!s||!Number.isSafeInteger(l.quantityMilli)||l.quantityMilli<1||s.unit==='Count'&&l.quantityMilli%1000!==0)throw Error('Check the batch quantities and original ingredient units.');
   return {ingredientId:l.ingredientId,quantityMilli:l.quantityMilli,...(yieldCount===1?{}:{yieldCount})};
 });
}
export async function recipes(main,api,privateStage,session){
 if(privateStage)return mappedRecipes(main,api,privateStage,session);
 main.innerHTML='<h1>Recipe Manager</h1><div class="spinner-border" role="status" aria-label="Loading recipes"></div>';
 let data,state;
 try{[data,state]=await Promise.all([api('recipes'),api('recipeLibrary')]);if(!Array.isArray(state.recipes)||!Array.isArray(data.stock)||!Array.isArray(data.recipeTargets))throw Error('Recipe library response incomplete.');}catch(e){main.innerHTML=`<h1>Recipe Manager</h1><div class="alert alert-danger">${esc(e.message)}</div><button class="btn btn-outline-secondary" data-retry>Retry</button>`;main.querySelector('[data-retry]').onclick=()=>recipes(main,api,privateStage,session);return;}
 if(!main.isConnected)return;
 const ingredients=data.stock.filter(x=>x.kind==='ingredient'&&!['supply','item'].includes(x.stockType)),byId=new Map(ingredients.map(s=>[s.id,s])),targets=new Map(data.recipeTargets);
 const totalCost=lines=>{let sum=0;for(const l of lines){const s=byId.get(l.ingredientId);if(!s||!Number.isFinite(s.purchase_cents)||!s.purchase_milli)return null;sum+=l.quantityMilli*s.purchase_cents/s.purchase_milli;}return sum;};
 const save=async (next,extra={})=>{if(api)state=await api('recipeLibrary',{version:state.version,recipes:next,...extra});else{sampleState.version++;sampleState.recipes=next;state=sampleState;}};
 function draw(){
  session.dirty=false;
  main.innerHTML=`<div class="d-flex gap-2 align-items-center flex-wrap mb-3"><h1 class="me-auto">Recipe Manager</h1><button class="btn btn-outline-secondary" data-mapped>Product recipe mappings</button><button class="btn btn-primary" data-create>+ New recipe</button></div><p class="text-secondary">${api?'Recipe library':'Unavailable'} · Create recipes before assigning them to products. Existing stock-deduction mappings are kept separately.</p><div class="card"><div class="card-body row g-2"><div class="col-md-6"><input type="search" class="form-control" placeholder="Find a named recipe" aria-label="Find a recipe"></div><div class="col-md-3"><select class="form-select" data-category><option value="">All recipe categories</option>${[...new Set(state.recipes.map(r=>r.category).filter(Boolean))].map(c=>opt(c,c)).join('')}</select></div><div class="col-md-3"><select class="form-select" data-status><option value="active">Active recipes</option><option value="archived">Archived recipes</option><option value="all">All recipes</option></select></div></div><div data-results></div></div>`;
  const host=main.querySelector('[data-results]'),search=main.querySelector('[type=search]'),cat=main.querySelector('[data-category]'),filter=main.querySelector('[data-status]');
  function paint(){const rows=state.recipes.filter(r=>(!cat.value||r.category===cat.value)&&(filter.value==='all'||r.archived===(filter.value==='archived'))&&[r.name,r.category,r.description,...r.lines.map(l=>byId.get(l.ingredientId)?.name)].join(' ').toLowerCase().includes(search.value.toLowerCase()));host.innerHTML=rows.length?table(['Recipe','Category','Batch yield','Batch cost','Actions'],rows.map(r=>[esc(r.name),esc(r.category||'Uncategorized'),esc(r.yieldCount),money(totalCost(r.lines)),`<div class="btn-list"><button class="btn btn-sm btn-ghost-primary" data-edit="${esc(r.id)}">Edit</button>${api?`<button class="btn btn-ghost-secondary btn-sm" data-history="${esc(r.id)}">Revisions</button>`:''}<button class="btn btn-sm btn-ghost-secondary" data-copy="${esc(r.id)}">Duplicate</button>${r.archived?'':`<button class="btn btn-sm btn-outline-secondary" data-assign="${esc(r.id)}">Assign to product</button>`}<button class="btn btn-sm btn-ghost-secondary" data-archive="${esc(r.id)}">${r.archived?'Restore':'Archive'}</button></div>`])):empty('No named recipes. Create a recipe to begin.');if(api?.local===false)host.querySelectorAll('[data-copy],[data-assign],[data-archive]').forEach(b=>b.disabled=true);}
  search.oninput=cat.onchange=filter.onchange=paint;paint();
  main.querySelector('[data-create]').onclick=()=>edit();
  if(api?.local===false)main.querySelector('[data-create]').disabled=true;
  main.querySelector('[data-mapped]').onclick=async()=>{await mappedRecipes(main,api,privateStage,session);if(!main.isConnected)return;const back=document.createElement('button');back.className='btn btn-outline-secondary mb-3';back.textContent='← Named recipe library';back.onclick=()=>{if(!session.dirty||confirm('Discard unsaved mapping edits?'))recipes(main,api,privateStage,session);};main.prepend(back);};
  host.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.history||b.dataset.edit||b.dataset.copy||b.dataset.assign||b.dataset.archive,r=state.recipes.find(x=>x.id===id);if(!r)return;if(b.dataset.history)await revisions(main,api,r,edit);else if(b.dataset.edit)edit(r);else if(b.dataset.copy)edit({...structuredClone(r),id:crypto.randomUUID(),name:r.name+' (copy)',archived:false},true);else if(b.dataset.assign)assign(r);else if(b.dataset.archive){if(!confirm(r.archived?'Restore this recipe?':'Archive this recipe? Existing product mappings are not changed.'))return;try{await save(state.recipes.map(x=>x.id===id?{...x,archived:!x.archived}:x));draw();}catch(err){toast(err.message);}}};
 }
 function edit(existing,copy=false){
  const draft=structuredClone(existing||{id:crypto.randomUUID(),name:'',category:'',description:'',instructions:'',yieldCount:1,servings:1,lines:[],archived:false});
  main.innerHTML=`<div class="d-flex gap-2 align-items-center mb-3"><h1 class="me-auto">${existing&&!copy?'Edit recipe':'New recipe'}</h1><button class="btn btn-outline-secondary" data-back>← Recipe library</button></div><div class="card card-body"><form data-recipe-form><div class="row g-3"><label class="col-md-6 form-label">Recipe name<input required maxlength="150" name="name" class="form-control" value="${esc(draft.name)}"></label><label class="col-md-6 form-label">Recipe category<input maxlength="100" name="category" class="form-control" list="recipe-categories" value="${esc(draft.category)}"><datalist id="recipe-categories">${[...new Set(state.recipes.map(r=>r.category).filter(Boolean))].map(c=>`<option value="${esc(c)}">`).join('')}</datalist></label></div><label class="form-label">Description<textarea name="description" maxlength="1500" class="form-control">${esc(draft.description)}</textarea></label><h2 class="mt-3">Ingredients for the complete batch</h2><div data-lines></div><button class="btn btn-outline-primary mb-3" type="button" data-add>+ Add ingredient</button><div class="form-fieldset row g-2"><label class="col-md-4 form-label">Finished units per batch<input name="yieldCount" type="number" min="1" max="10000" required class="form-control" value="${draft.yieldCount}"></label><label class="col-md-4 form-label">Servings per unit<input name="servings" type="number" min="1" max="10000" required class="form-control" value="${draft.servings}"></label><label class="col-md-4 form-label">Batches to prepare<input name="scale" type="number" min="1" max="1000" required class="form-control" value="1"></label></div><label class="form-label">Preparation instructions<textarea name="instructions" rows="6" maxlength="10000" class="form-control">${esc(draft.instructions)}</textarea></label><div data-cost aria-live="polite"></div><output class="text-danger" role="alert" data-error></output><div class="btn-list"><button class="btn btn-primary" ${ingredients.length?'':'disabled'}>Save recipe</button><button type="button" class="btn btn-outline-secondary" data-cancel>Cancel</button></div>${ingredients.length?'':'<p class="text-secondary" data-first-stock>Create your first ingredient above.</p>'}</form></div>`;
  const form=main.querySelector('form'),out=form.querySelector('[data-error]'),lines=form.querySelector('[data-lines]');
  if(api?.local===false){
    form.querySelectorAll('button.btn-primary').forEach(b=>b.disabled=true);
    out.textContent='Owner service · Saved recipes are read only.';
  }
  function cancel(){if(!session.dirty||confirm('Discard unsaved recipe changes?'))draw();}
  main.querySelector('[data-back]').onclick=form.querySelector('[data-cancel]').onclick=cancel;
  function add(l={}){const row=document.createElement('div');row.className='row g-2 align-items-end mb-2';row.innerHTML=`<label class="col-md-5 form-label">Ingredient<select required class="form-select" data-ingredient><option value="">Choose ingredient</option>${ingredients.map(s=>opt(s.id,s.name,l.ingredientId)).join('')}${l.ingredientId&&!byId.has(l.ingredientId)?opt(l.ingredientId,'Missing ingredient',l.ingredientId):''}</select></label><label class="col-5 col-md-3 form-label">Quantity<input type="number" required min=".001" max="1000000" step=".001" class="form-control" data-quantity></label><label class="col-5 col-md-3 form-label">Unit<select class="form-select" data-unit></select></label><div class="col-2 col-md-1 mb-3"><button type="button" class="btn btn-ghost-danger" aria-label="Remove ingredient">×</button></div>`;const ingredient=row.querySelector('[data-ingredient]'),quantity=row.querySelector('[data-quantity]'),unit=row.querySelector('[data-unit]');function units(){const s=byId.get(ingredient.value),u=s?.unit;unit.innerHTML=(['Pound','Oz'].includes(u)?['Pound','Oz']:[u||'Unknown']).map(x=>opt(x,x,u)).join('');}units();quantity.value=l.quantityMilli?l.quantityMilli/1000:'';ingredient.onchange=()=>{units();quantity.value='';compute();};row.querySelector('button').onclick=()=>{row.remove();session.dirty=true;compute();};lines.append(row);
    const find=document.createElement('input');
    find.type='search';find.placeholder='Find ingredient';find.className='form-control mb-1';find.setAttribute('aria-label','Find ingredient');
    find.oninput=()=>{for(const o of ingredient.options)o.hidden=!!o.value&&!o.text.toLowerCase().includes(find.value.trim().toLowerCase());};
    ingredient.before(find);
    if(api){
      const create=document.createElement('button');create.type='button';create.className='btn btn-sm btn-ghost-primary';create.textContent='Create New Ingredient';
      create.onclick=()=>createIngredient(ingredient,find);ingredient.parentElement.after(create);
    }
  }
  function createIngredient(select,find){
    const dialog=document.createElement('dialog');dialog.className='card p-3 border shadow';dialog.style.width='min(28rem,94vw)';
    dialog.innerHTML=`<form><h2>Create New Ingredient</h2>${[['name','Name','required maxlength="120"'],['category','Inventory category','maxlength="100"'],['supplier','Supplier','maxlength="200"'],['purchase','Purchase quantity','type="number" required min=".001" step=".001"'],['cost','Purchase cost ($)','type="number" min="0" step=".01"'],['initial','Initial stock','type="number" min="0" step=".001"']].map(([name,label,attrs])=>`<label class="form-label">${label}<input class="form-control" name="${name}" ${attrs}></label>`).join('')}<label class="form-label">Measurement unit<select class="form-select" name="unit"><option>Count</option><option>Oz</option><option>Pound</option></select></label><output role="alert" class="text-danger"></output><div class="btn-list"><button class="btn btn-primary">Save ingredient</button><button type="button" class="btn btn-outline-secondary">Cancel</button></div></form>`;
    main.append(dialog);const entry=dialog.querySelector('form'),id=crypto.randomUUID();
    entry.elements.name.value=find.value.trim();entry.querySelector('[type=button]').onclick=()=>dialog.close();
    dialog.onclose=()=>dialog.remove();dialog.oncancel=e=>{if(entry.inert)e.preventDefault();};
    let saved=false;
    entry.onsubmit=async e=>{
      e.preventDefault();if(entry.inert)return;entry.inert=true;
      try{
        const v=Object.fromEntries(new FormData(entry));
        if(!saved){
          await api('recipes',{action:'ingredient',version:0,id,stockType:'ingredient',name:v.name,category:v.category,supplier:v.supplier,unit:v.unit,purchaseMilli:Math.round(Number(v.purchase)*1000),purchaseCents:v.cost===''?null:Math.round(Number(v.cost)*100),initialMilli:Math.round(Number(v.initial)*1000)});
          saved=true;
        }
        const fresh=await api('recipes'),item=fresh.stock.find(s=>s.id===id);
        if(!item)throw Error('Saved ingredient is unavailable. Retry loading.');
        for(const s of fresh.stock.filter(x=>x.kind==='ingredient'&&!['supply','item'].includes(x.stockType)&&!byId.has(x.id))){
          ingredients.push(s);byId.set(s.id,s);for(const el of lines.querySelectorAll('[data-ingredient]'))el.add(new Option(s.name,s.id));
        }
        form.querySelector('button.btn-primary').disabled=false;form.querySelector('[data-first-stock]')?.remove();
        select.value=id;find.value='';find.oninput();select.dispatchEvent(new Event('change'));session.dirty=true;dialog.close();select.focus();
      }catch(err){entry.querySelector('output').textContent=(saved?'Saved. Retry refresh. ':'')+err.message;}finally{entry.inert=false;}
    };dialog.showModal();
  }
  function read(){const used=new Set(),result=[];for(const r of lines.children){const s=byId.get(r.querySelector('[data-ingredient]').value),q=r.querySelector('[data-quantity]').valueAsNumber,u=r.querySelector('[data-unit]').value;if(!s||used.has(s.id))throw Error('Choose distinct existing ingredients.');const raw=q*1000*(u===s.unit?1:s.unit==='Pound'?1/16:16),m=Math.round(raw);if(!Number.isSafeInteger(m)||m<1||m>1e9||Math.abs(m-raw)>1e-6||s.unit==='Count'&&m%1000)throw Error('Enter a valid quantity exact to one thousandth of the recorded unit.');used.add(s.id);result.push({ingredientId:s.id,quantityMilli:m});}if(!result.length||result.length>50)throw Error('Use 1–50 ingredients.');return result;}
  const planner=api&&state.policy?planning(form,draft,state.policy,byId,read):null;
  function compute(){planner?.update();const output=form.querySelector('[data-cost]');try{const ls=read(),n=form.elements.yieldCount.valueAsNumber,s=form.elements.servings.valueAsNumber,scale=form.elements.scale.valueAsNumber,c=totalCost(ls);if(!n||!s||!scale)throw Error('Enter yield and serving quantities.');output.innerHTML=`<h3>Production estimate</h3>${table(['Ingredient','Scaled amount','Shortfall'],ls.map(l=>{const i=byId.get(l.ingredientId),q=l.quantityMilli*scale;return [esc(i.name),esc(q/1000+' '+i.unit),esc(Math.max(0,q-i.quantity_milli)/1000+' '+i.unit)];}))}<p>Batch cost: <strong>${money(c)}</strong> · Per unit: ${money(c==null?null:c/n)} · Per serving: ${money(c==null?null:c/n/s)} · Scaled cost: ${money(c==null?null:c*scale)}</p>`;}catch(e){output.textContent=e.message;}}
  const components=state.recipes.filter(r=>!r.archived&&r.id!==draft.id);
  if(components.length){
    const section=document.createElement('div');section.className='form-fieldset mb-3';
    section.innerHTML=`<label class="form-label">Reuse a component recipe<select class="form-select" data-component>${components.map((r,i)=>opt(i,r.name+' · '+r.yieldCount+' per batch',0)).join('')}</select></label>
      <label class="form-label">Batches<input class="form-control" type="number" step=".001" min=".001" max="1000" value="1" data-batches></label>
      <button class="btn btn-outline-secondary" type="button">Add component ingredients</button>
      <p class="form-hint">Adds a snapshot, combining the quantities of shared ingredients. Changes to the original recipe stay separate.</p>`;
    form.querySelector('[data-add]').after(section);
    section.querySelector('button').onclick=()=>{
      try{
        const component=components[section.querySelector('select').selectedIndex],factor=section.querySelector('input').valueAsNumber;
        if(!Number.isFinite(factor)||factor<=0||factor>1000)throw Error('Choose a positive number of batches up to 1000.');
        const blank=lines.childElementCount===1&&!lines.querySelector('select').value&&!lines.querySelector('[data-quantity]').value;
        const merged=new Map((blank||!lines.childElementCount?[]:read()).map(l=>[l.ingredientId,l.quantityMilli]));
        for(const {ingredientId:id,quantityMilli:q} of component.lines){
          const s=byId.get(id),raw=(merged.get(id)||0)+q*factor,n=Math.round(raw);
          if(!s||!Number.isSafeInteger(n)||n<1||n>1e9||Math.abs(n-raw)>1e-6||s.unit==='Count'&&n%1000)throw Error('Check component ingredients and measurement precision.');
          merged.set(id,n);
        }
        if(merged.size>50)throw Error('A recipe can contain up to 50 ingredients.');
        lines.replaceChildren();for(const [ingredientId,quantityMilli] of merged)add({ingredientId,quantityMilli});
        session.dirty=true;out.textContent='';compute();
      }catch(e){out.textContent=e.message;}
    };
  }
  draft.lines.length?draft.lines.forEach(add):add();compute();form.oninput=()=>{session.dirty=true;compute();};form.querySelector('[data-add]').onclick=()=>{add();session.dirty=true;compute();};
  form.onsubmit=async e=>{e.preventDefault();try{const v=Object.fromEntries(new FormData(form)),record={...draft,plan:planner?.data().plan,name:v.name,category:v.category,description:v.description,instructions:v.instructions,yieldCount:Number(v.yieldCount),servings:Number(v.servings),lines:read()};if(!record.name.trim())throw Error('Enter a recipe name.');session.saving=true;form.inert=true;await save([...state.recipes.filter(r=>r.id!==record.id),record],{policy:planner?.data().policy,snapshotId:record.id});session.dirty=false;draw();toast('Recipe saved');}catch(err){out.textContent=err.message;}finally{session.saving=false;form.inert=false;}};
 }
 function assign(r){main.innerHTML=`<div class="d-flex align-items-center mb-3"><h1 class="me-auto">Assign ${esc(r.name)}</h1><button class="btn btn-outline-secondary" data-back>← Recipe library</button></div><div class="card card-body"><p>Assign this batch to a product. Each unit consumes its share of the batch. Exact quantities carry forward across orders. This creates a snapshot; later edits to this named recipe do not silently alter existing product mappings.</p><form><label class="form-label">Product, variation or component<select name="target" required class="form-select"><option value="">Choose a catalog target</option>${[...targets].map(([id,name])=>opt(id,name)).join('')}</select></label><div data-proof></div><output role="alert" class="text-danger" data-error></output><button class="btn btn-primary">Save product mapping</button></form></div>`;main.querySelector('[data-back]').onclick=draw;const f=main.querySelector('form'),out=f.querySelector('[data-error]');let ls;try{ls=recipeLinesPerUnit(r.lines,r.yieldCount,byId);f.querySelector('[data-proof]').innerHTML=table(['Ingredient','Per finished unit'],ls.map(l=>[esc(byId.get(l.ingredientId).name),esc((l.quantityMilli/1000/(l.yieldCount||1)).toLocaleString(undefined,{maximumFractionDigits:8})+' '+byId.get(l.ingredientId).unit+(l.yieldCount?' ('+l.quantityMilli/1000+' ÷ '+l.yieldCount+')':''))]));}catch(e){out.textContent=e.message;f.querySelector('button').disabled=true;}f.onsubmit=async e=>{e.preventDefault();const id=f.elements.target.value;if(!ls||!targets.has(id))return;const previous=data.recipes.find(x=>x.item_id===id);if(previous&&!confirm('Replace the existing product recipe? Historical stock movements will remain unchanged.'))return;session.saving=true;f.inert=true;try{const body={action:'recipe',id,version:previous?.version||0,lines:ls};if(api){await api('recipes',body);data=await api('recipes');}else{sampleMappings.set(id,{item_id:id,version:body.version+1,lines:ls});data=availableSamples();}draw();toast('Product mapping saved');}catch(err){out.textContent=err.message;}finally{session.saving=false;f.inert=false;}};}
 draw();
}
