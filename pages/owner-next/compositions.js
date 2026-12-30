import library from './designs.js';
import { escape, toast } from './ui.js';
import {TPJ77_SHADOWS} from './creative-presets.js';
export const artSource = (key) => (Object.hasOwn(library.art, key) ? library.art[key][0] : '');
export function fresh(section) {
  const block = structuredClone(section),
    groups = new Map();
  block.id = crypto.randomUUID();
  for (const e of block.elements || []) {
    e.id = crypto.randomUUID();
    if (e.groupId) {
      if (!groups.has(e.groupId)) groups.set(e.groupId, crypto.randomUUID());
      e.groupId = groups.get(e.groupId);
    }
  }
  return block;
}
// Adapt only source templates. Existing authored drafts never pass through these bounds.
export function authored(section) {
  const b = fresh(section);
  if (b.look?.buttonRadius === 999) b.look.buttonRadius = 200;
  for (const layer of b.elements || [])
    for (const p of Object.values(layer.positions)) {
      if (p.w < 10) {
        p.x = Math.max(0, Math.min(90, Math.round(p.x + (p.w - 10) / 2)));
        p.w = 10;
      }
    }
  return b;
}
export function compose(t) {
  const { label, type, category, sections, body, ...design } = t;
  return {
    slug: '',
    template: type,
    version: 0,
    draft_revision: 0,
    content: JSON.stringify({
      title: label,
      body: body || '',
      presentation: { ...design, blocks: sections.map(authored) },
    }),
  };
}
const managed = {
  draggable: false,
  droppable: false,
  editable: false,
  removable: false,
  tpjManaged: true,
};
const pixel = (n) => Number(n || 0) + 'px';
export function canvasLayer(e, device, art) {
  const p = e.positions[device],
    override = e.deviceStyles?.[device] || {};
  const style = {
    position: 'absolute',
    left: p.x + '%',
    top: p.y + '%',
    width: p.w + '%',
    height: p.h + '%',
    'box-sizing': 'border-box',
    padding:pixel(e.padding),
    'box-shadow':TPJ77_SHADOWS[e.shadow]||'none',
    overflow: 'hidden',
    display: e.hidden || override.hidden ? 'none' : 'flex',
    'align-items': 'center',
    'justify-content': { left: 'flex-start', right: 'flex-end' }[e.align] || 'center',
    'text-align': e.align,
    'white-space': 'pre-wrap',
    'overflow-wrap': 'anywhere',
    opacity: String((override.opacity ?? e.opacity ?? 100) / 100),
    transform: 'rotate(' + Number(e.rotation || 0) + 'deg)',
    color: e.color,
    'font-size': pixel(override.fontSize ?? e.size),
    'font-weight': String(e.weight || 400),
    'font-family': e.font==='system'?'system-ui':e.font || 'inherit',
    'font-style': e.italic ? 'italic' : 'normal',
    'line-height': String((e.lineHeight ?? 110)/100),
    'text-transform': e.transform||'none',
    'letter-spacing': ((e.spacing??0)/10)+'px',
    'text-decoration': [e.underline?'underline':'',e.strike?'line-through':''].filter(Boolean).join(' ')||'none',
    'border-radius':
      e.shape === 'ellipse'
        ? '50%'
        : e.shape === 'pill'
          ? '999px'
          : pixel(e.radius ?? (e.shape === 'rounded' ? 16 : 0)),
    border: pixel(e.borderWidth) + ' solid ' + (e.borderColor || e.color),
    background:
      e.fillMode === 'none'
        ? 'transparent'
        : e.fillMode === 'gradient'
          ? `linear-gradient(${Number(e.gradientAngle || 0)}deg,${e.fill},${e.fill2 || e.fill})`
          : ['shape', 'button'].includes(e.kind)
            ? e.fill
            : 'transparent',
  };
  const src =
    e.kind === 'image'
      ? art.get(e.assetId)
      : e.kind === 'art'
        ? artSource(e.content)
        : e.kind === 'icon' && Object.hasOwn(library.icons, e.content)
          ? 'data:image/svg+xml,' +
            encodeURIComponent(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${e.color}" stroke-width="2">${library.icons[e.content]}</svg>`,
            )
          : '';
  return {
    ...managed,
    name: e.name || e.kind + ' · ' + e.content.slice(0, 25),
    attributes: { 'data-design-layer': e.id },
    style,
    components: src
      ? [
          {
            ...managed,
            type: 'image',
            src,
            attributes: { alt: e.alt || '' },
            style: {
              width: '100%',
              height: '100%',
              'object-fit': e.fit || 'contain',
              'object-position': (e.focalX ?? 50) + '% ' + (e.focalY ?? 50) + '%',
              'transform-origin':(e.focalX??50)+'% '+(e.focalY??50)+'%',
              transform:'scale('+((e.zoom??100)/100)+')',
            },
          },
        ]
      : [
          {
            type: 'textnode',
            content: ['text', 'button'].includes(e.kind)
              ? e.content
              : e.kind === 'shape'
                ? ''
                : 'Artwork unavailable',
          },
        ],
  };
}
export function designBrowser(host, tool, pages, ed, open) {
  const designs = tool === 'Design templates',
    sections = tool === 'Sections';
  const rows = designs
    ? library.designs
    : sections
      ? library.sections
      : Object.entries(library.art).map(([key, [src, label]]) => ({ key, src, label }));
  const categories = [...new Set(rows.map((t) => t.category).filter(Boolean))];
  const box = document.createElement('details');
  box.open = !designs;
  box.innerHTML = `<summary>${designs ? 'Page compositions' : sections ? 'Layout blocks' : 'TPJ artwork'} (${rows.length})</summary><input class="form-control mb-2" aria-label="Find designs" placeholder="Search designs…">${categories.length ? `<select class="form-select mb-2" aria-label="Design collection"><option value="">All collections</option>${categories.map((k) => `<option>${escape(k)}</option>`).join('')}</select>` : ''}<div data-compositions></div>`;
  if (designs && !pages) host.append(box);
  else host.prepend(box);
  const search = box.querySelector('input'),
    filter = box.querySelector('select'),
    list = box.querySelector('[data-compositions]');
  function draw() {
    const found = rows.filter(
      (t) =>
        (!filter?.value || t.category === filter.value) &&
        [t.label, t.category, t.type, t.key]
          .join(' ')
          .toLowerCase()
          .includes(search.value.trim().toLowerCase()),
    );
    list.replaceChildren();
    for (const t of found) {
      const card = document.createElement('div');
      card.className = 'card card-body p-2 mb-2';
      const src =
        t.src ||
        t.hero ||
        artSource(
          t.sections?.flatMap((b) => b.elements || []).find((e) => e.kind === 'art')?.content,
        );
      card.innerHTML = `${src ? `<img loading="lazy" class="rounded mb-2 object-fit-contain w-100" height="88" src="${escape(src)}" alt="">` : ''}<strong>${escape(t.label)}</strong><small class="text-secondary">${escape(t.category || t.key || 'Reusable sections')}</small>`;
      function add(label, fn) {
        const b = document.createElement('button');
        b.className = 'btn btn-sm mt-1';
        b.textContent = label;
        b.onclick = fn;
        card.append(b);
      }
      if (t.src) {
        add('Insert artwork', () => {
          if (pages) {
            pages.decorate(t.key);
            open('Pages');
          } else
            ed.addComponents({
              type: 'image',
              src: t.src,
              attributes: { alt: t.label },
              style: { width: '180px', 'max-width': '100%' },
            });
        });
      } else if (pages) {
        if (designs) {
          add('Preview composition', () => pages.previewDesign(compose(t)));
          add('Use as new draft', () => {
            if (pages.start(compose(t))) open('Pages');
          });
        }
        add('Append sections', () => {
          if (pages.append(t.sections.map(authored))) open('Pages');
        });
        if (t.sections.length > 1) {
          const group = document.createElement('details');
          group.innerHTML = '<summary>Individual sections</summary>';
          card.append(group);
          for (const section of t.sections) {
            const button = document.createElement('button');
            button.className = 'btn btn-sm w-100 mb-1 text-wrap';
            button.textContent = section.heading || section.name || section.type;
            button.onclick = () => {
              if (pages.append([authored(section)])) open('Pages');
            };
            group.append(button);
          }
        }
      } else {
        add('Insert in canvas', () => {
          const copy = t.sections.map((b) => ({
            tagName: 'section',
            name: b.name || b.heading || b.type,
            style: {
              padding: '20px',
              position: 'relative',
              background: b.appearance?.background || '#fff7f0',
              ...(b.canvasHeights ? { height: b.canvasHeights.desktop + 'px' } : {}),
            },
            components: [
              ...[b.heading, b.body, ...(b.items || [])].filter(Boolean).map((value, i) => ({
                tagName: i ? 'p' : 'h2',
                components: [{ type: 'textnode', content: String(value) }],
              })),
              ...(b.elements || []).map((e) => {
                const node = canvasLayer({ ...e, id: crypto.randomUUID() }, 'desktop', new Map());
                return {
                  ...node,
                  tpjManaged: false,
                  draggable: true,
                  removable: true,
                  editable: true,
                };
              }),
            ],
          }));
          ed.addComponents(copy);
          toast('Canvas composition added · Tab only');
        });
      }
      list.append(card);
    }
    if (!found.length) list.textContent = 'No matching designs.';
  }
  search.oninput = draw;
  if (filter) filter.onchange = draw;
  draw();
}
