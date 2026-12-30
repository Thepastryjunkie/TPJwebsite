import {escape as h,panel,toast} from './ui.js';

const weekdays=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const lanes={prep:'Prep',bake:'Bake',decorate:'Decorate',pack:'Pack'};
const time=(name,value,label)=>`<label class="form-label">${label}<input class="form-control" name="${name}" required pattern="(?:[01][0-9]|2[0-3]):[0-5][0-9]${name==='ends'?'|24:00':''}" placeholder="HH:MM" value="${h(value)}"></label>`;

export async function weeklyHours(api,refresh){
 const drawer=panel('Weekly business hours','<form id="weekly-hours">Loading hours…</form>',true);
 const form=document.querySelector('#weekly-hours');
 try{
  const {version,config}=await api('config');
  if(!form.isConnected)return;
  form.innerHTML='<p>Central time. Store hours are informational. Pickup and delivery hours apply to new requests and approvals. Use 24-hour times and leave closed days empty.</p>';
  const schedules={};
  for(const kind of ['store','pickup','delivery']){
   const saved=config.hours?.[kind],section=document.createElement('details');
   section.innerHTML=`<summary class="h3 text-capitalize">${kind}</summary><label class="form-check"><input class="form-check-input" type="checkbox" ${saved?'checked':''}> Set weekly hours</label><fieldset></fieldset>`;
   form.append(section);
   const check=section.querySelector('input'),list=section.querySelector('fieldset');
   check.onchange=()=>{list.disabled=list.hidden=!check.checked};
   check.onchange();
   const days=weekdays.map((day,i)=>{
    const group=document.createElement('div');
    group.className='border-bottom pb-2 mb-2';
    group.innerHTML=`<strong>${day}</strong> <button type="button" class="btn btn-sm">Add window</button>`;
    list.append(group);
    const add=({start='09:00',end='17:00'}={})=>{
     const row=document.createElement('div');
     row.className='d-flex align-items-center gap-2';
     row.innerHTML=time('starts',start,'Open')+time('ends',end,'Close')+'<button type="button" class="btn btn-sm" aria-label="Remove window">Remove</button>';
     row.querySelector('button').onclick=()=>row.remove();
     group.append(row);
    };
    group.querySelector('button').onclick=()=>add();
    for(const w of saved?.[i]||[])add(w);
    return group;
   });
   schedules[kind]=()=>check.checked?days.map(group=>Array.from(group.children).filter(row=>row.tagName==='DIV').map(row=>({start:row.querySelector('[name=starts]').value,end:row.querySelector('[name=ends]').value}))):null;
  }
  form.insertAdjacentHTML('beforeend','<button class="btn btn-primary my-3">Publish weekly hours</button><output class="d-block" role="alert"></output>');
  form.onsubmit=async e=>{
   e.preventDefault();
   const hours=Object.fromEntries(Object.entries(schedules).map(([k,read])=>[k,read()]));
   if(!confirm('Publish these hours for new requests and approvals? Existing reservations will remain on the calendar.'))return;
   form.inert=true;
   try{await api('config',{version,config:{...config,hours}});drawer.hide();toast('Weekly hours published');await refresh()}
   catch(err){form.querySelector('output').textContent=err.message}
   finally{form.inert=false}
  };
 }catch(err){form.textContent=err.message}
}

