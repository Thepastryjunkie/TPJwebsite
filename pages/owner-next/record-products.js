import {families,fontSearch} from './typefaces.js';
import { estimate } from './costing.js';
import { ownerWrites, download } from './record-api.js';
import { escape } from './ui.js';
import { assetPicker } from './record-assets.js';
import { art } from './catalog-art.js';
import { connectedProductEditor } from './commerce-admin.js';
const itemScope = (id) => 'item:' + (/^(product|treat):/.test(id) ? id : 'custom:' + id);

import { productDesign } from './product-design.js';
const fonts = {
  ...Object.fromEntries(families.map(f=>[f,f])),
  sans: 'Arial',
  serif: 'Georgia',
  poppins: 'Poppins',
  lilita: 'Lilita One',
  chewy: 'Chewy',
  caveat: 'Caveat',
};

export function titleStyle(store, product, id, view = 'card', element = 'title') {
  const merged = {};
  // Preserve the existing storefront precedence in js/shop/cards.js resolved().
  for (const scope of [
    'menu',
    'category:' + product.category,
    'collection:' + (product.channel || 'menu'),
    itemScope(id),
  ]) {
    const source = store?.drafts?.[scope] ?? store?.published?.[scope];
    Object.assign(merged, source?.[view]?.[element]);
  }
  return merged;
}

