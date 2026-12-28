import {publishAction,statusLine} from './publish.js';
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
  if(['Business information','My account','Menu & ordering','Cake Builder','Pricing & tax'].includes(name)){
    const b=config.settings;
    root.innerHTML+=table(['Setting','Saved value'],[['Business',b.businessName],['Support',b.supportEmail],['Phone',b.phone],['Ordering',b.acceptShop?'Enabled in settings':'Disabled in settings'],['Cake inquiries',b.acceptCake?'Enabled in settings':'Disabled in settings'],['Menu lead hours',b.shopLeadHours],['Default tax',Number.isFinite(b.defaultTaxBps)?b.defaultTaxBps/100+'%':null]].map(([k,v])=>[k,escape(v??'Unavailable')]));
  }else if(name==='Dashboard preferences'){
    root.innerHTML+='<label class="form-check"><input class="form-check-input" type="checkbox"> Reduce motion on this browser</label>';
    const control=root.querySelector('input');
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
