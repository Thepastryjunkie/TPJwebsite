// Existing public pages use the same structured draft and section tools as authored pages.
// The real live markup is preserved; only allowlisted native sections can be styled/reordered.
import '../../js/existing-page-design.js';
import { escape } from './ui.js';
import { assetPicker } from './record-assets.js';
export const nativePages=window.TPJExistingPageDesign.pages;
// Gift-card checkout is a provider-backed route, not a static editorial page in this checkout.
export const nativeKeys=Object.keys(nativePages).filter(k=>k!=='gift');
export const mayAddSections=key=>!['policies','privacy','terms','cakes'].includes(key);
export const nativeDesign=content=>{
 const p=content.presentation||{};
 return {sections:p.existingSections||{},order:p.existingOrder||[],...(p.style?{style:p.style}:{}),...(p.typography?{typography:p.typography}:{}),...(p.blocks?{blocks:p.blocks}:{})};
};
export function nativeRecord(key,data){
 const d=data.design;
 return {id:'existing:'+key,existingKey:key,existingHistory:data.history,template:'existing',version:data.version,draft_revision:data.draftRevision||0,live_revision:data.liveRevision,scheduled_from:data.scheduledAt,slug:nativePages[key].path,content:JSON.stringify({title:nativePages[key].label,body:'',presentation:{existingSections:d.sections,existingOrder:d.order,...(d.style?{style:d.style}:{}),...(d.typography?{typography:d.typography}:{}),...(d.blocks?{blocks:d.blocks}:{})}})};
}
export function nativeRows(key,p){
 const entries=Object.entries(nativePages[key].sections),order=p.existingOrder||[],byGroup=new Map();
 for(const [id,entry] of entries){const group=entry[5];if(group){if(!byGroup.has(group))byGroup.set(group,[]);byGroup.get(group).push(id);}}
 const queues=new Map([...byGroup].map(([group,ids])=>[group,[...order.filter(id=>ids.includes(id)),...ids.filter(id=>!order.includes(id))]]));
 return entries.map(([id,entry])=>{const actual=entry[5]?queues.get(entry[5]).shift():id;const d=nativePages[key].sections[actual];return {id:actual,entry:d,value:p.existingSections?.[actual]||{},group:d[5]};});
}
export function nativeSectionControls(host,key,id,p,library,changed,repaint){
 const entry=nativePages[key].sections[id],v=p.existingSections?.[id]||{};
 const [,label,heading,image,hide,group]=entry;
 const esc=x=>escape(String(x??''));
 const field=(name,title,attrs='')=>`<label class="form-label">${title}<input class="form-control" data-native-field="${name}" value="${esc(v[name])}" ${attrs}></label>`;
 const select=(name,title,options)=>`<label class="form-label">${title}<select class="form-select" data-native-field="${name}"><option value="">Inherit original</option>${options.map(x=>`<option value="${esc(x)}" ${x===v[name]?'selected':''}>${esc(x)}</option>`).join('')}</select></label>`;
 host.innerHTML=`<p class="text-secondary">Existing section · ${esc(label)}. Original storefront content and behavior remain intact.</p>`+
  (heading?field('heading','Heading','maxlength="160"'):'')+
  (image?`<details><summary>Artwork and framing</summary><p>${v.assetId?'Assigned image · '+esc(library.assets.find(a=>a.id===v.assetId)?.name||v.assetId):'Original artwork'}</p><button type="button" class="btn btn-sm" data-native-original>Use original artwork</button><div data-native-picker></div>${field('alt','Image description','maxlength="200"')}${select('imageFit','Image fit',['cover','contain'])}${field('imageX','Horizontal focal point (%)','type="number" min="0" max="100"')}${field('imageY','Vertical focal point (%)','type="number" min="0" max="100"')}${field('imageZoom','Image zoom (%)','type="number" min="100" max="250"')}</details>`:'')+
  `<details open><summary>Section design</summary>${field('background','Background color','placeholder="#ffffff" pattern="#[0-9a-fA-F]{6}"')}${field('gradient','Gradient end','placeholder="#f1d0dc" pattern="#[0-9a-fA-F]{6}"')}${field('text','Text color','placeholder="#35201d" pattern="#[0-9a-fA-F]{6}"')}${select('align','Text alignment',['left','center','right'])}${field('padding','Vertical spacing','type="number" min="0" max="64"')}${field('mobilePadding','Phone spacing','type="number" min="0" max="40"')}</details>`+
  (hide?`<label class="form-check"><input type="checkbox" class="form-check-input" data-native-field="hidden" ${v.hidden?'checked':''}> Hide section (restore anytime)</label>`:'<p class="small text-secondary">This functional section cannot be hidden.</p>')+
  (group?'<div class="btn-list mt-2"><button type="button" class="btn btn-sm" data-native-move="-1">Move up</button><button type="button" class="btn btn-sm" data-native-move="1">Move down</button></div>':'')+
  '<button type="button" class="btn btn-sm btn-outline-secondary my-2" data-native-reset>Restore original section design</button>';
 const patch=()=>((p.existingSections||={})[id]||={});
 for(const el of host.querySelectorAll('[data-native-field]'))el.onchange=()=>{
  if(!el.reportValidity())return;
  const row=patch(),name=el.dataset.nativeField;
  if(el.type==='checkbox')row[name]=el.checked;
  else if(!el.value)delete row[name];
  else row[name]=el.type==='number'?el.valueAsNumber:el.value;
  if(name==='gradient'&&row.gradient&&!row.background)row.background='#fff8f4';
  if(name==='background'&&!row.background)delete row.gradient;
  // Crop uses all three values together; keep optional inherited values explicit only when needed.
  if(name.startsWith('image')&&['imageFit','imageX','imageY','imageZoom'].some(k=>Object.hasOwn(row,k))){row.imageFit??='cover';row.imageX??=50;row.imageY??=50;}
  changed();
 };
 if(image){
  host.querySelector('[data-native-original]').onclick=()=>{const row=patch();for(const k of ['assetId','alt','imageFit','imageX','imageY','imageZoom'])delete row[k];changed();repaint();};
  assetPicker(host.querySelector('[data-native-picker]'),library,row=>{if(!/^(gallery-[1-9][0-9]*|[a-f0-9-]{36})$/.test(row.id))return;patch().assetId=row.id;changed();repaint();});
 }
 if(group){const groupRows=nativeRows(key,p).filter(r=>r.group===group).map(r=>r.id),i=groupRows.indexOf(id);
  for(const b of host.querySelectorAll('[data-native-move]')){const dest=i+Number(b.dataset.nativeMove);b.disabled=dest<0||dest>=groupRows.length;b.onclick=()=>{[groupRows[i],groupRows[dest]]=[groupRows[dest],groupRows[i]];const others=(p.existingOrder||[]).filter(x=>!groupRows.includes(x));p.existingOrder=[...others,...groupRows];changed();repaint();};}
 }
 host.querySelector('[data-native-reset]').onclick=()=>{if(p.existingSections)delete p.existingSections[id];changed();repaint();};
}
export async function nativeProof(root,api,key,design,select){
 if(!root.isConnected)throw Error('The website studio closed before preview.');
 // Open the proof immediately. Loading/failure stays visible; do not silently time out.
 // Mount outside the workspace because publication temporarily makes that workspace inert.
 const dialog=document.createElement('dialog');dialog.className='site-proof';dialog.innerHTML='<div class="btn-list p-2"><strong class="me-auto">Storefront preview · '+escape(nativePages[key].label)+'</strong><button type="button" class="btn btn-sm" data-proof-width="100%">Desktop</button><button type="button" class="btn btn-sm" data-proof-width="768px">Tablet</button><button type="button" class="btn btn-sm" data-proof-width="375px">Mobile</button><button type="button" class="btn-close" aria-label="Close preview"></button></div><output data-proof-status role="status" class="d-block px-3">Rendering the saved design…</output><iframe title="Storefront proof" sandbox="allow-same-origin" referrerpolicy="no-referrer" hidden></iframe>';
 document.body.append(dialog);const frame=dialog.querySelector('iframe'),status=dialog.querySelector('[data-proof-status]');
 dialog.onclick=e=>{if(e.target.dataset.proofWidth)frame.style.width=e.target.dataset.proofWidth;if(e.target.matches('.btn-close'))dialog.close();};dialog.onclose=()=>dialog.remove();dialog.showModal();
 try{
  const data=await api.existing(key,{action:'preview',design});if(!dialog.isConnected||!dialog.open)return;
  let markup=data.html;
  if(!markup){const response=await fetch(new URL(nativePages[key].path,location.origin).href,{redirect:'error',cache:'no-store'});if(!response.ok)throw Error('Original website page unavailable ('+response.status+').');markup=await response.text();}
  if(!dialog.isConnected||!dialog.open)return;
  const doc=new DOMParser().parseFromString(markup,'text/html');
  doc.querySelectorAll('script,iframe,base,object,embed,link:not([rel="stylesheet"]),meta[http-equiv]').forEach(n=>n.remove());
  for(const n of doc.querySelectorAll('[src],[href],[srcset]'))for(const attr of ['src','href','srcset']){
   if(!n.hasAttribute(attr))continue;
   if(attr==='srcset'||n.tagName==='A'){n.removeAttribute(attr);continue;}
   try{const u=new URL(n.getAttribute(attr),new URL(nativePages[key].path,location.origin));if(u.origin===location.origin)n.setAttribute(attr,u.href);else if(u.protocol!=='data:')n.removeAttribute(attr);}catch{n.removeAttribute(attr);}
  }
  for(const el of doc.querySelectorAll('.reveal'))el.classList.add('is-visible');
  const policy=doc.createElement('meta');policy.httpEquiv='Content-Security-Policy';policy.content=`default-src 'none'; style-src 'unsafe-inline' ${location.origin}; img-src data: ${location.origin}; font-src data: ${location.origin}; form-action 'none'; base-uri 'none'`;
  doc.head.prepend(policy);
  // Mark the expected loaded document so an about:blank load cannot consume the setup.
  doc.documentElement.dataset.tpjProof='1';
  frame.onload=()=>{try{const inner=frame.contentDocument;if(!inner?.documentElement?.dataset.tpjProof)return;
   if(!data.html)window.TPJExistingPageDesign.apply(inner,key,data.design);
   inner.addEventListener('click',e=>{e.preventDefault();const id=e.target.closest('[data-tpj-editable-section]')?.dataset.tpjEditableSection;if(id&&select){select(id);dialog.close();}},true);inner.addEventListener('submit',e=>e.preventDefault(),true);
   status.textContent='Storefront proof ready';frame.hidden=false;
  }catch(err){status.textContent='Preview could not render: '+err.message;}};
  frame.srcdoc='<!doctype html>'+doc.documentElement.outerHTML;
 }catch(err){if(dialog.isConnected)status.textContent='Preview unavailable: '+err.message;else throw err;}
}
