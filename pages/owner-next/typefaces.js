export const families=Object.keys(globalThis.TPJFontFiles||{});
export function fontSearch(select,uploads=[]){
 const doc=select.ownerDocument;
 const filter=doc.createElement('input'), sample=doc.createElement('div');
 filter.type='search';filter.className='form-control form-control-sm mb-1';
 filter.placeholder='Search '+families.length+' fonts';filter.setAttribute('aria-label','Search fonts');
 select.before(filter);select.after(sample);
 sample.className='border rounded p-2 my-2 text-break';
 sample.textContent='The Pastry Junkie · Aa 123';
 sample.style.fontSize='20px';
 const all=[...select.options];
 for(const option of all){
  const upload=uploads.find(x=>x.id===option.value);
  if(upload)option.text=upload.name;
 }
 filter.oninput=()=>{
  const term=filter.value.trim().toLowerCase(),chosen=select.value;
  select.replaceChildren(...all.filter(o=>o.value===chosen||o.text.toLowerCase().includes(term)));
  select.value=chosen;
 };
 const preview=()=>{
  const v=select.value,upload=uploads.find(x=>x.id===v);
  const family=upload?v:select.selectedOptions[0]?.text;
  if(!v||v==='inherit'||v==='system'){sample.style.fontFamily=v==='system'?'system-ui':'inherit';return}
  sample.style.fontFamily='"'+family+'", sans-serif';
  window.TPJLoadTypeface(doc,family,upload).catch(()=>sample.title='Preview unavailable');
 };
 select.addEventListener('change',preview);
 preview();
}
export async function readTypeface(file){
 if(!file||file.size>65536||file.size<48)throw Error('Choose a WOFF2 file up to 64 KB.');
 const bytes=new Uint8Array(await file.arrayBuffer());
 if(String.fromCharCode(...bytes.slice(0,4))!=='wOF2')throw Error('Choose a WOFF2 font.');
 const id='custom-'+crypto.randomUUID().replaceAll('-','').slice(0,16);
 await new FontFace(id,bytes).load();
 const data=await new Promise((resolve,reject)=>{
  const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.onerror=()=>reject(r.error);r.readAsDataURL(file);
 });
 return {id,name:file.name.slice(0,80),data};
}
export function loadDesignFonts(doc,design){
 const uploads=design.typography?.uploads||[];
 const names=new Set(Object.values(design.typography?.roles||{}).map(r=>r.font));
 for(const b of design.blocks||[]){for(const layer of b.elements||[])names.add(layer.font);for(const role of Object.values(b.look?.text||{}))names.add(role.font);}
 for(const name of names)if(name)window.TPJLoadTypeface(doc,name,uploads.find(x=>x.id===name)).catch(()=>{});
}
