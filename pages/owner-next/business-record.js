import {invoiceStock} from './invoice-stock.js';
import {configureInvoiceItem} from './invoice-picker.js';
import { escape as esc, panel } from './ui.js';

const money = n => Number.isSafeInteger(n) ? (n/100).toLocaleString('en-US',{style:'currency',currency:'USD'}) : 'Unavailable';
const uid = () => crypto.randomUUID();
const field = (name,label,v='',attrs='required') => `<label class="form-label mb-2">${label}<input class="form-control" name="${name}" value="${esc(v??'')}" ${attrs}></label>`;
const dollars = (name,label,cents,min=0) => field(name,label,cents==null?'':(cents/100).toFixed(2),`type="number" min="${min}" max="50000" step=".01" required`);
const cents = v => Math.round(Number(v)*100);
const note = field('note','Reason','','required minlength="3" maxlength="180"');
const ack = '<label class="form-check"><input type="checkbox" required class="form-check-input">I confirm this entry.</label>';
const btn = (name,label) => `<button type="button" class="btn btn-outline-primary" data-task="${name}">${label}</button>`;
const form = (name,label,fields,confirm=false) => `<form class="card card-body mb-3" data-task="${name}">${fields}${confirm?ack:''}<button class="btn btn-primary">${label}</button></form>`;
const list = (title,rows,render) => `<h3 class="mt-3">${title}</h3>${rows?.length?rows.map(r=>'<div class="border-bottom py-2 text-break">'+render(r)+'</div>').join(''):rows?'No entries':'Unavailable'}`;
const summary = entries => `<dl class="row">${Object.entries(entries).map(([k,v])=>`<dt class="col-5">${k}</dt><dd class="col-7 text-break">${esc(v??'Unavailable')}</dd>`).join('')}</dl>`;

export function destination(path,row){
  if(path==='business/orders'||row.request_id)return ['packet',row.request_id||row.id];
  if(path==='site/overview'||path==='site/loyalty'&&row.email)return ['customer',row.email];
  if(row.record_kind==='draft')return ['draft',row.id];
  if(row.record_kind==='independent')return ['invoice',row.id];
  if(row.source==='independent_cash')return ['cash',row.reference.slice(5)];
  if(path==='site/standalone-labels')return ['labels',row.id];
  if(path==='business/transactions')return ['movement',row.id];
}

