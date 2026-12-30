import { escape } from './ui.js';
import { ownerWrites } from './record-api.js';

// Contract and defaults shared with tpjPageStyle and js/page-design.js.
// Only values in this schema enter the structured draft, never HTML or CSS.
const palette = {
  background: '#fcf4ef',
  gradientEnd: '#f1d0dc',
  text: '#35201d',
  card: '#fffaf7',
  border: '#ead9d3',
  button: '#812645',
  buttonText: '#ffffff',
  hover: '#642137',
  header: '#fcf4ef',
  footer: '#f1d0dc',
};
const choices = {
  backgroundMode: ['solid', 'gradient'],
  columns: ['auto', 'one', 'two', 'three'],
  headerAlign: ['left', 'center', 'right'],
  imageFit: ['cover', 'contain'],
};
const limits = {
  cardRadius: [0, 32, 20],
  gap: [0, 48, 16],
  padding: [8, 64, 32],
  buttonRadius: [0, 48, 48],
  imageX: [0, 100, 50],
  imageY: [0, 100, 50],
  imageZoom: [100, 250, 100],
};
const base = {
  ...palette,
  footerVisible: false,
  ...Object.fromEntries(Object.entries(choices).map(([k, v]) => [k, v[0]])),
  ...Object.fromEntries(Object.entries(limits).map(([k, v]) => [k, v[2]])),
};
export function validLayout(style) {
  return (
    !!style &&
    typeof style === 'object' &&
    !Array.isArray(style) &&
    Object.keys(style).every((k) => Object.hasOwn(base, k)) &&
    typeof style.footerVisible === 'boolean' &&
    Object.keys(palette).every(
      (k) => typeof style[k] === 'string' && /^#[a-f\d]{6}$/i.test(style[k]),
    ) &&
    Object.entries(choices).every(([k, v]) => v.includes(style[k])) &&
    Object.entries(limits).every(
      ([k, [min, max]]) => Number.isInteger(style[k]) && style[k] >= min && style[k] <= max,
    )
  );
}
const groups = {
  Layout: ['columns', 'gap', 'padding', 'cardRadius', 'buttonRadius'],
  Palette: ['backgroundMode', ...Object.keys(palette)],
  'Cover image': ['imageFit', 'imageX', 'imageY', 'imageZoom'],
  'Header and footer': ['headerAlign', 'footerVisible'],
};
function control(key, value) {
  const label = key
    .replace(/[A-Z]/g, (c) => ' ' + c.toLowerCase())
    .replace(/^./, (c) => c.toUpperCase());
  const props = `data-layout-field="${key}" aria-label="${label}"`;
  if (choices[key])
    return `<label class="form-label col-6">${label}<select class="form-select" ${props}>${choices[key].map((v) => `<option ${v === value ? 'selected' : ''}>${v}</option>`).join('')}</select></label>`;
  if (key === 'footerVisible')
    return `<label class="form-check col-12 ms-2"><input type="checkbox" class="form-check-input" ${props} ${value ? 'checked' : ''}> Show footer</label>`;
  const range = limits[key];
  return `<label class="form-label col-6">${label}<input class="form-control" ${props} ${range ? `type="number" required min="${range[0]}" max="${range[1]}"` : 'type="color"'} value="${escape(value)}"></label>`;
}

export function layoutPanel(host, { read, apply, save, enabled, report, existing=false }) {
  const current = read();
  if (current != null && !validLayout(current)) {
    host.textContent = 'This page uses an unsupported layout. Its settings are protected.';
    return;
  }
  const style = { ...base, ...current };
  host.innerHTML = `<h3>Page layout</h3><form><fieldset ${enabled ? '' : 'disabled'}>
 <div class="layout-proof rounded mb-2"></div>
 ${Object.entries(groups).filter(([name])=>!existing||name!=='Cover image')
   .map(
     ([name, keys], i) =>
       `<details class="mb-2" ${i === 0 ? 'open' : ''}><summary>${name}</summary><div class="row g-2 mt-1">${keys.filter(key=>!existing||key!=='footerVisible').map((key) => control(key, style[key])).join('')}</div></details>`,
   )
   .join('')}
 <button class="btn btn-primary btn-sm">Apply layout</button>
 ${ownerWrites ? '<label class="form-label mt-3">Layout preset name<input class="form-control" name="preset" maxlength="70"></label><button type="button" class="btn btn-sm" data-layout-save>Save layout preset</button>' : ''}
 </fieldset></form>`;
  const form = host.querySelector('form');
  function preview() {
    const proof = host.querySelector('.layout-proof');
    const count = { one: 1, two: 2, three: 3, auto: 2 }[style.columns];
    Object.assign(proof.style, {
      padding: '12px',
      background:
        style.backgroundMode === 'gradient'
          ? `linear-gradient(135deg,${style.background},${style.gradientEnd})`
          : style.background,
      color: style.text,
    });
    proof.innerHTML = `<div class="mb-2 px-2" style="background:${style.header};text-align:${style.headerAlign}">The Pastry Junkie</div><div style="display:grid;grid-template-columns:repeat(${count},1fr);gap:${style.gap / 4}px">${Array.from({ length: count }, () => `<div style="border:1px solid ${style.border};padding:${style.padding / 4}px;background:${style.card};border-radius:${style.cardRadius / 2}px"><div style="height:12px;background:${style.button};border-radius:${style.buttonRadius / 2}px"></div></div>`).join('')}</div>${style.footerVisible ? `<div class="mt-1" style="height:12px;background:${style.footer}"></div>` : ''}`;
  }
  form.oninput = (e) => {
    const input = e.target,
      key = input.dataset.layoutField;
    if (!key || !input.validity.valid) return;
    style[key] =
      input.type === 'number'
        ? input.valueAsNumber
        : input.type === 'checkbox'
          ? input.checked
          : input.value;
    if (validLayout(style)) preview();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    if (validLayout(style)) apply({ ...style });
  };
  const button = host.querySelector('[data-layout-save]');
  if (button)
    button.onclick = async () => {
      if (!form.reportValidity() || !validLayout(style)) return;
      const name = form.elements.namedItem('preset').value.trim();
      if (!name) return report('Enter a layout preset name.', true);
      button.disabled = true;
      try {
        await save(name, { style });
        report('Layout preset saved · Find it in Brand Kit');
      } catch (err) {
        report(err.message, true);
      } finally {
        button.disabled = false;
      }
    };
  if(existing)form.insertAdjacentHTML('afterbegin','<p class="small text-secondary">Original navigation and footer stay available. Frame individual images in their section controls.</p>');
  preview();
}