export function productionPlanner(host,api,refresh){
 let tasks=[],reservations=[],busy=false;
 async function save(data,form,drawer){
  if(busy)return;
  busy=true;
  if(form)form.inert=true;
  try{
   await api.operation('productionPlan',data.id,data);
   drawer?.hide();toast(data.action==='archive'?'Task archived':'Production schedule saved');
   await refresh();
  }catch(err){
   if(form)form.querySelector('output').textContent=err.message;
   else toast(err.message);
  }finally{busy=false;if(form)form.inert=false}
 }
 function edit(task={},date=task.date,booking){
  const current=task.request_id||booking?.request_id;
  const drawer=panel(task.id?'Edit production task':'New production task',`<form id="schedule-task">
   <label class="form-label">Task<input name="title" class="form-control" required maxlength="120" value="${h(task.title||'')}"></label>
   <label class="form-label">Production lane<select class="form-select" name="lane">${Object.entries(lanes).map(([key,label])=>`<option value="${key}" ${key===task.lane?'selected':''}>${label}</option>`).join('')}</select></label>
   <label class="form-label">Reservation<select class="form-select" name="requestId" ${task.id?'disabled':''}><option value="">Internal task</option></select></label>
   <label class="form-label">Production date<input class="form-control" name="date" type="date" value="${date||''}"></label>
   <small>Clear the date to move this task to Unplanned work.</small>
   <fieldset class="d-flex gap-2 mt-2">${time('starts',task.starts||'09:00','Start')}${time('ends',task.ends||'10:00','End')}</fieldset>
   <p>Central time. Production tasks do not reserve customer slots.</p>
   <button class="btn btn-primary">Save task</button> ${task.id?'<button type="button" class="btn" data-archive>Archive task</button>':''}
   <output role="alert" class="d-block"></output></form>`,true);
  const form=document.querySelector('#schedule-task'),fields=form.elements;
  for(const r of reservations)fields.requestId.add(new Option(r.date+' '+r.time+' '+(r.reference||r.request_id),r.request_id));
  if(current){
   fields.requestId.value=current;
   if(!fields.requestId.value)fields.requestId.add(new Option(task.reference||current,current,true,true));
  }
  fields.date.onchange=()=>form.querySelector('fieldset').disabled=!fields.date.value;
  fields.date.onchange();
  form.onsubmit=e=>{
   e.preventDefault();
   save({action:task.id?'update':'create',id:task.id||crypto.randomUUID(),version:task.version||0,requestId:fields.requestId.value||null,
    lane:fields.lane.value,title:fields.title.value,date:fields.date.value||null,starts:fields.date.value?fields.starts.value:null,ends:fields.date.value?fields.ends.value:null},form,drawer);
  };
  if(task.id)form.querySelector('[data-archive]').onclick=()=>{
   if(confirm('Archive this production task?'))save({action:'archive',id:task.id,version:task.version},form,drawer);
  };
 }
 const taskButton=t=>`<button type="button" draggable="true" class="btn btn-sm text-wrap text-start" data-task="${t.id}">${t.date?t.date+' '+t.starts+'–'+t.ends+' · ':''}${lanes[t.lane]} · ${h(t.title)}${t.reference?' · '+h(t.reference):''}</button>`;
 host.addEventListener('dragstart',e=>{
  if(e.target.dataset.task)e.dataTransfer.setData('application/x-tpj-task',e.target.dataset.task);
 });
 host.addEventListener('dragover',e=>{
  if(e.target.closest('[data-date],[data-unscheduled]')&&e.dataTransfer.types.includes('application/x-tpj-task'))e.preventDefault();
 });
 host.addEventListener('drop',e=>{
  const target=e.target.closest('[data-date],[data-unscheduled]'),task=tasks.find(t=>t.id===e.dataTransfer.getData('application/x-tpj-task'));
  if(!target||!task)return;
  e.preventDefault();
  const date=target.dataset.date||null;
  if(date===task.date)return;
  if(date&&!task.starts)return edit(task,date);
  save({action:'update',id:task.id,version:task.version,title:task.title,lane:task.lane,requestId:task.request_id,date,starts:date?task.starts:null,ends:date?task.ends:null});
 });
 return (root,plan,daily,selected)=>{
  tasks=plan.tasks;reservations=Object.values(daily).flatMap(d=>d.bookings);
  const unplanned=reservations.filter(r=>!plan.linked.includes(r.request_id));
  root.innerHTML=`<section class="card card-body my-3"><div class="d-flex align-items-center gap-2"><h2>Production planning</h2><button class="btn btn-primary ms-auto" data-create>New task</button></div>
  <p>Drag a task to a calendar date or select it to edit the schedule.</p>
  ${plan.limited?'<p class="alert alert-warning">Showing the first 500 tasks. Select a shorter period.</p>':''}
  <div class="bg-light p-3 mb-2" data-unscheduled><h3>Unplanned work</h3><div class="d-flex gap-2 flex-wrap">
  ${tasks.filter(t=>!t.date).map(taskButton).join('')}${unplanned.map((r,i)=>`<button class="btn btn-sm" data-plan="${i}">Plan ${h(r.reference||r.request_id)} · ${r.date} ${r.time}</button>`).join('')}
  ${!unplanned.length&&!tasks.some(t=>!t.date)?'No unplanned work':''}</div></div>
  <h3>Scheduled tasks</h3><div class="d-flex gap-2 flex-wrap">${tasks.filter(t=>t.date).map(taskButton).join('')||'No scheduled tasks in this period'}</div></section>`;
  root.onclick=e=>{
   e.stopPropagation();
   const b=e.target.closest('button');if(!b)return;
   if(b.hasAttribute('data-create'))edit({},selected());
   else if(b.dataset.task)edit(tasks.find(t=>t.id===b.dataset.task));
   else if(b.dataset.plan)edit({},selected(),unplanned[b.dataset.plan]);
  };
 };
}
