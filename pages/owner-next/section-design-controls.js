import {escape} from './ui.js';
import {families,fontSearch} from './typefaces.js';
import {assetPicker} from './record-assets.js';
import * as presets from './creative-presets.js';
const title=k=>k.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase());
const tables={headingEffect:presets.TPJ_CREATIVE_EFFECTS,buttonPreset:presets.TPJ_CREATIVE_BUTTONS,motion:presets.TPJ_CREATIVE_MOTIONS,layoutPreset:presets.TPJ_CREATIVE_LAYOUTS,imageRatio:presets.TPJ_CREATIVE_RATIOS,imageFrame:presets.TPJ_CREATIVE_FRAMES,imageFilter:presets.TPJ_CREATIVE_FILTERS,imageSide:{left:'',right:''}};
const shadows=Object.keys(presets.TPJ77_SHADOWS);
const options=values=>values.map(v=>`<option value="${escape(v)}">${escape(v)}</option>`).join('');
export function sectionDesignControls(host,block,library,changed,repaint){
 const section=document.createElement('details');section.className='my-2';section.innerHTML='<summary>Advanced section design</summary><p class="small text-secondary">Settings are saved with this section. Use Storefront preview to see the rendered design.</p>';host.append(section);
 const form=document.createElement('div');form.className='row g-2';section.append(form);
 function field(parent,obj,key,label,spec,commit=()=>{}){
  const wrap=document.createElement('label');wrap.className='col-6 form-label';wrap.textContent=label;
  const current=obj[key],choice=Array.isArray(spec)&&typeof spec[0]==='string',range=Array.isArray(spec)&&!choice;
  const input=document.createElement(choice?'select':'input');input.className=choice?'form-select':'form-control';input.setAttribute('aria-label',label);
  if(choice)input.innerHTML='<option value="">Inherit</option>'+options(spec);
  else if(range){input.type='number';input.min=spec[0];input.max=spec[1];input.step='1';input.placeholder='Inherit';}
  else{input.type='text';if(spec==='color'){input.pattern='#[0-9a-fA-F]{6}';input.placeholder='#ffffff';}else if(typeof spec==='number')input.maxLength=spec;}
  input.value=current??'';wrap.append(input);parent.append(wrap);
  input.onchange=()=>{if(!input.reportValidity())return;if(!input.value)delete obj[key];else obj[key]=range?input.valueAsNumber:input.value;commit();changed();};return input;
 }
 const look=block.look||{},creative=block.creative||{};
 const saveLook=()=>{block.look=look;},saveCreative=()=>{block.creative=creative;};
 field(form,block,'name','Section name',60);
 field(form,block,'arrangement','Section arrangement',['editorial','centered','split','rail','feature']);
 for(const [key,spec] of Object.entries({shadow:shadows,borderWidth:[0,12],borderStyle:['solid','dashed','dotted','double'],borderColor:'color',opacity:[20,100],marginTop:[0,160],marginBottom:[0,160],minHeight:[0,900],gradientAngle:[0,360]}))field(form,look,key,title(key),spec,saveLook);
 const background=document.createElement('details');background.className='my-2';background.innerHTML='<summary>Background artwork</summary>';section.append(background);
 const grid=document.createElement('div');grid.className='row g-2';background.append(grid);
 for(const [key,spec] of Object.entries({bgX:[0,100],bgY:[0,100],bgSize:['cover','contain'],overlay:'color',overlayOpacity:[0,90]}))field(grid,look,key,title(key),spec,saveLook);
 const note=document.createElement('p');note.textContent=look.bgAsset?('Selected background: '+(library.assets.find(a=>a.id===look.bgAsset)?.name||look.bgAsset)):look.bgArt?'Starter background: '+look.bgArt:'No background image';background.append(note);
 const clear=document.createElement('button');clear.type='button';clear.className='btn btn-sm';clear.textContent='Clear background image';clear.onclick=()=>{delete look.bgAsset;delete look.bgArt;saveLook();changed();repaint();};background.append(clear);
 const pick=document.createElement('div');background.append(pick);assetPicker(pick,library,row=>{if(!/^(gallery-[1-9][0-9]*|[a-f0-9-]{36})$/.test(row.id))return;look.bgAsset=row.id;delete look.bgArt;saveLook();changed();repaint();});
 for(const role of ['heading','body','button']){
  const details=document.createElement('details');details.className='my-2';details.innerHTML=`<summary>${title(role)} typography override</summary><div class="row g-2"></div>`;section.append(details);const style=look.text?.[role]||{},target=details.lastElementChild;
  const commit=()=>{(look.text||={})[role]=style;saveLook();};
  const font=field(target,style,'font',`${title(role)} typeface`,['system','Georgia',...families],commit);fontSearch(font);
  for(const [key,spec] of Object.entries({size:[10,140],phoneSize:[10,90],weight:[300,900],lineHeight:[80,240],spacing:[-50,200],color:'color',align:['left','center','right','justify'],transform:['none','uppercase','lowercase','capitalize']})){
   if(key==='weight'){const input=field(target,style,key,'Weight',['300','400','500','600','700','800','900'],()=>{if(style.weight!==undefined)style.weight=Number(style.weight);commit();});void input;}
   else field(target,style,key,title(key),spec,commit);
  }
  for(const key of ['italic','underline','strike']){const row=document.createElement('label');row.className='form-check col-6';const input=document.createElement('input');input.type='checkbox';input.className='form-check-input';input.checked=!!style[key];input.onchange=()=>{style[key]=input.checked;commit();changed();};row.append(input,title(key));target.append(row);}
 }
 const effects=document.createElement('details');effects.className='my-2';effects.innerHTML='<summary>Effects, buttons and photography</summary><div class="row g-2"></div>';section.append(effects);
 for(const [key,values] of Object.entries(tables))field(effects.lastElementChild,creative,key,title(key),Object.keys(values),saveCreative);
 for(const [key,spec] of Object.entries({motionDuration:[150,1500],motionDelay:[0,1000],imageRotate:[-180,180],imageOpacity:[10,100],imageBrightness:[50,150]}))field(effects.lastElementChild,creative,key,title(key),spec,saveCreative);
 for(const [key,spec] of Object.entries({buttonFill:'color',buttonText:'color',buttonRadius:[0,200],buttonShadow:shadows,imageRadius:[0,200],imageShadow:shadows}))field(effects.lastElementChild,look,key,title(key),spec,saveLook);
}
const cssMap=css=>Object.fromEntries(String(css||'').split(';').filter(x=>x.includes(':')).map(x=>{const i=x.indexOf(':');return [x.slice(0,i),x.slice(i+1).replace(/!important/g,'')];}));
export function sectionText(style,device){if(!style)return {};const d={};if(style.font)d['font-family']=style.font==='system'?'system-ui':JSON.stringify(style.font);if(style.size||device==='phone'&&style.phoneSize)d['font-size']=(device==='phone'?(style.phoneSize??style.size):style.size)+'px';if(style.weight)d['font-weight']=String(style.weight);if(style.lineHeight)d['line-height']=String(style.lineHeight/100);if(style.spacing!==undefined)d['letter-spacing']=style.spacing/10+'px';if(style.italic)d['font-style']='italic';if(style.color)d.color=style.color;if(style.align)d['text-align']=style.align;if(style.transform)d['text-transform']=style.transform;if(style.underline||style.strike)d['text-decoration']=[style.underline?'underline':'',style.strike?'line-through':''].filter(Boolean).join(' ');return d;}
export function sectionLook(block,art,artSource){const x=block.look||{},c=block.creative||{},a=block.appearance||{};const style=cssMap(presets.TPJ_CREATIVE_LAYOUTS[c.layoutPreset]);if(x.shadow)style['box-shadow']=presets.TPJ77_SHADOWS[x.shadow];for(const [key,css] of [['marginTop','margin-top'],['marginBottom','margin-bottom'],['minHeight','min-height'],['borderWidth','border-width']])if(x[key]!==undefined)style[css]=x[key]+'px';if(x.borderStyle||x.borderWidth!==undefined)style['border-style']=x.borderStyle||'solid';if(x.borderColor)style['border-color']=x.borderColor;if(x.opacity!==undefined)style.opacity=x.opacity/100;let images=[];if(x.overlay&&x.overlayOpacity){const rgb=parseInt(x.overlay.slice(1),16),rgba=`rgba(${rgb>>16},${rgb>>8&255},${rgb&255},${x.overlayOpacity/100})`;images.push(`linear-gradient(${rgba},${rgba})`);}const bg=x.bgAsset?art.get(x.bgAsset):x.bgArt?artSource(x.bgArt):null;if(bg){images.push(`url(${JSON.stringify(bg)})`);style['background-size']=x.bgSize||'cover';style['background-position']=(x.bgX??50)+'% '+(x.bgY??50)+'%';style['background-repeat']='no-repeat';}else if(a.background&&a.gradientEnd)images.push(`linear-gradient(${x.gradientAngle??135}deg,${a.background},${a.gradientEnd})`);if(images.length)style['background-image']=images.join(',');return style;}
export function headingEffect(block){return cssMap(presets.TPJ_CREATIVE_EFFECTS[block.creative?.headingEffect]);}
export function buttonLook(block){const x=block.look||{};return {...cssMap(presets.TPJ_CREATIVE_BUTTONS[block.creative?.buttonPreset]),...(x.buttonFill?{background:x.buttonFill}:{}),...(x.buttonText?{color:x.buttonText}:{}),...(x.buttonRadius!=null?{'border-radius':x.buttonRadius+'px'}:{}),...(x.buttonShadow?{'box-shadow':presets.TPJ77_SHADOWS[x.buttonShadow]}:{})};}
