import {ownerTools} from './owner-tools.js';
import {production} from './production.js';
import {publishAction,statusLine} from './publish.js';
import {customers} from './customers.js';
import { connectedRegister } from './connected-registers.js';
import { ownerOrigin } from './record-api.js';
import {connectedReports} from './connected-reports.js';
import {calendar} from './finance.js';

import { ownerWrites, samples, service, signIn, signOut, environment, state } from './record-api.js';
import { catalog } from './record-products.js';
import { loadMedia } from './record-assets.js';
let active,
  generation = 0;
window.addEventListener('beforeunload', (e) => {
  if (service() && active?.dirty) {
    e.preventDefault();
    e.returnValue = true;
  }
});
import { settings, canLeave, resetSettings, preference } from './settings.js';

import { recipes } from './recipe-library.js';

import { $, escape, action, icon, link, panel, empty, toast } from './ui.js';
import { home, mountHome, connectedSearch, connectedNotices } from './home.js';
import { commerce, products } from './commerce.js';


import { studio, closeEditor } from './studio.js';

const commerceNav = [
  ['folders', 'recipes', 'Recipe Manager'],
  ['package', 'inventory', 'Inventory'],
  ['palette', 'products', 'Product Studio'],
  [
    'box',
    'items',
    'Products & Services',
    {
      items: 'Products',
      categories: 'Categories',
      modifiers: 'Modifiers',
      cake: 'Cake Builder',
    },
  ],

  ['photo', 'images', 'Image Library'],
];
const finance = {
  payments: 'Payments',
  invoices: 'Invoices',
  reports: 'Reports',
  transactions: 'Transactions',
  disputes: 'Disputes',
  risk: 'Risk Management',
  discounts: 'Discounts',
  gift: 'E-Gift Cards',
};
const operationsNav = [
  ['cash', 'payments', 'Finance', finance],
  [
    'shopping-bag',
    'orders',
    'Orders',
    {
      orders: 'All orders',
      'seasonal-orders': 'Seasonal Orders',
      invoices: 'Invoices',
      labels: 'Label Maker',
      contracts: 'Contracts',
      attention: 'Needs Attention',
    },
  ],
  ['calendar', 'calendar', 'Calendar & Capacity'],
  ['folders', 'records', 'Records'],
  ['users', 'customers', 'Customers', { customers: 'Customer directory', loyalty: 'Loyalty' }],
  ['clock', 'team', 'Team & Hours'],
  ['ticket', 'events', 'Events & Tickets'],
  ['bell','communications','Communications'],
  ['photo','announcements','Announcements'],
];
const top = { home: 'Home', items: 'Commerce', website: 'Website', orders: 'Operations' };
const names = {
  home: 'Dashboard Home',
  website: 'Website Studio',
  menu: 'Sale Items',
  seasonal: 'Seasonal',
  'new-order': 'New order',
  'new-product': 'Add product',
  'new-invoice': 'Send invoice',
  'event-design': 'Create event',
};
for (const [, id, label, children] of [...commerceNav, ...operationsNav])
  Object.assign(names, { [id]: label }, children);
