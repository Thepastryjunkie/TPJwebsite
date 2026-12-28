import { toast, escape } from './ui.js';
function styles(ed, c) {
  const width = ed.Devices.getSelected()?.get('width'),
    selector = '#' + CSS.escape(c.getId());
  const media = { atRuleType: 'media', atRuleParams: '(max-width: ' + width + ')' };
  const rule = () => (width ? ed.Css.getRule(selector, media)?.getStyle() || {} : c.getStyle());
  return {
    get: (key) => rule()[key] ?? c.getStyle()[key],
    set: (patch) => {
      if (width) ed.Css.setRule(selector, { ...rule(), ...patch }, media);
      else c.addStyle(patch);
    },
  };
}
export function canvasTools(ed, main, pages, product, open) {
  const bar = main.querySelector('[data-quick]'),
    canvas = main.querySelector('#canvas');
  const roots = () => ed.getWrapper().components().models;
  const protectedNode = (c) =>
    !!c && (c === ed.getWrapper() || c.get('tpjManaged') || protectedNodeParent(c));
  function protectedNodeParent(c) {
    let node = c;
    while (node && node !== ed.getWrapper()) {
      if (node.get('tpjManaged') || node.getAttributes()['data-record']) return true;
      node = node.parent();
    }
    return false;
  }
  const available = (c) => !protectedNode(c) && c.get('draggable') !== false;
  const selected = () =>
    ed.getSelectedAll().filter((c) => {
      let p = c.parent();
      while (p) {
        if (ed.getSelectedAll().includes(p)) return false;
        p = p.parent();
      }
      return true;
    });
  let clipboard = [],
    snap = Number(localStorage.getItem('tpj.snap')) || 0;
  const snapTo = (n) => (snap ? Math.round(n / snap) * snap : Math.round(n));
  const grid = () => {
    canvas.style.setProperty('--studio-step', ((snap || 8) * ed.Canvas.getZoom()) / 100 + 'px');
    canvas.classList.toggle('snapping', !!snap);
  };
  grid();
  function shift(c, x, y) {
    const s = styles(ed, c);
    const px = (k) => parseFloat(s.get(k)) || 0;
    s.set({
      position: 'relative',
      left: snapTo(px('left') + x) + 'px',
      top: snapTo(px('top') + y) + 'px',
    });
  }
  function select(nodes) {
    ed.select(nodes);
    refresh();
  }
  const commands = [
    'Cut',
    'Copy',
    'Paste',
    'Select all',
    'Delete',
    'Duplicate layer',
    'Group',
    'Ungroup',
    'Bring forward',
    'Send backward',
    'Distribute horizontally',
    'Distribute vertically',
    'Align tops',
    'Align middles',
    'Align bottoms',
    'Align edges left',
    'Align centers',
    'Align edges right',
    'Snap to grid',
    'Rulers',
    'Actual size',
    'Fit canvas',
  ];
  function run(command) {
    if (!commands.includes(command)) return false;
    perform(command);
    return true;
  }
  function perform(cmd) {
    if (cmd === 'Snap to grid') {
      snap = snap ? 0 : 8;
      localStorage.setItem('tpj.snap', snap);
      grid();
      refresh();
      return;
    }
    if (cmd === 'Rulers') {
      canvas.classList.toggle('with-rulers');
      return;
    }
    if (cmd === 'Actual size' || cmd === 'Fit canvas') {
      const width = parseFloat(ed.Devices.getSelected()?.get('width')) || canvas.clientWidth;
      ed.Canvas.setZoom(
        cmd === 'Actual size'
          ? 100
          : Math.max(25, Math.min(100, Math.floor(((canvas.clientWidth - 24) * 100) / width))),
      );
      grid();
      return;
    }
    if (cmd === 'Select all') return select(roots().filter(available));
    if (cmd === 'Paste') {
      if (!clipboard.length) return toast('Copy a free canvas layer first');
      return select(clipboard.map((c) => ed.getWrapper().append(c.clone())[0]));
    }
    const nodes = selected(),
      first = nodes[0];
    if (!first) return toast('Select a layer first');
    if (nodes.some((c) => !available(c)))
      return toast('Use the record controls for protected layers.');
    const parent = first.parent();
    if (nodes.some((c) => c.parent() !== parent)) return toast('Choose layers in the same group.');
    nodes.sort((a, b) => a.index() - b.index());
    if (['Copy', 'Cut'].includes(cmd)) clipboard = nodes.map((c) => c.clone());
    if (['Cut', 'Delete'].includes(cmd)) {
      ed.select(null);
      nodes.forEach((c) => c.remove());
      return;
    }
    if (cmd === 'Duplicate layer')
      return select(nodes.map((c) => parent.append(c.clone(), { at: c.index() + 1 })[0]));
    if (cmd === 'Group') {
      if (nodes.length < 2) return toast('Shift-select two or more layers.');
      const group = parent.append(
        { tagName: 'div', name: 'Group', attributes: { 'data-design-group': 'true' } },
        { at: nodes[0].index() },
      )[0];
      nodes.forEach((c) => c.move(group));
      return select([group]);
    }
    if (cmd === 'Ungroup') {
      if (!first.getAttributes()['data-design-group']) return toast('Select a group');
      const children = [...first.components().models],
        at = first.index();
      children.forEach((c, i) => c.move(parent, { at: at + i }));
      first.remove();
      return select(children);
    }
    if (cmd === 'Bring forward' || cmd === 'Send backward') {
      const forward = cmd === 'Bring forward';
      for (const c of forward ? nodes.reverse() : nodes) {
        const i = c.index() + (forward ? 1 : -1);
        if (i >= 0 && i < parent.components().length) c.move(parent, { at: i });
      }
      return;
    }
    if (!cmd.startsWith('Align') && !cmd.startsWith('Distribute')) return;
    const horizontal = [
      'Align edges left',
      'Align centers',
      'Align edges right',
      'Distribute horizontally',
    ].includes(cmd);
    const axis = horizontal ? 'left' : 'top',
      size = horizontal ? 'width' : 'height';
    const boxes = nodes
      .map((c) => ({ c, r: c.getEl().getBoundingClientRect() }))
      .sort((a, b) => a.r[axis] - b.r[axis]);
    if (boxes.length < 2) return toast('Shift-select layers to align them');
    const start = boxes[0].r[axis],
      end = Math.max(...boxes.map(({ r }) => r[axis] + r[size]));
    const gap = (end - start - boxes.reduce((sum, b) => sum + b.r[size], 0)) / (boxes.length - 1);
    let cursor = start;
    for (const { c, r } of boxes) {
      const target = cmd.startsWith('Distribute')
        ? cursor
        : /right|bottoms/.test(cmd)
          ? end - r[size]
          : /centers|middles/.test(cmd)
            ? (start + end - r[size]) / 2
            : start;
      const d = target - r[axis];
      shift(c, horizontal ? d : 0, horizontal ? 0 : d);
      cursor += r[size] + gap;
    }
  }
  function refresh() {
    if (!bar.isConnected) return;
    bar.replaceChildren();
    const nodes = selected(),
      c = nodes[0];
    function button(label, fn) {
      const b = document.createElement('button');
      b.className = 'btn btn-sm btn-ghost-primary';
      b.textContent = label;
      b.onclick = fn;
      bar.append(b);
      return b;
    }
    function control(label, value, range, change) {
      const el = document.createElement(typeof range[0] === 'string' ? 'select' : 'input');
      if (el.tagName === 'SELECT') {
        for (const name of range) el.add(new Option(name, name));
        el.className = 'form-select form-select-sm';
      } else {
        el.type = range.length ? 'number' : 'color';
        if (range.length) {
          el.min = range[0];
          el.max = range[1];
          el.step = range[2] || 1;
        }
        el.className = 'form-control form-control-sm';
      }
      el.value = value ?? '';
      el.title = label;
      el.setAttribute('aria-label', 'Quick ' + label);
      el.onchange = () => {
        if (el.reportValidity() && el.value !== '') change(el.value);
      };
      const wrap = document.createElement('label');
      wrap.append(label, el);
      bar.append(wrap);
    }
    if (!c) {
      button('−', () => ed.Canvas.setZoom(Math.max(25, ed.Canvas.getZoom() - 10)));
      button(Math.round(ed.Canvas.getZoom()) + '%', () => perform('Actual size'));
      button('+', () => ed.Canvas.setZoom(Math.min(180, ed.Canvas.getZoom() + 10)));
      button('Fit', () => perform('Fit canvas'));
      control('Snap', snap ? String(snap) : 'Off', ['Off', '4', '8', '12', '16', '24'], (v) => {
        snap = Number(v) || 0;
        localStorage.setItem('tpj.snap', snap);
        grid();
      });
      return;
    }
    if (nodes.length > 1) {
      bar.append(nodes.length + ' layers');
      for (const name of [
        'Group',
        'Align tops',
        'Align centers',
        'Distribute horizontally',
        'Distribute vertically',
      ])
        button(name, () => perform(name));
      return;
    }
    const mapped = pages?.context(c);
    if (mapped) {
      button(mapped.label, () => main.querySelector('#context').click());
      if (mapped.role) {
        const role = pages.role(mapped.role);
        for (const [key, label, range] of [
          ['font', 'Font', ['inherit', 'Georgia', 'system']],
          ['size', 'Size', [10, 112]],
          ['weight', 'Weight', ['100', '200', '300', '400', '500', '600', '700', '800', '900']],
          ['spacing', 'Spacing', [-3, 12, 0.1]],
        ]) {
          control(label, role[key], range, (v) =>
            pages.editRole(mapped.role, key, key === 'font' ? v : Number(v)),
          );
        }
      }
      if (mapped.focus === '[data-framing]') {
        for (const [key, label, range] of [
          ['imageFit', 'Fit', ['cover', 'contain']],
          ['imageZoom', 'Zoom', [100, 250]],
          ['imageX', 'X', [0, 100]],
          ['imageY', 'Y', [0, 100]],
        ]) {
          const source = pages.host.querySelector('[data-framing=' + key + ']');
          if (source)
            control(label, source.value, range, (v) => {
              source.value = v;
              source.dispatchEvent(new Event('change'));
            });
        }
        button('Replace', () => {
          open('Pages');
          const d = pages.host.querySelector('aside details');
          if (d) {
            d.open = true;
            d.scrollIntoView({ block: 'nearest' });
          }
        });
      }
      if (mapped.label === 'Section') button('Edit section', () => open('Pages'));
      return;
    }
    if (protectedNode(c)) {
      if (product) button(c.getName(), () => product(c));
      return;
    }
    if (!available(c)) return;
    const s = styles(ed, c),
      tag = c.get('tagName');
    const image = c.is('image'),
      text = /^(p|h[1-6]|strong|span|blockquote|button|a|label)$/.test(tag) || c.is('text');
    const handle = button('Move', () => {});
    handle.title = 'Drag or use arrow keys';
    handle.style.touchAction = 'none';
    handle.onpointerdown = (e) => {
      const x = e.clientX,
        y = e.clientY;
      handle.setPointerCapture(e.pointerId);
      handle.onpointermove = (m) => {
        handle.textContent = m.clientX - x + ' × ' + (m.clientY - y);
      };
      handle.onpointerup = (m) => {
        handle.onpointermove = null;
        handle.textContent = 'Move';
        shift(
          c,
          ((m.clientX - x) * 100) / ed.Canvas.getZoom(),
          ((m.clientY - y) * 100) / ed.Canvas.getZoom(),
        );
      };
    };
    handle.onkeydown = (e) => {
      if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        const n = snap || (e.shiftKey ? 10 : 1);
        shift(
          c,
          e.key === 'ArrowLeft' ? -n : e.key === 'ArrowRight' ? n : 0,
          e.key === 'ArrowUp' ? -n : e.key === 'ArrowDown' ? n : 0,
        );
      }
    };
    if (c.getAttributes()['data-design-group']) button('Ungroup', () => perform('Ungroup'));
    function prop(label, k, range, unit = '', base = '') {
      const val = s.get(k);
      control(
        label,
        typeof range[0] === 'number' ? parseFloat(val) || base : val || base,
        range,
        (v) => s.set({ [k]: v + unit }),
      );
    }
    if (text) {
      prop('Font', 'font-family', [
        'Georgia',
        'Arial',
        'Courier New',
        'Verdana',
        'Times New Roman',
      ]);
      prop('Size', 'font-size', [8, 180], 'px', 18);
      prop('Weight', 'font-weight', [
        '100',
        '200',
        '300',
        '400',
        '500',
        '600',
        '700',
        '800',
        '900',
      ]);
      prop('Ink', 'color', [], '', '#522b23');
      prop('Spacing', 'letter-spacing', [-10, 48], 'px', 0);
    } else if (image) {
      prop('Fit', 'object-fit', ['contain', 'cover', 'fill']);
      prop('Opacity', 'opacity', [0, 1, 0.05], '', 1);
      prop('Rotate', 'rotate', [-180, 180], 'deg', 0);
      button('Replace', () => open('Media'));
    } else {
      prop('Fill', 'background-color', [], '', '#fff7f0');
      prop('Stroke', 'border-color', [], '', '#522b23');
      prop('Border', 'border-width', [0, 40], 'px', 0);
      prop('Layout', 'display', ['block', 'flex', 'grid']);
      prop('Padding', 'padding', [0, 180], 'px', 0);
    }
    if (!text) {
      prop('Width', 'width', [1, 2600], 'px');
      prop('Height', 'height', [1, 2600], 'px');
      prop('Radius', 'border-radius', [0, 500], 'px', 0);
    }
    button('Duplicate', () => perform('Duplicate layer'));
  }
  ed.on('component:selected component:deselected device:select canvas:zoom', () => {
    grid();
    queueMicrotask(refresh);
  });
  refresh();
  return { run, refresh };
}
