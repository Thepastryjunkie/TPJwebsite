/* Commerce management UI. Native Tabler form, accordion, table and modal components.
   Writes use the authenticated record adapter. */
import { $, escape, panel, toast, link, table, empty } from './ui.js';
import { ownerWrites, samples } from './record-api.js';
import { art } from './catalog-art.js';
import { artworkUpload, folderName } from './shared-artwork.js';
import { assetGrid, loadMedia } from './record-assets.js';

const esc = v => escape(String(v ?? ''));
const choice = (values, selected) => values.map(v => {
  const [key,label] = Array.isArray(v) ? v : [v,v];
  return `<option value="${esc(key)}" ${String(key)===String(selected)?'selected':''}>${esc(label)}</option>`;
}).join('');
const input = (label,name,value='',attrs='') => `<label class="form-label">${esc(label)}<input class="form-control" name="${name}" value="${esc(value)}" ${attrs}></label>`;
const select = (label,name,values,current) => `<label class="form-label">${esc(label)}<select class="form-select" name="${name}">${choice(values,current)}</select></label>`;
const cash = n => Number.isSafeInteger(n) ? '$'+(n/100).toFixed(2) : 'Not recorded';
const date = () => new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const error = (host,e) => { const out=host.querySelector('[data-error]'); if(out)out.textContent=e.message || String(e); };
const statusList=['Available','Sold out','Unavailable','Hidden','Draft','Archived'];
let accordionId=0;
export function flush(sections) {
  const prefix='commerce-flush-'+(++accordionId);
  return `<div class="accordion accordion-flush" id="${prefix}">${sections.map(([title,body],i)=>`<div class="accordion-item"><h2 class="accordion-header"><button type="button" class="accordion-button ${i?'collapsed':''}" data-bs-toggle="collapse" data-bs-target="#${prefix}-${i}" aria-expanded="${!i}" aria-controls="${prefix}-${i}">${esc(title)}</button></h2><div class="accordion-collapse collapse ${i?'':'show'}" id="${prefix}-${i}"><div class="accordion-body px-0">${body}</div></div></div>`).join('')}</div>`;
}
function revealInvalid(root){root.addEventListener('invalid',e=>{const item=e.target.closest('.accordion-item');const collapse=item?.querySelector('.accordion-collapse');if(collapse&&!collapse.classList.contains('show')){collapse.classList.add('show');const button=item.querySelector('.accordion-button');button.classList.remove('collapsed');button.setAttribute('aria-expanded','true');}},true);}
export function productTable(rows,collection,edit,modeSort) {
  const headers=[['name','Product'],['category','Category'],['price','Price'],['status','Status']];
  return `<div class="table-responsive"><table class="table table-vcenter card-table table-hover"><thead><tr>${headers.map(([key,label])=>`<th scope="col" aria-sort="${modeSort.key===key?(modeSort.dir===1?'ascending':'descending'):'none'}"><button class="table-sort ${modeSort.key===key?(modeSort.dir===1?'asc':'desc'):''}" type="button" data-product-sort="${key}">${label}</button></th>`).join('')}<th scope="col">Actions</th></tr></thead><tbody>${rows.map(p=>`<tr><td><div class="d-flex align-items-center gap-2">${p.photos?.length?`<button type="button" class="btn btn-ghost-secondary p-0 border-0" data-product-gallery="${collection.indexOf(p)}" aria-label="View ${esc(p.name)} photographs"><img class="rounded-2 tpj-commerce-thumb" width="48" height="48" style="object-fit:cover;border-radius:4px!important" src="${esc(p.photos[0])}" alt=""></button>`:''}<div>${esc(p.name)}</div></div></td><td>${esc(p.category)}</td><td>${Number.isFinite(p.price)?'$'+p.price.toFixed(2):'Not recorded'}</td><td>${esc(p.status || 'Available')}</td><td>${edit(p)}</td></tr>`).join('')}</tbody></table></div>`;
}
export function associatedProducts(rows) {
  if(!rows.length)return '<span class="text-secondary">No assigned products</span>';
  return `<details class="w-100"><summary class="text-primary py-1">${rows.length} associated product${rows.length===1?'':'s'}</summary><div class="list-group list-group-flush mt-2">${rows.map(p=>`<div class="list-group-item px-0 d-flex align-items-center gap-2">${p.photos?.[0]?`<img src="${esc(p.photos[0])}" alt="" width="40" height="40" class="rounded-2" style="object-fit:cover;border-radius:4px!important">`:''}<span class="flex-fill text-break">${esc(p.name)}</span><small class="text-secondary">${esc(p.status||'Available')}</small></div>`).join('')}</div></details>`;
}
export function sortProducts(rows,sort) {
  if(!sort.key)return rows;
  return [...rows].sort((a,b)=>{
    if(sort.key==='price') {if(!Number.isFinite(a.price))return Number.isFinite(b.price)?1:0;if(!Number.isFinite(b.price))return -1;return (a.price-b.price)*sort.dir;}
    return String(a[sort.key]??'Available').localeCompare(String(b[sort.key]??'Available'),undefined,{numeric:true,sensitivity:'base'})*sort.dir;
  });
}
export function productPhotoPreview(p,start=0,library) {
  const photos=[...new Set(p.photos||[])]; if(!photos.length)return;
  const i=Math.max(0,Math.min(start,photos.length-1));
  const modal=panel(esc(p.name)+' · Photographs',`<div id="product-photo-carousel" class="carousel slide" data-bs-interval="false"><div class="carousel-inner">${photos.map((src,n)=>`<div class="carousel-item ${i===n?'active':''}"><img src="${esc(src)}" alt="${esc(p.name)} photograph ${n+1}" class="d-block w-100" style="height:min(55vh,480px);object-fit:contain"></div>`).join('')}</div>${photos.length>1?`<button type="button" class="carousel-control-prev" data-bs-target="#product-photo-carousel" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous image</span></button><button type="button" class="carousel-control-next" data-bs-target="#product-photo-carousel" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next image</span></button>`:''}</div><div class="d-flex flex-wrap gap-2 mt-2">${photos.map((src,n)=>`<button type="button" class="btn p-1" data-bs-target="#product-photo-carousel" data-bs-slide-to="${n}" aria-label="Photograph ${n+1}"><img class="rounded-2" width="46" height="46" style="object-fit:cover" src="${esc(src)}" alt=""></button>`).join('')}</div><p class="text-secondary small mt-2">${photos.length} photograph${photos.length===1?'':'s'} associated with this product. Manage photographs in Edit Product.</p>`);
  const el=$('#product-photo-carousel');
  if(!el)return modal;
  el.closest('.modal-dialog').classList.add('modal-xl');
  tabler.Carousel.getOrCreateInstance(el,{interval:false,ride:false});
  const tools=document.createElement('div');
  tools.className='d-flex gap-2 align-items-center mt-2';
  tools.innerHTML='<button class="btn btn-sm" disabled>Actual size</button><output role="status"></output>';
  el.after(tools);
  const [zoom,status]=tools.children;
  let generation=0;
  async function show(n){
    const seq=++generation, img=el.querySelectorAll('.carousel-item img')[n];
    const row=library?.byPath.get(photos[n]);
    zoom.disabled=true;
    zoom.textContent='Actual size';
    status.textContent='Loading original…';
    try{
      if(row?.stored&&!img.dataset.original){
        const src=await library.original(row.id);
        if(seq!==generation||!img.isConnected)return;
        img.src=src;
        img.dataset.original='true';
      }
      await img.decode();
      if(seq!==generation||!img.isConnected)return;
      status.textContent=img.naturalWidth+' × '+img.naturalHeight+' px';
      zoom.disabled=false;
      let expanded=false;
      const fit=()=>{
        img.classList.toggle('w-100',!expanded);
        img.style.height=expanded?'auto':'min(65vh,720px)';
        img.style.maxWidth=expanded?'none':'100%';
        img.parentElement.style.cssText='overflow:auto;max-height:68vh';
        zoom.textContent=expanded?'Fit image':'Actual size';
      };
      fit();
      zoom.onclick=()=>{expanded=!expanded;fit();};
    }catch{if(seq===generation)status.textContent='Original unavailable. Preview only.';}
  }
  el.addEventListener('slid.bs.carousel',e=>show(e.to));
  show(i);
  return modal;
}
export async function cakeAdministration(main,api) {
  main.innerHTML='<h1>Cake Builder</h1><div class="spinner-border" role="status" aria-label="Loading"></div>';
  try {
    let d=await api('builderAdmin'),artwork=await loadMedia(api);
    if(ownerWrites)await import('./js/cake-artwork.js');
    const originals=window.TPJCakeArtwork?.defaultProducts()||{};
    function dimensions(p,i){
      const base=originals[p.templateId||p.id];
      if(!base||p.shape==='cupcakes'||(p.templateId||p.id)==='heart-5-bento')return '';
      const height=(key,label)=>`<label class="form-label">${label} layers<input type="number" class="form-control" min="1" max="12" required data-dimension="${i}" data-field="${key}Layers" value="${esc(p[key+'Layers']??base[key+'Layers'])}"></label>
      <label class="form-label">${label} servings<input class="form-control" required maxlength="15" data-dimension="${i}" data-field="${key}Servings" value="${esc(p[key+'Servings']??base[key+'Servings'])}"></label>`;
      return `<details><summary>Layers and servings</summary>${height('standard','Standard')}${p.tallAvailable?height('tall','Tall'):''}</details>`;
    }
    const cakePreview=p=>p.image?.startsWith('/media/')?artwork.byId?.get(p.image.slice(7))?.preview:p.image;if(!main.isConnected)return;
    const redraw=()=>{
      const groups=[...new Set(d.options.map(o=>o.group))];
      main.innerHTML=`<div class="d-flex align-items-center flex-wrap gap-2 mb-2"><h1 class="me-auto mb-0">Cake Builder</h1><span class="badge bg-pink-lt">${d.draftId===d.publishedId?'Published revision':'Unpublished draft'} ${esc(d.draftId)}</span></div><p class="text-secondary">${d.products.length} saved configurations · ${d.options.length} saved options across ${groups.length} groups · ${ownerWrites?'Local configuration only':'View only'}</p><form id="builder-management"><div class="card card-body mb-3">${input('Search cake sizes and options','search','','type="search"')}<div class="accordion accordion-flush">${flush([['Cake sizes & prices',`<div class="table-responsive"><table class="table table-vcenter"><thead><tr><th>Configuration</th><th>Standard ($)</th><th>Tall ($)</th><th>Status</th><th>Actions</th></tr></thead><tbody>${d.products.map((p,i)=>`<tr data-builder-search="${esc([p.name,p.shape,p.id].join(' '))}"><td><div class="d-flex align-items-center gap-2">${cakePreview(p)?`<img width="52" height="52" class="rounded-2" style="object-fit:contain" src="${esc(cakePreview(p))}" alt="">`:''}<div>${esc(p.name)}<small class="d-block text-secondary">${esc([p.shape,p.size,p.standardServings,p.tallServings].filter(Boolean).join(' · '))}</small>${dimensions(p,i)}</div></div></td><td><input class="form-control" data-standard="${i}" type="number" min=".01" step=".01" value="${p.standardCents/100}" required></td><td>${p.tallAvailable?`<input class="form-control" data-tall="${i}" type="number" min=".01" step=".01" value="${p.tallCents/100}" required>`:'Not offered'}</td><td>${p.catalogState&&p.catalogState!=='active'?esc(p.catalogState):`<select class="form-select" data-enabled="${i}">${choice([['true','Available'],['false','Sold out']],String(p.enabled))}</select>`}</td><td><button class="btn btn-ghost-secondary btn-sm" type="button" data-cake-edit="${i}">Edit configuration</button></td></tr>`).join('')}</tbody></table></div>`],...groups.map(group=>[group,`<div class="table-responsive"><table class="table table-vcenter"><thead><tr><th>Option</th><th>Price ($)</th><th>Availability</th></tr></thead><tbody>${d.options.flatMap((o,i)=>o.group===group?[`<tr data-builder-search="${esc(o.label+' '+group)}"><td><input class="form-control" required maxlength="100" data-option="${i}" value="${esc(o.label)}"></td><td>${o.priceCents===null?'No independent price in current builder':`<input class="form-control" type="number" min="0" step=".01" data-option-price="${i}" value="${o.priceCents/100}" required>`}</td><td><select class="form-select" data-option-enabled="${i}" ${o.attribute==='rule'?'disabled':''}>${choice([['true','Available'],['false','Unavailable']],String(o.enabled))}</select></td></tr>`]:[]).join('')}</tbody></table></div>`])])}</div></div><output data-error role="alert" class="text-danger"></output><div class="btn-list"><button class="btn btn-primary" ${ownerWrites?'':'disabled'}>Save draft</button><button type="button" class="btn btn-outline-primary" data-publish ${ownerWrites&&d.draftId!==d.publishedId?'':'disabled'}>Publish saved revision locally</button><label class="form-label">Revision history<select name="revision" class="form-select">${choice(d.history.map(h=>[h.id,'Revision '+h.id+' · '+new Date(h.created_at).toLocaleString()]),d.publishedId)}</select></label><button type="button" class="btn btn-outline-secondary" data-restore-builder>Restore locally</button></div></form>`;
      const form=$('#builder-management');
      if(ownerWrites){
        revealInvalid(form);
        const author=document.createElement('details');author.className='card card-body mb-3';
        author.innerHTML=`<summary class="fw-semibold">Create a Cake Builder option</summary><div class="row mt-2"><div class="col-md-4">${select('Group','newGroup',[['cakeFlavor','Cake flavors'],['cakeFilling','Fillings'],['data-premium-filling','Premium fillings']],'cakeFlavor')}</div><div class="col-md-5">${input('New option name','newLabel','','maxlength="80"')}</div><div class="col-md-3" data-premium hidden>${input('Extra price ($)','newPrice',0,'type="number" step=".01" min="0" max="10000"')}</div></div><button type="button" data-new-image class="btn btn-outline-secondary">Choose artwork</button><p class="form-hint">Save draft to add this option. Publish the saved revision to offer it on the local builder.</p>`;
        author.insertAdjacentHTML('beforeend','<label hidden class="form-label" data-palette>Buttercream color<input class="form-control form-control-color" type="color" name="newColor" value="#ab6290"></label>');
        form.prepend(author);
        form.elements.newGroup.onchange=()=>{author.querySelector('[data-palette]').hidden=form.elements.newGroup.value!=='palette';author.querySelector('[data-new-image]').hidden=form.elements.newGroup.value==='palette';const premium=/^(data-|topperType)/.test(form.elements.newGroup.value);author.querySelector('[data-premium]').hidden=!premium;form.elements.newPrice.required=premium;};
        async function picker(button){
          const dialog = document.createElement('dialog');

          dialog.className = 'card shadow-lg';
          dialog.style.cssText =
            'width:min(900px,94vw);max-height:85vh;overflow:auto;padding:24px';

          dialog.setAttribute('aria-label','Option thumbnail');

          dialog.innerHTML = `
            <div class="d-flex align-items-center mb-3">
              <h2 class="me-auto mb-0">Option thumbnail</h2>
              <button type="button" class="btn" data-close>Close</button>
            </div>

            <div class="card card-body mb-3" style="flex:0 0 auto;min-height:0;height:auto">
              <div class="d-flex align-items-center gap-3 flex-wrap">
                <img data-preview hidden alt="Selected thumbnail"
                  width="100" height="100"
                  class="rounded border"
                  style="object-fit:contain">

                <div class="flex-fill">
                  <div data-image-name class="fw-semibold">
                    No assigned thumbnail
                  </div>

                  <div class="btn-list mt-2">
                    <button type="button"
                      class="btn btn-outline-primary"
                      data-browse disabled>Browse</button>

                    <button type="button"
                      class="btn btn-outline-secondary"
                      data-device disabled>Upload</button>

                    <button type="button"
                      class="btn btn-ghost-danger"
                      data-remove>Remove</button>
                  </div>
                </div>
              </div>

              <p class="form-hint mt-2 mb-0">
                Thumbnail only. Interactive cake artwork is unchanged.
              </p>
            </div>

            <div data-upload-host hidden></div>

            <div data-library hidden>
              <div class="row g-2 mb-3">
                <div class="col-sm">
                  <input type="search" class="form-control"
                    placeholder="Search images or tags"
                    aria-label="Search images">
                </div>

                <div class="col-sm">
                  <select class="form-select"
                    aria-label="Image folder"></select>
                </div>
              </div>

              <div class="row g-2" data-results></div>
            </div>

            <p data-status role="status" class="text-secondary">
              Loading Image Library...
            </p>
          `;

          const q = selector => dialog.querySelector(selector);
          const status = q('[data-status]');
          const preview = q('[data-preview]');
          const uploadHost = q('[data-upload-host]');
          const libraryHost = q('[data-library]');

          let lib;

          function showImage(row){
            const image = button.dataset.image || '';

            preview.hidden = !image;

            if(image){
              preview.src = row?.preview || row?.src || image;
            }else{
              preview.removeAttribute('src');
            }

            q('[data-image-name]').textContent = image
              ? row?.name || 'Thumbnail assigned'
              : 'No assigned thumbnail';

            q('[data-remove]').disabled = !image;
          }

          function selectImage(row){
            if(!row.stored ||
               !lib.assets.some(a =>
                 a.id === row.id && !a.archived_at
               )){
              throw Error('Choose an available uploaded image.');
            }

            button.dataset.image = '/media/' + row.id;
            button.textContent = row.name;

            showImage(row);

            libraryHost.hidden = true;

            status.textContent =
              'Thumbnail selected. Save draft to keep it.';
          }

          q('[data-remove]').onclick = () => {
            button.dataset.image = '';
            button.textContent = 'Choose artwork';
            showImage();

            status.textContent =
              'Thumbnail removed. Save draft to keep this change.';
          };

          q('[data-close]').onclick = () => dialog.close();

          dialog.addEventListener('close', () => {
            dialog.remove();

            if(button.isConnected)button.focus();
          }, {once:true});

          document.body.append(dialog);
          dialog.showModal();
          showImage();

          try{
            lib = await loadMedia(api);

            if(!dialog.isConnected)return;
            if(lib.error)throw Error(lib.error);

            artwork = lib;

            const search = q('[type=search]');
            const folders = q('[data-library] select');
            const results = q('[data-results]');

            const registered = () => lib.rows.filter(row =>
              row.stored &&
              !row.repository &&
              lib.assets.some(a =>
                a.id === row.id && !a.archived_at
              ) &&
              (row.preview || row.src)
            );

            const folder = row =>
              folderName(row,lib.tags.get(row.id)||{});

            function refreshFolders(){
              const current = folders.value;

              folders.replaceChildren(
                new Option('All folders','')
              );

              for(const name of [...new Set(
                registered().map(folder)
              )].sort()){
                folders.add(new Option(name,name));
              }

              folders.value = current;

              if(folders.selectedIndex < 0){
                folders.selectedIndex = 0;
              }
            }

            function render(){
              results.replaceChildren();

              const term = search.value.trim().toLowerCase();

              const found = registered().filter(row => {
                const meta = lib.tags.get(row.id)||{};

                return (
                  (!folders.value ||
                    folder(row) === folders.value) &&
                  [row.name,meta.name,meta.tags,folder(row)]
                    .join(' ')
                    .toLowerCase()
                    .includes(term)
                );
              });

              status.textContent = found.length
                ? found.length + ' available images'
                : 'No matching uploaded images.';

              for(const row of found){
                const col = document.createElement('div');
                col.className = 'col-6 col-md-3';

                const tile = document.createElement('button');
                tile.type = 'button';
                tile.className = 'card p-2 w-100 h-100';
                tile.disabled = true;

                const img = new Image();
                img.alt = '';
                img.loading = 'lazy';
                img.style.cssText =
                  'width:100%;height:120px;object-fit:contain';

                const name = document.createElement('span');
                name.className = 'small text-break mt-2';
                name.textContent =
                  lib.tags.get(row.id)?.name || row.name;

                img.onload = () => tile.disabled = false;

                img.onerror = () => {
                  tile.disabled = true;
                  name.textContent += ' (Unavailable)';
                };

                img.src = row.preview || row.src;

                tile.onclick = () => {
                  try{
                    selectImage(row);
                  }catch(err){
                    status.textContent = err.message;
                  }
                };

                tile.append(img,name);
                col.append(tile);
                results.append(col);
              }
            }

            refreshFolders();

            search.oninput = folders.onchange = render;

            q('[data-browse]').disabled = false;
            q('[data-device]').disabled = !lib.writable;

            q('[data-browse]').onclick = () => {
              libraryHost.hidden = !libraryHost.hidden;
              uploadHost.hidden = true;

              if(!libraryHost.hidden){
                refreshFolders();
                render();
                search.focus();
              }
            };

            q('[data-device]').onclick = () => {
              uploadHost.hidden = !uploadHost.hidden;
              libraryHost.hidden = true;
            };

            if(lib.writable){
              artworkUpload(uploadHost,{
                library:lib,
                folder:'Cake Builder',
                onFile:row => selectImage(row),
                onUploaded:() => {
                  refreshFolders();

                  status.textContent =
                    'Upload complete. Save draft to keep the thumbnail.';
                }
              });
            }

            const existing = button.dataset.image || '';

            if(existing.startsWith('/media/')){
              showImage(lib.byId.get(existing.slice(7)));
            }

            status.textContent = 'Choose Browse or Upload.';

          }catch(err){
            if(dialog.isConnected){
              status.textContent = err.message;
            }
          }
        }
        const button=author.querySelector('[data-new-image]');button.onclick=()=>picker(button);
        for(const [i,o] of d.options.entries()){
          if(o.attribute==='rule')continue;
          const state=form.querySelector(`[data-option-enabled="${i}"]`);
          state.add(new Option('Archived','archive'));if(o.archived)state.value='archive';
          if(o.attribute==='palette'){const swatch=document.createElement('span');swatch.className='badge';swatch.style.backgroundColor=o.value;swatch.textContent=o.value;state.after(swatch);continue;}
          if(o.attribute==='data-product-name')continue;
          const tr=state.closest('tr');
          for(const step of [-1,1]){
            const b=document.createElement('button');b.type='button';b.className='btn btn-sm btn-ghost-secondary';b.textContent=step<0?'Move up':'Move down';
            b.setAttribute('aria-label',b.textContent+' · '+o.label);
            b.onclick=()=>{
              const other=step<0?tr.previousElementSibling:tr.nextElementSibling;
              if(!other||other.hidden)return;
              if(step<0)other.before(tr);else other.after(tr);
              b.focus();
            };
            tr.firstElementChild.append(b);
          }
          const thumbnailEditable = [
            'cakeFlavor',
            'cakeFilling',
            'data-premium-filling'
          ].includes(o.id.split(':')[0]);

          if(!thumbnailEditable)continue;

          const choose=document.createElement('button');choose.className='btn btn-ghost-primary btn-sm';choose.type='button';choose.dataset.image=o.image||'';choose.dataset.artOption=i;
          choose.textContent=o.image?'Change artwork':'Choose artwork';choose.onclick=()=>picker(choose);state.after(choose);
        }
      }
      form.elements.search.oninput=()=>{const q=form.elements.search.value.toLowerCase();form.querySelectorAll('[data-builder-search]').forEach(r=>r.hidden=!r.dataset.builderSearch.toLowerCase().includes(q));};
      if(!ownerWrites){form.querySelectorAll('input:not([type=search]),select,[data-cake-edit]').forEach(x=>x.disabled=true);return;}
      const classify=document.createElement('button');classify.className='btn btn-outline-secondary mb-2';classify.type='button';classify.textContent='Manage Builder classifications';form.before(classify);classify.onclick=()=>{const m=panel('Cake Builder classifications',`<form data-classifications>${d.categories.map(([id,name])=>`<label class="form-label">${esc(id)}<input class="form-control" data-id="${esc(id)}" value="${esc(name)}" maxlength="100" required></label>`).join('')}<label class="form-label">New classification (optional)<input name="newName" class="form-control" maxlength="100"></label><output data-error role="alert"></output><button class="btn btn-primary">Save classifications</button></form>`);const cf=document.querySelector('[data-classifications]');cf.onsubmit=async ev=>{ev.preventDefault();const categories=[...cf.querySelectorAll('[data-id]')].map(el=>[el.dataset.id,el.value.trim()]);if(cf.elements.newName.value.trim())categories.push(['builder-'+crypto.randomUUID(),cf.elements.newName.value.trim()]);try{await api('builderAdmin',{action:'classifications',categories,version:d.version});d=await api('builderAdmin');m.hide();redraw();}catch(e){error(cf,e);}};};
      const write=async payload=>{form.inert=true;try{await api('builderAdmin',{version:d.version,...payload});d=await api('builderAdmin');if(main.isConnected)redraw();toast('Local Cake Builder revision updated');}catch(e){error(form,e);}finally{form.inert=false;}};
      form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;write({action:'save',products:d.products.map((p,i)=>({id:p.id,...Object.fromEntries([...form.querySelectorAll(`[data-dimension="${i}"]`)].map(x=>[x.dataset.field,x.type==='number'?x.valueAsNumber:x.value.trim()])),enabled:form.querySelector(`[data-enabled="${i}"]`)?form.querySelector(`[data-enabled="${i}"]`).value==='true':p.enabled,standardCents:Math.round(Number(form.querySelector(`[data-standard="${i}"]`).value)*100),tallCents:p.tallAvailable?Math.round(Number(form.querySelector(`[data-tall="${i}"]`).value)*100):p.standardCents})),options:d.options.map((o,i)=>({id:o.id,position:form.querySelector(`[data-option="${i}"]`).closest('tr').sectionRowIndex,archived:form.querySelector(`[data-option-enabled="${i}"]`).value==='archive',image:form.querySelector(`[data-art-option="${i}"]`)?.dataset.image??o.image,label:form.querySelector(`[data-option="${i}"]`).value,enabled:form.querySelector(`[data-option-enabled="${i}"]`).value==='true',priceCents:o.priceCents===null?null:Math.round(Number(form.querySelector(`[data-option-price="${i}"]`).value)*100)})).concat(form.elements.newLabel.value.trim()?[{create:true,color:form.elements.newColor.value,prefix:form.elements.newGroup.value,label:form.elements.newLabel.value.trim(),priceCents:Math.round(form.elements.newPrice.valueAsNumber*100),enabled:true,image:form.querySelector('[data-new-image]').dataset.image||''}]:[])});};
      form.querySelector('[data-restore-builder]').onclick=()=>{if(confirm('Restore this revision to the local menu? The current draft remains available.'))write({action:'restore',revision:Number(form.elements.revision.value)});};
      form.querySelector('[data-publish]').onclick=()=>{if(confirm('Publish the saved Cake Builder draft to this local preview? Unsaved field edits are not included.'))write({action:'publish'});};
      form.onclick=e=>{const b=e.target.closest('[data-cake-edit]');if(!b)return;const p=d.products[Number(b.dataset.cakeEdit)];if(d.draftId!==d.publishedId)return toast('Publish or restore the pending draft before editing one configuration.');if(p.catalogState==='deleted')return toast('Deleted configurations cannot be restored.');const modal=panel('Edit cake configuration',`<form id="cake-detail">${flush([['Details',input('Name','name',p.name,'required maxlength="100"')+`<label class="form-label">Description<textarea name="description" class="form-control" maxlength="1500">${esc(p.description)}</textarea></label>`+select('Category','category',[['','Unassigned'],...d.categories],p.classification||'')],['Pricing',input('Standard ($)','standard',p.standardCents/100,'required type="number" min=".01" step=".01"')+(p.tallAvailable?input('Tall ($)','tall',p.tallCents/100,'required type="number" min=".01" step=".01"'):'')],['Availability',select('Status','status',['Available','Sold out','Archived','Deleted'],p.catalogState==='archived'?'Archived':p.enabled?'Available':'Sold out')+input('Available from','start',p.preorder?.start,'type="date"')+input('Available until','end',p.preorder?.end,'type="date"')],['Artwork',`<div data-cake-photo>${cakePreview(p)?`<img src="${esc(cakePreview(p))}" class="img-fluid mb-2" style="max-height:160px" alt="">`:'No configured artwork.'}</div><button type="button" class="btn btn-ghost-secondary" data-clear-cake-photo>Remove artwork association</button><div data-cake-assets></div>`]])}<output data-error class="text-danger" role="alert"></output><div class="btn-list"><button class="btn btn-primary">Save to local published revision</button><button type="button" class="btn btn-outline-secondary" data-duplicate-cake>Duplicate disabled configuration</button></div></form>`,true);const f=$('#cake-detail');let selectedImage=p.image||'',cakeMedia;const imageHost=f.querySelector('[data-cake-photo]'),assetsHost=f.querySelector('[data-cake-assets]');function displayCakePhoto(){imageHost.replaceChildren();if(selectedImage){const img=new Image();img.src=selectedImage.startsWith('/media/')?cakeMedia?.byId.get(selectedImage.slice(7))?.preview||'':selectedImage;img.className='img-fluid mb-2';img.style.maxHeight='160px';img.alt='Selected configuration artwork';imageHost.append(img);}else imageHost.textContent='No configured artwork.';}f.querySelector('[data-clear-cake-photo]').onclick=()=>{selectedImage='';displayCakePhoto();};assetsHost.textContent='Loading shared artwork…';loadMedia(api).then(library=>{if(!assetsHost.isConnected)return;if(library.error){assetsHost.textContent=library.error;return;}cakeMedia=library;assetsHost.replaceChildren();assetGrid(assetsHost,library,row=>{if(!row?.available)return;selectedImage=row.repository?row.src:(row.existing_src||'/media/'+row.id);displayCakePhoto();});const upload=document.createElement('div');assetsHost.after(upload);artworkUpload(upload,{library,folder:'Cake Builder',onFile:row=>{selectedImage=row.existing_src||'/media/'+row.id;displayCakePhoto();}});}).catch(e=>{if(assetsHost.isConnected)assetsHost.textContent=e.message;});const save=async payload=>{f.inert=true;try{await api('builderAdmin',{version:d.version,...payload});d=await api('builderAdmin');artwork=await loadMedia(api);modal.hide();redraw();}catch(err){error(f,err);}finally{f.inert=false;}};f.onsubmit=ev=>{ev.preventDefault();const v=Object.fromEntries(new FormData(f));if((v.start||v.end)&&(!v.start||!v.end||v.start>v.end))return error(f,Error('Check both availability dates.'));save({action:'publish-product',product:{id:p.id,name:v.name,description:v.description,category:v.category,image:selectedImage,standardCents:Math.round(Number(v.standard)*100),tallCents:Math.round(Number(v.tall||v.standard)*100),enabled:v.status==='Available',catalogState:v.status==='Deleted'?'deleted':v.status==='Archived'?'archived':'active',preorder:v.start?{start:v.start,end:v.end}:null}});};f.querySelector('[data-duplicate-cake]').onclick=()=>{const name=prompt('New configuration name',p.name+' (copy)');if(name?.trim())save({action:'duplicate-product',sourceId:p.id,name:name.trim()});};};
    };redraw();
  }catch(e){if(main.isConnected)main.innerHTML=`<h1>Cake Builder</h1><div class="alert alert-danger">${esc(e.message)}</div>`;}
}

