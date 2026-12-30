/* Optional aggregate page/draft-cart analytics. No tracking cookies, no visitor identifiers.
 * Uses the existing cart record only; the owner's opt-in and browser privacy signal both apply. */
(()=>{'use strict';const api='https://tpj-orders-api.business-c3f.workers.dev/api/site/traffic';
 if(window.top!==window.self||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1')return;
 const uuid=()=>crypto.randomUUID();let enabled=false;const page=location.pathname==='/index.html'?'/':location.pathname.replace(/^\/(events|sale)\/$/,'/$1');
 const publicPage=/^(?:\/|\/pages\/(?:shop|cake-builder|gallery|about|contact|faq|policies|privacy|terms|gift-cards)\.html|\/events|\/sale|\/pages\/offers\/[a-z0-9]+(?:-[a-z0-9]+)*)$/.test(page);if(!publicPage)return;
 let queue=Promise.resolve();const send=async(kind,id,extra={})=>{if(!enabled)return;try{await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,id,...extra}),credentials:'omit',cache:'no-store',keepalive:true,referrerPolicy:'no-referrer'});}catch{/* Analytics must never interrupt the storefront. */}};
 window.TPJTraffic={get enabled(){return enabled;},id:uuid,cart:(kind,id)=>{queue=queue.then(()=>send(kind,id));return queue;}};
 const id=uuid();fetch(api,{credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'}).then(r=>r.ok?r.json():null).then(r=>{enabled=r?.enabled===true;if(enabled)send('page',id,{page});}).catch(()=>{});
})();