const has = (obj, key) => Object.hasOwn(obj, key);
let route, area;
function header(nav) {
  return `<header class="navbar navbar-floating navbar-expand px-2 mb-3">
 <div class="d-flex align-items-center w-100">
 ${nav ? action('menu', 'Department navigation', 'id="toggle" aria-controls="rail" aria-expanded="false"') : ''}
 ${service() ? '<button class="btn btn-sm ms-auto" id="logout">Sign out</button>' : `<span class="badge ms-auto">${samples?'Unavailable':'Not connected'}</span>`}
 ${action('search', 'Global search', 'id="search"')}
 ${action('bell', 'Notifications', 'id="alerts"')}
 ${link('settings-' + area, icon('settings') + '<span class="visually-hidden">Settings</span>', 'btn btn-icon btn-ghost-secondary')}
 </div><nav class="nav nav-pills justify-content-between w-100" aria-label="Main">${Object.entries(
   top,
 )
   .map(
     ([id, title]) =>
       `<a href="#${id}" class="nav-link ${area === id ? 'active' : ''}" ${area === id ? 'aria-current="page"' : ''}>${title}</a>`,
   )
   .join('')}</nav></header>`;
}
function rail(nav) {
  return `<aside id="rail" class="navbar navbar-vertical navbar-expand-md navbar-folded-hover"><nav class="navbar-nav w-100" aria-label="Department">
 ${nav
   .map(([glyph, id, label, children]) => {
     const active =
       id === route ||
       (children && has(children, route)) ||
       (id === 'items' && ['menu', 'seasonal'].includes(route));
     const body = `<span class="nav-link-icon">${icon(glyph)}</span><span class="nav-link-title">${label}</span>`;
     return `<div class="nav-item ${active ? 'active' : ''}">${
       children
         ? `<button class="nav-link w-100" aria-label="${label}" aria-controls="group-${id}" aria-expanded="${!!active}" data-bs-toggle="collapse" data-bs-target="#group-${id}">${body}<span class="nav-link-title ms-auto">${icon('chevron-down')}</span></button>
 <div id="group-${id}" class="collapse ${active ? 'show' : ''}">${Object.entries(children)
   .map(([key, text]) => link(key, text, 'nav-link ps-5 ' + (route === key ? 'selected' : '')))
   .join('')}</div>`
         : `<a class="nav-link" aria-label="${label}" href="#${id}">${body}</a>`
     }</div>`;
   })
   .join('')}</nav></aside>`;
}
function toggleRail() {
  const mobile = matchMedia('(max-width:767px)').matches;
  const open = $('#rail').classList.toggle('pinned');
  $('#rail').classList.toggle('navbar-folded-hover', !open);
  $('#toggle').setAttribute('aria-expanded', open);
  if (!mobile) localStorage.setItem('tpj.next.pin', String(open));
}
function search(){connectedSearch(service(),names);}
async function render() {
  if (
    active?.saving ||
    !canLeave() ||
    (active?.dirty && !confirm('Discard unsaved edits? Download a recovery copy first if needed.'))
  ) {
    history.replaceState(null, '', '#' + route);
    return;
  }
  document.body.classList.toggle('still',localStorage.getItem('tpj.next.motion')==='off');
  const turn = ++generation;
  active = null;
  resetSettings();
  for (const [selector, Component, type] of [
    ['#drawer', tabler.Offcanvas, 'offcanvas'],
    ['#dialog', tabler.Modal, 'modal'],
  ]) {
    const el = $(selector);
    const close = () => Component.getInstance(el)?.hide();
    if (el.classList.contains('showing'))
      el.addEventListener('shown.bs.' + type, close, { once: true });
    else if (el.classList.contains('show')) close();
  }
  document.body.classList.toggle(
    'compact',
    preference('Dashboard preferences', 'Compact tables', false) === true,
  );

  tabler.Toast.getInstance($('.toast'))?.hide();
  document
    .querySelectorAll('.nav-overflow')
    .forEach((el) => tabler.NavOverflow.getInstance(el)?.dispose());
  document
    .querySelectorAll('.dropzone')
    .forEach((el) => tabler.Dropzone.getInstance(el)?.dispose());
  document
    .querySelectorAll('[data-record-combo]')
    .forEach((el) => tabler.Combobox.getInstance(el)?.dispose());
  document
    .querySelectorAll('[data-received]')
    .forEach((el) => tabler.Datepicker.getInstance(el)?.dispose());
  closeEditor();
  document.body.classList.toggle(
    'tpj-signin-page',
    !samples && !service()
  );

  if (!samples && !service()) {
    document.body.classList.remove('editing');

    $('#shell').innerHTML = `
      <div class="tpj-signin-layout">
        <header class="tpj-signin-header">
          <span>The Pastry Junkie</span>
        </header>

        <main tabindex="-1"
          class="tpj-signin-main">
        </main>
      </div>`;

    document.title = 'Sign in | The Pastry Junkie';

    signIn($('main'), render);
    return;
  }

  route = location.hash.slice(1) || 'home';
  if(route==='new-invoice')route='invoices';
  if(['event-design','new-announcement'].includes(route))route='website';
  if(route==='new-order')route='orders';
  if(route==='products')route='design-menu';
  const connected=['items','categories','images','modifiers','cake','inventory','seasonal-orders','menu','seasonal','new-product','website'].includes(route)||(route==='design-menu'||/^design-custom-[a-z0-9:_-]+$/i.test(route));
  const config = route.startsWith('settings-') && has(top, route.slice(9));
  area = config
    ? route.slice(9)
    : route === 'home'
      ? 'home'
      : ['website', 'event-design'].includes(route)
        ? 'website'
        : [
              ...commerceNav.map((r) => r[1]),
              ...commerceNav.flatMap(([, , , children]) => Object.keys(children || {})),
              'menu',
              'seasonal',
              'new-product',
              'media-review',
              'stock-review',
            ].includes(route) || route.startsWith('design-')
          ? 'items'
          : 'orders';
  const editing = !config && (route==='website'||route==='design-menu'||/^design-custom-[a-z0-9:_-]+$/i.test(route));
  const nav =
    !editing &&
    !config &&
    (area === 'items' ? commerceNav : area === 'orders' ? operationsNav : null);
  $('#shell').innerHTML =
    `${editing ? '' : header(nav)}<div class="${nav ? 'department' : ''}">${nav ? rail(nav) : ''}<main tabindex="-1"></main></div>`;
  document.body.classList.toggle('editing', editing);
  document.body.classList.toggle('still', localStorage.getItem('tpj.next.motion') === 'off');
  const main = $('main');
  if (nav) {
    $('#toggle').onclick = toggleRail;
    if (matchMedia('(min-width:768px)').matches && localStorage.getItem('tpj.next.pin') === 'true')
      toggleRail();
    for (const el of document.querySelectorAll('#rail .collapse')) {
      const key='tpj.next.navigation.'+el.id;
      const saved=localStorage.getItem(key);
      if(saved!==null){el.classList.toggle('show',saved==='true');const trigger=document.querySelector('[aria-controls="'+el.id+'"]');trigger?.setAttribute('aria-expanded',saved);}
      el.addEventListener('shown.bs.collapse',()=>localStorage.setItem(key,'true'));
      el.addEventListener('hidden.bs.collapse',()=>localStorage.setItem(key,'false'));
    }
  }
  if (!editing) {
    $('#search').onclick = search;
    $('#alerts').onclick = () => connectedNotices(service());
  }
  if ($('#logout')) $('#logout').onclick = signOut;
  const missing=()=>{main.innerHTML='<h1>Workspace not found</h1>'+empty('Check the workspace address or choose another product.')+link('home','Back to Home','btn');};
  const api=service();
  document.title=(has(names,route)?names[route]:'Owner workspace')+' · The Pastry Junkie';
  try{
    if(connectedRegister(main,route,api)){
      if(['#new-invoice','#new-order'].includes(location.hash))main.querySelector('[data-new]').click();
      if(route==='events')main.querySelector('h1').insertAdjacentHTML('afterend',link('event-design','New event page','btn btn-primary mb-3'));
      if(route==='payments'){
        const status=document.createElement('p');main.prepend(status);statusLine(status,api);
      }
      return;
    }
    if(route==='home'){main.innerHTML=home();mountHome(main,api);}
    else if(route==='customers')await customers(main,api);
    else if(['risk','gift','disputes','discounts','communications','announcements'].includes(route))await ownerTools(main,api,route);
    else if(route==='team')await production(main,api);
    else if(route==='recipes')await recipes(main,api,(active=state()));
    else if(route==='reports')connectedReports(main,api);
    else if(route==='calendar'){
      main.innerHTML='<h1>Calendar &amp; Capacity</h1><section data-periods></section>';
      calendar(main.querySelector('section'),api);publishAction(main,api,'dates');
    }
    else if(config)await settings(main,area,top[area],api);
    else if(connected){
      const session=active=state();session.api=api;session.route=route;session.newTemplate=location.hash==='#event-design'?'events':location.hash==='#new-announcement'?'announcement':null;
      main.innerHTML='<div role="status" class="spinner-border"></div>';
      session.media=await loadMedia(api);
      if(session.media.error)throw Error(session.media.error);
      if(route==='website')session.pages=await api('pages');
      if(['items','categories','new-product','menu','seasonal'].includes(route)||route.startsWith('design-'))session.catalog=await catalog(session);
      if(turn!==generation)return;
      main.replaceChildren();
      if(editing){
        if(route.startsWith('design-custom-')&&!session.catalog.rows().some(p=>p.route===route)){missing();return;}
        studio(main,route,session);
      }else {await commerce(main,route,session);if(['items','categories'].includes(route)){
          publishAction(main,api,'catalog');
          main.insertAdjacentHTML('afterbegin','<p class="text-secondary">Owner catalog revisions are private. Manage menu &amp; availability separately for customer orders.</p>');
        }}
    }else missing();
  }catch(error){
    if(turn===generation){main.innerHTML='<div class="alert alert-danger" role="alert">'+escape(error.message)+'</div><button class="btn" id="retry">Retry</button>';$('#retry').onclick=render;}
  }
  main
    .querySelectorAll('.nav-overflow')
    .forEach((el) => tabler.NavOverflow.getOrCreateInstance(el));
  main.focus({ preventScroll: true });
  scrollTo(0, 0);
}
document.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    tabler.Modal.getInstance($('#dialog'))?.hide();
    tabler.Offcanvas.getInstance($('#drawer'))?.hide();
  }
  if (
    $('#rail.pinned') &&
    matchMedia('(max-width:767px)').matches &&
    !e.target.closest('#rail,#toggle')
  )
    toggleRail();
});
document.addEventListener('keydown', (e) => {
  if (
    (e.ctrlKey || e.metaKey) &&
    e.key.toLowerCase() === 'k' &&
    $('#search') &&
    !$('.modal.show,.offcanvas.show')
  ) {
    e.preventDefault();
    search();
  }
  if (e.key === 'Escape' && $('#rail.pinned') && !$('.show.offcanvas,.show.modal')) {
    toggleRail();
    $('#toggle').focus();
  }
});
if(location.origin===ownerOrigin&&location.pathname==='/pages/orders-admin.html'){
 window.onhashchange=render;render();
}else $('#shell').textContent='Open this dashboard at its established secure address.';
