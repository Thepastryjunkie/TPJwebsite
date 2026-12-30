import {existingForms} from './form-controls.js';
import {roleEditor} from './role-editor.js';
import {escape} from './ui.js';
import '../../js/existing-page-design.js';

export function existingPages(api,library){
 const {pages,apply}=window.TPJExistingPageDesign;
 const modal=document.createElement('dialog');
 modal.className='card p-3';
 modal.style.cssText='width:96vw;height:94vh;max-width:none;max-height:none;position:fixed;margin:auto';
 modal.innerHTML=`<div class="d-flex gap-2 mb-3 align-items-center"><h2 class="m-0">Existing website</h2>
 <select aria-label="Website page" class="form-select w-auto" data-page></select>
 <button class="btn ms-auto" data-close>Close</button></div>
 <div style="display:grid;grid-template-columns:minmax(0,1fr) min(310px,45%);gap:1rem;height:calc(100% - 4rem)">
 <iframe title="Section preview" sandbox="allow-same-origin" class="w-100 h-100 border"></iframe>
 <div class="overflow-auto"><label class="form-label">Section<select class="form-select" data-section></select></label>
 <div data-controls></div><div data-forms></div><details><summary>Page typography</summary><div data-type></div></details><button class="btn my-2" data-preview>Preview changes</button>
 <button class="btn btn-primary" data-save>Save draft</button><hr>
 <div data-state class="mb-2"></div>
 <label class="form-label">Publish at (device time, optional)<input type="datetime-local" class="form-control" data-time></label>
 <button class="btn btn-primary" data-publish>Publish saved draft</button>
 <div data-history class="mt-3"></div><output role="status" class="d-block my-2"></output></div></div>`;
 document.body.append(modal);modal.showModal();
 const q=s=>modal.querySelector(s),pick=q('[data-page]'),section=q('[data-section]'),out=q('output'),frame=q('iframe');
 let key,record,design,markup,dirty=false,busy=false;
 for(const k of ['home','about','contact','faq','gallery','menu','cakes','privacy','terms','policies'])pick.add(new Option(pages[k].label,k));
 const leave=()=>!dirty||confirm('Discard unsaved section changes?');
 modal.oncancel=e=>{if(busy||!leave())e.preventDefault()};
 modal.onclose=()=>modal.remove();
 q('[data-close]').onclick=()=>{if(!busy&&leave())modal.close()};
 async function run(fn){
  if(busy)return;
  busy=true;modal.inert=true;out.textContent='';
  try{await fn()}catch(e){out.textContent=e.message}finally{busy=false;modal.inert=false}
 }
 function controls(){
  const id=section.value,[,,heading,image,hide]=pages[key].sections[id],v=design.sections[id]||{};
  const field=(name,title,attr='')=>`<label class="form-label mt-2">${title}<input class="form-control" name="${name}" value="${escape(String(v[name]??''))}" ${attr}></label>`;
  const panel=q('[data-controls]');
  panel.innerHTML=(heading?field('heading','Heading','maxlength="160"'):'')+
    (image?`<label class="form-label">Image<select name="assetId" class="form-select"><option value="">Original artwork</option></select></label>`+field('alt','Image description','maxlength="200"'):'')+
    field('background','Background','placeholder="#ffffff"')+field('text','Text color','placeholder="#30221b"')+
    field('padding','Vertical spacing','type="number" min="0" max="64"')+
    (hide?`<label><input type="checkbox" name="hidden" ${v.hidden?'checked':''}> Hide section</label>`:'');
  const assets=panel.querySelector('select');
  if(assets)for(const a of library.assets.filter(a=>!a.archived_at))assets.add(new Option(a.name,a.id,false,a.id===v.assetId));
  panel.oninput=({target:t})=>{
   const row=design.sections[id]??={};
   if(!t.value)delete row[t.name];
   else row[t.name]=t.type==='checkbox'?t.checked:t.type==='number'?t.valueAsNumber:t.value;
   dirty=true;out.textContent='Unsaved changes';
  };
 }
 async function preview(){
  const data=await api.existing(key,{action:'preview',design});
  frame.onload=()=>{
   const doc=frame.contentDocument;
   apply(doc,key,data.design);
   doc.querySelector(pages[key].sections[section.value][0])?.scrollIntoView();
   doc.addEventListener('click',e=>{
    e.preventDefault();
    const node=e.target.closest('[data-tpj-editable-section]');
    if(node){section.value=node.dataset.tpjEditableSection;controls()}
   },true);
  };
  frame.srcdoc=markup;
 }
 async function load(){
  const next=pick.value;
  const [data,response]=await Promise.all([api.existing(next),fetch(pages[next].path,{redirect:'error'})]);
  if(!response.ok)throw Error('Page source unavailable');
  const doc=new DOMParser().parseFromString(await response.text(),'text/html');
  doc.querySelectorAll('script,iframe,base,object,embed,link:not([rel="stylesheet"]),meta[http-equiv]').forEach(n=>n.remove());
  for(const n of doc.querySelectorAll('[src],[href]'))for(const attr of ['src','href']){
   if(!n.hasAttribute(attr))continue;
   const u=new URL(n.getAttribute(attr),response.url);
   if(u.origin!==location.origin||n.tagName==='A')n.removeAttribute(attr);else n.setAttribute(attr,u.href);
  }
  key=next;record=data;design=data.design;markup=doc.documentElement.outerHTML;dirty=false;
  section.replaceChildren();
  for(const [id,[,label]] of Object.entries(pages[key].sections))section.add(new Option(label,id));
  controls();
  existingForms(q('[data-forms]'),key,design,()=>{dirty=true;out.textContent='Unsaved changes'});
  const active=design;
  roleEditor(q('[data-type]'),()=>active,(values,style,uploads)=>{
   const type=active.typography??={roles:{},uploads:[]};
   Object.assign(type.roles,values);
   if(uploads)type.uploads=uploads;
   dirty=true;out.textContent='Unsaved changes';
   run(preview);
  },message=>out.textContent=message,()=>true,()=>active===design&&!busy);
  q('[data-state]').textContent='Draft '+(data.draftRevision||'—')+' · Live '+(data.liveRevision||'—')+(data.scheduledAt?' · Scheduled '+new Date(data.scheduledAt).toLocaleString():'');
  q('[data-time]').value='';
  const history=q('[data-history]');history.replaceChildren();
  for(const rev of new Set(data.history.map(x=>x.revision))){
   const b=document.createElement('button');b.className='btn btn-sm me-1';b.textContent='Restore r'+rev;
   b.onclick=()=>publish({action:'restore',revision:rev});history.append(b);
  }
  await preview();
 }
 function publish(body){
  if(dirty){out.textContent='Save the draft before publishing or restoring.';return}
  if(confirm('Change the public version of '+pages[key].label+'?'))run(async()=>{
   await api.existing(key,{...body,version:record.version});await load();out.textContent=body.starts?'Publication scheduled':'Public version updated';
  });
 }
 pick.onchange=()=>{if(!leave()){pick.value=key;return}run(load)};
 section.onchange=()=>{controls();run(preview)};
 q('[data-preview]').onclick=()=>run(preview);
 q('[data-save]').onclick=()=>run(async()=>{await api.existing(key,{action:'save',version:record.version,design});await load();out.textContent='Draft saved'});
 q('[data-publish]').onclick=()=>{const at=q('[data-time]').value;publish({action:'publish',starts:at?new Date(at).toISOString():null})};
 run(load);
}
