import {publishAction,statusLine} from './publish.js';
import {download,signOut} from './record-api.js';
import { table, $, escape, icon, panel, toast, link } from './ui.js';
const sections = {
  home: [
    'Dashboard preferences',
    'Business information',
    'My account',
    'Brand identity',
    'Notifications',
    'Security & access',
    'Connected services',
    'Data & backups',
  ],
  items: [
    'Menu & ordering',
    'Cake Builder',
    'Allergens & food safety',
    'Pricing & tax',
    'Brand identity',
  ],
  website: [
    'Website preferences',
    'Search appearance',
    'Publishing',
    'Brand identity',
    'Connected services',
  ],
  orders: ['Orders', 'Calendar & Capacity', 'Payments', 'Notifications', 'Connected services'],
};
const prefix = 'tpj.next.settings.';
export function preference(group, key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(prefix + group))?.[key] ?? fallback;
  } catch {
    return fallback;
  }
}
let dirty = false;
export const canLeave = () => !dirty || confirm('Discard unsaved preview settings?');
export function resetSettings() {
  dirty = false;
}
export async function settings(main, area, title,api) {
  const {config}=await api("config");
  const list = sections[area];
  main.innerHTML = `<h1>${title} settings</h1><div class="card"><div class="row g-0">
 <nav class="col-md-4 border-end p-3" aria-label="Settings categories"><div class="subheader mb-2">${area === 'home' ? 'Business' : title}</div>
 <div class="list-group list-group-transparent settings-nav">${list.map((name, i) => `${area === 'home' && i === 5 ? '<div class="subheader mt-3 mb-2">System</div>' : ''}<button class="list-group-item list-group-item-action" data-section="${i}">${name}</button>`).join('')}</div></nav>
 <div class="col-md-8 card-body" id="settings-panel"></div></div></div>`;
  const root = $('#settings-panel');
  function open(name) {
    dirty = false;
    main.querySelectorAll('[data-section]').forEach((b) => {
      b.classList.toggle('active', b.textContent === name);
      b.setAttribute('aria-pressed', b.textContent === name);
    });

  root.innerHTML='<h2>'+escape(name)+'</h2>';
  if(name==='Connected services'||name==='Payments'){
    const status=document.createElement('p');root.append(status);statusLine(status,api);return;
  }
  if(name==='Notifications'){
    const box=document.createElement('div');root.append(box);box.textContent='Reading notification history…';
    api('notifications').then(({notifications})=>{
      box.innerHTML='<p>Latest 100 delivery records · Sending unavailable</p>'+table(['Created','Recipient type','State','Attempts'],notifications.map(n=>[n.created_at,n.recipient_type,n.state,n.attempts].map(escape)));
    }).catch(()=>box.textContent='Notification history unavailable.');
    return;
  }
  const localSave=(group,key,value)=>{let v={};try{v=JSON.parse(localStorage.getItem(prefix+group))||{};}catch{}v[key]=value;localStorage.setItem(prefix+group,JSON.stringify(v));};
  if(name==='My account'){
    root.innerHTML+='<p>Display preferences on this browser. This does not change the owner access key or customer-facing identity.</p><form><label class="form-label">Dashboard display name<input class="form-control" name="display" maxlength="60" required value="'+escape(preference(name,'Display name','Baker'))+'"></label><button class="btn btn-primary">Save preference</button><output role="status" class="d-block"></output></form>';
    const f=root.querySelector('form');f.onsubmit=e=>{e.preventDefault();const v=f.elements.display.value.trim();if(!v)return;localSave(name,'Display name',v);f.querySelector('output').textContent='Saved on this browser.';};return;
  }
  if(name==='Brand identity'){root.innerHTML+='<p>Use your existing brand artwork and style controls. Saved website and product design revisions are separate.</p><div class="btn-list">'+link('images','Image Library','btn btn-outline-primary')+' '+link('website','Website Studio','btn btn-outline-primary')+' '+link('design-menu','Product Studio','btn btn-outline-primary')+'</div>';return;}
  if(name==='Security & access'){root.innerHTML+='<p>The dashboard uses the established owner key. A 15-minute inactivity timeout locks the session. Keys are not stored in browser preferences or included in recovery copies.</p><button class="btn btn-outline-danger" type="button">Sign out now</button>';root.querySelector('button').onclick=signOut;return;}
  if(name==='Data & backups'){root.innerHTML+='<p>Download a recovery copy of the saved business configuration. It is not a complete database or media backup and contains no owner access key.</p><button class="btn btn-primary" type="button">Download saved configuration</button><output role="status" class="d-block"></output>';root.querySelector('button').onclick=async()=>{try{const data=await api('config');download({version:data.version,config:data.config});root.querySelector('output').textContent='Configuration recovery copy created.';}catch(e){root.querySelector('output').textContent=e.message;}};return;}
  if(['Website preferences','Search appearance','Publishing'].includes(name)){root.innerHTML+='<p>Manage page navigation, search appearance and draft/publication history in Website Studio. Optional analytics and recorded traffic are in Reports.</p><div class="btn-list">'+link('website','Website Studio','btn btn-outline-primary')+' '+link('reports','Reports','btn btn-outline-primary')+'</div>';return;}
  if(name==='Orders'||name==='Calendar & Capacity'){root.innerHTML+='<p>Manage the existing order workflow and capacity rules. Saved accepted agreements are protected.</p><div class="btn-list">'+link('orders','Orders','btn btn-outline-primary')+' '+link('calendar','Calendar & Capacity','btn btn-outline-primary')+'</div>';if(name==='Orders')publishAction(root,api,'settings');return;}
  if(['Business information','My account','Menu & ordering','Cake Builder','Pricing & tax'].includes(name)){
    const b=config.settings;
    root.innerHTML+=table(['Setting','Saved value'],[['Business',b.businessName],['Support',b.supportEmail],['Phone',b.phone],['Ordering',b.acceptShop?'Enabled in settings':'Disabled in settings'],['Cake inquiries',b.acceptCake?'Enabled in settings':'Disabled in settings'],['Menu lead hours',b.shopLeadHours],['Default tax',Number.isFinite(b.defaultTaxBps)?b.defaultTaxBps/100+'%':null]].map(([k,v])=>[k,escape(v??'Unavailable')]));
  }else if(name==='Dashboard preferences'){
    root.innerHTML+='<label class="form-check"><input class="form-check-input" data-motion type="checkbox"> Reduce motion on this browser</label><label class="form-check"><input class="form-check-input" data-compact type="checkbox"> Compact tables on this browser</label><p class="small text-secondary">These preferences are saved on this device.</p>';
    const compact=root.querySelector('[data-compact]');compact.checked=preference(name,'Compact tables',false);compact.onchange=()=>{localSave(name,'Compact tables',compact.checked);document.body.classList.toggle('compact',compact.checked)};
    const control=root.querySelector('[data-motion]');
    control.checked=localStorage.getItem('tpj.next.motion')==='off';
    control.onchange=()=>{localStorage.setItem('tpj.next.motion',control.checked?'off':'on');document.body.classList.toggle('still',control.checked)};
    return;
  }
  if(['Business information','Menu & ordering','Cake Builder','Pricing & tax','Allergens & food safety'].includes(name)){
    publishAction(root,api,'settings');return;
  }
  root.insertAdjacentHTML('beforeend','<p class="mt-3 text-secondary">Changes to this setting are unavailable here.</p>');
 }
 main.querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>open(list[Number(b.dataset.section)]));
 open(list[0]);
}
