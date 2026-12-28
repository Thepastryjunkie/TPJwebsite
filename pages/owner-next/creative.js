import { $, escape, toast, action } from './ui.js';
import { preference } from './settings.js';

const templates = new Map();
const artwork = '/images/Shop/';
const jar = artwork + 'Cheesecake Jars/Biscoff Cheesecake Jar.webp';
const img = (src, alt) => `<img src="${src}" alt="${alt}" style="max-width:100%;width:200px">`;
const column = (n) =>
  `<div style="display:grid;grid-template-columns:${n};gap:12px;padding:12px">${n
    .split(' ')
    .map(() => '<div style="padding:18px;background:#f5dce6">Column</div>')
    .join('')}</div>`;
const blocks = {
  'Design templates': {
    'Workshop invitation': `<section style="background:#522b23;color:white;text-align:center;padding:36px"><p>THE PASTRY JUNKIE</p><h1>Cake & Sip</h1><p>Saturday · February 13</p></section><section style="padding:24px;text-align:center"><h2>Decorate with us</h2><p>Bring a friend for an afternoon of buttercream and cake.</p></section>`,
    'Product feature': `<section style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;background:#fff7f0;gap:16px;padding:24px">${img(jar, 'Biscoff cheesecake jar')}<div><p>FROM THE BAKERY</p><h1>Biscoff cheesecake</h1><p>Cookie butter in every layer.</p></div></section>`,
    'Seasonal collection': `<section style="text-align:center;background:#f6dee8;padding:24px"><h1>Winter favorites</h1><div style="display:flex;justify-content:center;flex-wrap:wrap">${img(jar, 'Biscoff')}${img(jar.replace('Biscoff', 'Red Velvet'), 'Red velvet')}</div></section>`,
    'Gift card': `<section style="margin:24px;padding:30px;background:#a32756;color:white;border-radius:24px"><h2>Something sweet</h2><p>THE PASTRY JUNKIE</p><hr><p>Gift card design · Sample only</p></section>`,
  },
  Sections: {
    'Announcement bar':
      '<aside style="text-align:center;background:#a32756;color:white;padding:12px">Holiday orders open Friday</aside>',
    'Story and image': `<article style="padding:20px;background:#fff7f0">${img('/images/brand/TPJMascotSweetToothWelcome.png', 'TPJ')}<h2>From our kitchen</h2><p>Tell the story of your bakery.</p></article>`,
    Questions:
      '<details open><summary>How do I pick up my order?</summary><p>Include pickup instructions here.</p></details>',
    'Two columns': column('1fr 1fr'),
    'Three columns': column('1fr 1fr 1fr'),
    'Split 30 / 70': column('3fr 7fr'),
    'Call to action':
      '<div style="padding:20px;text-align:center"><strong style="background:#522b23;color:white;padding:10px">Explore the menu</strong></div>',
  },
  Elements: {
    Divider: '<hr style="border:2px solid #a32756">',
    Frame: '<div style="border:6px double #522b23;padding:24px">Your design</div>',
    Circle: '<div style="height:96px;width:96px;background:#f5dce6;border-radius:50%"></div>',
    Spacer: '<div style="height:48px"></div>',
    'Chocolate drip': img(artwork + 'Chocolate Drip/white-drip-03.webp', 'Chocolate drip'),
    'Pink splash': img(artwork + 'Chocolate Splash/treats-pink-splash.webp', 'Pink splash'),
    'Text input': '<label>Name<input type="text" placeholder="Sample"></label>',
    'Date picker': '<label>Choose a date<input type="date"></label>',
    Checkbox: '<label><input type="checkbox">Option</label>',
    Number: '<input type="number" min="1" value="1">',
    Button: '<button type="button">Button</button>',
  },
};
export function registerBlocks(ed) {
  for (const [category, items] of Object.entries(blocks))
    for (const [label, content] of Object.entries(items)) {
      ed.Blocks.add(label, { category, label, content });
    }
}
export function library(ed, tool, options, button) {
  if (!Object.hasOwn(blocks, tool)) return;
  for (const [label, html] of Object.entries(blocks[tool])) {
    if (tool === 'Design templates') {
      const frame = document.createElement('iframe');
      frame.setAttribute('sandbox', '');
      frame.title = label;
      frame.className = 'template-sample';
      frame.srcdoc =
        '<style>body{margin:0;zoom:.45;color:#522b23;font-family:Georgia}</style>' + html;
      options.append(frame);
    }
    button('+ ' + label, () => {
      ed.addComponents(ed.Blocks.get(label).getContent());
      toast(label + ' inserted');
    });
  }
  if (tool === 'Design templates') {
    button('Save selected section in tab', () => {
      const c = ed.getSelected();
      if (!c || c === ed.getWrapper()) return toast('Select a section first');
      const name = 'Saved section ' + (templates.size + 1);
      templates.set(name, structuredClone(c.toJSON()));
      add(name);
    });
    function add(name) {
      button('+ ' + name, () => ed.addComponents(structuredClone(templates.get(name))));
    }
    for (const name of templates.keys()) add(name);
  }
}
export function properties(ed, c, host) {
  if (!c) return;
  const groups = {
    Typography: {
      'font-family': ['Georgia', 'Arial', 'Courier New', 'Verdana', 'Times New Roman'],
      'font-size': [8, 180],
      'font-weight': ['400', '500', '600', '700', '800'],
      'text-align': ['left', 'center', 'right', 'justify'],
      'font-style': ['normal', 'italic'],
      'text-decoration': ['none', 'underline', 'line-through'],
      'letter-spacing': [-10, 48],
      'line-height': [0.5, 5, ''],
      color: 'color',
    },
    'Fill & background': { 'background-color': 'color', opacity: [0, 1, ''] },
    Layout: {
      display: ['block', 'flex', 'grid', 'inline-block', 'none'],
      'flex-direction': ['row', 'column', 'row-reverse', 'column-reverse'],
      'flex-wrap': ['nowrap', 'wrap'],
      'justify-content': ['start', 'center', 'end', 'space-around', 'space-between'],
      'align-items': ['start', 'center', 'end', 'stretch'],
      gap: [0, 250],
    },
    Dimensions: {
      width: [0, 2600],
      height: [0, 2600],
      'min-width': [0, 2600],
      'max-width': [0, 2600],
      'min-height': [0, 2600],
      'max-height': [0, 2600],
      'object-fit': ['contain', 'cover', 'fill'],
    },
    Spacing: Object.fromEntries(
      ['margin', 'padding'].flatMap((k) =>
        ['', '-top', '-right', '-bottom', '-left'].map((side) => [
          k + side,
          [k === 'padding' ? 0 : -500, 500],
        ]),
      ),
    ),
    'Position & transform': {
      position: ['relative', 'absolute', 'static'],
      left: [-2000, 2000],
      top: [-2000, 2000],
      'z-index': [0, 200, ''],
      rotate: [-360, 360, 'deg'],
      scale: [0.1, 4, ''],
    },
    'Borders & corners': {
      'border-width': [0, 60],
      'border-style': ['none', 'solid', 'dashed', 'double'],
      'border-color': 'color',
      'border-radius': [0, 500],
    },
    'Shadows & effects': {
      'box-shadow': ['none', '0 6px 18px #502b2233', '0 10px 30px #502b2255'],
      transition: ['none', 'opacity .3s ease', 'transform .3s ease'],
    },
  };
  const device = ed.Devices.getSelected();
  const width = device?.get('width');
  const mediaText = width ? '(max-width: ' + width + ')' : '';
  const selector = '#' + CSS.escape(c.getId());
  function rule() {
    return ed.Css.getRule(selector, { atRuleType: 'media', atRuleParams: mediaText });
  }
  function current() {
    return width ? rule()?.getStyle() || {} : c.getStyle();
  }
  function change(key, value) {
    const style = { ...current() };
    if (value === null) delete style[key];
    else style[key] = value;
    if (width) ed.Css.setRule(selector, style, { atRuleType: 'media', atRuleParams: mediaText });
    else c.setStyle(style);
  }
  host.innerHTML = `<p class="small">${escape(c.getName())} · ${escape(ed.getDevice())} · ${width ? 'Viewport overrides' : 'Base styles'}</p>`;
  for (const [name, fields] of Object.entries(groups)) {
    if (name === 'Typography' && c.is('image')) continue;
    const group = document.createElement('details');
    group.className = 'border-bottom py-2';
    group.open = host.children.length === 1;
    group.innerHTML = `<summary class="fw-bold mb-2">${name}</summary>`;
    for (const [key, def] of Object.entries(fields)) {
      const row = document.createElement('div');
      const select = typeof def[0] === 'string' && def !== 'color';
      const unit = select || def === 'color' ? '' : (def[2] ?? 'px');
      row.innerHTML = `<label class="form-label small">${key.replaceAll('-', ' ')} ${unit}</label><div class="input-group input-group-sm">
    ${select ? `<select class="form-select"><option value="">Inherit</option>${def.map((v) => `<option>${v}</option>`).join('')}</select>` : def === 'color' ? '<input type="color" class="form-control form-control-color">' : `<input type="number" class="form-control" min="${def[0]}" max="${def[1]}" step="any" placeholder="Inherit">`}
    <button class="btn" aria-label="Reset ${key}">↺</button></div>`;
      const input = $('input,select', row);
      input.setAttribute('aria-label', key);
      const value = current()[key];
      if (value !== undefined) input.value = select || def === 'color' ? value : parseFloat(value);
      input.onchange = () => {
        if (input.checkValidity()) change(key, input.value ? input.value + unit : null);
      };
      $('button', row).onclick = () => {
        change(key, null);
        input.value = def === 'color' ? '#000000' : '';
      };
      group.append(row);
    }
    host.append(group);
  }
  if (c.is('image')) {
    const alt = document.createElement('input');
    alt.className = 'form-control';
    alt.placeholder = 'Alternative text';
    alt.value = c.getAttributes().alt || '';
    alt.onchange = () => c.addAttributes({ alt: alt.value });
    host.prepend(alt);
  }
}
export function layers(ed, host) {
  host.innerHTML =
    '<input class="form-control mb-2" placeholder="Find layers" aria-label="Find layers"><div></div>';
  const field = $('input', host),
    list = $('div', host);
  function draw() {
    list.replaceChildren();
    function tree(parent, depth) {
      parent.components().forEach((c) => {
        if (c.is('textnode')) return;
        const name = c.getName();
        if (name.toLowerCase().includes(field.value.toLowerCase())) {
          const row = document.createElement('div');
          row.className = 'mb-2 border-bottom pb-1';
          row.style.paddingLeft = Math.min(depth, 5) * 10 + 'px';
          const locked = c.get('draggable') === false;
          let ancestor = c,
            protectedLayer = false;
          while (ancestor) {
            if (ancestor.get('tpjManaged')) protectedLayer = true;
            ancestor = ancestor.parent();
          }
          row.innerHTML = `<button class="btn btn-sm w-100 text-truncate" data-act="select">${escape(name)}</button>
      <div class="d-flex flex-wrap">${[
        ['pencil', 'Rename'],
        ['pin', locked ? 'Unlock' : 'Lock'],
        ['plus', 'Duplicate'],
        ['arrow-back-up', 'Earlier'],
        ['arrow-forward-up', 'Later'],
      ]
        .map(([i, t]) => action(i, t, 'data-act="' + t + '"'))
        .join('')}</div>`;
          const select = row.querySelector('[data-act=select]');
          select.setAttribute('aria-pressed', String(ed.getSelectedAll().includes(c)));
          if (protectedLayer) {
            row.lastElementChild.remove();
            select.title = 'Select to edit with the connected inspector';
          } else {
            const hidden = c.getStyle().display === 'none';
            row.lastElementChild.insertAdjacentHTML(
              'beforeend',
              action('eye', hidden ? 'Show' : 'Hide', 'data-act="visibility"'),
            );
            row.draggable = !locked;
            row.ondragstart = (e) => e.dataTransfer.setData('application/x-tpj-layer', c.getId());
            row.ondragover = (e) => {
              if (e.dataTransfer.types.includes('application/x-tpj-layer')) e.preventDefault();
            };
            row.ondrop = (e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData('application/x-tpj-layer');
              const source = parent.components().models.find((node) => node.getId() === id);
              if (
                source &&
                source !== c &&
                !source.get('tpjManaged') &&
                source.get('draggable') !== false
              ) {
                source.move(parent, { at: c.index() });
                draw();
              }
            };
          }
          row.onclick = (e) => {
            const a = e.target.closest('button')?.dataset.act;
            if (!a) return;
            if (a === 'select') {
              if (e.shiftKey && ed.getSelectedAll().includes(c)) ed.selectRemove(c);
              else if (e.shiftKey) ed.selectAdd(c);
              else ed.select(c);
              ed.Canvas.scrollTo(c);
              draw();
              return;
            }
            if (a === 'visibility') {
              if (c.getStyle().display === 'none') {
                c.addStyle({ display: c.get('priorDisplay') || '' });
              } else {
                c.set('priorDisplay', c.getStyle().display || '');
                c.addStyle({ display: 'none' });
              }
            }
            if (a === 'Rename') {
              const name = prompt('Layer name', c.getName())?.trim();
              if (name) c.set('name', name.slice(0, 60));
            }
            if (a === 'Lock' || a === 'Unlock')
              c.set({ draggable: locked, removable: locked, editable: locked });
            if (a === 'Duplicate') parent.append(c.clone(), { at: c.index() + 1 });
            if (!locked && ['Earlier', 'Later'].includes(a)) {
              const siblings = parent.components(),
                next = c.index() + (a === 'Earlier' ? -1 : 1);
              if (next >= 0 && next < siblings.length) c.move(parent, { at: next });
            }
            draw();
          };
          list.append(row);
        }
        tree(c, depth + 1);
      });
    }
    tree(ed.getWrapper(), 0);
  }
  field.oninput = draw;
  draw();
}
export function movable(box, product, ed) {
  const root = box.parentElement,
    layers = box.id === 'layer-tree',
    tool = box.dataset.open || 'Layers';
  const key =
    'tpj.next.panel.' + (product ? 'product' : 'website') + '.' + (layers ? 'pinned' : tool);
  let config = {};
  try {
    config = JSON.parse(localStorage.getItem(key)) || {};
  } catch {}
  const save = () => localStorage.setItem(key, JSON.stringify(config));
  const grip = box.firstElementChild.firstElementChild;
  grip.classList.add('panel-grip');
  grip.tabIndex = 0;
  grip.title = 'Drag to float. Drop at either edge to dock. Double-click to collapse.';
  const clamp = (n, max) => Math.min(Math.max(0, max), Math.max(0, n));
  function layout() {
    const floating = !!config.float,
      narrow = root.clientWidth < 600;
    box.classList.toggle('floating', floating);
    box.classList.toggle('folded', !!config.fold);
    box.classList.toggle('left-dock', !floating && config.side === 'left');
    box.classList.toggle('right-dock', !floating && config.side === 'right');
    box.style.width =
      config.width && (!narrow || floating)
        ? Math.min(Math.max(226, config.width), root.clientWidth - 52) + 'px'
        : '';
    box.style.height =
      floating && config.height && !config.fold
        ? Math.min(config.height, root.clientHeight - 12) + 'px'
        : '';
    box.style.left = floating
      ? clamp(
          config.x ?? root.clientWidth - box.offsetWidth - 50,
          root.clientWidth - box.offsetWidth - 44,
        ) + 'px'
      : '';
    box.style.top = floating
      ? clamp(config.y ?? 10, root.clientHeight - box.offsetHeight) + 'px'
      : '';
    box.style.right = floating ? 'auto' : '';
    grip.setAttribute('aria-expanded', String(!config.fold));
    box.querySelector('[data-fold]')?.setAttribute('aria-expanded', String(!config.fold));
  }
  function dock(side) {
    config.float = side === 'float';
    config.fold = false;
    if (!config.float) config.side = side;
    layout();
    save();
    ed.refresh();
  }
  function fold() {
    config.fold = !config.fold;
    layout();
    save();
    ed.refresh();
  }
  const handle = box.querySelector('[data-fold]');
  if (handle) handle.onclick = fold;
  grip.ondblclick = fold;
  grip.onkeydown = (e) => {
    if (e.key === 'Enter') {
      fold();
      return;
    }
    if (!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    const rect = box.getBoundingClientRect(),
      parent = root.getBoundingClientRect();
    config.float = true;
    config.x =
      rect.left - parent.left + (e.key === 'ArrowLeft' ? -16 : e.key === 'ArrowRight' ? 16 : 0);
    config.y = rect.top - parent.top + (e.key === 'ArrowUp' ? -16 : e.key === 'ArrowDown' ? 16 : 0);
    layout();
    save();
  };
  grip.onpointerdown = (e) => {
    if (e.button !== 0) return;
    const rect = box.getBoundingClientRect(),
      parent = root.getBoundingClientRect();
    let moved = false,
      edge;
    grip.setPointerCapture(e.pointerId);
    grip.onpointermove = (event) => {
      const dx = event.clientX - e.clientX,
        dy = event.clientY - e.clientY;
      if (!moved && Math.hypot(dx, dy) < 5) return;
      moved = true;
      config.float = true;
      config.x = rect.left - parent.left + dx;
      config.y = rect.top - parent.top + dy;
      edge =
        event.clientX < parent.left + 26
          ? 'left'
          : event.clientX > parent.right - 58
            ? 'right'
            : '';
      root.dataset.docking = edge;
      layout();
    };
    grip.onlostpointercapture = () => {
      grip.onpointermove = null;
      delete root.dataset.docking;
      if (moved) dock(edge || 'float');
    };
  };
  const button = box.querySelector('#float,[data-layer-float]');
  if (button)
    button.onclick = () =>
      dock(config.float ? config.side || (layers ? 'left' : 'right') : 'float');
  box.onpointerup = (e) => {
    if (e.target !== box || config.fold) return;
    config.width = box.offsetWidth;
    if (config.float) config.height = box.offsetHeight;
    save();
    ed.refresh();
  };
  box.studioDock = dock;
  box.studioLayout = layout;
  box.studioReset = () => {
    localStorage.removeItem(key);
    config = {};
    layout();
  };
  layout();
}
export function brand(ed, c, host, button) {
  const custom = preference('Brand identity', 'Accent', '#a32756');
  const accent = /^#[0-9a-f]{6}$/i.test(custom) ? custom : '#a32756';
  const font = preference('Brand identity', 'Heading font', 'Georgia');
  if (['Arial', 'Georgia', 'Courier New'].includes(font))
    button('Apply ' + font, () => c?.addStyle({ 'font-family': font }));
  for (const [label, color] of Object.entries({
    Chocolate: '#502b22',
    Berry: '#a32756',
    Cream: '#fff7f0',
    Accent: accent,
  })) {
    button(label, () => c?.addStyle({ 'background-color': color })).style.borderLeft =
      '18px solid ' + color;
  }
}
