import { catalogActions } from './record-products.js';
import { ownerWrites } from './record-api.js';
import { managedImages } from './media-management.js';
import { offerManagement } from './offer-management.js';
import { info, mediaTools, mediaCards } from './media-tools.js';
import { controls, stateOf } from './catalog-tools.js';
import { productTable, sortProducts, productPhotoPreview, cakeAdministration, modifierAdministration, connectedInventory, seasonalOrders, associatedProducts } from './commerce-admin.js';
import { $, link, action, icon, stats, table, tabs, empty, panel, toast, escape } from './ui.js';

export const products=[];
export const media=[];
function lightbox(index, media, library) {
  const box = panel('Image preview', '<div id="photo"></div>');
  function show(i) {
    const path = media[i],
      title = escape(library?.byPath.has(path) ? info(path).name : path.split('/').pop());
    if ($('#image-carousel')) tabler.Carousel.getInstance($('#image-carousel'))?.dispose();
    const windowIds = Array.from(
      new Set([i, (i + 1) % media.length, (i + media.length - 1) % media.length]),
    );
    $('#photo').innerHTML = `<div class="carousel" id="image-carousel">
      <div class="carousel-inner">${windowIds.map((idx, n) => `<div class="carousel-item ${n ? '' : 'active'}"><img class="w-100 rounded" style="max-height:45vh;object-fit:contain" alt="${n ? '' : title}" src="${escape(media[idx])}"></div>`).join('')}</div>
      ${windowIds.length < 2 || !library?.byPath.has(path) ? '' : `<div class="carousel-indicators">${windowIds.map((idx, n) => `<button type="button" aria-label="Slide ${idx + 1}" class="${n ? '' : 'active'}" data-bs-slide-to="${n}" data-bs-target="#image-carousel"></button>`).join('')}</div>`}
    </div>
   <div class="d-flex align-items-center my-2 gap-2"><button class="btn" id="prev">Previous</button>${i + 1} / ${media.length}<button class="btn ms-auto" id="next">Next</button></div>
   <details open><summary>Image information</summary><p class="text-break">${title}</p><span id="pixels"></span> · ${path.startsWith('blob:') ? 'Local preview only' : library?.byPath.get(path)?.stored ? 'Stored media' : 'Original · read only'}</details>
   <details id="crop" class="mt-2"><summary>Crop image</summary>
    <p class="text-secondary small">The original is preserved. ${library?'Save a separate image in the local library.':'Download the cropped file; this does not change your catalog.'}</p>
    <label class="form-label">Aspect ratio<select class="form-select"><option value="1">Square</option><option value="1.3333333333">Landscape</option><option value="0.75">Portrait</option></select></label>
    ${['Zoom', 'Horizontal', 'Vertical'].map((label, n) => `<label class="form-label">${label}<input type="range" class="form-range" min="${n ? 0 : 100}" max="${n ? 100 : 300}" value="${n ? 50 : 100}"></label>`).join('')}
    <canvas class="w-100"></canvas><button id="copy" class="btn btn-primary" disabled>Download cropped image</button>
   </details>`;
    const strip = document.createElement('div');
    strip.className = 'd-flex overflow-x-auto gap-1 mb-2';
    strip.innerHTML = media
      .map(
        (url, n) =>
          `<button class="btn btn-sm p-1 ${n === i ? 'btn-primary' : ''}" aria-label="Image ${n + 1}" data-slide="${n}"><img src="${escape(url)}" width="36" alt=""></button>`,
      )
      .join('');
    strip.onclick = (e) => {
      const b = e.target.closest('[data-slide]');
      if (b) {
        show(Number(b.dataset.slide));
        $('#photo [data-slide="' + b.dataset.slide + '"]').focus();
      }
    };
    const el = $('#image-carousel');
    const carousel = new tabler.Carousel(el, { interval: false, ride: false });
    el.addEventListener('slid.bs.carousel', (event) => {
      const next = windowIds[event.to];
      queueMicrotask(() => {
        if (el.isConnected) {
          const focus = next === (i + 1) % media.length ? '#next' : '#prev';
          carousel.dispose();
          show(next);
          $(focus).focus();
        }
      });
    });
    const img = $('#photo img');
    $('#image-carousel').after(strip);
    const pixels = $('#pixels');
    const crop = $('#crop'),
      canvas = $('canvas', crop),
      copy = $('#copy', crop);
    function preview() {
      if (!crop.open || !img.naturalWidth) return;
      const [zoom, x, y] = Array.from(crop.querySelectorAll('input'), (field) =>
        Number(field.value),
      );
      const rect = TPJCatalogMedia.cropRect(
        img.naturalWidth,
        img.naturalHeight,
        Number($('select', crop).value),
        zoom / 100,
        x,
        y,
      );
      const scale = Math.min(1, 1200 / Math.max(rect.w, rect.h));
      canvas.width = Math.max(1, Math.round(rect.w * scale));
      canvas.height = Math.max(1, Math.round(rect.h * scale));
      canvas
        .getContext('2d')
        .drawImage(img, rect.x, rect.y, rect.w, rect.h, 0, 0, canvas.width, canvas.height);
      copy.disabled = false;
    }
    const row = library?.byPath.get(path);
    let ready = !row?.stored;
    if (library) {
      crop.hidden = !library.writable || !row?.src;
      copy.textContent = 'Save derivative';
    }
    if (row?.stored && library.original) {
      pixels.textContent = 'Opening original…';
      library
        .original(row.id)
        .then((src) => {
          if (!img.isConnected) return;
          img.src = src;
          ready = true;
        })
        .catch((err) => {
          pixels.textContent = err.message;
        });
    }
    img.onerror = () => {
      crop.hidden = true;
      pixels.textContent = 'Image unavailable';
    };
    img.onload = () => {
      if (!ready) return;
      if (library && row?.stored) crop.hidden = !library.writable;
      pixels.textContent = img.naturalWidth + ' × ' + img.naturalHeight;
      preview();
    };
    if (img.complete && img.naturalWidth) img.onload();
    crop.ontoggle = crop.oninput = preview;
    copy.onclick = () => {
      copy.disabled = true;
      canvas.toBlob(async (blob) => {
        if (!copy.isConnected || !ready) return;
        copy.disabled = false;
        if (!blob) return toast('Could not create preview');
        if (library) {
          const [zoom, x, y] = Array.from(crop.querySelectorAll('input'), (field) =>
            Number(field.value),
          );
          copy.disabled = true;
          try {
            await library.upload(
              new File([blob], 'Crop.png', { type: 'image/png' }),
              library.byPath.get(path).id,
              { ratio: Number($('select', crop).value), zoom: zoom / 100, x, y },
            );
            box.hide();
            window.dispatchEvent(new Event('hashchange'));
          } catch (error) {
            copy.disabled = false;
            pixels.textContent = error.message;
          }
          return;
        }
        const url=URL.createObjectURL(blob);
        const download=document.createElement('a');download.href=url;download.download='tpj-cropped-image.png';download.click();
        setTimeout(()=>URL.revokeObjectURL(url),1000);
        toast('Cropped image downloaded. Original unchanged.');
      }, 'image/png');
    };
    $('#prev').onclick = () => {
      carousel.prev();
      $('#prev').focus();
    };
    $('#next').onclick = () => {
      carousel.next();
      $('#next').focus();
    };
  }
  show(index);
  return box;
}
function browse(
  main,
  data,
  paint,
  filter = () => true,
  views = false,
  refine = (rows) => rows,
  library,
) {
  const photos = library
    ? Array.from(new Set([...library.byPath.keys(), ...data.flatMap((p) => p.photos || [])]))
    : media;
  const root = $('#register');
  const key = 'tpj.next.view.' + location.hash;
  let mode = localStorage.getItem(key) || 'grid',
    selected = 0;
  const sortKey=key+'.column-sort';
  let sort={key:'',dir:1};
  try{const stored=JSON.parse(localStorage.getItem(sortKey));if(stored&&['name','category','price','status'].includes(stored.key)&&[1,-1].includes(stored.dir))sort=stored;}catch{}
  root.innerHTML = `<div class="d-flex gap-1 mb-3"><input class="form-control" type="search" placeholder="Search…" aria-label="Search this collection">
 ${views ? action('layout-grid', 'Gallery', 'data-view="grid"') + action('table', 'Table', 'data-view="table"') : ''}</div><div id="results"></div>`;
  function draw() {
    const query = $('input[type=search]', root).value.toLowerCase();
    const rows = refine(
      data.filter(
        (row) =>
          filter(row, selected) &&
          String(
            data === media || (library && typeof row === 'string')
              ? Object.values(info(row)).join(' ')
              : row.name || row,
          )
            .toLowerCase()
            .includes(query),
      ),
    );
    $('#results').innerHTML = rows.length
      ? paint(mode==='table'?sortProducts(rows,sort):rows, mode, sort)
      : empty(data.length ? 'No matching records' : 'No records in this collection');
    root
      .querySelectorAll('[data-view]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === mode));
  }
  $('input', root).oninput = draw;
  main.onclick = (e) => {
    const g=e.target.closest('[data-product-gallery]');
    if(g){const p=data[Number(g.dataset.productGallery)];if(p?.photos?.length)productPhotoPreview(p,Number(e.target.closest('[data-photo-index]')?.dataset.photoIndex||0),library);return;}
    const b = e.target.closest('button');
    if (!b) return;
    if(b.dataset.productSort){const key=b.dataset.productSort;sort={key,dir:sort.key===key?-sort.dir:1};localStorage.setItem(sortKey,JSON.stringify(sort));draw();return;}
    if (b.dataset.view) {
      mode = b.dataset.view;
      localStorage.setItem(key, mode);
      draw();
    }
    if (b.dataset.art && photos.includes(b.dataset.art))
      lightbox(photos.indexOf(b.dataset.art), photos, library);
    else if (b.dataset.photo && Number(b.dataset.photo) >= 0)
      lightbox(Number(b.dataset.photo), photos, library);
    if (b.dataset.filter) {
      selected = Number(b.dataset.filter);
      main.querySelectorAll('[data-filter]').forEach((t) => {
        t.classList.toggle('active', t === b);
        t.setAttribute('aria-pressed', t === b);
      });
      draw();
    }
  };
  draw();
}
function promotionDetails(product) {
  return (product.promotions || []).map(promo => `
    <div class="border-top mt-2 pt-2">
      <div class="d-flex align-items-center gap-2 flex-wrap">
        <span class="badge ${promo.status === 'Scheduled'
          ? 'bg-yellow-lt'
          : 'bg-green-lt'}">
          ${escape(promo.status)}
        </span>
        <strong>${escape(promo.name)}</strong>
      </div>
      <div class="small mt-1">
        Pack of ${escape(String(promo.packSize))}
        &middot;
        Sale price $${promo.price.toFixed(2)}
      </div>
      <div class="small text-secondary">
        ${escape(new Date(promo.startsAt).toLocaleString())}
        &ndash;
        ${escape(new Date(promo.endsAt).toLocaleString())}
      </div>
    </div>
  `).join('');
}

function gallery(rows, mode, collection = products, library, sort={key:'',dir:1}) {
  const edit = (p) =>
    `<div class="btn-list"><button data-edit-item="${collection.indexOf(p)}" class="btn btn-ghost-primary btn-sm">Product details</button>${p.key||p.kind ? '' : link(p.route || 'design-' + collection.indexOf(p), 'Studio', 'btn btn-sm btn-outline-primary')}</div>`;
  if (mode === 'table') return productTable(
    rows,
    collection,
    p => edit(p) + promotionDetails(p),
    sort
  );
  return `<div class="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-3">${rows
    .map(
      (p) => `<div class="col"><article class="card overflow-hidden">
 <div class="img-labeled"><div class="hover-gallery ${p.photos.length>1?'hover-gallery-indicators':''} card-img-top tpj-product-gallery" data-product-gallery="${collection.indexOf(p)}">${!p.photos.length ? '<div class="empty py-4">' + icon('photo') + '<small>Artwork unassigned</small></div>' : ''}${p.photos.map((path, i) => `<div class="hover-gallery-item" data-photo-index="${i}"><img alt="${escape(p.name)} · photo ${i + 1}" src="${escape(path)}"></div>`).join('')}</div>
 <span class="img-label img-label-top-end">${icon(p.seasonal || p.sale ? 'star' : 'photo')} ${p.seasonal ? 'Seasonal' : p.sale?'Sale':p.photos.length + ' photos'}</span></div>${p.photos.length?`<button type="button" class="btn btn-ghost-secondary btn-sm w-100" data-product-gallery="${collection.indexOf(p)}">View product photographs</button>`:''}
 <div class="card-body"><small class="text-secondary">${escape(p.category)}</small><h2 class="card-title mb-1">${escape(p.name)}</h2><span class="status status-${stateOf(p) === 'Available' ? 'green' : 'orange'}">${stateOf(p)}</span><div class="small mt-1">${escape(p.sizes || 'Single, Half dozen')} · ${p.photos.length} photos</div><small>${escape(p.schedule || '')}</small>${promotionDetails(p)}</div>
 <div class="card-footer d-flex justify-content-between">${edit(p)} <strong>${Number.isFinite(p.price) ? '$' + p.price.toFixed(2) : 'Unavailable'}</strong></div></article></div>`,
    )
    .join('')}</div>`;
}
export function commerce(main, id, session) {
  const library = session?.media,
    model = session?.catalog;
  const collection = model ? model.crossChannelRows() : products;
  function edit(p) {
    if(p.kind==='builder'){location.hash='cake';return;}
    if(p.kind==='sale'||p.kind==='campaign')return offerManagement(main,session.api,p.kind==='campaign',()=>window.dispatchEvent(new Event('hashchange')),p.offerId);
    const reopen = () => window.dispatchEvent(new Event('hashchange'));
    if (p.key) {
      const modal = panel('Variant price', '<div id="catalog-form"></div>', true);
      model.field($('#catalog-form'), p.key, true);
      catalogActions($('#drawer .offcanvas-body'), model, () => {
        modal.hide();
        reopen();
      });
      return;
    }
    // Product fields use a dedicated workspace, not a dismissible drawer.
    main.innerHTML = `<div class="d-flex align-items-center flex-wrap gap-2 mb-3"><h1 class="me-auto mb-0">Product details</h1><button type="button" class="btn btn-outline-secondary" data-back-to-products>Back to products</button></div><div class="card card-body"><div id="catalog-form"></div></div>`;
    const form = $('#catalog-form', main);
    main.querySelector('[data-back-to-products]').onclick = reopen;
    model.choose(p.id);
    model.manageProduct(form);
    catalogActions(form.parentElement, model, reopen);
    scrollTo(0, 0);
    form.querySelector('input')?.focus({preventScroll:true});
  }
  if(id==='cake')return cakeAdministration(main,session.api);
  if(id==='modifiers')return modifierAdministration(main,session.api);
  if(id==='inventory')return connectedInventory(main,session.api);
  if(id==='seasonal-orders')return seasonalOrders(main,session.api);
  if(model && id==='new-product'){
    main.innerHTML=link('items','← Products','btn btn-sm mb-2')+'<h1>Create Product</h1><div class="card card-body"><div id="catalog-form"></div></div>';
    model.choose(model.create());model.manageProduct($('#catalog-form'));
    catalogActions($('#catalog-form').parentElement,model,()=>{location.hash='items';});return true;
  }
  if (session && ['images', 'media-review'].includes(id)) {
    if(id==='images')managedImages(main,library,media,session.api);else images(main, library);
    return true;
  }
  if (session && ['categories', 'modifiers', 'stock-review'].includes(id)) {
    const category = id === 'categories',
      stock = id === 'stock-review';
    main.innerHTML = `<div class="d-flex gap-2 align-items-center mb-3"><h1 class="me-auto">${category ? 'Categories' : stock ? 'Inventory' : 'Modifiers'}</h1>${category&&ownerWrites?'<button class="btn btn-primary" id="new-category">Create category</button>':''}</div><div id="register"></div>`;
    if(category && ownerWrites)$('#new-category').onclick=()=>{
      const modal=panel('Create category',`<form id="category-new"><label class="form-label">Category name<input name="name" class="form-control" maxlength="100" required></label><label class="form-label">Category type<select name="kind" class="form-select"><option value="main">Main category</option><option value="sub">Subcategory</option></select></label><label class="form-label" data-parent hidden>Parent category<select name="parent" class="form-select"><option value="">Choose parent</option>${model.categories().map(([k,v])=>`<option value="${escape(k)}">${escape(v)}</option>`).join('')}</select></label><output role="alert" class="text-danger"></output><button class="btn btn-primary">Save category</button></form>`,true);
      const form=$('#category-new');form.elements.kind.onchange=()=>{const sub=form.elements.kind.value==='sub';form.querySelector('[data-parent]').hidden=!sub;form.elements.parent.required=sub;};form.onsubmit=async e=>{e.preventDefault();if(!form.reportValidity())return;form.inert=true;try{const id=model.createCategory(form.elements.name.value);if(form.elements.kind.value==='sub')model.setCategoryParent(id,form.elements.parent.value);await model.save();modal.hide();window.dispatchEvent(new Event('hashchange'));}catch(err){form.querySelector('output').textContent=err.message;}finally{form.inert=false;}};
    };
    const render = (rows) => {
      if (!main.isConnected) return;
      browse(main, rows, (rows) =>
        table(
          [
            category ? 'Category' : stock ? 'Stock' : 'Modifier',
            ...(category?['Category type / parent','Associated products']:[]),
            category ? 'Action' : stock ? 'Unit' : 'Assignments',
          ],
          rows.map((r) => [
            escape(r.name),
            ...(category?[model.categoryArchived(r.id)?'Archived':model.categoryHidden(r.id)?'Hidden':model.categoryParent(r.id)?'Subcategory · '+escape(new Map(model.categories()).get(model.categoryParent(r.id))||'Parent unavailable'):'Main category',associatedProducts(collection.filter(p=>p.categoryId===r.id&&p.status!=='Archived'))]:[]),
            category
              ? `<button data-cat="${escape(r.id)}" class="btn btn-ghost-primary btn-sm">Edit category</button>`
              : escape(stock ? r.unit : (r.items?.length ?? 'Unavailable')),
          ]),
        ),
      );
      if (category)
        main.addEventListener('click', (ev) => {
          const btn = ev.target.closest('[data-cat]');
          if (!btn) return;
          const modal = panel('Category', '<div id="cat-field"></div>', true);
          const form = $('#cat-field');
          model.manageCategory(form, btn.dataset.cat);
          catalogActions(form, model, () => {
            modal.hide();
            window.dispatchEvent(new Event('hashchange'));
          });
        });
    };
    if (category) render(model.categories().map(([id, name]) => ({ id, name })));
    else
      session
        .api(stock ? 'stock' : 'modifiers')
        .then((d) => render(stock ? d.stock : d.groups))
        .catch(() => {
          if (main.isConnected) $('#register').textContent = 'Unavailable for this connection.';
        });
    return true;
  }
  if (['items','menu','seasonal'].includes(id)) {
    main.innerHTML = `<div class="d-flex justify-content-between mb-3"><h1>Products</h1>${model && !ownerWrites ? '' : link('new-product', '+ Add product', 'btn btn-primary')}</div>
   <div class="nav nav-tabs mb-2" aria-label="Catalog workspaces">${[['items','Item Library'],['images','Image Library'],['modifiers','Modifiers'],['categories','Categories'],['discounts','Discounts']].map(([key,label])=>link(key,label,'nav-link '+(key==='items'?'active':''))).join('')}</div><div class="nav nav-tabs mb-3">${[
     ['items', 'All products'],
     ['menu', 'Sale Items'],
     ['seasonal', 'Seasonal'],
   ]
     .map(([key, label]) => link(key, label, 'nav-link ' + (key === id ? 'active' : '')))
     .join('')}</div>
   ${!model ? '<p class="text-secondary small">Catalog unavailable.</p>' : ''}<div id="register"></div>`;
    if (model && id === 'menu' && model.salesError) {
      const warning = document.createElement('div');
      warning.className = 'alert alert-warning';
      warning.textContent =
        'Sale records could not be loaded. ' + model.salesError;
      $('#register').before(warning);
    }

    if(model&&ownerWrites&&['menu','seasonal'].includes(id)){
      const button=document.createElement('button');button.className='btn btn-outline-primary mb-3';button.textContent=id==='seasonal'?'Manage seasonal campaigns':'Manage sale offers';$('#register').before(button);button.onclick=()=>offerManagement(main,session.api,id==='seasonal',()=>window.dispatchEvent(new Event('hashchange')));
    }
    if (model && id === 'items') {
      const details = document.createElement('details');
      details.className = 'card card-body mb-3';
      details.innerHTML = '<summary>Shared pack prices</summary><div data-prices>Loading…</div>';
      $('#register').before(details);
      const prices = details.querySelector('[data-prices]');
      model
        .priceList()
        .then(({ available, entries }) => {
          prices.innerHTML =
            (available ? '' : '<p>Variant labels unavailable. Showing catalog keys.</p>') +
            (entries.length
              ? table(
                  ['Variant', 'Base price', 'Action'],
                  entries.map(({ key, label, cents }, i) => [
                    escape(label),
                    '$' + (cents / 100).toFixed(2),
                    ownerWrites
                      ? `<button class="btn btn-sm" data-edit-price="${i}">Edit shared price</button>`
                      : 'Read only',
                  ]),
                )
              : empty('No shared prices'));
          prices.onclick = (event) => {
            const button = event.target.closest('[data-edit-price]');
            if (button) edit(entries[button.dataset.editPrice]);
          };
        })
        .catch((err) => {
          prices.textContent = err.message;
        });
    }
    browse(
      main,
      collection,
      (rows, mode, sort) => gallery(rows, mode, collection, library, sort),
      (p) => (id === 'seasonal' ? p.seasonal===true : id === 'menu' ? p.sale===true : true),
      true,
      controls(main, id, collection, media, model ? edit : null),
      library,
    );
  } else return false;
  return true;
}
