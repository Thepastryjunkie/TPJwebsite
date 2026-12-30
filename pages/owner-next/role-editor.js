import {families,fontSearch,readTypeface} from './typefaces.js';
import {escape} from './ui.js';
export const roleTypes = {
  headline: 'Headline',
  title: 'Section title',
  paragraph: 'Paragraph',
  label: 'Label',
  button: 'Button',
};
export function roleEditor(container,getDesign,change,report,editable=()=>true,current=()=>true){
  const options = container.ownerDocument.createElement('div');
  container.innerHTML = `<h3>Page typography</h3><label class="form-label">Text role<select class="form-select" data-role>${Object.entries(
    roleTypes,
  )
    .map(([key, label]) => `<option value="${key}">${label}</option>`)
    .join('')}</select></label>`;
  container.append(options);
  const role = container.querySelector('[data-role]');
  function apply(values, style) {
    change(values,style);
  }
  function controls() {
    const k = role.value;
    const r = getDesign()?.typography?.roles?.[k] || {
      font: 'inherit',
      size: k === 'headline' ? 36 : k === 'title' ? 24 : 16,
      weight: ['headline', 'title'].includes(k) ? 700 : 400,
      style: 'normal',
      spacing: 0,
      lineHeight: 1.3,
      align: 'left',
    };
    const uploads=getDesign()?.typography?.uploads||[];
    const fonts = ['inherit','Georgia','system',...uploads.map(f=>f.id),...families];
    const labels = {
      font: 'Typeface',
      size: 'Font size',
      weight: 'Weight',
      style: 'Style',
      spacing: 'Letter spacing',
      lineHeight: 'Line height',
      align: 'Alignment',
    };
    const choice = {
      font: fonts,
      weight: [100, 200, 300, 400, 500, 600, 700, 800, 900],
      style: ['normal', 'italic'],
      align: ['left', 'center', 'right', 'justify'],
    };
    const limits = { size: [10, 112, 1], spacing: [-3, 12, 0.1], lineHeight: [0.8, 2.5, 0.1] };
    options.innerHTML = `<form><fieldset ${editable() ? '' : 'disabled'}><div class="row g-2">${Object.entries(
      labels,
    )
      .map(
        ([key, label]) =>
          `<label class="col-6 form-label">${label}${choice[key] ? `<select class="form-select" name="${key}">${choice[key].map((v) => `<option ${r[key] === v ? 'selected' : ''}>${escape(v)}</option>`).join('')}</select>` : `<input class="form-control" name="${key}" type="number" value="${escape(r[key])}" min="${limits[key][0]}" max="${limits[key][1]}" step="${limits[key][2]}" required>`}</label>`,
      )
      .join(
        '',
      )}</div><button class="btn btn-primary btn-sm my-2">Apply typography</button></fieldset></form>`;
    fontSearch(options.querySelector('[name=font]'),uploads);
    if(editable()){
      const files=document.createElement('div');
      files.innerHTML='<label class="form-label">Upload a page font (WOFF2, 64 KB maximum)<input type="file" class="form-control" accept=".woff2" /></label><small>Up to two licensed files per page.</small>';
      const input=files.querySelector('input');
      input.disabled=uploads.length>=2;
      input.onchange=async()=>{
        if(!input.files.length)return;
        input.disabled=true;
        try{
          const font=await readTypeface(input.files[0]);
          if(!input.isConnected||!current()||options.querySelector('input[type=file]')!==input)return;
          change({},null,[...uploads,font]);
          controls();
        }catch(err){report(err.message);input.disabled=false}
      };
      for(const font of uploads){
        const remove=document.createElement('button');
        remove.className='btn btn-sm mt-1';remove.textContent='Remove '+font.name;
        remove.disabled=Object.values(getDesign().typography.roles).some(x=>x.font===font.id);
        if(remove.disabled)remove.title='Change the roles using this font first.';
        remove.onclick=()=>{change({},null,uploads.filter(x=>x!==font));controls()};
        files.append(remove);
      }
      options.append(files);
    }
    options.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target));
      for (const n of ['size', 'weight', 'spacing', 'lineHeight']) data[n] = Number(data[n]);
      apply({ [k]: data });controls();
    };
  }
  role.onchange = controls;
  controls();
  return {apply,controls};
}