// Existing versioned modifier groups. Preserve existing mappings; never silently remove mappings.
export async function modifierAdministration(main,api) {
  main.innerHTML='<h1>Modifiers</h1><div class="spinner-border" role="status" aria-label="Loading"></div>';
  try{
    let [d,stock]=await Promise.all([api('modifiers'),api('stock')]);if(!main.isConnected)return;
    const names=new Map(d.targets),ingredients=stock.stock.filter(s=>s.kind==='ingredient'&&!['item','supply'].includes(s.stockType));
    const placementInfo=key=>{
      const placements=d.placements?.[key]||[];
      return placements.length?`<ul class="mb-1 ps-3">${placements.map(p=>`<li><strong>${esc(p.source||'')}</strong>${p.name?` · ${esc(p.name)}`:''} — ${esc(p.state||'')}</li>`).join('')}</ul>`:'<span class="text-secondary">No active placement</span>';
    };
    const optionSummary=(g,option)=>{
      const price=Number.isSafeInteger(g.prices?.[option])?g.prices[option]:0;
      const configurations=[...new Set(g.items.flatMap(key=>{
        const byOption=g.inventory?.[key];
        const disclosure=g.disclosures?.[key]?.[option];
        if(!Object.hasOwn(byOption||{},option)&&!disclosure)return [];
        const mapped=Object.hasOwn(byOption||{},option)?byOption[option]:null;
        const ingredientSummary=mapped===null?'Ingredient mapping not configured':mapped.length?mapped.map(line=>{
          const ingredient=ingredients.find(s=>s.id===line.ingredientId);
          return `${ingredient?.name||line.ingredientId}: ${line.quantityMilli/1000} ${ingredient?.unit||''}`;
        }).join(', '):'Explicitly no additional ingredients';
        const review=disclosure?.reviewed===true?'Disclosure reviewed':disclosure?'Disclosure review needed':'Disclosure not configured';
        return [`${names.get(key)||key}: ${ingredientSummary}; ${review}`];
      }))];
      return `<div class="small"><strong>${esc(option)}</strong> · ${esc(cash(price))}${configurations.length?`<ul class="mb-0">${configurations.map(text=>`<li>${esc(text)}</li>`).join('')}</ul>`:'<div class="text-secondary">No ingredient or disclosure configuration</div>'}</div>`;
    };
    const draw=()=>{
      main.innerHTML=`<div class="d-flex align-items-center gap-2 mb-3"><h1 class="me-auto">Modifiers</h1><button class="btn btn-primary" data-add-modifier ${ownerWrites?'':'disabled'}>Create modifier group</button></div><div class="card table-responsive">${table(['Modifier','Selection','Options, prices & configuration','Assignments and placements','Actions'],d.groups.map((g,i)=>[esc(g.name),g.required?'Required':'Optional',g.options.map(option=>optionSummary(g,option)).join(''),`<details><summary>${g.items.length} products</summary><div class="list-group list-group-flush">${g.items.map(k=>`<div class="list-group-item"><div>${esc(names.get(k)||k)}</div>${placementInfo(k)}</div>`).join('')}</div></details>`,`<button class="btn btn-ghost-primary btn-sm" data-modifier="${i}" ${ownerWrites?'':'disabled'}>Edit group</button>`]))}</div>${d.groups.length?'':empty('No modifier groups')}`;
      main.onclick=e=>{const b=e.target.closest('[data-modifier],[data-add-modifier]');if(b&&ownerWrites)edit(b.dataset.modifier===undefined?-1:Number(b.dataset.modifier));};
    };
    function edit(index){
      const g=index<0?{id:crypto.randomUUID(),name:'',details:'',required:false,options:[],items:[],inventory:{},disclosures:{}}:structuredClone(d.groups[index]);g.required=g.required===true;g.inventory||={};g.disclosures||={};
      const prices=new Map(Object.entries(g.prices||{}));let options=[...g.options],items=new Set(g.items),dirty=false;const targets=new Map([...d.targets,...g.items.filter(k=>!names.has(k)).map(k=>[k,k+' (previous assignment)'])]);
      const dependency=(key,opt)=>[g.inventory,g.disclosures].some(m=>opt===undefined?Object.keys(m[key]||{}).length:Object.hasOwn(m[key]||{},opt));
      const anyDependency=opt=>[...items].some(k=>dependency(k,opt));
      main.innerHTML=`<div class="d-flex align-items-center gap-2 mb-3"><h1 class="me-auto">${index<0?'Create modifier group':'Edit modifier group'}</h1><button type="button" class="btn btn-outline-secondary" data-back>Back to modifiers</button></div><form class="card card-body" id="modifier-edit">${flush([['Group information',input('Group name','name',g.name,'required maxlength="100"')+`<label class="form-label">Details<textarea class="form-control" name="details" maxlength="500">${esc(g.details)}</textarea></label><label class="form-check"><input class="form-check-input" type="checkbox" name="required" ${g.required?'checked':''}>Required customer selection</label>`],['Modifier options',`<div data-option-list></div><div class="input-group mb-2"><input class="form-control" data-new-option maxlength="100" placeholder="New option name" aria-label="New option name"><button type="button" class="btn btn-outline-primary" data-add-option>Add option</button></div><p class="text-secondary small">Each option has its own edit and remove action. Enter 0 for free. Menu prices apply per selected piece or custom product. Set cake extras in Cake Builder.</p>`],['Product assignments',`<input type="search" class="form-control mb-2" data-find-product placeholder="Find a product" aria-label="Find a product"><div class="list-group list-group-flush" style="max-height:320px;overflow:auto" data-products></div><div data-assigned-count class="text-secondary mt-2"></div>`],['Ingredient and inventory mapping',`<div data-map-empty></div>${select('Assigned product','mapProduct',[],'')}${select('Modifier option','mapOption',[],'')}${select('Ingredient','ingredient',[['','Choose ingredient'],...ingredients.map(s=>[s.id,s.name+' · '+s.unit])],'')}${select('Input unit','measurement',[['','Recorded unit'],['Oz','Ounces'],['Pound','Pounds'],['Count','Count']],'')}${input('Quantity','quantity','','type="number" min=".001" step=".001"')}<div class="btn-list"><button type="button" class="btn btn-outline-primary" data-map>Add / update ingredient</button><button type="button" class="btn btn-outline-secondary" data-map-none>Confirm no additional ingredients</button></div><div data-mappings class="mt-2"></div>`],['Allergen and storage disclosures',`<p class="text-secondary">Choose an assigned product and option in Ingredient mapping, then review the disclosures below.</p><div data-disclosure></div>`]])}<output data-error role="alert" class="text-danger"></output><div class="btn-list mt-3"><button class="btn btn-primary">Save modifier group</button></div></form>`;
      const f=main.querySelector('form'),q=s=>f.querySelector(s),fields=f.elements;revealInvalid(f);main.onclick=null;const fail=m=>error(f,Error(m));
      main.querySelector('[data-back]').onclick=()=>{if(!dirty||confirm('Discard unsaved modifier changes?'))draw();};f.oninput=e=>{dirty=true;if(e.target.hasAttribute('data-option-price'))prices.set(options[Number(e.target.dataset.optionPrice)],Math.round(e.target.valueAsNumber*100));};q('[data-new-option]').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();q('[data-add-option]').click();}};
      function setSelect(el,choices){const old=el.value;el.replaceChildren(new Option('Choose…',''));for(const [k,v] of choices)el.add(new Option(v,k));if(choices.some(([k])=>k===old))el.value=old;else if(choices.length===1)el.value=choices[0][0];}
      function drawOptions(){q('[data-option-list]').innerHTML=options.map((o,i)=>`<div class="input-group mb-2"><input class="form-control" data-option-name="${i}" value="${esc(o)}" maxlength="100" aria-label="Option ${i+1} name"><span class="input-group-text">$</span><input type="number" min="0" max="50000" step=".01" required class="form-control" data-option-price="${i}" aria-label="Extra charge for ${esc(o)}" value="${(prices.get(o)||0)/100}"><button type="button" class="btn btn-outline-secondary" data-rename-option="${i}">Update</button><button type="button" class="btn btn-ghost-danger" data-remove-option="${i}">Remove</button></div>`).join('')||'<p class="text-secondary">Add your first modifier option.</p>';}
      function drawProducts(){const search=q('[data-find-product]').value.toLowerCase();q('[data-products]').innerHTML=[...targets].filter(([k,v])=>[v,d.sources?.[k]].join(' ').toLowerCase().includes(search)).map(([k,v])=>`<label class="list-group-item d-flex gap-2 align-items-start"><input type="checkbox" class="form-check-input mt-1" data-assign="${esc(k)}" ${items.has(k)?'checked':''}><span class="flex-fill"><span class="d-block">${esc(v)}</span><small class="text-secondary">${esc(d.sources?.[k]||'Previous assignment')}</small>${placementInfo(k)}</span></label>`).join('')||'<p class="text-secondary">No eligible products. Create or restore a catalog product first.</p>';q('[data-assigned-count]').textContent=items.size+' assigned products';}
      function mapChoices(){setSelect(fields.mapProduct,[...items].map(k=>[k,targets.get(k)||k]));setSelect(fields.mapOption,options.map(o=>[o,o]));q('[data-map-empty]').innerHTML=(!items.size||!options.length?'<div class="alert alert-info">Select at least one product and add an option above. You can map ingredients before saving.</div>':'')+(!ingredients.length?`<div class="alert alert-warning">No inventory ingredients exist yet. ${link('inventory','Open Inventory','btn btn-outline-secondary btn-sm')} to add ingredients, then return here.</div>`:'');q('[data-map]').disabled=!items.size||!options.length||!ingredients.length;drawMappings();drawDisclosure();}
      function drawMappings(){const k=fields.mapProduct.value,o=fields.mapOption.value;const byOption=g.inventory[k]||{},mapped=Object.hasOwn(byOption,o),lines=mapped?byOption[o]:[],disclosure=g.disclosures[k]?.[o];const ingredientStatus=!mapped?'Ingredient mapping not configured':lines.length?`${lines.length} ingredient${lines.length===1?'':'s'} mapped`:'Explicitly no additional ingredients';const reviewStatus=disclosure?.reviewed===true?'Disclosure reviewed':disclosure?'Disclosure review needed':'Disclosure not configured';const detail=k&&o?`<div class="alert ${mapped?'alert-info':'alert-warning'} mb-2"><strong>${esc(o)}</strong> · ${esc(cash(prices.get(o)||0))} · ${esc(ingredientStatus)} · ${esc(reviewStatus)}</div>`:'';const rows=Object.entries(g.inventory).flatMap(([target,byOpt])=>Object.entries(byOpt).flatMap(([option,mappedLines])=>mappedLines.map((line,i)=>`<div class="d-flex align-items-center gap-2 border-bottom py-2"><span class="flex-fill">${esc(targets.get(target)||target)} · ${esc(option)} · ${esc(ingredients.find(s=>s.id===line.ingredientId)?.name||line.ingredientId)} · ${line.quantityMilli/1000} ${esc(ingredients.find(s=>s.id===line.ingredientId)?.unit||'')}</span><button type="button" class="btn btn-ghost-danger btn-sm" data-remove-map="${i}" data-map-product="${esc(target)}" data-map-option="${esc(option)}">Remove</button></div>`))).join('');q('[data-mappings]').innerHTML=detail+(rows||'<p class="text-secondary">No ingredient quantities are mapped. Confirm explicitly when an option adds no ingredients.</p>');}
      function drawDisclosure(){const k=fields.mapProduct.value,o=fields.mapOption.value,host=q('[data-disclosure]');if(!k||!o){host.innerHTML='<p class="text-secondary">Select an assigned product and modifier option first.</p>';return;}const v=g.disclosures[k]?.[o]||{contains:[],additionalInfo:'',reviewed:false,refrigerated:false};host.innerHTML=`<p class="text-secondary">Status: ${v.reviewed?'Reviewed for the current ingredient mapping.':g.disclosures[k]?.[o]?'Review required; the ingredient mapping changed.':'Not configured.'}</p>`+['milk','eggs','wheat','soy','peanuts','tree nuts','sesame','fish','crustacean shellfish'].map(a=>`<label class="form-check"><input type="checkbox" class="form-check-input" data-allergen value="${esc(a)}" ${v.contains.includes(a)?'checked':''}>${esc(a)}</label>`).join('')+`<label class="form-label">Additional information<textarea class="form-control" data-info maxlength="500">${esc(v.additionalInfo)}</textarea></label><label class="form-check"><input class="form-check-input" type="checkbox" data-cold ${v.refrigerated?'checked':''}>Refrigeration required</label><label class="form-check"><input class="form-check-input" type="checkbox" data-reviewed ${v.reviewed?'checked':''}>Reviewed</label><button type="button" class="btn btn-outline-primary" data-save-disclosure>Keep disclosure</button><button type="button" class="btn btn-ghost-danger" data-remove-disclosure>Remove disclosure</button>`;}
      q('[data-find-product]').oninput=drawProducts;fields.mapProduct.onchange=fields.mapOption.onchange=drawDisclosure;
      function updateOptions(i,raw){const name=raw.trim(),old=options[i];if(!name||options.some((o,j)=>j!==i&&o.toLowerCase()===name.toLowerCase()))throw Error('Enter a distinct option name.');if(name===old)return;if(['__proto__','constructor','prototype'].includes(name))throw Error('Choose a different name.');for(const data of [g.inventory,g.disclosures])for(const map of Object.values(data))if(Object.hasOwn(map,old)){map[name]=map[old];delete map[old];}prices.set(name,prices.get(old)||0);prices.delete(old);options[i]=name;dirty=true;drawOptions();mapChoices();}
      function invalidateDisclosure(k,o){const disclosure=g.disclosures[k]?.[o];if(disclosure?.reviewed===true)disclosure.reviewed=false;}
      f.onchange=e=>{dirty=true;if(e.target.dataset.assign!==undefined){const k=e.target.dataset.assign;if(!e.target.checked&&dependency(k)){e.target.checked=true;fail('Remove the dependent ingredient and disclosure mappings before unassigning this product.');return;}e.target.checked?items.add(k):items.delete(k);drawProducts();mapChoices();}};
      f.onclick=e=>{const b=e.target.closest('button');if(!b)return;try{if(b.hasAttribute('data-add-option')){const val=q('[data-new-option]').value.trim();if(!val||['__proto__','constructor','prototype'].includes(val)||options.length>=30||options.some(x=>x.toLowerCase()===val.toLowerCase()))throw Error('Enter a unique option (up to 30).');options.push(val);q('[data-new-option]').value='';dirty=true;drawOptions();mapChoices();}if(b.dataset.renameOption!==undefined){const i=Number(b.dataset.renameOption);updateOptions(i,q(`[data-option-name="${i}"]`).value);}if(b.dataset.removeOption!==undefined){const i=Number(b.dataset.removeOption);if(anyDependency(options[i]))throw Error('Remove the dependent mappings first.');prices.delete(options[i]);options.splice(i,1);dirty=true;drawOptions();mapChoices();}if(b.hasAttribute('data-map')){const k=fields.mapProduct.value,o=fields.mapOption.value,s=ingredients.find(x=>x.id===fields.ingredient.value),u=fields.measurement.value||s?.unit,amount=Number(fields.quantity.value)*1000*(u===s?.unit?1:u==='Oz'&&s?.unit==='Pound'?1/16:u==='Pound'&&s?.unit==='Oz'?16:NaN),n=Math.round(amount);if(Math.abs(amount-n)>1e-6||!items.has(k)||!options.includes(o)||!s||!Number.isSafeInteger(n)||n<1||n>1e9||s.unit==='Count'&&n%1000)throw Error('Choose a product, option and valid quantity.');g.inventory[k]||={};const before=g.inventory[k][o]||[],next=[...before.filter(l=>l.ingredientId!==s.id),{ingredientId:s.id,quantityMilli:n}];if(JSON.stringify([...before].sort((a,b)=>a.ingredientId.localeCompare(b.ingredientId)))!==JSON.stringify([...next].sort((a,b)=>a.ingredientId.localeCompare(b.ingredientId))))invalidateDisclosure(k,o);g.inventory[k][o]=next;dirty=true;drawMappings();drawDisclosure();}if(b.hasAttribute('data-map-none')){const k=fields.mapProduct.value,o=fields.mapOption.value;if(!items.has(k)||!options.includes(o))throw Error('Choose an assigned product and modifier option.');const before=g.inventory[k]?.[o];if(!Array.isArray(before)||before.length){g.inventory[k]||={};g.inventory[k][o]=[];invalidateDisclosure(k,o);dirty=true;}drawMappings();drawDisclosure();}if(b.dataset.removeMap!==undefined){const k=b.dataset.mapProduct,o=b.dataset.mapOption;g.inventory[k][o].splice(Number(b.dataset.removeMap),1);if(!g.inventory[k][o].length)delete g.inventory[k][o];if(!Object.keys(g.inventory[k]).length)delete g.inventory[k];invalidateDisclosure(k,o);dirty=true;drawMappings();drawDisclosure();}if(b.hasAttribute('data-save-disclosure')){const k=fields.mapProduct.value,o=fields.mapOption.value;g.disclosures[k]||={};g.disclosures[k][o]={contains:[...q('[data-disclosure]').querySelectorAll('[data-allergen]:checked')].map(x=>x.value),additionalInfo:q('[data-info]').value,refrigerated:q('[data-cold]').checked,reviewed:q('[data-reviewed]').checked};dirty=true;toast('Disclosure included in pending group changes');}if(b.hasAttribute('data-remove-disclosure')){const k=fields.mapProduct.value,o=fields.mapOption.value;if(g.disclosures[k]){delete g.disclosures[k][o];if(!Object.keys(g.disclosures[k]).length)delete g.disclosures[k];}dirty=true;drawDisclosure();}}catch(err){error(f,err);}};
      f.onsubmit=async e=>{e.preventDefault();try{if(!options.length)throw Error('Add at least one modifier option.');if([...q('[data-option-list]').querySelectorAll('[data-option-name]')].some((el,i)=>el.value.trim()!==options[i]))throw Error('Click Update next to edited option names before saving.');const next={...g,name:fields.name.value.trim(),details:fields.details.value.trim(),required:fields.required.checked,options,prices:Object.fromEntries(prices),items:[...items]};const groups=[...d.groups];if(index<0)groups.push(next);else groups[index]=next;f.inert=true;d=await api('modifiers',{version:d.version,groups});if(main.isConnected){draw();toast('Modifier group saved.');}}catch(err){error(f,err);}finally{f.inert=false;}};
      drawOptions();drawProducts();mapChoices();
    }
    draw();
  }catch(e){if(main.isConnected)main.innerHTML=`<h1>Modifiers</h1><div class="alert alert-danger">${esc(e.message)}</div>`;}
}

