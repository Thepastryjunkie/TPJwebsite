import { escape } from './ui.js';
const layers = ['image', 'title', 'description', 'actions'];
const fields = {
  surface: {
    layout: ['standard', 'compact', 'title-first', 'photo-top'],
    background: 'color',
    padding: [0, 40],
    gap: [0, 40],
    radius: [0, 40],
  },
  image: { imageScale: [50, 125], fit: ['contain', 'cover'], radius: [0, 40] },
  bag: { color: 'color', background: 'color', radius: [0, 40] },
  action: { background: 'color', radius: [0, 40] },
};
const labels = {
  surface: 'Layout and surface',
  image: 'Product image',
  bag: 'Shopping bag',
  action: 'Popup button',
};
export function productDesign(host, view, local, effective, change) {
  for (const part of ['surface', 'image', view === 'card' ? 'bag' : 'action']) {
    const section = document.createElement('details');
    section.className = 'border-top py-2';
    section.dataset.part = part;
    section.innerHTML = `<summary class="fw-semibold">${labels[part]}</summary>`;
    host.append(section);
    const own = local?.[part] || {},
      resolved = effective(part);
    for (const [key, range] of Object.entries(fields[part])) {
      const line = document.createElement('div'),
        color = range === 'color',
        choice = !color && typeof range[0] === 'string';
      const label = key === 'imageScale' ? 'Image width (%)' : key[0].toUpperCase() + key.slice(1);
      line.className = 'mb-2';
      line.innerHTML = `<label class="form-label mt-2" for="${part}-${key}">${label}</label><div class="input-group input-group-sm">${choice ? `<select class="form-select"><option value="">Inherit</option>${range.map((v) => `<option>${v}</option>`).join('')}</select>` : color ? '<input class="form-control form-control-color" type="color">' : `<input type="number" class="form-control" placeholder="Inherit" min="${range[0]}" max="${range[1]}">`}<button type="button" class="btn" aria-label="Inherit ${part} ${key}">Reset</button></div><small class="text-secondary"></small>`;
      section.append(line);
      const input = line.querySelector('input,select'),
        hint = line.querySelector('small');
      input.id = part + '-' + key;
      function refresh() {
        const values = effective(part);
        const source = localValue();
        input.value = source ?? (color ? values[key] || '#ffffff' : '');
        hint.textContent =
          (source == null ? 'Inherited' : 'Override') + ' · ' + (values[key] ?? 'Default');
      }
      let value = own[key];
      const localValue = () => value;
      refresh();
      input.onchange = () => {
        if (!input.checkValidity()) return input.reportValidity();
        value =
          input.type === 'number' && input.value !== ''
            ? input.valueAsNumber
            : input.value || undefined;
        change(key, value ?? '', part);
        refresh();
      };
      line.querySelector('button').onclick = () => {
        value = undefined;
        change(key, '', part);
        refresh();
      };
    }
    if (part === 'surface' && view === 'card') {
      const stack = document.createElement('div');
      section.append(stack);
      function draw() {
        const order = effective('surface').layerOrder || layers;
        stack.innerHTML =
          '<div class="subheader mb-1">Card layer order</div>' +
          order
            .map(
              (v, i) =>
                `<div class="d-flex align-items-center border-bottom py-1"><span class="me-auto">${escape(v)}</span><button type="button" class="btn btn-sm" data-shift="-1" data-at="${i}" ${i ? '' : 'disabled'} aria-label="Raise ${v}">↑</button><button type="button" class="btn btn-sm" data-shift="1" data-at="${i}" ${i === 3 ? 'disabled' : ''} aria-label="Lower ${v}">↓</button></div>`,
            )
            .join('') +
          '<button type="button" class="btn btn-sm mt-2" data-inherit-order>Inherit order</button>';
        stack.onclick = (e) => {
          const b = e.target.closest('button');
          if (!b) return;
          const next = [...order],
            i = Number(b.dataset.at),
            j = i + Number(b.dataset.shift);
          if (b.hasAttribute('data-inherit-order')) change('layerOrder', '', 'surface');
          else {
            [next[i], next[j]] = [next[j], next[i]];
            change('layerOrder', next, 'surface');
          }
          draw();
        };
      }
      draw();
    }
  }
}