export async function openBusinessRecord(api,refresh,kind,id,row){
  const modal=panel('Business record','<div data-body></div><output role="alert" class="text-danger"></output>');
  const newId=uid;
  const root=document.querySelector('#dialog [data-body]'),error=root.nextElementSibling;
  root.closest('.modal-dialog').classList.add('modal-lg');
  const op=api.operation;
  const find=s=>root.querySelector(s);
  let busy=false;

  function task(name,fn){
    const el=find('[data-task="'+name+'"]');
    if(!el)return;
    const key=uid();

    el[el.tagName==='FORM'?'onsubmit':'onclick']=async event=>{
      event.preventDefault();
      if(busy)return;
      busy=root.inert=true;
      error.textContent='';
      try{
        await fn(el.tagName==='FORM'?Object.fromEntries(new FormData(el)):{},key,el);
      }catch(e){error.textContent=e.message;error.scrollIntoView({block:'nearest'});}
      finally{busy=root.inert=false;}
    };
  }
  async function save(action,body,next=action){
    await op(action,id,body);
    if(!root.isConnected)return;
    refresh();
    await show(next);
  }
  async function show(type){
    root.innerHTML='<div class="spinner-border" role="status"></div>';
    if(type==='close'){modal.hide();return;}
    if(type==='movement'){
      root.innerHTML=summary({Reference:row.reference,Kind:row.kind,Source:row.source,Status:row.status,Method:row.method,Movement:money(row.amount_cents),Tip:money(row.tip_cents),Recorded:row.occurred_at});
      return;
    }
    if(type==='newCash'){
      id=newId();
      root.innerHTML=form('receive','Record independent cash',field('customer','Customer','','maxlength="150"')+field('email','Email','','type="email"')+field('description','Description')+dollars('amount','Amount received',null,.01),true);
      task('receive',v=>save('cash',{action:'receive',operationKey:id,acknowledged:true,customer:v.customer,email:v.email,description:v.description,amountCents:cents(v.amount)}));
      return;
    }
    if(type==='draft'){
      const draft=id?await op(type,id):{version:0,content:{serviceDate:'',dueDate:'',message:'',lines:[]}};
      id ||= newId();
      const catalog=await op('catalog');
      draftEditor(root,draft,catalog,task,()=>api('config'),body=>op('catalog','',body),content=>op('previewDiscount',id,{id,version:draft.version,action:'preview-discount',content}),(content)=>save('draft',{id,version:draft.version,content}),()=>save('invoice',{action:'issue',id,version:draft.version,acknowledged:true}));
      return;
    }
    if(type==='labels'){
      const data=id?await op(type,id):{version:0};
      id ||= 'LABEL-'+newId();
      labelEditor(root,id,data,task,content=>save(type,{content,version:data.version}));
      return;
    }
    const data=await op(type,id);
    if(type==='cash'){
      const r=data.receipt;
      root.innerHTML=summary({Reference:r.reference,Customer:r.customer,Description:r.description,Received:money(r.amount_cents),Refunded:money(r.refundedCents),Net:money(r.netCents)})+
        list('Cash returns',data.refunds,f=>esc(f.reason)+' · '+money(f.amount_cents))+
        (r.netCents>0?form('refund','Return cash',dollars('amount','Refund',r.netCents,.01)+note,true):'');
      task('refund',(v,key)=>save(type,{action:'refund',operationKey:key,acknowledged:true,receiptId:id,amountCents:cents(v.amount),priorRefundedCents:r.refundedCents,reason:v.note}));
    }
    if(type==='invoice'){
      const i=data.invoice;
      const receipts=data.activity.filter(a=>a.action==='cash').map(a=>({...a,left:a.amount_cents-data.activity.filter(f=>f.receipt_id===a.id&&f.action==='refund').reduce((s,f)=>s+f.amount_cents,0)})).filter(a=>a.left>0);
      root.innerHTML=summary({Reference:i.reference,Customer:i.content.customer,Title:i.content.title,Due:i.content.dueDate,Billed:money(i.total_cents),'Net collected':money(i.net_cents),Refunded:money(i.refunded_cents),Outstanding:i.canceled_at?'Canceled':money(i.balance)})+
        list('Issued items',i.content.lines,l=>esc(l.name)+' x '+l.quantity+' - '+money(l.quantity*l.unitCents-l.discountCents)+
          (l.description?'<p class="text-break">'+esc(l.description)+'</p>':'')+
          (l.modifierSelections||[]).map(m=>'<p>'+esc(m.name)+' - '+esc(m.option)+'</p>').join('')+
          (l.modifierEvidence||[]).map(m=>'<small class="d-block">'+esc(m.disclosure?.reviewed?[...(m.disclosure.contains||[]),m.disclosure.additionalInfo,m.disclosure.refrigerated?'Keep refrigerated':''].filter(Boolean).join(', '):'Review allergens and storage')+'</small>').join(''))+
        list('Activity',data.activity,a=>esc(a.action)+' · '+money(a.amount_cents)+' · '+esc(a.note||a.created_at))+
        (!i.canceled_at&&i.balance>0?form('cash','Record cash',dollars('amount','Amount received',i.balance,.01),true):'')+
        (receipts.length?form('refund','Refund cash',`<label class="form-label">Original receipt<select class="form-select" name="receipt">${receipts.map(r=>`<option value="${esc(r.id)}">${esc(r.created_at)} · ${money(r.left)} available</option>`).join('')}</select></label>`+dollars('amount','Refund',null,.01)+note,true):'')+
        (!i.canceled_at&&!i.net_cents?form('cancel','Cancel invoice',note,true):'');
      const stock=document.createElement('section');
      stock.className='card card-body my-2';
      root.insertBefore(stock,root.querySelector('form'));
      invoiceStock(stock,id,op,refresh).catch(err=>stock.textContent=err.message);
      for(const action of ['cash','refund','cancel'])task(action,(v,key)=>save(type,{action,id,operationKey:key,acknowledged:true,amountCents:v.amount?cents(v.amount):0,note:v.note,receiptId:v.receipt,version:i.version}));
    }
    if(type==='customer'){
      const d=data;
      root.innerHTML=summary({Customer:d.customer.name,Email:id,Orders:d.orderCount,Tickets:d.ticketCount,Points:d.loyalty?.points})+
        form('note','Save private note',field('note','Customer note','','required maxlength="2000"'))+
        list('Notes',d.notes.rows,r=>esc(r.note))+
        list('Orders',d.orders,r=>esc(r.reference||r.id)+' · '+esc(r.status))+
        list('Transactions',d.transactions.rows,r=>esc(r.reference)+' · '+esc(r.kind)+' · '+money(r.amount_cents))+
        list('Invoices',d.invoices.rows,r=>esc(r.title)+' · '+money(r.total_cents))+
        list('Agreements',d.contracts.rows,r=>esc(r.status))+
        list('Notifications',d.messages.rows,r=>esc(r.event_key)+' · '+esc(r.state));
      task('note',(v,key)=>save('note',{action:'add',id:key,email:id,note:v.note},type));
    }

  }
  try{
    await show(kind);

  }catch(e){root.replaceChildren();error.textContent=e.message;}
}