export function connectedProductEditor(root, {p,builtin,key,config,categories,library,changed,write,duplicate,onDuplicate,onDelete}) {
  const currentStatus=()=>config.productStates?.[key]==='Draft'?'Draft':config.removed?.includes(key)?(config.productStates?.[key]==='Archived'?'Archived':'Hidden'):config.disabled?.includes(key)?(config.productStates?.[key]==='Unavailable'?'Unavailable':'Sold out'):!builtin&&p.visible===false?'Draft':'Available';
  const nutrientKeys=['calories','fat','saturatedFat','transFat','cholesterol','sodium','carbohydrates','fiber','sugars','addedSugars','protein','vitaminD','calcium','iron','potassium'];
  const nutrientNames=['Calories','Fat (g)','Saturated fat (g)','Trans fat (g)','Cholesterol (mg)','Sodium (mg)','Carbohydrates (g)','Fiber (g)','Sugars (g)','Added sugars (g)','Protein (g)','Vitamin D','Calcium','Iron','Potassium'];
  const diets=['Vegan','Vegetarian','Gluten-free','Dairy-free','Nut-free','Kosher','Halal'];
  const nutrition=p.nutrition||{values:{},serving:'',servings:null,tags:[],show:false};
  const rules=builtin?(config.productRules?.[key]||{}):p;
  const profile=config.profiles?.[key]||{contains:[],additionalInfo:'',refrigerated:false,reviewed:false};
  const allergenOptions=['milk','eggs','wheat','soy','peanuts','tree nuts','sesame','fish','crustacean shellfish'];
  const images=[...new Set(config.productPhotos?.[key]??[p.image,...(art[key]||[])].filter(Boolean))];
  const assetPath=row=>row.stored?'/media/'+row.id:row.src;
  const display=src=>src?.startsWith('/media/')?(library.byId.get(src.slice(7))?.preview||src):src;
  root.innerHTML=flush([
    ['Product information',input('Product name','name',p.name,'required maxlength="'+(builtin?100:150)+'"')+`<label class="form-label">Description<textarea name="description" class="form-control" maxlength="1500">${esc(p.description)}</textarea></label>`],
    ['Categories & collections',select('Category','category',[['','Unassigned'],...categories],p.category||'')],
    ['Pricing & variations',builtin?(p.packs?.length?p.packs.map(([k,cents],i)=>input(k.split(':').at(-1)+' price ($)','pack'+i,cents/100,'type="number" min=".01" max="50000" step=".01" required')).join(''):'<p class="text-secondary">No verified pack price available.</p>'):input('Price ($)','price',p.price?p.price/100:'','type="number" min=".01" max="50000" step=".01" required')],
    ['Nutrition & dietary information',`<p class="text-secondary">Only enter values verified for this recipe and serving size. Missing values are left blank.</p>${input('Serving size','serving',nutrition.serving,'maxlength="80"')}${input('Servings per package','servings',nutrition.servings??'','type="number" min=".01" max="100000" step=".01"')}<div class="row g-2">${nutrientKeys.map((k,i)=>`<div class="col-6 col-md-4">${input(nutrientNames[i],k,nutrition.values?.[k]??'','type="number" min="0" max="1000000" step="any"')}</div>`).join('')}</div>${diets.map(d=>`<label class="form-check"><input type="checkbox" class="form-check-input" name="diet" value="${esc(d)}" ${nutrition.tags?.includes(d)?'checked':''}>${esc(d)}</label>`).join('')}<label class="form-check"><input type="checkbox" class="form-check-input" name="showNutrition" ${nutrition.show?'checked':''}>Show reviewed nutrition on Menu</label>`],
    ['Modifiers & add-ons',`<p>Use ${link('modifiers','Modifiers','btn btn-sm')} to manage actual reusable option groups and assignments.</p>`],
    ...(!builtin?[['SKU and variation family',input('Private SKU','sku',p.sku||'','maxlength="80"')+input('Family name','familyName',p.variantFamily?.name||'','maxlength="80"')+`<label class="form-label">Variation options (name = value, one per line)<textarea name="variationOptions" class="form-control">${esc((p.variantFamily?.options||[]).map(v=>v.name+' = '+v.value).join('\n'))}</textarea></label><p class="text-secondary">A variation is a separate physical product. Use one family identifier for related variants.</p>${input('Family identifier','familyId',p.variantFamily?.id||'','placeholder="Leave blank to make a new family"')}<p class="text-secondary">Reuse an existing family identifier to group variants.</p>`]]:[]),
    ['Product photographs' ,`<div data-connected-photos></div><p class="text-secondary small">Reorder the associated photographs, select a primary image, or remove an association. Removing a photo here does not delete it from Image Library.</p><details class="mb-2"><summary>Choose from Image Library</summary><div data-product-picker class="mt-2"></div></details><div data-product-upload class="mt-2"></div><output data-upload role="status"></output>`],
    ['Availability & status',select('Product status','status',['Available','Sold out','Unavailable','Hidden','Archived','Draft'],currentStatus())+'<p class="text-secondary small">Sold out and Unavailable stop ordering. Hidden and Archived remove the product from the menu without deleting its history. Draft stops new orders until reviewed.</p>'],
    ['Sale & seasonal settings',(!builtin?select('Collection','channel',[['menu','Regular menu'],['sale','Sale Items'],['seasonal','Seasonal']],p.channel||'menu'):'<p class="text-secondary">Built-in pack promotions use the existing menu campaign system, not a product channel flag.</p>')+input('Ordering opens','start',rules.preorder?.start,'type="date"')+input('Ordering closes','end',rules.preorder?.end,'type="date"')],
    ['Inventory & recipe connections',`<div data-material-cost class="mb-2"></div>${link('recipes','Manage product recipes','btn btn-sm')} ${link('inventory','Inventory','btn btn-sm')}`],
    ['Ingredients, allergens & storage',`<p class="text-secondary">Review the actual recipe before confirming allergen information. Leaving a box unchecked is not an allergen-free claim.</p>${allergenOptions.map(a=>`<label class="form-check"><input class="form-check-input" type="checkbox" name="allergen" value="${esc(a)}" ${profile.contains.includes(a)?'checked':''}>${esc(a)}</label>`).join('')}<label class="form-label">Ingredients and additional allergen information<textarea name="allergenInfo" maxlength="2000" class="form-control">${esc(profile.additionalInfo)}</textarea></label><label class="form-check"><input name="refrigerated" type="checkbox" class="form-check-input" ${profile.refrigerated?'checked':''}>Requires refrigeration</label><label class="form-check"><input name="reviewed" type="checkbox" class="form-check-input" ${profile.reviewed?'checked':''}>I have reviewed this product's allergen and storage information</label>`],
    ['Fulfillment & ordering',input('Maximum quantity per order','quantity',rules.quantityLimit,'type="number" min="1" max="99" step="1"')+(!builtin?input('Minimum quantity','quantityMinimum',p.quantityRule?.minimum??1,'type="number" min="1" max="99" step="1"')+input('Maximum quantity','quantityMaximum',p.quantityRule?.maximum??99,'type="number" min="1" max="99" step="1"')+input('Quantity increment','quantityIncrement',p.quantityRule?.increment??1,'type="number" min="1" max="99" step="1"')+`<label class="form-label">Quantity price matrix<textarea name="quantityMatrix" class="form-control" rows="4" placeholder="quantity = unit price in cents (for example: 2 = 1450)">${esc((p.quantityRule?.matrix||[]).map(row=>`${row.quantity} = ${row.unitCents}`).join('\n'))}</textarea></label><p class="text-secondary small">Leave the matrix empty to use the product price. If provided, include one unit price for every allowed quantity.</p>`:'')+select('Allowed fulfillment','fulfillment',[['','Follow business settings'],['pickup','Pickup only'],['delivery','Delivery only']],config.productFulfillment?.[key]||'')+'<p class="text-secondary small">Business hours, minimum notice and delivery limits still apply to the whole order.</p>'],
    ['Mixed packs & assortments',(!builtin?`<label class="form-label">Package mode<select name="packageMode" class="form-select"><option value="single">Single product</option><option value="fixed">Fixed assortment</option><option value="sizes">Selectable size variants</option><option value="assortment">Custom assortment</option></select></label><div class="row g-2"><label class="col-md-3 form-label">Spaces<input name="packageSlots" type="number" min="1" max="24" class="form-control" value="6"></label><label class="col-md-3 form-label">Minimum selections<input name="packageMinimum" type="number" min="1" max="24" class="form-control" value="6"></label><label class="col-md-3 form-label"><input name="packageFull" type="checkbox" class="form-check-input me-1">Require every space</label><label class="col-md-3 form-label"><input name="packageRepeat" type="checkbox" class="form-check-input me-1" checked>Allow repeats</label></div><label class="form-label"><input name="packageMix" type="checkbox" class="form-check-input me-1" checked>Allow mixed flavors</label><label class="form-label"><input name="packageQuantity" type="checkbox" class="form-check-input me-1" checked>Allow package quantity control</label><label class="form-label"><input name="packageModifiers" type="checkbox" class="form-check-input me-1" checked>Allow package modifiers</label><p class="text-secondary small">Use the eligible dessert choices and fixed quantities below. This interface preserves server-validated package contents and snapshot pricing.</p><label class="form-label">Eligible dessert IDs<textarea name="packageChoices" class="form-control" rows="4" placeholder="One product key or product:cupcakes:flavor per line"></textarea></label><label class="form-label">Per-choice limits<textarea name="packageLimits" class="form-control" rows="4" placeholder="product key = limit = extra cents (example: product:cakes:vanilla = 6 = 0)"></textarea></label>`:'<p class="text-secondary">Half & Half and native mixed packs are managed through their existing cake/pack variants and product quantity rules.</p>')]
  ])+`<div class="btn-list mt-2"><button type="button" class="btn btn-outline-secondary" data-duplicate-connected>Duplicate as draft</button>${currentStatus()==='Archived'?'<button type="button" class="btn btn-outline-danger" data-delete-connected>Retire permanently</button>':''}</div><output data-error class="text-danger" role="alert"></output>`;
  revealInvalid(root);const q=s=>root.querySelector(s),f=n=>q(`[name="${n}"]`);
  function savePhotos(){(config.productPhotos||={})[key]=[...images];write('image',images[0]||'');changed();}
  const refreshPhotos=()=>{q('[data-connected-photos]').innerHTML=`<div class="list-group list-group-flush mb-2">${images.map((src,i)=>`<div class="list-group-item d-flex align-items-center gap-2"><img width="48" height="48" class="rounded-2" style="object-fit:cover;border-radius:4px!important" src="${esc(display(src))}" alt=""><span class="flex-fill">${i===0?'Primary image':'Photograph '+(i+1)}</span><button type="button" class="btn btn-ghost-secondary btn-sm" data-photo-up="${i}" ${!i?'disabled':''}>Up</button><button type="button" class="btn btn-ghost-secondary btn-sm" data-photo-down="${i}" ${i===images.length-1?'disabled':''}>Down</button><button type="button" class="btn btn-ghost-danger btn-sm" data-photo-remove="${i}">Remove</button>${src.startsWith('/media/')&&library.writable?`<button type="button" class="btn btn-ghost-primary btn-sm" data-photo-crop="${i}">Crop / focal point</button>`:''}</div>`).join('')}</div>${select('Primary image','primary',images.length?images.map((src,i)=>[src,'Photograph '+(i+1)]):[['','No assigned image']],images[0]||'')}`;f('primary').onchange=()=>{const i=images.indexOf(f('primary').value);if(i>=0){images.unshift(images.splice(i,1)[0]);savePhotos();refreshPhotos();}};q('[data-connected-photos]').onclick=e=>{const b=e.target.closest('button');if(!b||!ownerWrites)return;if(b.dataset.photoCrop!==undefined){productCrop(Number(b.dataset.photoCrop));return;}for(const [k,d] of [['photoUp',-1],['photoDown',1]])if(b.dataset[k]!==undefined){const i=Number(b.dataset[k]);if(images[i+d]!==undefined)[images[i],images[i+d]]=[images[i+d],images[i]];}if(b.dataset.photoRemove!==undefined)images.splice(Number(b.dataset.photoRemove),1);savePhotos();refreshPhotos();};if(!ownerWrites)q('[data-connected-photos]').querySelectorAll('button,select').forEach(x=>x.disabled=true);};refreshPhotos();
  async function productCrop(index){const src=images[index],id=src.slice(7);if(!library.writable||!src.startsWith('/media/'))return;try{
    const original=await library.original(id),modal=panel('Crop product photograph',`<div data-product-crop><p>Move the focal point or zoom. Saving creates a new derivative; the original remains in Image Library.</p><label class="form-label">Aspect ratio<select class="form-select"><option value="1">Square</option><option value="1.3333333333">Landscape</option><option value="0.75">Portrait</option></select></label>${['Zoom','Horizontal focal point','Vertical focal point'].map((label,i)=>`<label class="form-label">${label}<input class="form-range" type="range" min="${i?0:100}" max="${i?100:300}" value="${i?50:100}"></label>`).join('')}<canvas class="w-100"></canvas><output role="alert" class="text-danger"></output><button type="button" class="btn btn-primary" disabled>Save cropped copy</button></div>`),box=document.querySelector('[data-product-crop]'),img=new Image(),canvas=box.querySelector('canvas'),controls=[...box.querySelectorAll('input')],button=box.querySelector('button'),options=()=>({ratio:Number(box.querySelector('select').value),zoom:Number(controls[0].value)/100,x:Number(controls[1].value),y:Number(controls[2].value)});function draw(){if(!img.naturalWidth)return;const v=options(),r=TPJCatalogMedia.cropRect(img.naturalWidth,img.naturalHeight,v.ratio,v.zoom,v.x,v.y),scale=Math.min(1,1200/Math.max(r.w,r.h));canvas.width=Math.max(1,Math.round(r.w*scale));canvas.height=Math.max(1,Math.round(r.h*scale));canvas.getContext('2d').drawImage(img,r.x,r.y,r.w,r.h,0,0,canvas.width,canvas.height);button.disabled=false;};box.oninput=draw;img.onload=draw;img.onerror=()=>box.querySelector('output').textContent='Original image could not be opened.';img.src=original;button.onclick=()=>{button.disabled=true;canvas.toBlob(async blob=>{try{if(!blob)throw Error('Crop failed.');const result=await library.upload(new File([blob],'Product crop.png',{type:'image/png'}),id,options(),'Products');images[index]='/media/'+result.id;savePhotos();refreshPhotos();modal.hide();}catch(error){box.querySelector('output').textContent=error.message;button.disabled=false;}},'image/png');};
  }catch(error){toast(error.message);}}
  if(!ownerWrites){root.querySelectorAll('input,select,textarea,button:not(.accordion-button)').forEach(e=>e.disabled=true);return;}
  function saveNutrition(){const values={};for(const k of nutrientKeys)if(f(k).value!==''&&f(k).validity.valid)values[k]=Number(f(k).value);write('nutrition',{values,serving:f('serving').value,servings:f('servings').value===''?null:Number(f('servings').value),tags:[...root.querySelectorAll('[name=diet]:checked')].map(el=>el.value),show:f('showNutrition').checked});changed();}
  for(const el of root.querySelectorAll(nutrientKeys.map(k=>`[name=${k}]`).join(',')+', [name=serving],[name=servings],[name=diet],[name=showNutrition]'))el.onchange=saveNutrition;
  if(!builtin){function updateVariant(){const name=f('familyName').value.trim(),raw=f('variationOptions').value.trim();write('sku',f('sku').value.trim());if(name&&raw){const opts=raw.split(/\r?\n/).map(line=>{const [name,...pieces]=line.split('=');return {name:name.trim(),value:pieces.join('=').trim()};});if(opts.some(o=>!o.name||!o.value))return f('variationOptions').setCustomValidity('Use name = value for each option.');f('variationOptions').setCustomValidity('');if(!f('familyId').value)f('familyId').value='vf-'+crypto.randomUUID().replaceAll('-','');write('variantFamily',{id:f('familyId').value,name,options:opts});}else{if(name||raw)return f('variationOptions').setCustomValidity('Enter both a family name and variation option.');f('variationOptions').setCustomValidity('');write('variantFamily',null);}changed();}for(const n of ['sku','familyName','familyId','variationOptions'])f(n).onchange=updateVariant;}
  const retire=q('[data-delete-connected]');if(retire)retire.onclick=async()=>{retire.disabled=true;try{await onDelete();}catch(error){q('[data-error]').textContent=error.message;}finally{retire.disabled=false;}};
  root.querySelectorAll('[name=allergen],[name=allergenInfo],[name=refrigerated],[name=reviewed]').forEach(el=>el.onchange=()=>{(config.profiles||={})[key]={contains:[...root.querySelectorAll('[name=allergen]:checked')].map(x=>x.value),additionalInfo:f('allergenInfo').value,refrigerated:f('refrigerated').checked,reviewed:f('reviewed').checked};changed();});
  for(const name of ['name','description','category'])f(name).oninput=()=>{write(name,f(name).value);if(name==='name'&&builtin&&key.startsWith('product:cakes:')){const halfId=key.slice('product:cakes:'.length);if(config.extraHalves?.[halfId])config.extraHalves[halfId].name=f(name).value;}changed();};
  if(!builtin)f('price').oninput=()=>{if(f('price').validity.valid){write('price',Math.round(Number(f('price').value)*100));changed();}};
  else for(const [i,[pack]] of (p.packs||[]).entries())f('pack'+i).oninput=()=>{const el=f('pack'+i);if(!el.validity.valid)return;const cents=Math.round(Number(el.value)*100);if(pack===key){config.prices[pack]=cents;}else{const details=(config.productPresentation||={})[key]||={};details.packPrices={...details.packPrices,[pack.split(':').at(-1)]:cents};}changed();};
  f('status').onchange=()=>{const status=f('status').value;for(const [field,on] of [['removed',['Hidden','Archived'].includes(status)],['disabled',['Sold out','Unavailable','Draft'].includes(status)]]){const set=new Set(config[field]||[]);if(on)set.add(key);else set.delete(key);config[field]=[...set];}if(!builtin)p.visible=status!=='Draft';(config.productStates||={})[key]=status;changed();};
  if(!builtin)f('channel').onchange=()=>{p.channel=f('channel').value;changed();};
  f('fulfillment').onchange=()=>{const methods=config.productFulfillment||={};if(f('fulfillment').value)methods[key]=f('fulfillment').value;else delete methods[key];changed();};
  function updateRules(){const start=f('start').value,end=f('end').value,quantity=f('quantity').value;const valid=(!start&&!end)||(start&&end&&start<=end);f('end').setCustomValidity(valid?'':'Set both ordering dates in chronological order.');if(!valid)return;const target=builtin?((config.productRules||={})[key]||={}):p;target.preorder=start?{start,end}:null;target.quantityLimit=quantity?Number(quantity):null;changed();}
  for(const name of ['start','end','quantity'])f(name).onchange=updateRules;
  if(!builtin){
    function updateQuantityRule(){
      const minimum=Number(f('quantityMinimum').value),maximum=Number(f('quantityMaximum').value),increment=Number(f('quantityIncrement').value);
      const matrix=f('quantityMatrix').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean).map(line=>{
        const [quantity,unitCents]=line.split('=').map(s=>Number(s.trim()));
        return {quantity,unitCents};
      });
      if(!Number.isSafeInteger(minimum)||minimum<1||minimum>99||!Number.isSafeInteger(maximum)||maximum<minimum||maximum>99||!Number.isSafeInteger(increment)||increment<1||increment>99||(maximum-minimum)%increment)throw Error('Set a valid quantity range and increment.');
      if(matrix.some(row=>!Number.isSafeInteger(row.quantity)||row.quantity<minimum||row.quantity>maximum||(row.quantity-minimum)%increment||!Number.isSafeInteger(row.unitCents)||row.unitCents<1||row.unitCents>5000000)||new Set(matrix.map(row=>row.quantity)).size!==matrix.length)throw Error('Check each quantity-matrix row and unit price.');
      if(matrix.length&&matrix.length!==(maximum-minimum)/increment+1)throw Error('Add a price for every allowed quantity in the matrix.');
      write('quantityRule',{minimum,maximum,increment,matrix});
      changed();
    }
    for(const name of ['quantityMinimum','quantityMaximum','quantityIncrement','quantityMatrix'])f(name).onchange=()=>{try{updateQuantityRule();q('[data-error]').textContent='';}catch(e){q('[data-error]').textContent=e.message;}};
    const id=key.slice(7);
    const existing=config.productOrdering?.drafts?.[id]||config.productOrdering?.published?.[id];
    if(existing){
      f('packageMode').value=existing.mode||'single';
      f('packageSlots').value=existing.slots||6;
      f('packageMinimum').value=existing.minimum||existing.slots||6;
      f('packageFull').checked=existing.full===true;
      f('packageRepeat').checked=existing.repeat!==false;
      f('packageMix').checked=existing.mix!==false;
      f('packageQuantity').checked=existing.quantity!==false;
      f('packageModifiers').checked=existing.modifiers!==false;
      f('packageChoices').value=(existing.choices||[]).map(c=>c.product).join('\n');
      f('packageLimits').value=(existing.choices||[]).map(c=>`${c.product} = ${c.limit} = ${c.extraCents||0}`).join('\n');
    }
    function savePackageOrdering(){
      const mode=f('packageMode').value;
      const slots=Number(f('packageSlots').value),minimum=Number(f('packageMinimum').value);
      const choiceLines=f('packageChoices').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
      const limits=new Map();
      for(const line of f('packageLimits').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)){
        const [product,limit,extra]=line.split('=').map(s=>s?.trim());
        if(product)limits.set(product,{limit:Number(limit),extraCents:Number(extra||0)});
      }
      if(mode==='single'){(config.productOrdering||={}).drafts||={};config.productOrdering.drafts[id]={mode,box:false,mix:false,quantity:true,modifiers:true,repeat:true,full:true,slots:1,minimum:1,positions:[{x:50,y:50}],choices:[]};changed();return;}
      if(!choiceLines.length||!Number.isSafeInteger(slots)||slots<1||slots>24||!Number.isSafeInteger(minimum)||minimum<1||minimum>slots)throw Error('Choose a valid package mode, spaces and minimum selections.');
      const choices=choiceLines.slice(0,100).map(product=>{
        const rule=limits.get(product)||{limit:Math.min(slots,1),extraCents:0};
        if(!Number.isSafeInteger(rule.limit)||rule.limit<1||rule.limit>slots||!Number.isSafeInteger(rule.extraCents)||rule.extraCents<0||rule.extraCents>1000000)throw Error('Check each eligible dessert limit and extra price.');
        return {product,limit:rule.limit,extraCents:rule.extraCents,quantity:mode==='assortment'||mode==='fixed'?rule.limit:0};
      });
      if(new Set(choices.map(c=>c.product)).size!==choices.length)throw Error('List each eligible dessert only once.');
      (config.productOrdering||={}).drafts||={};
      const positions=Array.from({length:slots},(_,i)=>({x:Math.round((i%6)*20),y:Math.round(Math.floor(i/6)*20)}));
      config.productOrdering.drafts[id]={mode,box:mode==='sizes'||mode==='fixed'||mode==='assortment',mix:f('packageMix').checked,quantity:f('packageQuantity').checked,modifiers:f('packageModifiers').checked,repeat:f('packageRepeat').checked,full:f('packageFull').checked,slots,minimum,artwork:'',positions,choices};
      changed();
    }
    for(const name of ['packageMode','packageSlots','packageMinimum','packageFull','packageRepeat','packageMix','packageQuantity','packageModifiers','packageChoices','packageLimits']){
      f(name).onchange=()=>{try{savePackageOrdering();q('[data-error]').textContent='';}catch(e){q('[data-error]').textContent=e.message;}};
    }
  }
  function attach(src){if(!src)throw Error('Image unavailable.');if(!images.includes(src)){if(images.length>=30)throw Error('Use up to 30 associated photographs.');images.push(src);}savePhotos();refreshPhotos();}
  const picker=q('[data-product-picker]');
  picker.innerHTML=`<div class="d-flex flex-wrap gap-2 mb-2"><input type="search" class="form-control" placeholder="Search photographs" aria-label="Search photographs"><select class="form-select" aria-label="Image folder"></select></div><div data-picker-results class="row g-2"></div><button type="button" class="btn btn-sm mt-2" data-more>Show more</button>`;
  const search=picker.querySelector('input'),folder=picker.querySelector('select');let limit=24;
  function drawPicker(){
    const rows=library.rows.filter(r=>r.available&&(r.stored||r.src));
    const folderOf=r=>folderName(r,library.tags.get(r.id)||{});
    const selected=folder.value;
    folder.replaceChildren(new Option('All folders',''),...[...new Set(rows.map(folderOf))].sort().map(n=>new Option(n,n)));
    folder.value=[...folder.options].some(o=>o.value===selected)?selected:'';
    const found=rows.filter(r=>(!folder.value||folderOf(r)===folder.value)&&[r.name,folderOf(r),library.tags.get(r.id)?.tags].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()));
    picker.querySelector('[data-picker-results]').innerHTML=found.slice(0,limit).map(r=>`<div class="col-6 col-md-4"><button type="button" class="btn w-100 d-block text-wrap" data-asset-id="${esc(r.id)}"><img loading="lazy" src="${esc(r.preview||r.src)}" alt="" style="width:100%;height:100px;object-fit:contain"><span class="d-block text-break">${esc(r.name)}</span></button></div>`).join('')||'<p class="text-secondary">No matching photographs.</p>';
    picker.querySelector('[data-more]').hidden=found.length<=limit;
  }
  search.oninput=folder.onchange=()=>{limit=24;drawPicker();};
  picker.querySelector('[data-more]').onclick=()=>{limit+=24;drawPicker();};
  picker.querySelector('[data-picker-results]').onclick=e=>{const button=e.target.closest('[data-asset-id]');if(!button)return;try{const row=library.byId.get(button.dataset.assetId);if(!row?.available)throw Error('Image unavailable.');attach(assetPath(row));toast('Photograph associated. Save your changes.');}catch(error){toast(error.message);}};
  drawPicker();
  const uploadHost=q('[data-product-upload]');
  artworkUpload(uploadHost,{library,folder:'Products',onUploaded:()=>{
    drawPicker();
  },onFile:row=>attach(assetPath(row))});
  q('[data-duplicate-connected]').onclick=()=>{try{if(confirm('Duplicate with photographs, modifiers and recipe mappings? Save the draft and review it before making it available. Stock and sales stay with the original.'))onDuplicate(duplicate());}catch(e){toast(e.message);}};
}

