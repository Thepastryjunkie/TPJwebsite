import {ornament} from './brand.js';
export const fixture=false,samples=false,environment='Owner dashboard';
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
   if(path==='notifications'&&r.ok&&Array.isArray(result.notifications))return result;
   if(!r.ok||result.ok!==true)throw Error(result.error||result.message||'Owner data unavailable.');
   return result;
 }
 async function request(name,body){
   if(body!==undefined)throw Error('Saving this record is unavailable.');
   if(name==='notifications')return call('notifications');
   if(name==='config')return call('business/config');
   if(name==='orders')return call('business/orders');
   if(name==='media')return {assets:[],organizationEnabled:false,uploadEnabled:false,repositoryOnly:true};
   throw Error('This service is unavailable on the connected Worker.');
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
 request.connected=true;
 request.canCreate=false;
 request.register=path=>{
   const url=new URL(path,endpoint);
   if(!path.startsWith('business/orders?')||url.href!==endpoint+path||url.hash||
      [...url.searchParams.keys()].some(k=>!['q','offset','view','attention','archive','from','to'].includes(k)||url.searchParams.getAll(k).length!==1)||
      !/^\d{1,7}$/.test(url.searchParams.get('offset')||'0')||(url.searchParams.get('q')||'').length>120)
     throw Error('Invalid register query.');
   return call(path);
 };
 request.operation=(action,id,body)=>{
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
   const [rows,attention]=await Promise.all([allOrders({view:'orders'}),allOrders({attention:'1'})]);
   const start=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
   const until=new Date(Date.parse(start)+604800000).toISOString().slice(0,10);
   const days=new Map();
   for(const row of rows){
     if(row.fulfillmentDate>=start&&row.fulfillmentDate<until&&row.stage!=='fulfilled')
       days.set(row.fulfillmentDate,(days.get(row.fulfillmentDate)||0)+1);
   }
   return {calendar:{bookings:Array.from(days,([date,count])=>({date,count})),events:[]},orders:{active:rows.filter(r=>!r.isTest&&!['fulfilled','canceled'].includes(r.stage)).length},
     operations:{activity:rows.map(r=>({reference:r.reference,action:r.stage,area:r.isTest?'Test':'Order'}))},
     attention:{total:attention.length,counts:{inquiry:attention.filter(r=>r.attentionReasons?.includes('New inquiry')).length,
       payment:attention.filter(r=>r.status==='payment_review').length,cancellation:attention.filter(r=>r.attentionReasons?.includes('Cancellation requested')).length,
       notification:attention.filter(r=>r.attentionReasons?.includes('Customer email failed')).length}}};
 };
 request.calendar=async(from,to)=>{
   const [state,orders]=await Promise.all([request('config'),allOrders({from,to,archive:'not_archived'})]);
   const daily={};
   for(let d=from;d<=to;d=new Date(Date.parse(d)+86400000).toISOString().slice(0,10)){
     const blocked={allDay:state.config.blockedDates.includes(d),windows:(state.config.dateRules||[]).find(r=>r.date===d)?.windows||[]};
     daily[d]={blocked,conflicts:[],events:[],bookings:orders.filter(o=>o.fulfillmentDate===d&&o.stage!=='canceled').map(o=>({reference:o.reference||o.id,time:o.stage})),rules:[]};
   }
   return {daily,events:[],bookings:Object.entries(daily).filter(([,v])=>v.bookings.length).map(([date,v])=>({date,count:v.bookings.length}))};
 };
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
