// Native, device-neutral image uploads. No network destination outside the current record adapter.
import { escape } from './ui.js';
const esc=v=>escape(String(v??''));
export async function imageThumbnail(file){
 if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size<1||file.size>5*1024*1024)throw Error('Choose a PNG, JPEG or WebP up to 5 MB.');
 const image=await createImageBitmap(file);
 try{if(!image.width||!image.height||image.width*image.height>40000000)throw Error('Image is empty or exceeds 40 megapixels.');const canvas=document.createElement('canvas'),scale=Math.min(1,96/Math.max(image.width,image.height));canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);return {src:canvas.toDataURL('image/png'),width:image.width,height:image.height};}finally{image.close();}
}
export function folderName(row,metadata={}){const name=metadata.folder;if(name&&!/^uploads?(ed)?$|^uploaded$/i.test(name.trim()))return name;if(row.stored)return 'Unsorted';const src=row.src||row.path||'';return /^\/images\/(Shop|products)(\/|$)/i.test(src)?'Products':/^\/images\/brand(\/|$)/i.test(src)?'Brand Kit':/^\/images\/(cake-builder|cakes|decor|piping|color-swatches)(\/|$)/i.test(src)?'Cake Builder':'Artwork';}
export function canonicalArtworkPath(path){try{if(typeof path!=='string')return '';const decoded=decodeURIComponent(path);if(!decoded.startsWith('/images/')||decoded.split('/').some(s=>s==='..'||s==='.')||/[?#\\\x00-\x1f]/.test(decoded))return '';return decoded.split('/').map(encodeURIComponent).join('/');}catch{return '';}}
export function repositoryArtwork(art,assets){const existing=new Set(assets.map(a=>canonicalArtworkPath(a.existing_src)).filter(Boolean));return [...new Set(Object.values(art).flat().map(canonicalArtworkPath).filter(Boolean))].filter(src=>!existing.has(src)).map(src=>({id:'repository:'+src,src,name:decodeURIComponent(src.split('/').at(-1)),available:true,repository:true,stored:false}));}
// Upload then insert/associate only on an explicit selection. Retain failures for retry.
export function artworkUpload(host,{library,folder='Unsorted',onUploaded=()=>{},onFile}){
 if(!library?.writable)return;
 let pending=[],busy=false;
 host.innerHTML=`<div class="card card-body mb-2"><label class="form-label">Upload from your device<input type="file" multiple class="form-control" accept="image/png,image/jpeg,image/webp"></label><div class="border rounded p-3 text-center" data-drop>Drop images here, or browse files and photos on your device</div><small class="text-secondary">PNG, JPEG, WebP · up to 5 MB per image. Added to the shared Image Library.</small><label class="form-label mt-2">Destination folder<input class="form-control" data-folder value="${esc(folder)}" maxlength="140"></label><div data-queue></div><button type="button" class="btn btn-outline-primary" data-upload disabled>Upload selected files</button><output class="d-block" role="status" data-status></output></div>`;
 const q=s=>host.querySelector(s),input=q('[type=file]'),drop=q('[data-drop]'),queue=q('[data-queue]'),status=q('[data-status]'),upload=q('[data-upload]');
 function draw(){queue.innerHTML=pending.map((p,i)=>`<div class="d-flex gap-2 align-items-center py-2 border-bottom"><img src="${esc(p.thumb.src)}" width="56" height="56" style="object-fit:contain" alt=""><div class="flex-fill text-break">${esc(p.file.name)}<small class="d-block text-secondary">${esc(p.state)}</small></div><button type="button" class="btn btn-ghost-danger btn-sm" data-remove="${i}" ${busy?'disabled':''}>Remove</button></div>`).join('');upload.disabled=busy||!pending.length;input.disabled=busy;q('[data-folder]').disabled=busy;upload.textContent=pending.some(p=>p.state.startsWith('Failed'))?'Upload / retry selected files':'Upload selected files';}
 async function add(files){if(busy)return;for(const file of files){try{const thumb=await imageThumbnail(file);if(!host.isConnected)return;pending.push({file,thumb,state:'Ready'});}catch(e){status.textContent=file.name+': '+e.message;}}draw();}
 input.onchange=()=>{const files=[...input.files];input.value='';add(files);};drop.ondragover=e=>e.preventDefault();drop.ondrop=e=>{e.preventDefault();add([...e.dataTransfer.files]);};queue.onclick=e=>{const b=e.target.closest('[data-remove]');if(b&&!busy){pending.splice(Number(b.dataset.remove),1);draw();}};
 upload.onclick=async()=>{
   if(busy)return;
   const dest=q('[data-folder]').value.trim()||'Unsorted';
   if(dest.length>140||dest.split('/').some(x=>!x.trim()||x==='.'||x==='..')){status.textContent='Choose a valid folder.';return;}
   busy=true;let added=0;draw();
   for(const p of pending){
     p.state=p.id?'Retrying':'Uploading';draw();
     try{
       if(!p.id){
         const result=await library.upload(p.file,undefined,undefined,dest);
         if(!result.id)throw Error('Upload returned no media ID.');
         p.id=result.id;p.folderPending=!!result.folderError;
         if(p.folderPending)throw Error(result.folderError);
       }else if(p.folderPending){await library.organize(p.id,{folder:dest});p.folderPending=false;}
       if(onFile){
         const row=library.byId.get(p.id);
         if(!row)throw Error('Refresh Image Library to locate the saved image.');
         await onFile(row);
       }
       p.state='Uploaded';added++;
     }catch(e){p.state='Failed: '+(!p.id?'upload':p.folderPending?'uploaded, folder assignment':'uploaded, association')+' — '+e.message;}
   }
   pending=pending.filter(p=>p.state!=='Uploaded');busy=false;
   if(host.isConnected){
     draw();status.textContent=[added?added+(onFile?' uploaded and selected. Save your edits to keep the association.':' uploaded.'):'',pending.length?pending.length+' pending. Retry the failed steps below.':''].join(' ').trim();
     if(added)try{await onUploaded();}catch(e){status.textContent+=' Library refresh failed. '+e.message;}
   }
 };
 draw();
}
