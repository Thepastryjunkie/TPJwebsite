const endpoints = {
  orders:'business/orders',cashReport:'site/owner-cash-report', ownerCatalog:'site/catalog',
  presets: 'site/studio-library',
  pages: 'site/pages',
  media: 'site/media',
  config: 'business/config',
  sales: 'site/menu-sales',
  campaigns: 'site/menu-campaigns',
  modifiers: 'site/modifiers',
  cake: 'site/cake-builder', notifications:'notifications',
  builderAdmin:'site/cake-builder',
  seasonalOrders:'business/orders?source=seasonal',
  stock: 'site/inventory?view=mapping',
   production:'site/production-time',labor:'site/labor',recipes: 'site/inventory', recipeLibrary:'site/owner-recipe-library', commerceMeta:'site/owner-commerce-meta', directCosts:'site/direct-costs?group=product', recordedCosts:'site/direct-costs?group=order', salesReport:'site/overview?section=verified-sales',
};

import {ornament} from './brand.js';
export let ownerWrites=false;
export const samples=false,environment='Owner dashboard';
export const ownerOrigin='https://www.thepastryjunkie.com';
const endpoint='https://tpj-orders-api.business-c3f.workers.dev/api/admin/';
let connection=null,timer,epoch=0,last=0;
const duration=900000;
export const service=()=>connection;
export function signOut(){
  epoch++;connection=null;clearTimeout(timer);
  document.body.replaceChildren();
  location.reload();
}
function expire(){if(connection&&Date.now()-last>=duration)signOut()}
function touch(){
 if(!connection)return;
 if(Date.now()-last>=duration)return signOut();
 last=Date.now();clearTimeout(timer);timer=setTimeout(expire,duration);
}
for(const event of ['pointerdown','keydown','touchstart','scroll','mousemove'])addEventListener(event,touch,{passive:true});
addEventListener('pageshow',event=>{if(event.persisted)signOut();else expire()});
document.addEventListener('visibilitychange',expire);
export function records(key){
 if(location.origin!==ownerOrigin||location.pathname!=='/pages/orders-admin.html'||!key)throw Error('Open the owner dashboard at its secure address.');
 const generation=++epoch;
 async function call(path,body,method=body?'POST':'GET'){
   if(generation!==epoch)throw Error('Session ended.');
   expire();
   if(generation!==epoch)throw Error('Session expired.');
   const r=await fetch(endpoint+path,{method,mode:'cors',credentials:'omit',redirect:'error',cache:'no-store',
     headers:{Authorization:'Bearer '+key,...(body?{'Content-Type':'application/json'}:{})},
     body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(35000)});
   if(generation!==epoch)throw Error('Session ended.');
   if([401,403].includes(r.status)){if(connection===request)signOut();throw Error('Access denied. Check the private admin key.');}
   const result=await r.json();
   if(generation!==epoch)throw Error('Session ended.');
   if((path==='notifications'||path.startsWith('notifications?'))&&r.ok&&Array.isArray(result.notifications))return result;
   if(!r.ok||result.ok!==true)throw Error(result.error||result.message||'Owner data unavailable.');
   return result;
 }
 async function request(name,input){
    const history=request.connected&&!input&&/^recipeHistory:[a-f0-9-]{36}$/.test(name);
    if (!history&&!Object.hasOwn(endpoints, name)) throw Error('Unknown record type');
    if (
      input !== undefined &&
      !(
        input &&
        (name==='ownerCatalog'&&Number.isSafeInteger(input.version)&&Number.isSafeInteger(input.baseVersion)&&(input.config||input.restore||input.publishPrices===true||input.publishCatalog===true)||name === 'config' && Number.isSafeInteger(input.version) && input.config ||
          (name==='production'&&['start','pause','resume','passive','stop','cost'].includes(input.action)) ||
          (name==='labor'&&['member','shift'].includes(input.action)) ||
          (name === 'sales' && ['create','edit','close','archive','restore'].includes(input.action)) ||
          (name === 'campaigns' && ['save','publish','close','archive','restore'].includes(input.action)) ||
          (name === 'recipeLibrary' && Number.isSafeInteger(input.version) && Array.isArray(input.recipes)) ||
          (name === 'commerceMeta' && Number.isSafeInteger(input.version) && Array.isArray(input.folders)) ||
          (name === 'modifiers' && Number.isSafeInteger(input.version) && Array.isArray(input.groups)) ||
          (name === 'builderAdmin' && ['save','publish','publish-product','duplicate-product','restore','classifications'].includes(input.action)) ||
          (name === 'recipes' && ['recipe','ingredient','track-item','count','usage','waste','refund-review','cancel-review','paid-plan-review','supplier-history'].includes(input.action)) ||
          (name === 'presets' &&
            input.action === 'save' &&
            ['section', 'style'].includes(input.kind)) ||
          (name === 'media' && ['upload', 'organize','archive','restore'].includes(input.action)) ||
          (name === 'pages' && ['save','create','preview','publish','hide','archive','restore'].includes(input.action)))
      )
    )
      throw Error('Invalid record operation');

    const path=history?'site/owner-recipe-library?recipe='+name.split(':')[1]:endpoints[name];
    return call(path,input,input===undefined?'GET':['ownerCatalog','config','modifiers','recipeLibrary','commerceMeta'].includes(name)?'PUT':'POST');
 }
 // Only the established owner endpoints can receive the in-memory credential.
 request.business=async(path,{method='GET',body}={})=>{
   if(typeof path!=='string'||!path.startsWith('/api/admin/'))throw Error('Invalid owner request.');
   const route=path.slice('/api/admin/'.length);
   const read=/^(business\/config|workflow\/status|workflow\/requests\/TPJ-[a-zA-Z0-9-]+)$/;
   const write=/^(workflow\/requests\/TPJ-[a-zA-Z0-9-]+\/issue|workflow\/offers\/[\w-]+\/(remind|reconcile|close|credit)|workflow\/credits\/[\w-]+\/use|business\/orders\/TPJ-[a-zA-Z0-9-]+\/(decline|reopen|fulfill|changes(\/[\w-]+\/void)?))$/;
   if(method==='GET'&&body===undefined&&read.test(route))return call(route);
   if(body&&method==='PUT'&&route==='business/config'&&Number.isSafeInteger(body.version)&&body.config)
     return call(route,{version:body.version,config:body.config},method);
   if(method==='POST'&&body&&write.test(route))return call(route,body,method);
   throw Error('Unsupported owner action.');
 };
 request.existing=(key,body)=>{
   if(!/^[a-z-]+$/.test(key))throw Error('Invalid website page');
   return call('site/existing-page-design/'+key,body);
 };
 request.connected=true;
 request.connect=async()=>{
   const capabilities=await call('site/capabilities');
   if(capabilities.version!==1)throw Error('Owner service version mismatch. Check the Worker release.');
   request.canCreate=ownerWrites=true;
 };
 request.register=path=>{
    const url=new URL(path,endpoint);
    const allowed = {
      'business/orders': ['q','offset','view','attention','archive','from','to','source'], 'business/transactions':['q','offset','kind'],
      'site/invoices':['q','offset'], 'site/contracts':['q','offset'], 'site/standalone-labels':[],
      'site/contracts/independent':['q','offset'], 'site/contracts/templates':['q','offset'],
      'site/overview':['q','offset','section'], 'site/loyalty':['q','offset','view'], 'site/pages':[]
    };
    const name=url.pathname.slice('/api/admin/'.length);
    if(url.href!==endpoint+path || !url.pathname.startsWith('/api/admin/') || url.hash || !Object.hasOwn(allowed,name) ||
      [...url.searchParams.keys()].some(k=>!allowed[name].includes(k)||url.searchParams.getAll(k).length!==1) ||
      (name==='site/overview'&&url.searchParams.get('section')!=='customers') ||
      (name==='site/loyalty'&&!['members','rewards'].includes(url.searchParams.get('view'))) ||
      (url.searchParams.has('kind')&&!['payment','refund'].includes(url.searchParams.get('kind'))) ||
      (url.searchParams.get('q')||'').length>120 || !/^\d{1,7}$/.test(url.searchParams.get('offset')||'0')) throw Error('Invalid register request.');
    return call(path);
 };
 request.original=async id=>{
    if(!/^[a-f0-9-]{36}$/.test(id))throw Error('Invalid image.');
    const data=await call('site/media?original='+id);
    if (
      !data.ok ||
      !/^image\/(png|jpeg|webp)$/.test(data.contentType) ||
      typeof data.base64 !== 'string' ||
      data.base64.length > 7000000 ||
      !/^[a-z0-9+/]+=*$/i.test(data.base64)
    )
      throw Error('Invalid original.');
    return 'data:' + data.contentType + ';base64,' + data.base64;
  };

 request.operation=(action,id='',body)=>{
   if(!['notes','correction','stage','manage','packet'].includes(action)){
    const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
    const routes = new Map([
      ['admission',['site/tickets/check-in',uuid.test(id)&&body?.eventId===id]],
      ['event',['site/events/'+id,uuid.test(id)&&(!body||Array.isArray(body.tickets))]],
      ['inquiry',['site/inquiries',uuid.test(id)&&body?.operationKey===id]],
      ['reward',['site/loyalty',uuid.test(id)&&body?.id===id&&['convertPoints','voidReward'].includes(body.action)]],
      ['previewDiscount',['site/invoices/drafts',uuid.test(id)&&body?.id===id&&body.action==='preview-discount']],
      ['member',['site/loyalty',body?.action==='saveMember'&&id===body.email]],
      ['productionPlan',['site/production-plan'+(body?'':'?from='+id.split('/')[0]+'&to='+id.split('/')[1]),body?uuid.test(id)&&body.id===id&&['create','update','archive'].includes(body.action):/^\d{4}-\d\d-\d\d\/\d{4}-\d\d-\d\d$/.test(id)]],
      ['capacity',['site/bakery-capacity',body&&['set','edit','remove'].includes(body.action)]],
      ['contract',['site/contracts/independent'+(body?'':'?id='+id),uuid.test(id)&&(!body||body.id===id&&['save','issue','archive','restore','cancel','download','manual_email'].includes(body.action))]],
      ['template',['site/contracts/templates'+(body?'':'?id='+id),uuid.test(id)&&(!body||body.id===id)]],
      ['gift',['site/gift-designs',body?uuid.test(id)&&body.id===id&&(!body.action||body.action==='publish'):id==='0']],
      ['risk',['site/risk'+(body?'':'?view=blocks&offset='+id),/^\d{1,7}$/.test(id)&&(!body||['add','remove'].includes(body.action))]],
      ['disputes',['site/disputes'+(body?'':'?offset='+id),/^\d{1,7}$/.test(id)&&(!body||body.action==='evidence-note')]],
      ['customer', ['site/overview?section=customer&email='+encodeURIComponent(id), !body && !!id]],
      ['note', ['site/customer-notes', body?.action==='add' && body.email===id]],
      ['draft', ['site/invoices/drafts'+(body?'':'?id='+id), uuid.test(id)&&(!body||body.id===id&&!body.action)]],
      ['invoiceStock',['site/invoices/inventory'+(body?'':'?invoiceId='+id),uuid.test(id)&&(!body||body.invoiceId===id&&['confirm','correct','restore','retry'].includes(body.action))]],
      ['invoice', ['site/invoices/issued'+(body?'':'?id='+id), uuid.test(id)&&(!body||body.id===id&&['issue','cash','refund','cancel','delivery'].includes(body.action))]],
      ['catalog', ['site/invoices/catalog', !body||Number.isSafeInteger(body.version)&&!!body.configuration]],
      ['calendar', ['site/overview?section=calendar&from='+id.split('/')[0]+'&to='+id.split('/')[1]+'&detail=1',!body&&/^\d{4}-\d\d-\d\d\/\d{4}-\d\d-\d\d$/.test(id)]],
      ['cash', ['business/independent-cash'+(body?'':'?id='+id), uuid.test(id)&&(!body||body.action==='receive'&&body.operationKey===id||body.action==='refund'&&body.receiptId===id)]],
      ['labels', ['site/standalone-labels'+(id?'?id='+id:''), (!id&&!body)||(/^LABEL-/.test(id)&&uuid.test(id.slice(6)))]],
    ]);
    const [path,valid,method]=routes.get(action)||[];
    if(!valid) throw Error('Invalid owner operation.');
    return call(path,body,method);
   }
   if(typeof id!=='string'||!/^TPJ-[a-zA-Z0-9-]+$/.test(id))throw Error('Invalid order.');
   const base='business/orders/'+id+'/';
   if(action==='packet'&&!body)return call(base+'packet');
   if(!Number.isSafeInteger(body?.version)||body.version<1)throw Error('Reload this order.');
   if(action==='notes')return call('orders/'+id,{version:body.version,status:body.status,internalNotes:body.internalNotes},'PATCH');
   if(action==='correction')return call(base+action,{version:body.version,note:body.note});
   if(action==='stage'&&[null,'new','pending','confirmed','fulfilled','canceled'].includes(body.stage))return call(base+'manage',{action:'stage',stage:body.stage,version:body.version});
   if(action==='manage'&&['read','unread','archive','restore'].includes(body.action))return call(base+action,{version:body.version,action:body.action});
   throw Error('Action unavailable.');
 };
 async function allOrders(filters){
   const rows=[],ids=new Set();
   let offset=0;
   while(true){
     const page=await request.register('business/orders?'+new URLSearchParams({...filters,offset}));
     if(!Array.isArray(page.orders))throw Error('Incomplete order list.');
     for(const row of page.orders){
       if(!row.id||ids.has(row.id))throw Error('Order list changed. Refresh.');
       ids.add(row.id);rows.push(row);
     }
     if(page.nextOffset==null)return rows;
     if(!Number.isSafeInteger(page.nextOffset)||page.nextOffset<=offset||!page.orders.length)throw Error('Incomplete order list.');
     offset=page.nextOffset;
   }
 }
 request.directory=()=>allOrders({view:'records'});
 request.summary=async()=>{
   const start=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago'}).format(new Date());
   const until=new Date(Date.parse(start)+6*86400000).toISOString().slice(0,10);
   const [orders,alerts,inventory,sales,previous,ops,calendar,traffic]=await Promise.all([
     allOrders({view:'orders'}),allOrders({attention:'1'}),request('recipes').catch(()=>null),
     request('salesReport').catch(()=>null),call('site/overview?section=home-sales-comparison').catch(()=>null),
     call('site/overview?section=home-operations').catch(()=>null),request.calendar(start,until).catch(()=>null),
     request.traffic().catch(()=>null)
   ]);
   const rows=orders.filter(o=>!o.isTest),attention=alerts.filter(o=>!o.isTest);
   return {home:{...sales,volumeThrough:ops?.volumeThrough,volume:ops?.volume},previous,inventory,calendar,traffic,
     orders:{active:rows.filter(r=>!['fulfilled','canceled'].includes(r.stage)).length},operations:ops,
     attention:{total:attention.length,counts:{inquiry:attention.filter(r=>r.attentionReasons?.includes('New inquiry')).length,
       payment:attention.filter(r=>r.status==='payment_review').length,cancellation:attention.filter(r=>r.attentionReasons?.includes('Cancellation requested')).length,
       notification:attention.filter(r=>r.attentionReasons?.includes('Customer email failed')).length}}};
 };
 request.traffic=()=>call('site/overview?section=home-traffic');
 request.setTraffic=(version,enabled)=>call('site/traffic-settings',{version,enabled,acknowledged:true});
 request.websiteMessages=(destination,offset)=>call('site/website-messages?'+new URLSearchParams({destination,offset}));
 request.reviewMessage=(id,reviewed)=>call('site/website-messages',{id,reviewed});
 request.salesBreakdown=({from,to,group,source,rank='top',offset=0,weekStart=1,compare='',paging={}})=>call('site/overview?'+new URLSearchParams({section:'verified-sales',from,to,group,source,rank,offset,weekStart,compare,...Object.fromEntries(Object.entries(paging).map(([k,v])=>[k+'Offset',v]))}));
 request.reportClassify=body=>call('site/reports/classify',body);
 request.laborPeriod=(from,through)=>call('site/labor?'+new URLSearchParams({from,through}));
 request.directResults=filters=>call('site/direct-costs?'+new URLSearchParams(filters));
 request.notifications=filters=>call('notifications?'+new URLSearchParams(filters));
 request.riskRecords=filters=>call('site/risk?'+new URLSearchParams(filters));
 request.riskChange=body=>call('site/risk',body);
 request.disputeRecords=filters=>call('site/disputes?'+new URLSearchParams(filters));
 request.disputeChange=body=>call('site/disputes',body);
 request.giftApprovals=body=>call('site/gift-discount-approvals',body);
 request.loyaltyView=filters=>call('site/loyalty?'+new URLSearchParams(filters));
 request.loyaltyAction=body=>call('site/loyalty',body);
 request.reportReconcile=body=>call('site/reports/reconcile',body);
 request.calendar=(from,to)=>request.operation('calendar',from+'/'+to);
 return request;
}
export function signIn(host, resume) {
  host.innerHTML = `
    <form class="tpj-signin-form" autocomplete="off">

      <input
        type="password"
        name="adminKey"
        class="form-control tpj-signin-key"
        aria-label="Private admin key"
        required
        autocomplete="off">

      <button
        type="submit"
        class="btn tpj-signin-button">
        Unlock the Bakery
      </button>

      <output
        role="alert"
        class="tpj-signin-error">
      </output>

      <small>Private admin key · Locks after 15 minutes of inactivity</small></form>`;
  const form = host.querySelector('form');
  form.onsubmit = async (event) => {
    event.preventDefault();
    const key = form.elements[0].value.trim();
    form.reset();
    form.inert = true;
    try {
      const api = records(key);
      await api('config');
      await api.connect();
      if (!host.isConnected) return;
      connection = api;last=Date.now();touch();
      if(!location.hash)history.replaceState(null, '', '#home');
      resume();
    } catch (error) {
      form.querySelector('output').textContent = error.message;
      form.inert = false;
    }
  };
}
export function state() {
  return {
    dirty: false,
    report(message, error = false) {
      const out = document.querySelector('#connection-status');
      if (out) {
        out.textContent = message;
        out.classList.toggle('text-danger', error);
      }
    },
  };
}

export function download(value) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' }),
  );
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tpj-owner-recovery.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