export async function connectedInventory(main,api) {
  main.innerHTML='<h1>Inventory</h1><div class="spinner-border" role="status"></div>';
  try{let [d,meta]=await Promise.all([api('recipes'),api('commerceMeta')]);if(!main.isConnected)return;let tab=localStorage.getItem('tpj.inventory.tab')||'all';if(!['all','ingredient','packaging','item','supply','history'].includes(tab))tab='all';const info=s=>meta.stock[s.id]||{supplier:'',kind:s.kind==='item'?'item':s.cost_class==='packaging'?'packaging':'ingredient',targetMilli:null,reorderMilli:null};const low=s=>s.quantity_milli>0&&Number.isFinite(info(s).reorderMilli)&&s.quantity_milli<=info(s).reorderMilli;const status=s=>s.quantity_milli===0?'Out of stock':low(s)?'Low stock':!Number.isFinite(info(s).reorderMilli)?'Threshold not set':'In stock';const color=s=>s.quantity_milli===0?'red':low(s)?'orange':!Number.isFinite(info(s).reorderMilli)?'secondary':'green';const qty=n=>Number.isFinite(n)?(n/1000).toLocaleString(undefined,{maximumFractionDigits:3}):'—';
    function movementSummary(){
      const plans=d.automatic||[],refunds=d.refunds||[],invoices=d.invoicePlans||[];
      return `<details class="card card-body mt-3"><summary class="fw-semibold">Material usage · ${esc(d.from)} – ${esc(d.through)}</summary>
      <p>Includes waste and paid production. Unknown costs are listed separately.</p>
      ${d.summary.length?table(['Material','Consumed','Known cost','Uncosted entries'],d.summary.map(r=>[esc(r.name),qty(r.used_milli)+' '+esc(r.unit),cash(r.known_cost_cents),r.missing_cost_entries])):'No material usage recorded.'}
      </details><details class="card card-body mt-3"><summary class="fw-semibold">Paid inventory and returns · ${refunds.filter(r=>!r.reviewed).length} returns pending review</summary>
      <p>Review cancellations and verified refunds. Restore only stock actually recovered.</p>
      ${refunds.map((r,i)=>`<div class="list-group-item d-flex flex-wrap gap-2 align-items-center"><span class="me-auto text-break">${esc(r.request_id)} · ${cash(r.refund_cents)}</span>${r.reviewed?'Reviewed':`<button class="btn btn-outline-primary" data-return="${i}">Review return</button>`}</div>`).join('')}
      ${plans.map((r,i)=>r.can_review&&ownerWrites?'<button class="btn btn-outline-primary mb-2" data-plan-review="'+i+'">Review stock for '+esc(r.request_id)+'</button>':'').join('')}
      ${plans.length||invoices.length?table(['Source','Reference','State','Details'],[...plans,...invoices].map(r=>[r.invoice_id?'Invoice':'Order',esc(r.invoice_id||r.request_id),esc(r.state),esc(r.reason||r.paid_date||'—')])):'No inventory plans in this period.'}
      ${d.automaticMore||d.invoicePlansMore||d.refundsMore?'<p>Only the first 500 records per register are shown.</p>':''}</details><details class="card card-body mt-3"><summary class="fw-semibold">Supplier purchase history · ${esc(d.from)} – ${esc(d.through)}</summary>
      ${d.supplierHistory?.length?table(['Date','Stock','Supplier','Purchase','Reference','Note'],d.supplierHistory.map(r=>[esc(r.work_date),esc(r.name),esc(r.supplier),cash(r.purchase_cents)+' / '+qty(r.purchase_milli)+' '+esc(r.unit),esc(r.reference||'—'),esc(r.note||'—')])):'No supplier purchase records in this period.'}</details>`;
    }
    function reviewPlan(r){
      const id=crypto.randomUUID();
      const modal=panel('Confirm paid order usage','<form data-plan-form><p>'+esc(r.request_id)+' · '+esc(r.reason)+'</p><p>Enter all quantities used for this paid order. This replaces the pending plan.</p>'+
        d.stock.map((s,i)=>input(s.name+' ('+s.unit+')','used'+i,0,'type="number" min="0" step="'+(s.unit==='Count'?1:0.001)+'"')).join('')+
        input('Reason','note','','required minlength="3" maxlength="500"')+'<output role="alert" class="text-danger d-block"></output><button class="btn btn-primary">Review deduction</button></form>',true);
      const f=document.querySelector('#drawer [data-plan-form]');
      f.onsubmit=async e=>{
        e.preventDefault();
        const v=new FormData(f),out=f.querySelector('output');
        const lines=d.stock.map((s,i)=>({id:s.id,quantityMilli:Math.round(Number(v.get('used'+i))*1000)})).filter(l=>l.quantityMilli);
        if(!lines.length){out.textContent='Enter at least one quantity.';return;}
        if(!confirm('Deduct all entered quantities from inventory for '+r.request_id+'?'))return;
        f.inert=true;
        try{
          const result=await api('recipes',{action:'paid-plan-review',id,offerId:r.offer_id,expectedUpdatedAt:r.updated_at,lines,note:v.get('note'),acknowledged:true});
          modal.hide();await connectedInventory(main,api);
          if(result.plan?.state!=='applied')toast(result.plan?.reason||'Review the pending inventory deduction.');
        }catch(err){out.textContent=err.message;}finally{f.inert=false;}
      };
    }
    function reviewReturn(r){
      const id=crypto.randomUUID();
      const modal=panel('Review returned stock',`<form data-return-review><p>${esc(r.request_id)} · ${r.refund_cents===0?'Cancelled order':cash(r.refund_cents)+' refunded'}. Leave quantities at zero for items that cannot be restocked.</p>
        ${r.lines.map((l,i)=>{const max=(l.deducted_milli-l.restored_milli)/1000;return input(l.name+' · '+max+' '+l.unit+' available to restore','restore'+i,0,'type="number" min="0" max="'+max+'" step=".001" required')}).join('')}
        ${input('Reason for decision','note','','required maxlength="500"')}
        <output role="alert" class="text-danger d-block"></output><button class="btn btn-primary">Confirm inventory decision</button></form>`,true);
      const f=document.querySelector('#drawer [data-return-review]');
      f.onsubmit=async e=>{e.preventDefault();const v=new FormData(f);
        const lines=r.lines.map((l,i)=>({id:l.id,quantityMilli:Math.round(Number(v.get('restore'+i))*1000)})).filter(l=>l.quantityMilli);
        if(!confirm(lines.length?'Restore these quantities once?':'Record this decision without restoring stock?'))return;
        f.inert=true;
        try{await api('recipes',{action:r.refund_cents===0?'cancel-review':'refund-review',offerId:r.offer_id,id,refundCents:r.refund_cents,note:v.get('note'),date:date(),lines});modal.hide();await connectedInventory(main,api);}
        catch(err){f.querySelector('output').textContent=err.message;}finally{f.inert=false;}
      };
    }
    function wasteSummary({movements,more}){
 const rows=movements.filter(m=>m.note?.startsWith('Waste: '));
 const known=rows.filter(m=>Number.isInteger(m.cost_cents));
 const totals=new Map();
 for(const m of rows)totals.set(m.unit,(totals.get(m.unit)||0)-m.delta_milli);
 return `<details class="card card-body mt-3"><summary class="fw-semibold">Waste · ${rows.length} entries ${more?'(latest 500 movements only)':''}</summary>
 <p class="mt-2">${[...totals].map(([u,q])=>qty(q)+' '+esc(u)).join(' · ')} ${known.length?'Known cost '+cash(known.reduce((n,m)=>n+m.cost_cents,0)):''} · ${rows.length-known.length} missing costs</p>
 ${rows.map(m=>`<div class="border-top py-2 text-break">${esc(m.work_date)} · ${esc(m.name)} · ${qty(-m.delta_milli)} ${esc(m.unit)} · ${cash(m.cost_cents)}<br>${esc(m.note.slice(7))}</div>`).join('')}</details>`;
}
    const draw=()=>{const zero=d.stock.filter(s=>s.quantity_milli===0).length;const known=d.stock.filter(s=>s.purchase_cents!==null&&s.purchase_milli>0);const value=known.reduce((n,s)=>n+Math.round(s.quantity_milli*s.purchase_cents/s.purchase_milli),0);main.innerHTML=`<div class="d-flex align-items-center flex-wrap gap-2"><h1 class="me-auto">Inventory</h1><button class="btn btn-primary" data-ingredient>Add stock</button><button class="btn btn-outline-secondary" data-track>Track finished product</button></div><div class="row row-cards mb-3">${[['Tracked records',d.stock.length],['Out of stock',zero],['Low stock',d.stock.filter(low).length],['Known stock value',cash(value)],['Unvalued records',d.stock.length-known.length]].map(([k,v])=>`<div class="col-6 col-lg-3"><div class="card card-body"><div class="subheader">${k}</div><div class="h1 mb-0">${v}</div></div></div>`).join('')}</div><p class="text-secondary small">Known costs only. Progress is calculated from your saved target quantities. Local records reset when the preview server closes.</p><div class="nav nav-tabs mb-2">${[['all','All stock'],['ingredient','Ingredients'],['packaging','Packaging'],['item','Finished products'],['supply','Supplies'],['history','Movement history']].map(([k,v])=>`<button class="nav-link ${tab===k?'active':''}" data-stock-tab="${k}">${v}</button>`).join('')}</div><input type="search" class="form-control mb-2" aria-label="Search inventory" placeholder="Search inventory"><div data-stock-results></div><div class="card card-body mt-3"><h2 class="card-title">Stock activity this month</h2>
    <div class="list-group list-group-flush">${d.movements.slice(0,5).map(m=>`<div class="list-group-item d-flex align-items-center gap-2 flex-wrap"><span class="status-dot bg-${m.note?.startsWith('Waste: ')?'red':m.delta_milli<0?'orange':'green'}"></span><div class="flex-fill text-break">${esc(m.name)} · ${esc(m.note||m.kind)}<small class="d-block text-secondary">${esc(m.work_date)}</small></div><strong>${qty(m.delta_milli)} ${esc(m.unit)}</strong></div>`).join('')||'No movements recorded this month.'}</div></div>
    ${movementSummary()}${wasteSummary(d)}<div class="card card-body mt-3"><h2 class="card-title">Upcoming restocking</h2><div class="list-group list-group-flush">${d.stock.filter(s=>s.quantity_milli===0||low(s)).map(s=>`<div class="list-group-item d-flex align-items-center gap-2"><span class="status status-${s.quantity_milli===0?'red':'orange'}"><span class="status-dot"></span>${s.quantity_milli===0?'Out of stock':'Reorder'}</span><span class="flex-fill">${esc(s.name)}</span>${info(s).targetMilli!==null?`<span>Need ${qty(Math.max(0,info(s).targetMilli-s.quantity_milli))} ${esc(s.unit)}</span>`:''}</div>`).join('')||'<p class="text-secondary">No items below their recorded thresholds.</p>'}</div></div><output data-error role="alert" class="text-danger"></output>`;
      const paint=()=>{const q=main.querySelector('input[type=search]').value.toLowerCase();const match=s=>[s.name,s.stock_id,info(s).category,info(s).supplier].join(' ').toLowerCase().includes(q);main.querySelector('[data-stock-results]').innerHTML=tab==='history'?(d.movements.filter(match).length?table(['Date','Stock','Movement','Change','After','Cost'],d.movements.filter(match).map(s=>[esc(s.work_date),esc(s.name),esc(s.note?.startsWith('Waste: ')?esc(s.note):s.kind),qty(s.delta_milli),qty(s.after_milli),cash(s.cost_cents)])):empty('No matching movements')):(d.stock.filter(s=>match(s)&&(tab==='all'||info(s).kind===tab)).length?table(['Stock','On hand','Target / progress','Status','Actions'],d.stock.filter(s=>match(s)&&(tab==='all'||info(s).kind===tab)).map(s=>[`${esc(s.name)}<small class="d-block text-secondary">${esc(info(s).category||'Uncategorized')}</small>`,qty(s.quantity_milli)+' '+esc(s.unit),info(s).targetMilli>0?`<div class="small">${qty(s.quantity_milli)} / ${qty(info(s).targetMilli)} · ${Math.round(s.quantity_milli/info(s).targetMilli*100)}%</div><div class="progress progress-sm"><div class="progress-bar bg-${color(s)}" style="width:${Math.min(100,Math.max(0,s.quantity_milli/info(s).targetMilli*100))}%"></div></div>`:'<span class="text-secondary">Not set</span>',`<span class="status status-${color(s)}"><span class="status-dot"></span>${status(s)}</span>`,`<div class="d-flex flex-wrap gap-1" style="max-width:16rem;white-space:normal"><button class="btn btn-ghost-primary btn-sm" data-stock-meta="${esc(s.id)}">Stock settings</button><button class="btn btn-ghost-secondary btn-sm" data-count="${esc(s.id)}">Adjust count</button>${s.kind==='ingredient'?`<button class="btn btn-ghost-secondary btn-sm" data-usage="${esc(s.id)}">Record usage</button><button class="btn btn-ghost-danger btn-sm" data-waste="${esc(s.id)}">Record waste</button><button class="btn btn-ghost-secondary btn-sm" data-ingredient="${esc(s.id)}">Edit</button>`:''}</div>`])):empty('No matching stock records'));if(!ownerWrites)main.querySelectorAll('[data-ingredient],[data-count],[data-waste],[data-stock-meta],[data-return],[data-track],[data-usage]').forEach(b=>b.disabled=true);};paint();main.querySelector('input[type=search]').oninput=paint;
      main.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.planReview!==undefined&&ownerWrites)return reviewPlan(d.automatic[Number(b.dataset.planReview)]);if(b.dataset.return!==undefined&&ownerWrites)return reviewReturn(d.refunds[Number(b.dataset.return)]);if(b.dataset.stockTab){tab=b.dataset.stockTab;localStorage.setItem('tpj.inventory.tab',tab);draw();return;}if(!ownerWrites)return;let payload,body,title;const s=d.stock.find(x=>x.id===(b.dataset.stockMeta??b.dataset.count??b.dataset.usage??b.dataset.waste??b.dataset.ingredient));if(b.dataset.stockMeta&&s){const v=info(s);main.innerHTML=`<div class="d-flex gap-2 align-items-center mb-3"><h1 class="me-auto">Edit inventory · ${esc(s.name)}</h1><button type="button" class="btn btn-outline-secondary" data-back-stock>Back to inventory</button></div><form id="stock-settings" class="card card-body">${flush([['General information',`<div class="h2">${qty(s.quantity_milli)} ${esc(s.unit)} on hand</div><span class="status status-${color(s)}">${status(s)}</span><p class="text-secondary mt-2">Stock status is calculated from actual counts and saved reorder levels.</p>`],['Classification',select('Stock type','kind',s.kind==='item'?[['item','Finished product']]:[['ingredient','Ingredient'],['packaging','Packaging'],['item','Finished product'],['supply','Supplies']],v.kind)+input('Inventory category','category',v.category||'','maxlength="100" list="stock-categories"')+`<datalist id="stock-categories">${[...new Set(['Dairy','Baking staples','Chocolate','Fruit','Boxes','Jars','Labels','Supplies',...Object.values(meta.stock).map(x=>x.category).filter(Boolean)])].map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`],['Supplier information',input('Supplier','supplier',v.supplier,'maxlength="200"')],['Purchase costs and measurements',`<p>${cash(s.purchase_cents)} per ${qty(s.purchase_milli)} ${esc(s.unit)}</p>${s.kind==='ingredient'?`<button type="button" class="btn btn-outline-secondary" data-ingredient="${esc(s.id)}">Edit purchase details</button>`:''}`],['Stock adjustments and usage',`<button type="button" class="btn btn-outline-primary" data-count="${esc(s.id)}">Adjust count</button> ${s.kind==='ingredient'?`<button type="button" class="btn btn-outline-secondary" data-usage="${esc(s.id)}">Record usage</button>`:''}`],['Waste tracking',`<button type="button" class="btn btn-outline-danger" data-waste="${esc(s.id)}">Record waste</button>`],['Movement history',d.movements.filter(m=>m.stock_id===s.id).map(m=>`<p>${esc(m.work_date)} · ${qty(m.delta_milli)} ${esc(s.unit)} · ${esc(m.note||m.kind)}</p>`).join('')||'No recorded movements'],['Target and reorder settings',input('Target quantity ('+s.unit+')','target',v.targetMilli==null?'':v.targetMilli/1000,'type="number" min="0" step="'+(s.unit==='Count'?1:.001)+'"')+input('Reorder at or below ('+s.unit+')','reorder',v.reorderMilli==null?'':v.reorderMilli/1000,'type="number" min="0" step="'+(s.unit==='Count'?1:.001)+'"')+'<p class="text-secondary">Low stock is calculated at or below the reorder point. Leave blank if no threshold has been established.</p>']])}<output data-error role="alert" class="text-danger"></output><button class="btn btn-primary mt-3">Save stock settings</button></form>`;      const f=$('#stock-settings');revealInvalid(f);const supplierSection=document.createElement('section');supplierSection.className='card card-body mt-3';supplierSection.innerHTML='<h3>Record supplier purchase</h3><form id="supplier-history">'+input('Supplier','supplier',v.supplier,'maxlength="200"')+input('Purchase quantity','purchase',s.purchase_milli/1000,'type="number" min=".001" step=".001" required')+input('Purchase cost ($)','cost',s.purchase_cents/100,'type="number" min="0" step=".01" required')+input('Purchase date','date',date(),'type="date" required max="'+date()+'"')+input('Supplier reference','reference','','maxlength="200"')+input('Notes','note','','maxlength="500"')+'<output role="alert" class="text-danger"></output><button class="btn btn-primary mt-2">Save purchase history</button></form>';main.append(supplierSection);const supplierForm=$('#supplier-history');supplierForm.onsubmit=async ev=>{ev.preventDefault();const vv=Object.fromEntries(new FormData(supplierForm));try{await api('recipes',{action:'supplier-history',id:s.id,movementId:crypto.randomUUID(),supplier:vv.supplier,purchaseMilli:Math.round(Number(vv.purchase)*1000),purchaseCents:Math.round(Number(vv.cost)*100),reference:vv.reference,note:vv.note,date:vv.date});[d,meta]=await Promise.all([api('recipes'),api('commerceMeta')]);draw();}catch(err){supplierForm.querySelector('output').textContent=err.message;}};main.querySelector('[data-back-stock]').onclick=()=>{if(confirm('Leave stock settings without saving any changes?'))draw();};f.onsubmit=async ev=>{ev.preventDefault();const v=Object.fromEntries(new FormData(f)),record={supplier:v.supplier,kind:v.kind,category:v.category,targetMilli:v.target===''?null:Math.round(Number(v.target)*1000),reorderMilli:v.reorder===''?null:Math.round(Number(v.reorder)*1000)};f.inert=true;try{meta=await api('commerceMeta',{version:meta.version,folders:meta.folders,stock:{...meta.stock,[s.id]:record}});draw();}catch(err){error(f,err);}finally{f.inert=false;}};return;}if(b.hasAttribute('data-track')){title='Track finished product';body=select('Catalog product','id',[['','Choose product'],...d.targets.filter(([id])=>!d.stock.some(s=>s.id===id))],'');payload=v=>({action:'track-item',id:v.id});}else if(b.hasAttribute('data-ingredient')){title=s?'Edit stock':'Add stock';body=(s?'':select('Stock type','stockType',[['ingredient','Ingredient'],['packaging','Packaging'],['item','Finished product'],['supply','Supplies']],'ingredient')+input('Inventory category','category','','maxlength="100"')+input('Supplier','supplier','','maxlength="200"')+input('Opening balance','initial',0,'type="number" min="0" step=".001"'))+input('Stock name','name',s?.name,'required maxlength="120"')+(s?`<p>Unit: ${esc(s.unit)}</p>`:select('Unit','unit',['Count','Oz','Pound'],'Count'))+input('Purchase quantity','purchase',s?s.purchase_milli/1000:'','type="number" required min=".001" step=".001"')+input('Purchase cost ($)','cost',s?.purchase_cents==null?'':s.purchase_cents/100,'type="number" min="0" step=".01"');const id=s?.id||crypto.randomUUID();payload=v=>({action:'ingredient',id,...(s?{}:{stockType:v.stockType,category:v.category,supplier:v.supplier,initialMilli:Math.round(Number(v.initial)*1000)}),version:s?.version||0,name:v.name,unit:s?.unit||v.unit,purchaseMilli:Math.round(Number(v.purchase)*1000),purchaseCents:v.cost===''?null:Math.round(Number(v.cost)*100)});}else if(s&&(b.dataset.count||b.dataset.usage||b.dataset.waste)){const waste=!!b.dataset.waste,usage=!!b.dataset.usage||waste;title=(waste?'Record waste · ':usage?'Record usage · ':'Adjust count · ')+s.name;body=input(usage?'Quantity used':'New count','quantity',usage?'':s.quantity_milli/1000,`type="number" required min="${usage?((s.kind==='item'||info(s).kind==='item')?1:.001):0}" step="${(s.kind==='item'||info(s).kind==='item')?1:.001}"`)+input('Date','date',date(),'type="date" required max="'+date()+'"')+input(waste?'Reason for waste':'Note','note','',waste?'required maxlength="493"':'maxlength="500"')+(usage&&!waste?input('Order reference','orderRef','','maxlength="100"'):'');const movementId=crypto.randomUUID();payload=v=>({action:waste?'waste':usage?'usage':'count',id:s.id,version:s.version,movementId,quantityMilli:Math.round(Number(v.quantity)*1000),date:v.date,note:v.note,orderRef:v.orderRef||''});}else return;
        main.innerHTML=`<div class="d-flex align-items-center gap-2 mb-3"><h1 class="me-auto">${esc(title)}</h1><button type="button" class="btn btn-outline-secondary" data-back-stock>Back to inventory</button></div><form id="stock-edit" class="card card-body">${flush([[title,body]])}<output data-error role="alert" class="text-danger"></output><button class="btn btn-primary mt-2">Save local record</button></form>`;const f=$('#stock-edit');revealInvalid(f);main.querySelector('[data-back-stock]').onclick=()=>{if(confirm('Leave inventory editor without saving?'))draw();};f.onsubmit=async ev=>{ev.preventDefault();f.inert=true;try{await api('recipes',payload(Object.fromEntries(new FormData(f))));[d,meta]=await Promise.all([api('recipes'),api('commerceMeta')]);if(main.isConnected)draw();}catch(err){error(f,err);}finally{f.inert=false;}};
      };
    };draw();
  }catch(e){if(main.isConnected)main.innerHTML=`<h1>Inventory</h1><div class="alert alert-danger">${esc(e.message)}</div>`;}
}

export async function seasonalOrders(main,api){
  main.innerHTML='<h1>Seasonal Orders</h1><p class="text-secondary">Orders placed through seasonal products and campaigns.</p><div data-seasonal-orders></div>';
  const host=main.querySelector('[data-seasonal-orders]');
  if(!api){host.innerHTML=empty('No connected seasonal orders. Sign in to view actual records.');return;}
  host.innerHTML='<div class="spinner-border" role="status" aria-label="Loading"></div>';
  try{const d=await api('seasonalOrders');if(!host.isConnected)return;const rows=d.orders||[];host.innerHTML=rows.length?table(['Order','Customer','Status','Payment'],rows.map(r=>[esc(r.reference||r.id),esc(r.customer?.name||r.customerName||'—'),esc(r.stage||r.status),esc(r.paymentStatus||'—')])):empty('No seasonal orders');if(d.nextOffset!==undefined&&d.nextOffset!==null)host.insertAdjacentHTML('beforeend','<p class="text-secondary small">Showing the first page. Use All orders for the full register.</p>');}catch(e){if(host.isConnected)host.innerHTML=`<div class="alert alert-danger">${esc(e.message)}</div>`;}
}
