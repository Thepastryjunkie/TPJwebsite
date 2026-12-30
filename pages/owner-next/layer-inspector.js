import {families,fontSearch} from './typefaces.js';
import { escape } from './ui.js';
import library from './designs.js';
import {assetPicker} from './record-assets.js';
export function element(kind, content = '') {
  return {
    kind,
    id: crypto.randomUUID(),
    content,
    color: '#522b23',
    fill: '#f3c3d6',
    size: 24,
    align: 'center',
    shape: 'rectangle',
    link: kind === 'button' ? '/pages/shop.html' : '',
    positions: Object.fromEntries(
      ['desktop', 'tablet', 'phone'].map((k) => [k, { x: 10, y: 10, w: 55, h: 35 }]),
    ),
  };
}
export function inspectLayers(host, block, device, selected, change, focus, media) {
  const el = document.createElement('section');
  host.append(el);
  const all = block.elements,
    layer = all.find((l) => l.id === selected) || all[0];
  el.innerHTML = `<label class="form-label mt-2">Artwork layer<select class="form-select" data-inner-layer>${all.map((l, i) => `<option value="${l.id}" ${layer === l ? 'selected' : ''}>${i + 1} · ${escape(l.name || l.kind + ' ' + l.content.slice(0, 30))}</option>`).join('')}</select></label><div class="btn-list mb-2" data-insert-layer></div>`;
  el.querySelector('select').onchange = (e) => focus(e.target.value);
  const add = (label, fn, parent = el) => {
    const b = document.createElement('button');
    b.className = 'btn btn-sm';
    b.textContent = label;
    b.onclick = fn;
    parent.append(b);
    return b;
  };
  function commit(id = layer?.id) {
    change();
    focus(id);
  }
  if (all.length < 32)
    for (const [kind, name] of [
      ['text', 'Text'],
      ['shape', ''],
      ['button', 'Shop'],
      ['icon', 'heart'],
    ])
      add(
        '+ ' + kind,
        () => {
          const l = element(kind, name);
          all.push(l);
          commit(l.id);
        },
        el.querySelector('[data-insert-layer]'),
      );
  if(media&&all.length<32){const photos=document.createElement('details');photos.innerHTML='<summary>Insert photo layer</summary><div></div>';el.append(photos);assetPicker(photos.lastElementChild,media,r=>{if(!/^(gallery-[1-9][0-9]*|[a-f0-9-]{36})$/.test(r.id))return;const l=element('image',r.name.slice(0,240));l.assetId=r.id;l.alt=r.name.slice(0,200);l.fit='cover';l.focalX=50;l.focalY=50;all.push(l);commit(l.id);});}
  if (!layer) return;
  if (all.length > 1) {
    const picker = document.createElement('details');
    picker.className = 'my-2';
    picker.innerHTML = `<summary>Group and align layers</summary>${all.map((l, i) => `<label class="form-check"><input type="checkbox" class="form-check-input" data-member="${i}" ${l === layer || (layer.groupId && l.groupId === layer.groupId) ? 'checked' : ''} ${l.locked ? 'disabled' : ''}>${escape(l.name || l.kind + ' ' + l.content.slice(0, 30))}</label>`).join('')}<div role="alert"></div>`;
    el.append(picker);
    for (const action of [
      'Group',
      'Ungroup',
      'Left',
      'Center',
      'Right',
      'Top',
      'Middle',
      'Bottom',
      'Space X',
      'Space Y',
    ]) {
      add(
        action,
        () => {
          const members = Array.from(
            picker.querySelectorAll('input:checked'),
            (c) => all[c.dataset.member],
          );
          const warn = (text) => (picker.querySelector('[role=alert]').textContent = text);
          if (members.some((l) => l.locked)) return warn('Unlock these layers first.');
          if (members.length < 2) return warn('Select at least two layers.');
          if (action === 'Group' || action === 'Ungroup') {
            const groups = new Set(members.map((l) => l.groupId).filter(Boolean));
            if (all.some((l) => groups.has(l.groupId) && !members.includes(l)))
              return warn('Include every member of the existing group.');
            const id = crypto.randomUUID();
            for (const l of members)
              if (action === 'Group') l.groupId = id;
              else delete l.groupId;
          } else {
            const horizontal = ['Left', 'Center', 'Right', 'Space X'].includes(action),
              key = horizontal ? 'x' : 'y',
              size = horizontal ? 'w' : 'h';
            const positions = members
              .map((l) => l.positions[device])
              .sort((a, b) => a[key] - b[key]);
            const start = positions[0][key],
              end = Math.max(...positions.map((p) => p[key] + p[size]));
            const gap =
              (end - start - positions.reduce((n, p) => n + p[size], 0)) / (positions.length - 1);
            if (action.startsWith('Space') && gap < 0)
              return warn('Increase the space between the outer layers first.');
            let cursor = start;
            for (const p of positions) {
              p[key] = Math.round(
                action.startsWith('Space')
                  ? cursor
                  : ['Left', 'Top'].includes(action)
                    ? start
                    : ['Right', 'Bottom'].includes(action)
                      ? end - p[size]
                      : (start + end - p[size]) / 2,
              );
              cursor += p[size] + gap;
            }
          }
          commit(members[0].id);
        },
        picker,
      );
    }
  }
  const index = all.indexOf(layer);
  add(layer.locked ? 'Unlock layer' : 'Lock layer', () => {
    layer.locked = !layer.locked;
    commit();
  });
  if (layer.locked) return;
  const tools = document.createElement('div');
  tools.className = 'btn-list my-2';
  el.append(tools);
  for (const [name, offset] of [
    ['Back', -1],
    ['Forward', 1],
  ])
    add(
      name,
      () => {
        all.splice(index, 1);
        all.splice(index + offset, 0, layer);
        commit();
      },
      tools,
    ).disabled = !all[index + offset];
  add(
    'Duplicate',
    () => {
      const l = structuredClone(layer);
      delete l.groupId;
      l.id = crypto.randomUUID();
      all.splice(index + 1, 0, l);
      commit(l.id);
    },
    tools,
  ).disabled = all.length >= 32;
  add(
    'Remove',
    () => {
      all.splice(index, 1);
      const peers = all.filter((l) => layer.groupId && l.groupId === layer.groupId);
      if (peers.length === 1) delete peers[0].groupId;
      commit(all[0]?.id);
    },
    tools,
  ).disabled = all.length === 1;
  const grid = document.createElement('div');
  grid.className = 'row g-2 my-2';
  el.append(grid);
  const pos = layer.positions[device];
  function field(key, label, range, value, apply) {
    const item = document.createElement('label');
    item.className = 'form-label ' + (range === 'text' ? 'col-12' : 'col-6');
    item.textContent = label;
    const choice = Array.isArray(range) && typeof range[0] === 'string';
    const input = document.createElement(choice ? 'select' : 'input');
    input.className = choice ? 'form-select form-select-sm' : 'form-control form-control-sm';
    input.dataset.layerField = key;
    if (choice) for (const v of range) input.add(new Option(v, v));
    else if (Array.isArray(range)) {
      input.type = 'number';
      input.required = true;
      input.min = range[0];
      input.max = range[1];
    } else {
      input.type = range;
      if (range === 'text')
        input.maxLength = key === 'name' ? 60 : layer.kind === 'button' ? 60 : 240;
    }
    input.value = value;
    input.onchange = () => {
      if (!input.reportValidity()) return;
      const v = input.type === 'number' ? input.valueAsNumber : input.value;
      if (apply) apply(v);
      else layer[key] = v;
      commit();
    };
    item.append(input);
    grid.append(item);
  }
  field('name', 'Layer name', 'text', layer.name || '');
  if (['text', 'button'].includes(layer.kind)) field('content', 'Copy', 'text', layer.content);
  if (layer.kind === 'icon') field('content', 'Symbol', Object.keys(library.icons), layer.content);
  if (layer.kind === 'art') field('content', 'Artwork', Object.keys(library.art), layer.content);
  if (layer.kind === 'button') field('link', 'Destination', 'text', layer.link);
  if(layer.kind==='image'){field('alt','Image description','text',layer.alt||'');field('fit','Fit',['cover','contain'],layer.fit||'cover');field('focalX','Horizontal focal point %',[0,100],layer.focalX??50);field('focalY','Vertical focal point %',[0,100],layer.focalY??50);field('zoom','Photo zoom %',[100,300],layer.zoom??100);}
  for (const [key, label, min, max] of [
    ['x', 'Left %', 0, 100 - pos.w],
    ['y', 'Top %', 0, 100 - pos.h],
    ['w', 'Width %', 10, 100 - pos.x],
    ['h', 'Height %', 8, 100 - pos.y],
  ])
    field(key, label, [min, max], pos[key], (v) => (pos[key] = v));
  const override = () => ((layer.deviceStyles ||= {})[device] ||= {});
  field(
    'opacity',
    device + ' opacity',
    [10, 100],
    layer.deviceStyles?.[device]?.opacity ?? 100,
    (v) => (override().opacity = v),
  );
  field('rotation', 'Rotation °', [-180, 180], layer.rotation ?? 0);
  if (['text', 'button'].includes(layer.kind)) {
    field(
      'fontSize',
      device + ' size',
      [12, 90],
      layer.deviceStyles?.[device]?.fontSize ?? layer.size,
      (v) => (override().fontSize = v),
    );
    field('font','Typeface',['system','Georgia',...families],layer.font||'system');
    fontSearch(grid.querySelector('[data-layer-field=font]'));
    field('lineHeight','Line height %',[80,240],layer.lineHeight??110);
    field('spacing','Spacing (tenths of a pixel)',[-50,200],layer.spacing??0);
    field('transform','Case',['none','uppercase','lowercase','capitalize'],layer.transform||'none');
    for(const key of ['italic','underline','strike']){
      field(key,key==='strike'?'Strikethrough':key[0].toUpperCase()+key.slice(1),['Off','On'],layer[key]?'On':'Off',v=>{layer[key]=v==='On'});
    }
    field('align', 'Alignment', ['left', 'center', 'right'], layer.align);
    field(
      'weight',
      'Weight',
      ['400', '500', '600', '700', '800', '900'],
      layer.weight ?? 400,
      (v) => (layer.weight = Number(v)),
    );
  }
  if (['text', 'button', 'icon'].includes(layer.kind)) field('color', 'Ink', 'color', layer.color);
  if (['button', 'shape'].includes(layer.kind)) {
    field('shape', 'Shape', ['rectangle', 'rounded', 'ellipse', 'pill'], layer.shape);
    field('fillMode', 'Fill type', ['solid', 'gradient', 'none'], layer.fillMode || 'solid');
    field('fill', 'Fill', 'color', layer.fill);
    if (layer.fillMode === 'gradient') {
      field('fill2', 'Gradient end', 'color', layer.fill2 || layer.fill);
      field('gradientAngle', 'Angle', [0, 360], layer.gradientAngle ?? 0);
    }
  }
  field('shadow','Shadow',['none','soft','lifted','glow','outline'],layer.shadow||'none');
  field('padding','Padding',[0,48],layer.padding??0);
  field('radius', 'Radius', [0, 200], layer.radius || 0);
  field('borderWidth', 'Stroke', [0, 12], layer.borderWidth || 0);
  field('borderColor', 'Stroke color', 'color', layer.borderColor || layer.color);
  field(
    'height',
    'Canvas height',
    [200, 1200],
    block.canvasHeights[device] || 480,
    (v) => (block.canvasHeights[device] = v),
  );
  add((layer.deviceStyles?.[device]?.hidden ? 'Show on ' : 'Hide on ') + device, () => {
    const o = override();
    o.hidden = !o.hidden;
    commit();
  });
  add('Use desktop position', () => {
    layer.positions[device] = { ...layer.positions.desktop };
    commit();
  }).disabled = device === 'desktop';
}
