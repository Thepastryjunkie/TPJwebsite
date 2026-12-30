/* Optional email proof for private discounts. Secrets remain in memory, never URLs or storage. */
window.TPJDiscountVerification=(()=>{
 'use strict';
 function mount({host,email,scope,apiBase,onChange=()=>{}}){
  const create=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
  const details=create('details'),summary=create('summary','Verify email for private offers (optional)'),note=create('p','Use the email entered for this purchase or inquiry. Public discounts do not require verification.'),send=create('button','Send verification code'),label=create('label','Six-digit email code'),code=create('input'),verify=create('button','Verify email'),status=create('p');
  send.type=verify.type='button';send.className=verify.className='secondary';code.type='text';code.inputMode='numeric';code.maxLength=6;code.autocomplete='one-time-code';code.disabled=true;verify.disabled=true;label.append(code);status.setAttribute('role','status');details.append(summary,note,send,label,verify,status);host.append(details);
  let challenge='',proof='',bound='',expires=0,revision=0,busy=false;
  const normalized=()=>String(email.value||'').trim().toLowerCase();
  const get=()=>proof&&bound===normalized()&&Date.now()<expires?proof:'';
  const refresh=()=>{send.disabled=busy||email.disabled;verify.disabled=busy||!challenge||!!get()||email.disabled;code.disabled=verify.disabled;};
  const reset=()=>{const had=!!(challenge||proof||busy);revision++;challenge=proof=bound='';expires=0;code.value='';status.textContent='';busy=false;refresh();if(had)onChange();};
  email.addEventListener('input',reset);
  async function request(action,body){const r=await fetch(apiBase+'/api/site/discount-verification/'+action,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({scope,...body})});const d=await r.json();if(!r.ok||!d.ok)throw Error(d.error||'Email verification could not be confirmed.');return d;}
  send.onclick=async()=>{if(busy||email.disabled)return;if(!normalized()||!email.checkValidity()){status.textContent='Enter a valid buyer email first.';return;}const n=++revision;bound=normalized();challenge=proof='';expires=0;code.value='';busy=true;refresh();onChange();try{const r=await request('start',{email:bound});if(n!==revision||bound!==normalized())return;challenge=r.challengeId;status.textContent='Check your email for the six-digit code.';}catch(e){if(n===revision)status.textContent=e.message;}finally{if(n===revision){busy=false;refresh();}}};
  verify.onclick=async()=>{if(busy||email.disabled||!challenge||!/^\d{6}$/.test(code.value.trim())){status.textContent='Enter the six-digit code.';return;}const n=++revision;busy=true;refresh();try{const r=await request('verify',{email:bound,challengeId:challenge,code:code.value.trim()});if(n!==revision||bound!==normalized())return;proof=r.proof;expires=Date.parse(r.expiresAt);challenge='';code.value='';status.textContent='Email verified for private offers for 30 minutes.';onChange();}catch(e){if(n===revision)status.textContent=e.message;}finally{if(n===revision){busy=false;refresh();}}};
  code.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();verify.click();}});
  return {get,reset,disable:()=>{send.disabled=verify.disabled=code.disabled=true;}};
 }
 return {mount};
})();
