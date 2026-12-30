export function controls(root){
  root.classList.add('owner-actions');
  function decorate(node){
    if(!node.querySelectorAll)return;
    for(const field of [node,...node.querySelectorAll('input,select,textarea,button')]){
      if(field.matches('button'))field.classList.add('btn',field.type==='submit'?'btn-primary':'btn-outline-primary');
      else if(field.matches('select'))field.classList.add('form-select');
      else if(field.matches('input[type=checkbox]'))field.classList.add('form-check-input');
      else if(field.matches('input:not([type=hidden]),textarea'))field.classList.add('form-control');
    }
  }
  decorate(root);
  const watcher=new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(decorate)));
  watcher.observe(root,{childList:true,subtree:true});
  root.addEventListener('invalid',event=>{
    for(let node=event.target;node&&node!==root;node=node.parentElement)if(node.tagName==='DETAILS')node.open=true;
  },true);
}
export function connection(status){
 if(status.environment==='sandbox')return 'Square sandbox · Live payments are off';
 const live=status.environment==='production';
 return live?'Production · Payments '+(status.paymentsEnabled?'enabled':'disabled')+' · Location '+(status.locationVerified?'verified':'unverified')+' · Webhook '+(status.webhookConfigured&&status.lastWebhook?'verified':'unverified'):'Production payment connection unavailable.';
}
