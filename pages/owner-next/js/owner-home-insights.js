/* Read-only dashboard presentation adapters. No provider or record mutations. */
(function(root){
  'use strict';
  function trafficRows(views){
    if(!Array.isArray(views)||views.some(r=>typeof r.page!=='string'||!Number.isSafeInteger(r.views)||r.views<0))throw Error('Invalid traffic summary');
    const total=views.reduce((n,r)=>n+r.views,0);
    const sorted=views.filter(r=>r.views>0).sort((a,b)=>b.views-a.views||a.page.localeCompare(b.page));
    const rows=sorted.slice(0,4);const rest=sorted.slice(4).reduce((n,r)=>n+r.views,0);
    if(rest)rows.push({page:'Other pages',views:rest});
    return {total,rows:rows.map(r=>({...r,share:total?r.views/total*100:0}))};
  }
  function calendarRows(data){
    return [...data.bookings.map(r=>({date:r.date,label:r.count+' reservation'+(r.count===1?'':'s')})),...data.events.map(r=>({date:r.date,label:(r.title||'Event')+(r.publication==='published'?'':' · '+(r.publication||'Publication unknown'))}))].sort((a,b)=>a.date.localeCompare(b.date));
  }
  const attentionLabels={payment:'Payment reviews',cancellation:'Cancellation requests',notification:'Delivery issues',inquiry:'New inquiries'};
  function attentionRows(counts){
    if(!counts||Object.keys(attentionLabels).some(k=>!Number.isSafeInteger(counts[k])||counts[k]<0))throw Error('Action queue unavailable');
    return Object.entries(attentionLabels).map(([key,label])=>({key,label,count:counts[key]}));
  }
  function openNotifications(app,api,active,navigate){
    if(!active()||app.hidden)return;
    const previous=app.querySelector('[data-tpj-notification-dialog]');if(previous){previous.focus();return;}
    const el=(tag,content,cls)=>{const n=document.createElement(tag);if(content!=null)n.textContent=content;if(cls)n.className=cls;return n;};
    const dialog=el('dialog',null,'tpj-ui-dialog tpj-notification-dialog tpj-tabler');dialog.dataset.tpjNotificationDialog='';dialog.setAttribute('aria-label','Notifications and action queue');
    const header=el('header',null,'tpj-notification-header'),heading=el('h2','Needs Attention'),close=el('button','Close','btn btn-ghost-primary secondary');close.type='button';close.onclick=()=>dialog.close();header.append(heading,close);
    const status=el('p','Checking current action queue…','muted');status.setAttribute('role','status');const list=el('div',null,'tpj-notification-list');
    const footer=el('div',null,'actions'),refresh=el('button','Refresh','btn btn-outline-primary secondary'),open=el('button','Open action queue','btn btn-primary');refresh.type=open.type='button';open.onclick=()=>{dialog.close();navigate('attention');};footer.append(refresh,open);
    dialog.append(header,status,list,footer);app.append(dialog);dialog.addEventListener('close',()=>{dialog.remove();if(active()&&!app.hidden)document.getElementById('tpj-notifications')?.focus();},{once:true});dialog.showModal();close.focus();
    let seq=0;async function load(){const n=++seq,alive=()=>active()&&dialog.open&&dialog.isConnected&&n===seq;refresh.disabled=true;list.replaceChildren();status.textContent='Checking current action queue…';try{const result=await api('/api/admin/site/overview?section=attention');if(!alive())return;const rows=attentionRows(result.counts),total=rows.reduce((sum,r)=>sum+r.count,0);status.textContent=total?total+' unresolved action items. Resolve them in their owning records.':'No unresolved action items in the current queue.';for(const row of rows){const line=el('div',null,'tpj-notification-line');line.append(el('span',row.label),el('strong',String(row.count),'badge'));list.append(line);}}catch{if(alive())status.textContent='Action queue unavailable. Refresh to retry.';}finally{if(alive())refresh.disabled=false;}}
    refresh.onclick=load;load();
  }
  const api={trafficRows,calendarRows,attentionRows,openNotifications};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.TPJHomeInsights=api;
})(typeof window!=='undefined'?window:globalThis);