function draftEditor(root,draft,catalog,task,loadConfig,verify,preview,save,issue){
  const c=draft.content;
  if(c.contract||draft.issuedAt||draft.archivedAt)throw Error('Protected invoice. Preserve existing contract, discount or issued terms.');
  if(c.ruleDiscount){
    root.innerHTML=summary({Customer:c.customer,Email:c.email,Discount:money(c.ruleDiscount.cents),Total:money(c.lines.reduce((n,l)=>n+l.unitCents*l.quantity-l.discountCents,0)+c.taxCents+c.rushCents+c.deliveryCents-(c.ruleDiscount.postTaxCents||0))})+
      list('Saved items',c.lines,l=>esc(l.name)+' × '+l.quantity+' · '+money(l.unitCents))+
      form('issue','Issue saved version '+draft.version,'<p>Freeze the invoice and claim its applied discount.</p>',true);
    task('issue',issue);return;
  }
  root.innerHTML=form('save','Save draft',
    field('title','Invoice title',c.title)+field('customer','Customer',c.customer)+field('email','Email',c.email,'type="email" required')+
    field('dueDate','Due date',c.dueDate,'type="date" required')+
    `<div data-lines></div><div data-picker></div><label class="form-label">Catalog<select class="form-select" data-choice><option value="">Custom line</option>${catalog.items.map((p,i)=>`<option value="${i}">${esc(p.name)} · ${money(p.unitCents)}</option>`).join('')}</select></label>${btn('line','Add line')}`+
    dollars('tax','Tax',c.taxCents??0)+dollars('delivery','Delivery',c.deliveryCents??0)+dollars('rush','Rush',c.rushCents??0)+
    '<label class="form-label">Invoice discount<select name="discountMode" class="form-select"><option value="none">None</option><option value="code">Code</option><option value="automatic">Automatic</option><option value="manual">Manual rule</option></select></label>'+field('discountCode','Discount / rule code','','maxlength="24"')+field('discountValue','Variable discount value (dollars or percent per saved rule)','','type="number" min=".01" step=".01"')+
    '<label class="form-check"><input class="form-check-input" type="checkbox" name="eligible"> This purchase excludes gift cards and stored value</label>'+
    '<output class="h3" data-total></output>')+
    (draft.version?form('issue','Issue saved version '+draft.version,'<p>Freeze this invoice without sending it.</p>',true):'');
  const lines=root.querySelector('[data-lines]');
  const read=()=>Array.from(lines.children,el=>el.read());
  function totals(){
    const f=root.querySelector('form').elements;
    const total=read().reduce((s,l)=>s+l.quantity*l.unitCents-l.discountCents,0)+cents(f.tax.value)+cents(f.delivery.value)+cents(f.rush.value);
    root.querySelector('[data-total]').textContent='Draft total '+money(total);
  }
  function dirty(){
    root.querySelector('[data-task="issue"] button')?.setAttribute('disabled','');
    totals();
  }
  function add(l={},existing=false,selection=null){
    const el=document.createElement('fieldset'),ref=l.catalogRef;
    el.className='border rounded p-2 mb-2';
    const groups=selection?.modifierGroups||(ref&&!existing?catalog.modifierGroups[ref.key]||[]:[]);
    const extra=(g,o)=>(g.prices?.[o]||0)*(ref?.components?.find(c=>c.key===g.target)?.count??ref?.unitsPerPackage??1);
    el.innerHTML=field('item','Item',l.name,ref?'readonly':'required')+
      field('quantity','Quantity',l.quantity??1,'required type="number" min="1" max="1000"')+
      dollars('price','Unit price',l.unitCents)+dollars('discount','Line discount',l.discountCents??0)+
      (l.modifierSelections||[]).map(x=>`<p>${esc(x.name)} · ${esc(x.option)}</p>`).join('')+
      (ref?.description?'<p class="text-break">'+esc(ref.description)+'</p>':'')+
      groups.map(g=>`<label class="form-label">${esc([g.targetLabel,g.name].filter(Boolean).join(' - '))}${g.required?' (required)':''}<select class="form-select" ${g.required?'required':''}><option value="">${g.required?'Choose an option':'None'}</option>${g.options.map(o=>`<option value="${esc(o)}">${esc(o)}${extra(g,o)?' + '+money(extra(g,o)):''}</option>`).join('')}</select></label>`).join('')+
      '<button type="button" class="btn btn-outline-danger">Remove line</button>';
    el.querySelector('button').onclick=()=>{el.remove();dirty();};
    if(groups.some(g=>Object.keys(g.prices||{}).length)){
      const price=el.querySelector('[name=price]');
      price.readOnly=true;
      el.addEventListener('input',()=>{
       price.value=((ref.unitCents+Array.from(el.querySelectorAll('select')).reduce((sum,x,i)=>sum+extra(groups[i],x.value),0))/100).toFixed(2);
      });
    }
    el.read=()=>{
      const f=el.elements;
      const choices=Array.from(el.querySelectorAll('select'),(s,i)=>({id:groups[i].id,option:s.value,...(groups[i].target?{target:groups[i].target}:{})})).filter(x=>x.option);
      return {...l,name:el.querySelector('[name=item]').value,quantity:Number(f.quantity.value),unitCents:cents(f.price.value),discountCents:cents(f.discount.value),
        ...(choices.length?{modifierSelections:choices,modifierRevision:selection?.modifierRevision??catalog.modifierRevision}:{})};
    };
    lines.append(el);
  }
  configureInvoiceItem(root.querySelector('[data-picker]'),catalog,verify,(...args)=>{add(...args);dirty();lines.lastElementChild.scrollIntoView({block:'nearest'})},money);
  c.lines.forEach(l=>add(l,true));
  root.querySelector('form').oninput=dirty;
  totals();
  task('line',()=>{
    const ref=catalog.items[root.querySelector('[data-choice]').value];
    add(ref?{name:ref.name,unitCents:ref.unitCents,catalogRef:ref,description:ref.description}:{});
    dirty();
  });
  task('save',async v=>{
    if(!lines.children.length)throw Error('Add an invoice line.');
    const content={...c,title:v.title,customer:v.customer,email:v.email,dueDate:v.dueDate,lines:read(),taxCents:cents(v.tax),deliveryCents:cents(v.delivery),rushCents:cents(v.rush)};
    const mode=v.discountMode==='none'&&v.discountCode.trim()?'code':v.discountMode;
    if(mode!=='none'){
      if(mode!=='automatic'&&!v.discountCode.trim())throw Error('Choose a valid discount code or rule.');
      content.discountSelection={mode,...(mode!=='automatic'?{code:v.discountCode.trim()}:{}),eligiblePurchase:!!v.eligible};
      if(mode==='manual'&&v.discountValue){const {config}=await loadConfig();const rule=(config.discountCodes||[]).find(o=>o.code===v.discountCode.trim().toUpperCase());if(!rule)throw Error('Choose an existing manual discount rule.');content.discountSelection.value=rule.amountType==='variable_fixed'?cents(v.discountValue):Number(v.discountValue);}
      const {ruleDiscount,totalCents}=await preview(content);
      if(!confirm('Save a discount of '+money(ruleDiscount.cents)+' and freeze these draft lines at '+money(totalCents)+'?'))return;
      content.discountFingerprint=ruleDiscount.fingerprint;
      content.lines.forEach((line,i)=>line.discountCents=ruleDiscount.allocations[i]);
    }
    return save(content);
  });
  task('issue',issue);
}

