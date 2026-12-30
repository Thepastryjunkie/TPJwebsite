import {escape} from './ui.js';
export const defaultFields=()=>[
 {id:'name',label:'Name',type:'text',required:true},
 {id:'email',label:'Email',type:'email',required:true},
 {id:'message',label:'Message',type:'textarea',required:true}
];
export function formControls(host,block,changed){
 const form=structuredClone(block.form||{destination:'contact',confirmation:'The Pastry Junkie has received your message.',fields:defaultFields()});
 const box=document.createElement('div');
 box.className='border rounded p-2 my-2';
 host.append(box);
 const commit=()=>{block.form=structuredClone(form);changed()};
 const render=()=>{
  box.innerHTML=`<label class="form-label">Website inbox<select class="form-select" data-destination><option value="contact">Contact</option><option value="events">Events</option><option value="orders">Orders</option></select></label>
   <label class="form-label">Confirmation message<textarea required maxlength="600" class="form-control">${escape(form.confirmation)}</textarea></label>
   <h4>Form fields</h4><div data-fields></div><button class="btn btn-sm" type="button" data-add-field>Add field</button>`;
  const select=box.querySelector('select');
  select.value=form.destination;
  select.onchange=()=>{form.destination=select.value;commit()};
  box.querySelector('textarea').oninput=e=>{form.confirmation=e.target.value;commit()};
  const add=box.querySelector('[data-add-field]');
  add.disabled=form.fields.length>=12;
  add.onclick=()=>{
   form.fields.push({id:'field-'+crypto.randomUUID().slice(0,12),type:'text',required:false,label:'New field'});commit();render();
  };
  form.fields.forEach((field,i)=>{
   const row=document.createElement('div');
   row.className='border-top py-2';
   row.innerHTML=`<label class="form-label">Label<input class="form-control" required maxlength="100" value="${escape(field.label)}"></label>
   <label class="form-label">Field type<select class="form-select">${['text','email','tel','textarea','date','number','select','checkbox'].map(t=>'<option>'+t+'</option>').join('')}</select></label>
   ${field.type==='select'?'<label class="form-label">Options, one per line<textarea required class="form-control">'+escape(field.options.join('\n'))+'</textarea></label>':''}
   <label class="form-check"><input type="checkbox" class="form-check-input" ${field.required?'checked':''}> Required</label>
   <button class="btn btn-sm" type="button" data-up ${i?'':'disabled'}>Move up</button>
   <button class="btn btn-sm" type="button" data-remove-field ${form.fields.length===1?'disabled':''}>Remove</button>`;
   const type=row.querySelector('select');
   type.value=field.type;
   type.onchange=()=>{
    field.type=type.value;
    if(field.type==='select')field.options=['Option 1','Option 2'];else delete field.options;
    commit();render();
   };
   row.querySelector('input').oninput=e=>{field.label=e.target.value;commit()};
   row.querySelector('[type=checkbox]').onchange=e=>{field.required=e.target.checked;commit()};
   if(field.type==='select')row.querySelector('textarea').oninput=e=>{field.options=e.target.value.split('\n');commit()};
   row.querySelector('[data-up]').onclick=()=>{form.fields.splice(i-1,2,field,form.fields[i-1]);commit();render()};
   row.querySelector('[data-remove-field]').onclick=()=>{form.fields.splice(i,1);commit();render()};
   box.querySelector('[data-fields]').append(row);
  });
 };
 render();
}

export function existingForms(host,key,design,changed){
 host.replaceChildren();
 if(['policies','privacy','terms','cakes'].includes(key))return;
 const add=document.createElement('button');
 add.className='btn btn-sm my-2';add.textContent='Add contact form';
 add.disabled=design.blocks?.length>=20;
 add.onclick=()=>{
  (design.blocks??=[]).push({id:crypto.randomUUID(),type:'form',visible:true,heading:'Contact us',body:''});
  changed();existingForms(host,key,design,changed);
 };
 host.append(add);
 for(const block of design.blocks||[]){
  if(block.type!=='form')continue;
  const row=document.createElement('details');
  row.innerHTML=`<summary>${escape(block.heading||'Contact form')}</summary>
   <label class="form-label">Heading<input maxlength="120" class="form-control" value="${escape(block.heading)}"></label>
   <label class="form-label">Instructions<textarea maxlength="1600" class="form-control">${escape(block.body)}</textarea></label>
   <label class="form-check"><input type="checkbox" class="form-check-input" ${block.visible?'checked':''}> Show form</label>`;
  row.querySelector('input').oninput=e=>{block.heading=e.target.value;row.querySelector('summary').textContent=block.heading||'Contact form';changed()};
  row.querySelector('textarea').oninput=e=>{block.body=e.target.value;changed()};
  row.querySelector('[type=checkbox]').onchange=e=>{block.visible=e.target.checked;changed()};
  formControls(row,block,changed);
  host.append(row);
 }
}