export async function catalog(session) {
  const { api } = session;
    const base = await api('ownerCatalog');

  let savedSales = [],savedCampaigns=[],builderRecords=null;
  let salesError = '';

  try {
    const saleData = await api('sales');

    if (!Array.isArray(saleData.sales)) {
      throw Error('Sale records unavailable.');
    }

    savedSales = saleData.sales;
    const [campaignData,builderData]=await Promise.all([api('campaigns'),api('builderAdmin')]);savedCampaigns=campaignData.campaigns||[];builderRecords=builderData;
  } catch (error) {
    if (/Access denied/.test(error.message)) throw error;
    salesError = error.message;
  }
  let { config, version } = base, pendingCopy;
  if (!Number.isSafeInteger(version) || !config?.prices) throw Error('Catalog unavailable.');
  let scope = 'menu',
    view = 'card',
    element = 'title',
    selected;
  const categories = () => {
    const entries=Object.entries(config.names).filter(([k])=>k.startsWith('category:')).map(([k,v])=>[k.slice(9),v]).concat(Object.entries(config.menuSections||{}));
    const rank=new Map((config.categoryOrder||[]).map((key,i)=>[key,i]));
    return entries.sort((a,b)=>(rank.get(a[0])??Infinity)-(rank.get(b[0])??Infinity));
  };
  const custom = () =>
    Object.entries(config.customProducts || {}).filter(
      ([id]) => !(config.deletedItems || []).includes('custom:' + id),
    );
  const variants = () => Object.entries(config.prices);
const past=[],future=[];
let refreshDesign;
const snapshot=()=>({view,scope,element,draft:structuredClone(config.productStudio?.drafts?.[scope])});
function historyStep(redo){
const from=redo?future:past,to=redo?past:future;
if(!from.length){session.report('No more appearance changes');return}
const entry=from.pop();
scope=entry.scope;view=entry.view;element=entry.element;
to.push(snapshot());
const store=config.productStudio||={published:{},drafts:{}};
store.drafts||={};
if(entry.draft===undefined)delete store.drafts[scope];else store.drafts[scope]=entry.draft;
changed();refreshDesign?.();
}
  const changed = () => {
    session.dirty = true;
    session.report('Unsaved catalog changes · Version ' + version);
  };
  function preview(p) {
    const src = p.image?.replace(/^(?:\.\.\/)?images\//,'/images/');
    if (/^\/images\/[\w %./-]+$/i.test(src) && !/\.\.|%2e|%2f|%5c/i.test(src)) return src;
    if (src?.startsWith('/media/')) return session.media.byId.get(src.slice(7))?.preview;
  }
  function builtins() {
    return (base.targets || [])
      .filter(([id]) => /^(product|treat):/.test(id) && !config.deletedItems?.includes(id))
      .map(([id, label]) => {
        const [type, group, variant] = id.split(':');
        const details = config.productPresentation?.[id] || {};
        const treat = type === 'treat';
        const family =
          group === 'cakes' &&
          (variant === 'half' || Object.hasOwn(config.extraHalves || {}, variant))
            ? 'half'
            : group;
        const packs = variants()
          .filter(([k]) => (treat ? k === id : k.startsWith(family + ':')))
          .map(([k, v]) => [k, details.packPrices?.[k.split(':')[1]] ?? v]);
        const values = packs.map(([, v]) => v);
        return {
          id,
          name: details.name || config.names[id] || label,
          category: details.category || (treat ? 'chocolate' : group),
          description: details.description,
          nutrition:details.nutrition,
          image: details.image || art[id]?.[0],
          packs,
          price: values.length ? Math.min(...values) : config.extraTreats?.[group]?.price,
        };
      });
  }
  function associatedPhotoPaths(key, primary) {
    return Array.isArray(config.productPhotos?.[key]) ? config.productPhotos[key] : [...new Set([primary,...(art[key]||[])].filter(Boolean))];
  }
  function displayPhotos(key,primary) {
    return associatedPhotoPaths(key,primary).map(image=>{
      const row=image?.startsWith('/media/')&&session.media.byId.get(image.slice(7));
      return row?.stored&&row.available?row.path:preview({image});
    }).filter(Boolean);
  }
  function productStatus(key,p) {
    if(config.productStates?.[key]==='Archived')return 'Archived';
    if(config.removed?.includes(key))return config.productStates?.[key]==='Archived'?'Archived':'Hidden';
    if(config.productStates?.[key]==='Draft')return 'Draft';
    if(config.disabled?.includes(key))return config.productStates?.[key]==='Unavailable'?'Unavailable':'Sold out';
    if(p.visible===false)return 'Draft';
    if(config.removed?.includes('category:'+p.category)||config.disabled?.includes('category:'+p.category))return 'Category unavailable';
    const rule=p.preorder||config.productRules?.[key]?.preorder;
    const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    return rule&&today<rule.start?'Scheduled':rule&&today>rule.end?'Ended':'Available';
  }
    function productPromotions(key, packs) {
    const now = Date.now();

    return savedSales
      .filter(sale => {
        if (sale.archived_at || sale.closed_at) return false;

        const start = Date.parse(sale.starts_at);
        const end = Date.parse(sale.ends_at);

        if (!Number.isFinite(start) ||
            !Number.isFinite(end) ||
            end <= now) return false;

        if (key.startsWith('custom:')) {
          return sale.category === key &&
            Number(sale.pack_size) === 1;
        }

        return packs.some(([packKey]) =>
          packKey === sale.category + ':' + sale.pack_size
        );
      })
      .map(sale => ({
        id: sale.id,
        name: sale.offer_name || 'Sale offer',
        packSize: sale.pack_size,
        price: sale.price_cents / 100,
        startsAt: sale.starts_at,
        endsAt: sale.ends_at,
        status: Date.parse(sale.starts_at) > now
          ? 'Scheduled'
          : 'Active'
      }))
      .sort((a, b) =>
        Date.parse(a.startsAt) - Date.parse(b.startsAt)
      );
  }

  function rows() {
    const names = new Map(categories());
    return custom()
      .map(([id, p]) => ({
        id,
        route: 'design-custom-' + id,
        name: p.name || 'New product',
        price: p.price / 100,
        categoryId:p.category,
        category: names.get(p.category) || 'Unassigned',
        seasonal: p.channel === 'seasonal',
        sale: p.channel==='sale'||productPromotions('custom:' + id, []).length > 0,
        promotions: productPromotions('custom:' + id, []),
        status: productStatus('custom:'+id,p),
        schedule:p.preorder?p.preorder.start+' – '+p.preorder.end:'',
        sizes: p.variantFamily?.name || p.sku || 'Custom product',
        photos: displayPhotos('custom:'+id,p.image),
      }))
      .concat(
        builtins().map((p) => ({
          id: p.id,
          route: 'design-custom-' + p.id,
          name: p.name,
          categoryId:p.category,
          category: names.get(p.category) || p.category,
          price: p.price / 100,
          sizes: p.packs
            .map(([k, v]) => k.split(':')[1] + ' · $' + (v / 100).toFixed(2))
            .join(' / '),
          photos: displayPhotos(p.id,p.image),
          status: productStatus(p.id,p),
          sale: productPromotions(p.id, p.packs).length > 0,
          promotions: productPromotions(p.id, p.packs),
        })),
      );
  }
  function crossChannelRows(){
    const names=new Map(categories()),all=rows(),offerStatus=r=>r.archived_at?'Archived':r.state==='draft'?'Draft':r.closed_at||r.state==='closed'?'Closed':Date.parse(r.ends_at)<=Date.now()?'Ended':Date.parse(r.starts_at)>Date.now()?'Scheduled':'Available';
    const offerPhotos=(id,image)=>image?displayPhotos(id,image):[];
    const individual=savedSales.filter(r=>!r.campaign_id).map(r=>({id:'sale:'+r.id,kind:'sale',offerId:r.id,name:r.offer_name||r.category+' · '+r.pack_size,categoryId:r.display_category||r.category,category:names.get(r.display_category||r.category)||'Unassigned',price:r.price_cents/100,photos:offerPhotos('sale:'+r.id,r.image),sizes:'Promotion · '+r.pack_size+' units',sale:true,status:offerStatus(r),schedule:r.starts_at+' – '+r.ends_at}));
    const seasonal=savedCampaigns.map(r=>({id:'campaign:'+r.id,kind:'campaign',offerId:r.id,name:r.name,categoryId:r.display_category||'',category:names.get(r.display_category)||'Unassigned',price:r.rule?.mode==='price'?r.rule.amount/100:null,photos:offerPhotos('campaign:'+r.id,r.image),sizes:'Campaign · '+(r.rule?.mode||'regular')+' pricing',seasonal:true,status:offerStatus(r),schedule:r.starts_at+' – '+r.ends_at}));
    const builder=(builderRecords?.products||[]).filter(p=>p.catalogState!=='deleted').map(p=>({id:'builder:'+p.id,kind:'builder',name:p.name,categoryId:p.classification||'builder-'+p.shape,category:'Builder · '+(new Map(builderRecords.categories).get(p.classification)||p.shape),price:p.standardCents/100,photos:offerPhotos('builder:'+p.id,p.image),sizes:p.tallAvailable?'Standard / Tall':'Standard',status:p.catalogState==='archived'?'Archived':p.enabled?'Available':'Sold out'}));
    return [...all,...individual,...seasonal,...builder];
  }
  function createCategory(name){name=String(name||'').trim();if(!name||name.length>100||categories().some(([,label])=>label.toLowerCase()===name.toLowerCase()))throw Error('Enter a unique category name.');const id='section-'+crypto.randomUUID().replaceAll('-','');(config.menuSections||={})[id]=name;changed();return id;}
  function categoryParent(id){return config.categoryParents?.[id]||'';}
  function setCategoryParent(id,parent){
    if(parent===id)throw Error('Choose another parent category.');const next={...config.categoryParents};if(parent)next[id]=parent;else delete next[id];const seen=new Set([id]);let cursor=next[id];while(cursor){if(seen.has(cursor))throw Error('Category hierarchy cannot contain a cycle.');seen.add(cursor);cursor=next[cursor];}config.categoryParents=next;changed();
  }
  function setProductCategory(id,destination){
    if(destination&&config.removed?.includes('category:'+destination))throw Error('Restore the destination category first.');
    if(destination&&!categories().some(([k])=>k===destination))throw Error('Choose a valid destination category.');
    const builtin=builtins().find(p=>p.id===id);
    if(builtin){if(!destination)throw Error('Built-in products require a category. Move the product to another category.');((config.productPresentation||={})[id]||={}).category=destination;}
    else if(Object.hasOwn(config.customProducts||{},id)){config.customProducts[id].category=destination;}
    else throw Error('Product unavailable.');changed();
  }
  function manageCategory(root,id){
    field(root,id,false);
    const key='category:'+id;
    const archive=document.createElement('button');archive.type='button';archive.className='btn btn-outline-secondary mb-3';
    const display=()=>{archive.textContent=config.removed?.includes(key)?'Restore category':'Archive category';};
    archive.onclick=()=>{
      const removed=new Set(config.removed||[]);
      if(removed.has(key))removed.delete(key);
      else {
        if(Object.values(config.categoryParents||{}).includes(id)||crossChannelRows().some(p=>p.categoryId===id&&p.status!=='Archived')){archive.textContent='Move products and subcategories before archiving';return;}
        removed.add(key);
      }
      config.removed=[...removed];changed();display();
    };
    display();root.append(archive);
    const hide=document.createElement('button');hide.type='button';hide.className='btn btn-outline-secondary mb-3 ms-2';const hideLabel=()=>hide.textContent=config.disabled?.includes(key)?'Show category':'Hide category';hide.onclick=()=>{const set=new Set(config.disabled||[]);if(set.has(key))set.delete(key);else set.add(key);config.disabled=[...set];changed();hideLabel();};hideLabel();root.append(hide);
    const orderControls=document.createElement('div');orderControls.className='btn-list mb-3';
    orderControls.innerHTML='<button type="button" class="btn btn-outline-secondary" data-earlier>Move earlier</button><button type="button" class="btn btn-outline-secondary" data-later>Move later</button><output role="status"></output>';
    root.append(orderControls);
    const refreshOrder=()=>{const ids=categories().map(([key])=>key),i=ids.indexOf(id);orderControls.querySelector('[data-earlier]').disabled=i<=0;orderControls.querySelector('[data-later]').disabled=i<0||i===ids.length-1;orderControls.querySelector('output').textContent=`Display position ${i+1} of ${ids.length}. Save and publish to update the Menu.`;};
    const shift=delta=>{const ids=categories().map(([key])=>key),i=ids.indexOf(id),j=i+delta;if(i<0||j<0||j>=ids.length)return;[ids[i],ids[j]]=[ids[j],ids[i]];config.categoryOrder=ids;changed();refreshOrder();};
    orderControls.querySelector('[data-earlier]').onclick=()=>shift(-1);orderControls.querySelector('[data-later]').onclick=()=>shift(1);refreshOrder();

    const holder=document.createElement('div');holder.innerHTML=`<div class="row g-2 mb-3"><label class="col-md-6 form-label">Category type<select class="form-select" data-category-kind><option value="main">Main category</option><option value="sub">Subcategory</option></select></label><label class="col-md-6 form-label" data-parent-label>Parent (main or nested) category<select class="form-select" data-parent-choice></select></label></div><p class="text-secondary">A main category has no parent. A subcategory appears underneath its selected parent. This hierarchy currently organizes management records.</p><h3>Assign or move products</h3><p class="text-secondary">Select products and choose their destination. Existing records, photographs and prices are retained.</p><input class="form-control mb-2" type="search" data-category-search placeholder="Search products"><div data-category-products class="list-group list-group-flush mb-2" style="max-height:360px;overflow:auto"></div><label class="form-label">Move selected products to<select class="form-select" data-move-category></select></label><button type="button" class="btn btn-outline-primary" data-apply-category>Apply assignments</button><output role="status" data-category-message class="d-block mt-2"></output>`;root.append(holder);
    const q=s=>holder.querySelector(s),kind=q('[data-category-kind]'),sel=q('[data-parent-choice]'),move=q('[data-move-category]'),chosen=new Set();
    const isDescendant=key=>{let cursor=key;while(cursor){if(cursor===id)return true;cursor=categoryParent(cursor);}return false;};
    sel.add(new Option('Select parent',''));for(const [key,name] of categories())if(!isDescendant(key))sel.add(new Option(name,key));
    move.add(new Option('Unassigned (custom products only)',''));for(const [key,name] of categories())move.add(new Option(name,key));move.value=id;
    kind.value=categoryParent(id)?'sub':'main';sel.value=categoryParent(id);q('[data-parent-label]').hidden=kind.value==='main';
    const applyParent=()=>{q('[data-parent-label]').hidden=kind.value==='main';sel.required=kind.value==='sub';if(kind.value==='sub'&&!sel.value){sel.setCustomValidity('Select a parent category.');return;}try{setCategoryParent(id,kind.value==='main'?'':sel.value);sel.setCustomValidity('');}catch(e){sel.setCustomValidity(e.message);sel.reportValidity();}};kind.onchange=sel.onchange=applyParent;
    function draw(){const search=q('[data-category-search]').value.toLowerCase();q('[data-category-products]').replaceChildren();for(const p of rows().filter(p=>[p.name,p.category].join(' ').toLowerCase().includes(search))){const row=document.createElement('label');row.className='list-group-item d-flex align-items-center gap-2';const check=document.createElement('input');check.type='checkbox';check.className='form-check-input';check.checked=chosen.has(p.id);check.onchange=()=>check.checked?chosen.add(p.id):chosen.delete(p.id);row.append(check);const title=document.createElement('span');title.className='flex-fill';title.textContent=p.name+' · '+p.category;row.append(title);q('[data-category-products]').append(row);}}
    root.applySelected=()=>{if(chosen.size){q('[data-apply-category]').click();if(chosen.size)throw Error(q('[data-category-message]').textContent);}};q('[data-category-search]').oninput=draw;q('[data-apply-category]').onclick=()=>{try{if(!chosen.size)throw Error('Select at least one product.');if(!move.value&&[...chosen].some(k=>/^(product|treat):/.test(k)))throw Error('Built-in products must be moved to an existing category.');if(move.value&&config.removed?.includes('category:'+move.value))throw Error('Restore the destination category first.');for(const k of chosen)setProductCategory(k,move.value);q('[data-category-message]').textContent=chosen.size+' assignments updated. Save catalog to keep them.';chosen.clear();draw();}catch(e){q('[data-category-message]').textContent=e.message;}};draw();
  }
  function manageProduct(root){
    const builtin=builtins().find(r=>r.id===selected),p=builtin||config.customProducts[selected];
    const key=builtin?selected:'custom:'+selected;
    connectedProductEditor(root,{p,builtin,key,config,categories:categories().filter(([id])=>!config.removed?.includes('category:'+id)),library:session.media,changed,write:(k,v)=>{p[k]=v;if(builtin)((config.productPresentation||={})[selected]||={})[k]=v;},duplicate:()=>{const id='item-'+crypto.randomUUID();if(pendingCopy||!base.targets.some(([k])=>k===key)||config.removed?.includes(key))throw Error('Save or restore this product before duplicating.');
    if(builtin){
      const [type,group,variant]=key.split(':'),treat=type==='treat',name=p.name.slice(0,92)+' (copy)';
      const dest=treat?'treat:'+id:'product:'+group+':'+id;
      if(treat)(config.extraTreats||={})[id]={baseTreat:config.extraTreats?.[group]?.baseTreat||group,name,price:config.prices[key]??p.price};
      else if(group==='cakes'&&(variant==='half'||config.extraHalves?.[variant]))(config.extraHalves||={})[id]={name};
      else (config.extraFlavors||={})[id]={name,categories:[group],image:p.image||''};
      (config.productPresentation||={})[dest]={...structuredClone(config.productPresentation[key]||{}),name,image:p.image||''};
      for(const field of ['profiles','productRules','productFulfillment'])if(config[field]?.[key])config[field][dest]=structuredClone(config[field][key]);
      (config.productPhotos||={})[dest]=associatedPhotoPaths(key,p.image).slice(0,30);
      (config.productStates||={})[dest]='Draft';config.disabled.push(dest);base.targets.push([dest,name]);
      pendingCopy=treat?{treatCopy:{source:group,target:id}}:{itemCopy:{source:key,target:dest}};
      changed();return dest;
    }
    pendingCopy={itemCopy:{source:key,target:'custom:'+id}};
    const copy=structuredClone(p);
    delete copy.sku;
    if(copy.variantFamily){copy.variantFamily.id='vf-'+crypto.randomUUID().replaceAll('-','');}
    const dest='custom:'+id;
    (config.productStates||={})[dest]='Draft';config.disabled=[...new Set([...(config.disabled||[]),dest])];
    if(config.profiles?.[key])config.profiles[dest]=structuredClone(config.profiles[key]);
    if(config.productFulfillment?.[key])config.productFulfillment[dest]=config.productFulfillment[key];
    if(config.productOrdering?.published?.[selected])(config.productOrdering.drafts||={})[id]=structuredClone(config.productOrdering.published[selected]);
    copy.name=(copy.name+' (copy)').slice(0,150);copy.visible=false;(config.customProducts||={})[id]=copy;const photos=associatedPhotoPaths(key,p.image);if(photos.length)(config.productPhotos||={})[dest]=photos.slice(0,30);changed();return id;},onDuplicate:id=>{choose(id);manageProduct(root);},onDelete:async()=>{if(!confirm('Permanently retire this archived product identity? Historical orders and recipes remain recorded. It cannot be restored.'))return;const old=structuredClone(config);try{config.removed=[...new Set([...(config.removed||[]),key])];config.deletedItems=[...new Set([...(config.deletedItems||[]),key])];changed();await save();window.dispatchEvent(new Event('hashchange'));}catch(e){config=old;throw e;}}});
    const output=root.querySelector('[data-material-cost]');
    if(!ownerWrites||!output)return;
    output.textContent='Checking recipe assignments…';
    api('recipes').then(({recipes,stock,recipeTargets})=>{
      if(!output.isConnected)return;
      const targets=new Map(recipeTargets),byId=new Map(stock.map(s=>[s.id,s]));
      const mapped=recipes.filter(r=>r.lines?.length&&(r.item_id===key||r.item_id.startsWith('variant:'+key+':')));
      output.innerHTML=mapped.length?'<h4>Assigned materials per unit</h4>'+mapped.map(r=>{
        const cents=estimate(r,byId).materials;
        return `<div>${escape(targets.get(r.item_id)||r.item_id)} · ${cents==null?'Cost unavailable':'$'+(cents/100).toFixed(2)} · revision ${Number(r.version)}</div>`;
      }).join('')+'<small>Current purchase costs. Excludes labor, extras and overhead.</small>':'No base or layer recipe assigned.';
    }).catch(()=>{output.textContent='Recipe costs unavailable. Reopen this item to retry.';});
  }
  function create() {
    const id = 'item-' + crypto.randomUUID();
    (config.customProducts ||= {})[id] = {
      name: '',
      price: 0,
      description: '',
      image: '',
      category: '',
      visible: false,
    };
    changed();
    return id;
  }
  function choose(id) {
    if (!rows().some((p) => p.id === id)) throw Error('Product unavailable.');
    selected = id;past.length=future.length=0;
    view = 'card';
    element = 'title';
    scope = 'menu';
  }
  async function save() {
    if (
      custom().some(([, p]) => !p.name.trim() || !Number.isSafeInteger(p.price) || p.price < 1) ||
      variants().some(([, v]) => !Number.isSafeInteger(v) || v < 1)
    )
      throw Error('Check all names and prices.');
    const result = await api('ownerCatalog', { version,baseVersion:base.baseVersion, config,...pendingCopy });
    pendingCopy=null;
    config = result.config;
    version = result.version;
    base.baseVersion = result.baseVersion;
    session.dirty = false;
    session.report('Catalog saved · Version ' + version);
  }
  function field(host, key, price) {
    const source = price
      ? config.prices
      : Object.hasOwn(config.names, 'category:' + key)
        ? config.names
        : config.menuSections;
    const prop = source === config.names ? 'category:' + key : key;
    if (!Object.hasOwn(source, prop)) throw Error('Field unavailable.');
    host.innerHTML = `<label class="form-label">${price ? 'Price in dollars' : 'Category name'}<input class="form-control" ${price ? 'type="number" min=".01" max="50000" step=".01"' : 'maxlength="150"'} required></label>`;
    const input = host.querySelector('input');
    input.value = price ? (source[prop] / 100).toFixed(2) : source[prop];
    input.oninput = () => {
      source[prop] = price ? Math.round(input.valueAsNumber * 100) : input.value;
      changed();
    };
  }
  function editProduct(root, update) {
    const builtin = builtins().find((r) => r.id === selected),
      p = builtin || config.customProducts[selected],
      q = (sel) => root.querySelector(sel);
    const draw = () => {
      editProduct(root, update);
    };
    refreshDesign=draw;
const write = (k, v) => {
      p[k] = v;
      if (builtin) ((config.productPresentation ||= {})[selected] ||= {})[k] = v;
    };
    const proof = () => {
      const style = {};
      for (const part of [
        'title',
        'description',
        'price',
        'surface',
        'image',
        view === 'card' ? 'bag' : 'action',
      ]) {
        const values = titleStyle(config.productStudio, p, selected, view, part);
        style[part] = { ...values, family: fonts[values.font] };
      }
      update(p, style, preview(p), view);
    };
    const channel = p.channel || 'menu';
    const scopes = [
      ['menu', 'Entire menu'],
      ['collection:' + channel, 'Collection · ' + channel],
      ...(p.category ? [['category:' + p.category, 'Category · ' + p.category]] : []),
      [itemScope(selected), 'This product'],
    ];
    const store = config.productStudio;
    const current = (store?.drafts?.[scope] ?? store?.published?.[scope])?.[view]?.[element] || {};
    root.innerHTML = `<div class="card card-body">
      <div class="subheader">${builtin ? 'Menu item' : p.visible ? 'Visible' : 'Hidden'} · ${escape(channel)}</div>
      <label class="form-label">Product name<input class="form-control" required maxlength="${builtin ? 100 : 150}" data-field="name"></label>
      <label class="form-label">Description<textarea class="form-control" maxlength="1500" data-field="description"></textarea></label>
      <label class="form-label">Price in dollars<input class="form-control" type="number" step="0.01" min="0.01" max="50000" required data-field="price"></label>
      <label class="form-label">Category<select class="form-select" data-category><option value="">Unassigned</option>
        ${categories()
          .map(([id, name]) => `<option value="${escape(id)}">${escape(name)}</option>`)
          .join('')}</select></label>
      <h3 class="mt-2">Appearance · Draft</h3>
      <div class="btn-group mb-2">${['card', 'popup'].map((v) => `<button type="button" class="btn btn-sm ${v === view ? 'btn-primary' : ''}" data-surface="${v}" aria-pressed="${v === view}">${v === 'card' ? 'Product card' : 'Product popup'}</button>`).join('')}</div>
      <small class="text-secondary mb-2">Collection overrides category on the storefront. Individual styles take priority.</small>
      <label class="form-label">Editing level<select class="form-select" data-scope>${scopes.map(([k, v]) => `<option value="${escape(k)}">${escape(v)}</option>`).join('')}</select></label>
      <label class="form-label">Text layer<select data-text-layer class="form-select">${['title', 'description', 'price', ...(view === 'popup' ? ['action'] : [])].map((k) => `<option value="${k}">${k[0].toUpperCase() + k.slice(1)}</option>`).join('')}</select></label>
      <label class="form-label">Typeface<select class="form-select" data-font><option value="">Inherit</option>
      ${Object.entries(fonts)
        .map(([k, v]) => `<option value="${k}">${v}</option>`)
        .join('')}</select></label>
      <div class="row g-2">${Object.entries({
        size: ['Size', 10, 48, 1],
        spacing: ['Spacing', -2, 6, 1],
        lineHeight: ['Line height', 0.8, 2.5, 0.1],
      })
        .map(
          ([key, [label, min, max, step]]) =>
            `<label class="form-label col-6">${label}<input class="form-control" placeholder="Inherit" type="number" data-property="${key}" min="${min}" max="${max}" step="${step}"></label>`,
        )
        .join('')}</div>
      ${Object.entries({
        weight: ['Weight', 400, 500, 600, 700, 800, 900],
        italic: ['Style', 'Normal', 'Italic'],
        align: ['Alignment', 'left', 'center', 'right'],
        casing: ['Case', 'none', 'uppercase', 'lowercase', 'capitalize'],
        decoration: ['Decoration', 'none', 'underline', 'line-through'],
        effect: ['Effect', 'none', 'soft', 'lift', 'outline'],
      })
        .map(
          ([key, [label, ...values]]) =>
            `<label class="form-label">${label}<select class="form-select" data-property="${key}"><option value="">Inherit</option>${values.map((value) => `<option>${value}</option>`).join('')}</select></label>`,
        )
        .join('')}
      <div class="d-flex align-items-center gap-2"><label>Text color<input type="color" class="form-control form-control-color" data-property="color"></label><button class="btn btn-sm" data-reset-color>Inherit color</button></div>
      <div data-design-controls></div><details><summary>Choose artwork</summary><div data-picker></div></details>
    </div>`;
    if (builtin) {
      const prices = document.createElement('div');
      q('[data-field=price]').closest('label').replaceWith(prices);
      for (const [k, v] of p.packs) {
        const fieldHost = document.createElement('div');
        prices.append(fieldHost);
        if (k === selected) {
          field(fieldHost, k, true);
          fieldHost.querySelector('input').addEventListener('input', () => {
            p.price = config.prices[k];
            proof();
          });
          continue;
        }
        const size = k.split(':')[1];
        fieldHost.innerHTML =
          '<label class="form-label">' +
          escape(size) +
          ' pack · Item price<input data-pack type="number" min=".01" max="50000" step=".01" class="form-control"></label>';
        const input = fieldHost.querySelector('input');
        input.placeholder = 'Inherit $' + (config.prices[k] / 100).toFixed(2);
        const overrides = config.productPresentation?.[selected]?.packPrices;
        if (overrides?.[size]) input.value = v / 100;
        input.oninput = () => {
          const values = { ...config.productPresentation?.[selected]?.packPrices };
          if (input.value) values[size] = Math.round(input.valueAsNumber * 100);
          else delete values[size];
          write('packPrices', values);
          p.price = builtins().find((r) => r.id === selected).price;
          changed();
          proof();
        };
      }
    }
    root.querySelectorAll('[data-field]').forEach((el) => {
      const key = el.dataset.field;
      el.value = key === 'price' ? (p.price ? p.price / 100 : '') : p[key] || '';
      el.oninput = () => {
        write(key, key === 'price' ? Math.round(el.valueAsNumber * 100) : el.value);
        proof();
        changed();
      };
    });
    q('[data-category]').value = p.category || '';
    q('[data-category]').onchange = (e) => {
      write('category', e.target.value);
      scope = 'menu';
      changed();
      draw();
    };
    q('[data-scope]').value = scope;
    q('[data-scope]').onchange = (e) => {
      scope = e.target.value;
      draw();
    };
const cascade=document.createElement('details');
cascade.className='my-2';
cascade.innerHTML='<summary>Style inheritance</summary><div data-cascade></div>';
q('[data-text-layer]').closest('label').after(cascade);
function lineage(){
const paths=['menu',p.category?'category:'+p.category:null,'collection:'+channel,itemScope(selected)].filter(Boolean);
const values=paths.map(path=>[path,(config.productStudio?.drafts?.[path]??config.productStudio?.published?.[path])?.[view]?.[element]||{}]);
const last=new Map();for(const [path,fields] of values)for(const key of Object.keys(fields))last.set(key,path);
cascade.querySelector('[data-cascade]').innerHTML=values.map(([path,values])=>`<div class="border-bottom py-2 text-break"><strong>${escape(scopes.find(([key])=>key===path)?.[1]||path)}</strong>${Object.keys(values).length?Object.entries(values).map(([k,v])=>`<div class="small ${last.get(k)===path?'text-primary':'text-decoration-line-through text-secondary'}">${escape(k)} · ${escape(v)}</div>`).join(''):'<div class="small">Inherited</div>'}</div>`).join('');
}
lineage();
q('[data-font]').value = current.font || '';
    fontSearch(q('[data-font]'));
    q('[data-text-layer]').value = element;
    q('[data-text-layer]').onchange = (e) => {
      element = e.target.value;
      draw();
    };
    root.querySelectorAll('[data-surface]').forEach(
      (btn) =>
        (btn.onclick = () => {
          view = btn.dataset.surface;
          if (element === 'action' && view === 'card') element = 'title';
          draw();
        }),
    );
    productDesign(
      q('[data-design-controls]'),
      view,
      (store?.drafts?.[scope] ?? store?.published?.[scope])?.[view],
      (part) => titleStyle(config.productStudio, p, selected, view, part),
      property,
    );
    function property(key, value, part = element) {
      past.push(snapshot());if(past.length>60)past.shift();future.length=0;
      const styles = (config.productStudio ||= { drafts: {}, published: {} });
      const draft = ((styles.drafts ||= {})[scope] ||= structuredClone(
        styles.published?.[scope] || {},
      ));
      const values = ((draft[view] ||= {})[part] ||= {});
      if (value === '') delete values[key];
      else values[key] = value;
lineage();
      changed();
      proof();
    }
    q('[data-font]').onchange = (e) => property('font', e.target.value);
    root.querySelectorAll('[data-property]').forEach((input) => {
      const key = input.dataset.property;
      const value = current[key];
      input.value =
        key === 'italic' && value !== undefined
          ? value
            ? 'Italic'
            : 'Normal'
          : (value ?? (key === 'color' ? '#522b23' : ''));
      input.oninput = () => {
        if (!input.validity.valid) return;
        const v = input.value;
        property(
          key,
          v === ''
            ? ''
            : key === 'italic'
              ? v === 'Italic'
              : input.type === 'number' || key === 'weight'
                ? Number(v)
                : v,
        );
      };
    });
    q('[data-reset-color]').onclick = () => {
      property('color', '');
      draw();
    };
    if (!session.media.error)
      assetPicker(q('[data-picker]'), session.media, (r) => {
        write('image', r.src);
        changed();
        proof();
      });
    else q('[data-picker]').textContent = 'Artwork unavailable.';
    proof();
  }

  async function priceList() {
    let sales;
    try {
      sales = await api('sales');
    } catch (err) {
      if (/Access denied/.test(err.message)) throw err;
    }
    return {
      available: Array.isArray(sales?.variants),
      entries: variants().map(([key, cents]) => {
        const variant = sales?.variants?.find((v) => v.category + ':' + v.packSize === key);
        return { key, cents, label: variant ? variant.name + ' · ' + variant.packSize : key };
      }),
    };
  }
  return {
    priceList,
    rows,crossChannelRows,
    get salesError() {
      return salesError;
    },
    categories,
    createCategory,
    categoryParent,
    categoryArchived:id=>config.removed?.includes('category:'+id),categoryHidden:id=>config.disabled?.includes('category:'+id),
    setCategoryParent,
    manageCategory,
    manageProduct,
    editProduct,historyStep,
    choose,
    create,
    save,
    field,
    preview,
    get current() {
      return builtins().find((r) => r.id === selected) || config.customProducts[selected];
    },
    publishPrices:async()=>{if(session.dirty)throw Error("Save the catalog before publishing prices.");return api("ownerCatalog",{version,baseVersion:base.baseVersion,publishCatalog:true,publishStudio:true});},
    restore:async revision=>api('ownerCatalog',{version,baseVersion:base.baseVersion,restore:revision}),
    recover: () => download({ config, version }),
    get version() {
      return version;
    },
  };
}

export function catalogActions(host, model, after) {
  if (!ownerWrites) return;
  const actions = document.createElement('div');
  actions.className = 'btn-list my-2';
  actions.innerHTML =
    '<button class="btn btn-primary" data-save-product>Save owner catalog</button><button class="btn" data-recover>Recovery copy</button><output role="alert"></output>';
  if(model.version>1){
    const restore=document.createElement('button');
    restore.className='btn';restore.textContent='Restore earlier catalog';
    restore.onclick=async()=>{
      const value=prompt('Catalog revision to restore (1 to '+(model.version-1)+')');
      if(!value||!confirm('Restore this entire owner catalog as a new revision?'))return;
      try{await model.restore(Number(value));location.reload()}catch(e){actions.querySelector('output').textContent=e.message}
    };
    actions.append(restore);
  }
  const publish=document.createElement('button');
  publish.type='button';publish.className='btn btn-outline-primary';publish.textContent='Publish saved catalog';
  publish.onclick=async()=>{
    if(!confirm('Publish the saved catalog, including all saved styles, package rules, product details, availability and pack prices?'))return;
    host.inert=true;
    try{await model.publishPrices();location.reload();}catch(e){actions.querySelector('output').textContent=e.message;}finally{host.inert=false;}
  };
  actions.append(publish);publish.disabled=!model.version;
  host.append(actions);
  actions.querySelector('[data-recover]').onclick = model.recover;
  actions.querySelector('[data-save-product]').onclick = async () => {
    if ([...host.querySelectorAll('input,select,textarea')].some((el) => !el.reportValidity())) return;
    host.inert = true;
    try {
      host.applySelected?.();
      await model.save();publish.disabled=false;
      after();
    } catch (error) {
      actions.querySelector('output').textContent = error.message;
    } finally {
      host.inert = false;
    }
  };
}