function labelEditor(root,id,d,task,save){
  const c=d.content||{},b=c.business||{};
  root.innerHTML=form('save','Save label version',
    field('business','Business',b.name)+field('registrationId','Registration',b.registrationId,'')+
    field('email','Business email',b.email,'type="email"')+field('phone','Phone',b.phone,'')+
    field('productionDate','Production date',c.productionDate,'type="date" required')+
    (c.items||[{}]).map((l,i)=>`<fieldset class="border rounded p-2 mb-3">${field('title'+i,'Product',l.title)}${field('copies'+i,'Copies',l.copies??1,'type="number" min="0" max="100" required')}
    ${['ingredients','contains','additionalInfo','storage'].map(k=>`<label class="form-label">${k}<textarea class="form-control" name="${k+i}">${esc(l[k]||'')}</textarea></label>`).join('')}
    <label><input type="checkbox" name="cold${i}" ${l.cold?'checked':''}> Refrigerate</label>
    <label><input type="checkbox" name="reviewed${i}" ${l.reviewed?'checked':''}> Disclosures reviewed</label></fieldset>`).join(''))+
    list('Saved versions',d.versions||[],r=>esc(r.version)+' · '+esc(r.created_at));
  task('save',v=>save({reference:id,version:1,productionDate:v.productionDate,business:{name:v.business,registrationId:v.registrationId,email:v.email,phone:v.phone},
    items:(c.items||[{}]).map((_,i)=>({title:v['title'+i],copies:Number(v['copies'+i]),ingredients:v['ingredients'+i],contains:v['contains'+i],additionalInfo:v['additionalInfo'+i],storage:v['storage'+i],cold:!!v['cold'+i],reviewed:!!v['reviewed'+i]}))}));
}
