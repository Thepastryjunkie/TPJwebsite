import { manager, pageSettings, types, proof } from './page-manager.js';
import { validLayout, layoutPanel } from './page-layout.js';
import { escape } from './ui.js';
import { fixture, download } from './record-api.js';
import { assetPicker } from './record-assets.js';
import { mediaRows } from './media-rows.js';

import { installGestures } from './canvas-gestures.js';
import { fresh, canvasLayer, artSource } from './compositions.js';
import { element, inspectLayers } from './layer-inspector.js';
const blockTypes = [
  'canvas',
  'faq',
  'form',
  'columns',
  'list',
  'callout',
  'schedule',
  'features',
  'steps',
  'stats',
  'pricing',
  'hours',
  'checklist',
  'testimonials',
  'link-list',
  'catalog',
  'countdown',
  'location',
  'notice',
  'story',
  'quote',
  'image',
  'image-text',
  'action',
  'divider',
  'spacer',
];
const keys = (obj, list) => Object.keys(obj).every((k) => list.split(' ').includes(k));
export function supported(page, content) {
  const design = content.presentation || {};
  if (
    ['homepage', 'gallery', 'site-copy'].includes(page.id) ||
    !Number.isSafeInteger(page.version) ||
    !Number.isSafeInteger(page.draft_revision) ||
    typeof content.title !== 'string' ||
    !keys(content, 'title body presentation listed navLabel navOrder navVisible indexable') ||
    !keys(
      design,
      'blocks subtitle hero assetId alt typography style layout face align corners headlineSize accent shareTitle shareDescription kind location visitDate hours details questions action link featured sections placement scope audience',
    )
  )
    return false;
  const ids = new Set();
  return (design.blocks || []).every((b) => {
    if (!blockTypes.includes(b.type) || ids.has(b.id) || !/^[a-f0-9-]{36}$/.test(b.id))
      return false;
    ids.add(b.id);
    const extra = {
      image: 'assetId alt imageFit imageZoom imageX imageY',
      'image-text': 'assetId alt imageFit imageZoom imageX imageY',
      spacer: 'height',
      action: 'actionLabel link',
    };
    if (
      b.type === 'canvas' &&
      (!Array.isArray(b.elements) ||
        !b.canvasHeights ||
        b.elements.some(
          (el) =>
            !keys(
              el,
              'id kind name content text color fill size align shape link positions font lineHeight transform spacing weight radius shadow fillMode fill2 gradientAngle rotation italic locked hidden groupId borderWidth borderColor underline strike deviceStyles fit assetId alt focalX focalY opacity',
            ) || !['desktop', 'tablet', 'phone'].every((d) => el.positions?.[d]),
        ))
    )
      return false;
    const extras = {
      canvas: 'canvasHeights elements',
      columns: 'secondary',
      form: 'form',
      catalog: 'productKeys',
      countdown: 'deadline expiredText',
      location: 'address',
    };
    return keys(
      b,
      'id type heading body visible appearance responsive name arrangement creative look locked ' +
        (extra[b.type] || '') +
        ' ' +
        (extras[b.type] || '') +
        (['image', 'image-text'].includes(b.type) ? ' studioImage' : '') +
        ([
          'list',
          'schedule',
          'features',
          'steps',
          'stats',
          'pricing',
          'hours',
          'checklist',
          'testimonials',
          'link-list',
        ].includes(b.type)
          ? ' items'
          : ''),
    );
  });
}

const cssColor = (value) => (/^#[0-9a-f]{6}$/i.test(value) ? value : '');
// Keep typed text inside the structured field adapter. Creative components outside
// the protected text remain editable; a divergent project never overwrites a revision.
const lock = {
  tpjManaged: true,
  draggable: false,
  droppable: false,
  removable: false,
  editable: false,
};
const text = (tagName, value) => ({
  ...lock,
  tagName,
  // GrapesJS text nodes already render literal text. Never parse page copy as HTML.
  components: [{ type: 'textnode', content: String(value || '') }],
});
const roleTypes = {
  headline: 'Headline',
  title: 'Section title',
  paragraph: 'Paragraph',
  button: 'Action',
};
function typeStyle(r) {
  if (!r) return {};
  return {
    'font-family': r.font === 'system' ? 'system-ui' : r.font === 'Georgia' ? 'Georgia' : 'inherit',
    'font-weight': String(r.weight),
    'font-size': r.size + 'px',
    'text-align': r.align,
    'letter-spacing': r.spacing + 'px',
    'line-height': String(r.lineHeight),
    'font-style': r.style,
  };
}
function project(item, device, art, roles, layout) {
  const rule = item.responsive?.[device] || {};
  const cover = item.type === 'page';
  const columns = cover || device === 'phone' ? 1 : { two: 2, three: 3 }[layout?.columns] || 1;
  const fraction = rule.span ? rule.span / 12 : 1 / columns;
  const image = cover ? layout : item;
  const a = item.appearance || {};
  const padding =
    rule.padding ?? (device === 'phone' ? a.mobilePadding : undefined) ?? a.padding ?? 20;
  const children = [];
  const src =
    art.get(item.assetId) ||
    artSource(item.studioImage) ||
    (cover && /^\/images\/products\/[a-z\d%_.()-]+$/i.test(item.hero) ? item.hero : null);
  if (
    item.type === 'canvas' &&
    Array.isArray(item.elements) &&
    item.elements.every((el) => el?.positions?.[device])
  ) {
    children.push({
      ...lock,
      style: {
        position: 'relative',
        overflow: 'hidden',
        height: (item.canvasHeights?.[device] || 480) + 'px',
      },
      components: item.elements.map((el) => canvasLayer(el, device, art)),
    });
  }
  if (src)
    children.push({
      ...lock,
      type: 'image',
      attributes: { 'data-asset-id': item.assetId, alt: item.alt || '' },
      src,
      style: {
        width: '100%',
        'max-height': '260px',
        'object-fit': image?.imageFit === 'contain' ? 'contain' : 'cover',
        ...(image?.imageFit ? { height: '260px' } : {}),
        'object-position': (image?.imageX ?? 50) + '% ' + (image?.imageY ?? 50) + '%',
        ...(image?.imageZoom > 100 && image.imageZoom <= 250
          ? {
              transform: 'scale(' + image.imageZoom / 100 + ')',
              'clip-path': 'inset(' + ((image.imageZoom - 100) * 50) / image.imageZoom + '%)',
            }
          : {}),
      },
    });
  if (item.assetId && !src) children.push(text('small', 'Image unavailable'));
  if (item.type === 'divider') children.push({ ...lock, tagName: 'hr' });
  const styled = (role, tag, value) => ({ ...text(tag, value), style: typeStyle(roles?.[role]) });
  if (item.heading)
    children.push(
      styled(
        item.type === 'page' ? 'headline' : 'title',
        item.type === 'page' ? 'h1' : 'h2',
        item.heading,
      ),
    );
  if (item.body)
    children.push(styled('paragraph', item.type === 'quote' ? 'blockquote' : 'p', item.body));
  if (item.secondary) children.push(text('p', item.secondary));
  if (Array.isArray(item.items)) for (const entry of item.items) children.push(text('p', entry));
  if (item.type === 'form')
    for (const f of item.form?.fields || [])
      children.push(text('p', f.label + (f.required ? ' *' : '')));
  if (item.address) children.push(text('address', item.address));
  if (item.deadline) children.push(text('small', item.deadline));
  if (item.actionLabel) {
    const button = styled('button', 'strong', item.actionLabel);
    if (layout)
      Object.assign(button.style, {
        display: 'inline-block',
        background: layout.button,
        color: layout.buttonText,
        'border-radius': layout.buttonRadius + 'px',
        padding: '8px 16px',
      });
    children.push(button);
  }
  if (!blockTypes.includes(item.type) && item.type !== 'page')
    children.push(text('small', 'Preserved · ' + item.type));
  return {
    ...lock,
    selectable: true,
    hoverable: true,
    tagName: 'section',
    attributes: { 'data-record': item.id },
    style: {
      display: rule.hidden || item.visible === false ? 'none' : 'block',
      padding: padding + 'px',
      'box-sizing': 'border-box',
      width: `calc(${fraction * 100}% - ${(layout?.gap || 0) * (1 - fraction)}px)`,
      'white-space': 'pre-wrap',
      'overflow-wrap': 'anywhere',
      'min-height': (item.height || 32) + 'px',
      'border-radius': (a.radius ?? layout?.cardRadius ?? 0) + 'px',
      'text-align': a.align || (cover && layout?.headerAlign) || 'left',
      background:
        cssColor(a.gradientEnd) && cssColor(a.background)
          ? `linear-gradient(135deg, ${a.background}, ${a.gradientEnd})`
          : cssColor(a.background) || (cover ? layout?.header : layout?.card) || '#fff8f4',
      border: cssColor(a.border)
        ? '1px solid ' + a.border
        : layout
          ? '1px solid ' + layout.border
          : 'none',
      color: cssColor(a.text) || layout?.text || '#462d27',
    },
    components: children,
  };
}

export function pageStudio(ed, session) {
  const host = document.createElement('div'),
    api = session.api,
    library = session.media;
  const canvas = ed.getContainer().closest('.studio');
  let pages = session.pages.pages.filter((p) => !p.archived_at);
  const art = new Map(mediaRows(library.assets).map((r) => [r.id, r.src || r.preview]));
  host.innerHTML = `<select class="form-select mb-2" aria-label="Page record"></select>
    <div class="btn-list mb-2"><button class="btn btn-sm" data-refresh>Reload</button>
    ${fixture ? '<button class="btn btn-sm" data-new>New page</button><button class="btn btn-sm" data-copy>Recovery copy</button><button class="btn btn-primary btn-sm" data-save>Save draft</button>' : ''}</div>
    ${fixture ? '<details class="mb-2" data-restore><summary>Recover text</summary><p class="small">Compare text from a downloaded recovery copy. Design, media and code stay unchanged.</p><input class="form-control" type="file" aria-label="Recovery file" accept=".json,application/json"><div data-diff></div></details>' : ''}
<details data-manager class="mb-2"></details><details data-settings class="mb-2"></details>
${fixture ? '<button class="btn btn-sm mb-2" data-storefront>Storefront preview</button>' : ''}
    <aside></aside>`;
  const q = (sel) => host.querySelector(sel),
    list = q('select'),
    side = q('aside');
  let page,
    content,
    active = 'page',
    innerLayer,
    device = 'desktop',
    busy = false,
    signature,
    last;
  const history = [],
    future = [];
  const snapshot = () =>
    JSON.stringify({ active, content, slug: page.slug, template: page.template });
  const fingerprint = () => JSON.stringify([ed.getHtml(), ed.getCss(), ed.Pages.getAll().length]);
  const diverged = () => signature !== undefined && signature !== fingerprint();
  function warn() {
    session.report(
      'Unmapped canvas changes · Undo or keep a recovery copy before editing page fields.',
      true,
    );
  }
  function historyStep(redo) {
    if (diverged() || (redo && ed.UndoManager.hasRedo())) {
      if (redo) ed.UndoManager.redo();
      else ed.UndoManager.undo();
      session.report(diverged() ? 'Canvas changes · not mapped' : 'Mapped canvas restored');
      return;
    }
    const from = redo ? future : history,
      to = redo ? history : future;
    if (!from.length) return;
    to.push(snapshot());
    const previous = JSON.parse(from.pop());
    content = previous.content;
    active = previous.active;
    page.slug = previous.slug;
    page.template = previous.template;
    session.dirty = true;
    paint();
    inspect();
    session.report('Unsaved · ' + label());
  }
  const blocks = () => content.presentation?.blocks || [];
  const editable = () => !!page && !!content && supported(page, content);
  const label = () =>
    page.id
      ? 'Draft ' +
        page.draft_revision +
        ' · Version ' +
        page.version +
        (page.live_revision == null ? ' · Unpublished' : ' · Live ' + page.live_revision)
      : 'New draft';
  function paint() {
    const p = content.presentation || {};
    signature = undefined;
    ed.UndoManager.stop();
    const layout = validLayout(p.style) ? p.style : null;
    ed.setComponents([
      {
        ...lock,
        style: {
          display: 'flex',
          'flex-wrap': 'wrap',
          'font-family': 'Georgia, serif',
          ...(layout
            ? {
                gap: layout.gap + 'px',
                padding: `clamp(8px,5vw,${layout.padding}px)`,
                background:
                  layout.backgroundMode === 'gradient'
                    ? `linear-gradient(135deg,${layout.background},${layout.gradientEnd})`
                    : layout.background,
              }
            : {}),
        },
        components: [
          {
            id: 'page',
            type: 'page',
            heading: content.title,
            body: content.body,
            assetId: p.assetId,
            hero: p.hero,
            appearance: { align: p.align },
          },
          ...blocks(),
        ]
          .map((b) => project(b, device, art, p.typography?.roles, layout))
          .concat(
            layout?.footerVisible
              ? [
                  {
                    ...text('footer', 'The Pastry Junkie'),
                    style: {
                      width: '100%',
                      padding: '12px',
                      background: layout.footer,
                      color: layout.text,
                    },
                  },
                ]
              : [],
          ),
      },
    ]);
    ed.UndoManager.start();
    signature = fingerprint();
    last = snapshot();
  }
  function inspect() {
    pageSettings(q('[data-settings]'), page, content, editable() && !busy, (edits) => {
      if (!editable() || busy || diverged()) return warn();
      history.push(snapshot());
      future.length = 0;
      const { template, shareTitle, shareDescription, ...rest } = edits;
      if (!page.id && types.includes(template)) page.template = template;
      Object.assign(content, rest);
      Object.assign((content.presentation ||= {}), { shareTitle, shareDescription });
      session.dirty = true;
      paint();
      inspect();
      session.report('Page settings changed · Unsaved');
    });
    const block = blocks().find((b) => b.id === active);
    side.innerHTML = `<strong>${escape(label())}</strong>
      <label class="form-label my-2">Layer<select class="form-select" data-layer><option value="page">Page</option>
      ${blocks()
        .map((b, i) => `<option value="${escape(b.id)}">${i + 1} · ${escape(b.type)}</option>`)
        .join('')}</select></label>
      <fieldset ${editable() && !busy ? '' : 'disabled'}></fieldset>`;
    const layer = q('[data-layer]');
    layer.value = active;
    layer.onchange = () => {
      active = layer.value;
      inspect();
    };
    const fields = side.querySelector('fieldset');
    if (!editable())
      side.append('Protected content · Preview only. Use the original editor for this record.');
    const changed = () => {
      if (diverged()) {
        const before = JSON.parse(last);
        content = before.content;
        active = before.active;
        page.slug = before.slug;
        inspect();
        warn();
        return;
      }
      history.push(last);
      if (history.length > 80) history.shift();
      future.length = 0;
      session.dirty = true;
      session.report('Unsaved · ' + label());
      paint();
    };
    const field = (name, obj, key, max, kind = 'text') => {
      const label = document.createElement('label');
      label.className = 'form-label d-block mb-2';
      label.textContent = name;
      const el = document.createElement(kind === 'area' ? 'textarea' : 'input');
      if (kind !== 'area') el.type = kind;
      else el.rows = 4;
      el.className = 'form-control';
      el.maxLength = max;
      el.value = obj[key] ?? '';
      el.oninput = () => {
        obj[key] = el.value;
        changed();
      };
      label.append(el);
      fields.append(label);
    };
    if (!block) {
      if (!page.id) field('Page address', page, 'slug', 100);
      field('Page title', content, 'title', 120);
      field('Page body', content, 'body', 8000, 'area');
    } else {
      if (block.type === 'canvas')
        inspectLayers(fields, block, device, innerLayer, changed, (id) => {
          innerLayer = id;
          inspect();
        });
      if (block.secondary != null) field('Second column', block, 'secondary', 1600, 'area');
      if (Array.isArray(block.items))
        block.items.forEach((item, i) => field('Item ' + (i + 1), block.items, i, 240));
      field('Heading', block, 'heading', 120);
      field('Section text', block, 'body', 1600, 'area');
      if (block.type === 'action') field('Button label', block, 'actionLabel', 50);
      if (['image', 'image-text'].includes(block.type)) {
        field('Alt text', block, 'alt', 200);
        const crop = document.createElement('details');
        crop.innerHTML = `<summary>Image framing</summary>
<label class="form-label mt-2">Fit<select class="form-select" data-framing="imageFit"><option value="cover">Cover</option><option value="contain">Contain</option></select></label>
${[
  ['imageX', 'Horizontal focus'],
  ['imageY', 'Vertical focus'],
  ['imageZoom', 'Zoom'],
]
  .map(
    ([key, title]) =>
      `<label class="form-label d-block">${title} <output class="float-end"></output><input type="range" class="form-range" min="${key === 'imageZoom' ? 100 : 0}" max="${key === 'imageZoom' ? 250 : 100}" data-framing="${key}"></label>`,
  )
  .join('')}`;
        fields.append(crop);
        for (const control of crop.querySelectorAll('[data-framing]')) {
          const key = control.dataset.framing;
          control.value =
            block[key] ?? { imageX: 50, imageY: 50, imageZoom: 100, imageFit: 'cover' }[key];
          const display = () => {
            if (control.type === 'range')
              control.previousElementSibling.value = control.value + '%';
          };
          display();
          control.oninput = display;
          control.onchange = () => {
            block[key] = control.type === 'range' ? control.valueAsNumber : control.value;
            changed();
          };
        }
        const picker = document.createElement('details');
        picker.innerHTML = '<summary>Choose image</summary><div></div>';
        fields.append(picker);
        assetPicker(picker.lastChild, library, (r) => {
          if (!/^(gallery-[1-9][0-9]*|[a-f0-9-]{36})$/.test(r.id))
            return session.report('Unsupported asset ID.', true);
          block.assetId = r.id;
          delete block.studioImage;
          picker.open = false;
          changed();
        });
      }
      const padding = block.responsive?.[device]?.padding;
      fields.insertAdjacentHTML(
        'beforeend',
        `<label class="form-label">${device} padding
        <input class="form-control" data-padding type="number" min="0" max="64" placeholder="Inherit" value="${escape(padding ?? '')}"></label>
        <label class="form-label">${device} width<select class="form-select" data-span><option value="">Inherit</option>${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1} / 12 columns</option>`).join('')}</select></label>
        <label class="form-check"><input type="checkbox" data-hidden class="form-check-input" ${block.responsive?.[device]?.hidden ? 'checked' : ''}> Hide on ${device}</label>`,
      );
      const update = (key, value) => {
        const rules = (block.responsive ||= {});
        const rule = (rules[device] ||= {});
        if (value === undefined) delete rule[key];
        else rule[key] = value;
        changed();
      };
      q('[data-padding]').oninput = (e) => {
        if (e.target.validity.valid)
          update('padding', e.target.value === '' ? undefined : e.target.valueAsNumber);
      };
      q('[data-span]').value = block.responsive?.[device]?.span || '';
      q('[data-span]').onchange = (e) => update('span', Number(e.target.value) || undefined);
      q('[data-hidden]').onchange = (e) => update('hidden', e.target.checked);
      const appearance = block.appearance || {};
      fields.insertAdjacentHTML(
        'beforeend',
        `<div class="btn-group w-100 mb-2">
        ${['left', 'center', 'right'].map((align) => `<button class="btn btn-sm" data-align="${align}" aria-pressed="${align === (appearance.align || 'left')}">${align}</button>`).join('')}</div>
        <div class="d-flex gap-3"><label>Ink<input class="form-control form-control-color" type="color" data-color="text" value="${cssColor(appearance.text) || '#462d27'}"></label>
        <label>Fill<input class="form-control form-control-color" type="color" data-color="background" value="${cssColor(appearance.background) || '#fff8f4'}"></label></div>
        <div class="btn-group w-100 mt-2"><button class="btn btn-sm" data-move="-1">Move up</button>
        <button class="btn btn-sm" data-move="1">Move down</button></div>`,
      );
      fields.insertAdjacentHTML(
        'beforeend',
        `<details class="my-2"><summary>Section styling</summary>
      <label class="form-label">Corner radius<input class="form-control" data-radius type="number" min="0" max="64" step="1" placeholder="Inherit" value="${escape(appearance.radius ?? '')}"></label>
      ${['border', 'gradientEnd'].map((k) => `<div class="d-flex align-items-center gap-2"><label class="form-label">${k === 'border' ? 'Border' : 'Gradient end'}<input type="color" class="form-control form-control-color" data-color="${k}" value="${cssColor(appearance[k]) || '#f0cada'}"></label><button class="btn btn-sm" data-clear="${k}">Clear</button></div>`).join('')}</details>`,
      );
      q('[data-radius]').oninput = (e) => {
        if (!e.target.validity.valid) return;
        const style = (block.appearance ||= {});
        if (e.target.value === '') delete style.radius;
        else style.radius = e.target.valueAsNumber;
        changed();
      };
      fields.querySelectorAll('[data-clear]').forEach(
        (b) =>
          (b.onclick = () => {
            if (block.appearance) delete block.appearance[b.dataset.clear];
            changed();
            inspect();
          }),
      );
      fields.querySelectorAll('[data-align]').forEach(
        (b) =>
          (b.onclick = () => {
            (block.appearance ||= {}).align = b.dataset.align;
            changed();
            inspect();
          }),
      );
      fields.querySelectorAll('[data-color]').forEach(
        (el) =>
          (el.oninput = () => {
            if (el.dataset.color === 'gradientEnd')
              (block.appearance ||= {}).background ||= '#fff8f4';
            (block.appearance ||= {})[el.dataset.color] = el.value;
            changed();
          }),
      );
      fields.querySelectorAll('[data-move]').forEach((b) => {
        const i = blocks().indexOf(block),
          target = i + Number(b.dataset.move);
        b.disabled = target < 0 || target >= blocks().length;
        b.onclick = () => {
          const list = blocks();
          [list[i], list[target]] = [list[target], list[i]];
          changed();
          inspect();
        };
      });
    }
    fields.insertAdjacentHTML(
      'beforeend',
      `<div class="input-group mt-3"><select class="form-select" aria-label="Section type">
      ${['story', 'quote', 'image-text', 'divider', 'spacer'].map((t) => `<option>${t}</option>`).join('')}</select><button class="btn" data-add>Add section</button></div>`,
    );
    if (fixture && block) {
      fields.insertAdjacentHTML(
        'beforeend',
        `<details class="mt-3"><summary>Save reusable section</summary>
        <label class="form-label">Section name<input class="form-control" maxlength="70" data-preset-name></label>
        <button class="btn btn-sm" data-store-section>Save section</button></details>`,
      );
      q('[data-store-section]').onclick = async (e) => {
        const name = q('[data-preset-name]').value.trim();
        if (!name) return session.report('Enter a section name.', true);
        if (!editable() || busy || diverged()) return warn();
        const button = e.currentTarget;
        button.disabled = true;
        try {
          await api('presets', {
            action: 'save',
            kind: 'section',
            name,
            value: structuredClone(block),
          });
          if (button.isConnected) session.report('Reusable section saved · Page draft unchanged');
        } catch (err) {
          session.report(err.message, true);
        } finally {
          button.disabled = false;
        }
      };
    }
    q('[data-add]').onclick = () => {
      if (blocks().length >= 20)
        return session.report('A page can contain up to 20 sections.', true);
      const b = {
        id: crypto.randomUUID(),
        type: q('[aria-label="Section type"]').value,
        heading: '',
        body: '',
        visible: true,
      };
      ((content.presentation ||= {}).blocks ||= []).push(b);
      active = b.id;
      changed();
      inspect();
    };
  }
  function show(record) {
    if (fixture) {
      q('[data-diff]').replaceChildren();
      q('[data-restore]').open = false;
    }
    page = { ...record };
    history.length = future.length = 0;
    signature = undefined;
    const [primary, ...copies] = ed.Pages.getAll();
    if (copies.length) {
      ed.Pages.select(primary);
      for (const copy of copies) ed.Pages.remove(copy);
    }
    ed.UndoManager.clear();
    content = JSON.parse(record.content);
    active = 'page';
    session.dirty = false;
    list.replaceChildren(
      ...pages.map((p) => new Option(JSON.parse(p.content).title || p.slug, p.id)),
    );
    list.value = record.id || '';
    manager(q('[data-manager]'), pages, record.id, (id) => {
      list.value = id;
      list.onchange();
    });
    if (fixture)
      q('[data-storefront]').onclick = async () => {
        if (!editable() || diverged() || busy) return warn();
        try {
          await proof(canvas, api, { ...content, id: page.id, template: page.template });
        } catch (err) {
          session.report(err.message, true);
        }
      };
    paint();
    inspect();
    if (fixture) q('[data-save]').disabled = !editable();
    session.report(editable() ? label() : label() + ' · Protected content · Partial preview');
  }
  ed.on('component:selected', (c) => {
    let nextLayer;
    while (c && !c.getAttributes()['data-record']) {
      nextLayer = c.getAttributes()['data-design-layer'] || nextLayer;
      c = c.parent();
    }
    const id = c?.getAttributes()['data-record'];
    if (id && (id !== active || nextLayer !== innerLayer)) {
      innerLayer = nextLayer;
      active = id;
      last = snapshot();
      inspect();
    }
  });
  installGestures(ed, (blockId, layerId) => {
    const block = blocks().find((b) => b.id === blockId),
      layer = block?.elements?.find((l) => l.id === layerId);
    if (!layer || block.locked || busy || !editable() || diverged()) return null;
    const layers = block.elements.filter(
      (l) => l === layer || (layer.groupId && l.groupId === layer.groupId),
    );
    if (layers.some((l) => l.locked)) return null;
    const originalDevice = device;
    return {
      layers,
      device,
      commit(dx, dy) {
        if (busy || !blocks().includes(block) || diverged() || device !== originalDevice) return;
        history.push(snapshot());
        future.length = 0;
        for (const item of layers) {
          const p = item.positions[device];
          p.x += dx;
          p.y += dy;
        }
        active = block.id;
        innerLayer = layer.id;
        session.dirty = true;
        paint();
        inspect();
        session.report('Moved on ' + device + ' · Unsaved');
      },
    };
  });
  list.onchange = () => {
    if (session.dirty && !confirm('Discard unsaved changes?')) {
      list.value = page.id || '';
      return;
    }
    show(pages.find((p) => p.id === list.value));
  };
  function deviceChange(name) {
    if (!page) return;
    if (diverged()) {
      warn();
      return;
    }
    device = name === 'Desktop' ? 'desktop' : name === 'Tablet' ? 'tablet' : 'phone';
    paint();
    inspect();
  }
  ed.on('component:add component:remove component:update styleable:change', () => {
    if (signature && diverged()) session.dirty = true;
  });
  async function refresh(id) {
    const result = await api('pages');
    if (!canvas.isConnected) return;
    pages = result.pages.filter((p) => !p.archived_at);
    const next = pages.find((p) => p.id === id);
    if (!next) throw Error('Page unavailable. Keep a recovery copy.');
    show(next);
  }
  q('[data-refresh]').onclick = async () => {
    if (busy || (session.dirty && !confirm('Discard local edits and reload?'))) return;
    try {
      await refresh(page.id || pages[0]?.id);
    } catch (e) {
      session.report(e.message, true);
    }
  };
  if (fixture) {
    q('[data-restore] input').onchange = async (event) => {
      const file = event.target.files[0];
      event.target.value = '';
      const diff = q('[data-diff]');
      diff.replaceChildren();
      const base = snapshot(),
        target = page;
      if (!file || busy) return;
      if (!editable() || !page.id || diverged()) {
        session.report('Open a supported saved draft with no unmapped changes first.', true);
        return;
      }
      try {
        if (file.size > 5000000) throw Error();
        const backup = JSON.parse(await file.text());
        if (page !== target || busy || snapshot() !== base) return;
        if (
          backup.id !== page.id ||
          backup.template !== page.template ||
          !Number.isSafeInteger(backup.version) ||
          !Number.isSafeInteger(backup.revision) ||
          !backup.content
        )
          throw Error();
        const rows = [];
        function compare(obj, copy, key, label, max) {
          const value = copy[key];
          if (value === undefined || value === obj[key]) return;
          if (typeof value !== 'string' || value.length > max || (key === 'title' && !value.trim()))
            throw Error();
          rows.push({ obj, key, value, label });
        }
        compare(content, backup.content, 'title', 'Page title', 120);
        compare(content, backup.content, 'body', 'Page body', 8000);
        for (const block of blocks()) {
          const copy = backup.content.presentation?.blocks?.find(
            (b) => b.id === block.id && b.type === block.type,
          );
          if (!copy) continue;
          compare(block, copy, 'heading', block.type + ' heading', 120);
          compare(block, copy, 'body', block.type + ' text', 1600);
        }
        diff.textContent =
          'Current version ' +
          page.version +
          ' · Recovery version ' +
          backup.version +
          ' · ' +
          rows.length +
          ' matching text differences';
        if (!rows.length) return;
        const form = document.createElement('form');
        for (const row of rows) {
          const label = document.createElement('label');
          label.className = 'd-block my-2 text-break';
          label.innerHTML =
            '<input class="form-check-input me-2" type="checkbox"><b></b><span class="row g-1 mt-1"><span class="col-6 bg-light p-2"></span><span class="col-6 bg-pink-lt p-2"></span></span>';
          label.querySelector('b').textContent = row.label;
          label.querySelector('.bg-light').textContent = 'Current · ' + (row.obj[row.key] || '');
          label.querySelector('.bg-pink-lt').textContent = 'Recovered · ' + row.value;
          row.check = label.querySelector('input');
          form.append(label);
        }
        const apply = document.createElement('button');
        apply.className = 'btn btn-sm';
        apply.textContent = 'Apply selected text';
        form.append(apply);
        form.onsubmit = (e) => {
          e.preventDefault();
          if (page !== target || busy || snapshot() !== base || diverged() || !editable())
            return session.report('Draft changed. Compare the file again.', true);
          if (!rows.some((r) => r.check.checked)) return;
          history.push(base);
          future.length = 0;
          for (const row of rows) if (row.check.checked) row.obj[row.key] = row.value;
          session.dirty = true;
          diff.replaceChildren();
          q('[data-restore]').open = false;
          paint();
          inspect();
          session.report('Recovered text · Unsaved');
        };
        diff.append(form);
      } catch {
        session.report('Invalid recovery file or different page. No changes applied.', true);
      }
    };
    q('[data-new]').onclick = () => {
      if (!session.dirty || confirm('Discard unsaved changes?'))
        show({
          template: 'announcement',
          version: 0,
          draft_revision: 0,
          content: '{"title":"","body":""}',
        });
    };
    q('[data-copy]').onclick = () =>
      download({
        id: page.id,
        slug: page.slug,
        template: page.template,
        version: page.version,
        revision: page.draft_revision,
        content,
        project: ed.getProjectData(),
      });
    q('[data-save]').onclick = async () => {
      if (diverged()) return warn();
      if (busy || !editable() || q('fieldset :invalid') || !content.title.trim())
        return session.report('Check the page title and supported fields.', true);
      busy = true;
      canvas.inert = true;
      try {
        if (page.id) {
          const latest = (await api('pages')).pages.find((p) => p.id === page.id);
          if (
            !latest ||
            latest.archived_at ||
            latest.version !== page.version ||
            latest.draft_revision !== page.draft_revision
          )
            throw Error('Conflict. Keep your recovery copy and reload.');
        }
        const result = await api('pages', {
          ...content,
          action: page.id ? 'save' : 'create',
          id: page.id,
          version: page.version,
          slug: page.slug,
          template: page.template,
        });
        await refresh(result.id);
        session.report('Saved locally · ' + label());
      } catch (e) {
        session.report(e.message, true);
      } finally {
        busy = false;
        canvas.inert = false;
        if (canvas.isConnected) inspect();
      }
    };
  }
  if (pages.length) show(pages.find((p) => supported(p, JSON.parse(p.content))) || pages[0]);
  else if (fixture) q('[data-new]').click();
  else {
    host.textContent = 'No active pages.';
    session.report('No active pages.');
  }
  function applyDesign(target, values, style) {
    if (target !== page || busy || !editable() || diverged()) return warn();
    if (
      style &&
      (!validLayout(style) ||
        (content.presentation?.style != null && !validLayout(content.presentation.style)))
    )
      return session.report('Unsupported layout protected.', true);
    history.push(snapshot());
    future.length = 0;
    const design = (content.presentation ||= {});
    if (values) {
      const typography = (design.typography ||= { roles: {}, uploads: [] });
      Object.assign(typography.roles, structuredClone(values));
    }
    if (style) design.style = structuredClone(style);
    session.dirty = true;
    paint();
    inspect();
    session.report((style ? 'Layout' : 'Typography') + ' changed · Unsaved');
  }
  return {
    host,
    layout(container) {
      if (!page) return;
      const target = page;
      layoutPanel(container, {
        read: () => content.presentation?.style,
        enabled: editable() && !busy,
        report: (...args) => session.report(...args),
        apply: (style) => applyDesign(target, null, style),
        save: (name, value) => api('presets', { action: 'save', kind: 'style', name, value }),
      });
    },
    async typography(container) {
      if (!page) {
        container.textContent = 'Select a page to edit typography.';
        return;
      }
      const target = page;
      const options = container.ownerDocument.createElement('div');
      container.innerHTML = `<h3>Page typography</h3><label class="form-label">Text role<select class="form-select" data-role>${Object.entries(
        roleTypes,
      )
        .map(([key, label]) => `<option value="${key}">${label}</option>`)
        .join('')}</select></label>`;
      container.append(options);
      const role = container.querySelector('[data-role]');
      function apply(values, style) {
        applyDesign(target, values, style);
      }
      function controls() {
        const k = role.value;
        const r = content.presentation?.typography?.roles?.[k] || {
          font: 'inherit',
          size: k === 'headline' ? 36 : k === 'title' ? 24 : 16,
          weight: ['headline', 'title'].includes(k) ? 700 : 400,
          style: 'normal',
          spacing: 0,
          lineHeight: 1.3,
          align: 'left',
        };
        const fonts = [...new Set(['inherit', 'Georgia', 'system', r.font])];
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
        options.querySelector('form').onsubmit = (e) => {
          e.preventDefault();
          const data = Object.fromEntries(new FormData(e.target));
          for (const n of ['size', 'weight', 'spacing', 'lineHeight']) data[n] = Number(data[n]);
          apply({ [k]: data });
        };
      }
      role.onchange = controls;
      controls();
      const list = document.createElement('div');
      if (fixture && editable()) {
        const save = document.createElement('form');
        save.innerHTML =
          '<label class="form-label">Preset name<input class="form-control" name="name" required maxlength="70"></label><button class="btn btn-sm">Save typography preset</button>';
        save.onsubmit = async (e) => {
          e.preventDefault();
          const roles = content.presentation?.typography?.roles;
          if (
            !roles ||
            !Object.keys(roles).length ||
            !Object.keys(roles).every((k) => Object.hasOwn(roleTypes, k)) ||
            !Object.values(roles).every((r) => ['Georgia', 'system', 'inherit'].includes(r.font))
          )
            return session.report(
              'Apply supported typography first. Custom fonts stay on this page.',
              true,
            );
          save.inert = true;
          try {
            await api('presets', {
              action: 'save',
              name: save.elements.namedItem('name').value,
              kind: 'style',
              value: { typography: { roles, uploads: [] } },
            });
            session.report('Typography preset saved');
            await load();
          } catch (err) {
            session.report(err.message, true);
          } finally {
            save.inert = false;
          }
        };
        container.append(save);
      }
      container.append(list);
      async function load() {
        try {
          const items = (await api('presets')).items.filter((i) => i.kind === 'style');
          list.innerHTML = '<h4 class="mt-3">Saved styles</h4>';
          if (!items.length) list.append('No saved styles.');
          for (const item of items) {
            const b = document.createElement('button'),
              v = item.value;
            const safe =
              keys(v, 'style typography') &&
              (!v.style || validLayout(v.style)) &&
              (v.style || v.typography) &&
              (!v.typography ||
                (!v.typography?.uploads?.length &&
                  v.typography?.roles &&
                  Object.entries(v.typography.roles).every(
                    ([k, r]) =>
                      Object.hasOwn(roleTypes, k) &&
                      ['Georgia', 'system', 'inherit'].includes(r.font),
                  )));
            b.className = 'btn btn-sm w-100 mb-2';
            b.disabled = !safe || !editable();
            b.textContent = item.name + (safe ? '' : ' · Protected style');
            b.onclick = () => {
              apply(v.typography?.roles, v.style);
              controls();
            };
            list.append(b);
          }
        } catch {
          list.textContent = 'Saved styles unavailable.';
        }
      }
      await load();
    },
    async presets(container) {
      if (!page) {
        container.textContent = 'Select a page to insert a saved section.';
        return;
      }
      container.innerHTML = '<h3>Saved sections</h3><div role="status">Loading…</div>';
      const results = container.lastElementChild;
      try {
        const response = await api('presets');
        if (!container.isConnected) return;
        const sections = response.items.filter((item) => item.kind === 'section');
        results.textContent = sections.length ? '' : 'No saved sections.';
        for (const item of sections) {
          const b = document.createElement('button');
          b.className = 'btn btn-outline-primary w-100 mb-2 text-wrap';
          const block = item.value;
          const allowed =
            block &&
            typeof block.heading === 'string' &&
            typeof block.body === 'string' &&
            supported(page, { title: 'Preview', presentation: { blocks: [block] } }) &&
            (!block.assetId || art.get(block.assetId));
          b.textContent = item.name + (allowed ? '' : ' · Unsupported or missing artwork');
          b.disabled = !allowed;
          b.onclick = () => {
            if (!editable() || busy || diverged()) return warn();
            if (blocks().length >= 20)
              return session.report('A page can contain up to 20 sections.', true);
            const copy = fresh(block);
            history.push(snapshot());
            future.length = 0;
            ((content.presentation ||= {}).blocks ||= []).push(copy);
            active = copy.id;
            session.dirty = true;
            paint();
            inspect();
            session.report('Section added · Unsaved');
          };
          results.append(b);
        }
      } catch (err) {
        results.textContent = 'Saved sections unavailable. ' + err.message;
      }
    },
    role(k) {
      return (
        content.presentation?.typography?.roles?.[k] || {
          font: 'inherit',
          weight: ['headline', 'title'].includes(k) ? 700 : 400,
          size: k === 'headline' ? 36 : k === 'title' ? 24 : 16,
          align: 'left',
          spacing: 0,
          lineHeight: 1.3,
          style: 'normal',
        }
      );
    },
    editRole(k, field, value) {
      const selected = ed.getSelected();
      let owner = selected;
      while (owner && !owner.getAttributes()['data-record']) owner = owner.parent();
      const id = owner?.getAttributes()['data-record'],
        tag = selected?.get('tagName');
      applyDesign(page, { [k]: { ...this.role(k), [field]: value } });
      if (id && tag)
        requestAnimationFrame(() => {
          const replacement = ed.getWrapper()?.find('[data-record="' + id + '"] ' + tag)?.[0];
          if (replacement) ed.select(replacement);
        });
    },
    context(component) {
      const type = component.get('type');
      let current = component;
      while (current && !current.getAttributes()['data-record']) current = current.parent();
      if (!current) return null;
      const block = blocks().find((b) => b.id === current.getAttributes()['data-record']);
      if (block?.type === 'canvas')
        return { label: 'Artwork layer', tool: 'Pages', focus: '[data-inner-layer]' };
      if (type === 'image')
        return block
          ? { label: 'Image framing', tool: 'Pages', focus: '[data-framing]' }
          : {
              label: 'Cover image',
              tool: 'Design templates',
              focus: '[data-layout-field=imageFit]',
            };
      const role = {
        h1: 'headline',
        h2: 'title',
        p: 'paragraph',
        blockquote: 'paragraph',
        strong: 'button',
      }[component.get('tagName')];
      return role
        ? { label: roleTypes[role], tool: 'Brand Kit', role }
        : { label: block ? 'Section' : 'Page', tool: 'Pages' };
    },
    refreshArt() {
      for (const row of library.rows) art.set(row.id, row.src || row.preview);
    },
    deviceChange,
    historyStep,
    align(value) {
      if (!editable() || busy || diverged()) {
        warn();
        return;
      }
      const block = blocks().find((b) => b.id === active);
      history.push(last);
      future.length = 0;
      if (block) (block.appearance ||= {}).align = value;
      else (content.presentation ||= {}).align = value;
      session.dirty = true;
      paint();
      inspect();
      session.report('Unsaved · ' + label());
    },
    save: () => q('[data-save]')?.click(),
    manage(settings = false) {
      const el = q(settings ? '[data-settings]' : '[data-manager]');
      if (el) {
        el.open = true;
        el.scrollIntoView({ block: 'nearest' });
      }
    },
    duplicate() {
      if (!fixture || busy || !editable() || diverged() || !types.includes(page.template))
        return session.report('Only supported page drafts can be duplicated locally.', true);
      if (
        session.dirty &&
        !confirm('Copy unsaved content into a new draft? The source will not be saved.')
      )
        return;
      const copy = structuredClone(content);
      copy.title = ('Copy of ' + content.title).slice(0, 120);
      copy.navVisible = copy.listed = copy.indexable = false;
      if (copy.presentation?.blocks) copy.presentation.blocks = copy.presentation.blocks.map(fresh);
      show({
        template: page.template,
        version: 0,
        draft_revision: 0,
        content: JSON.stringify(copy),
      });
      session.dirty = true;
      session.report('New copy · Choose a unique address and save');
    },
    async previewDesign(record) {
      try {
        await proof(canvas, api, { ...JSON.parse(record.content), template: record.template });
      } catch (e) {
        session.report(e.message, true);
      }
    },
    start(record) {
      if (!fixture || busy || diverged()) return warn();
      if (session.dirty && !confirm('Replace this unsaved working draft?')) return false;
      show(record);
      session.dirty = true;
      session.report('New composition · Enter a page address');
      return true;
    },
    append(sections) {
      if (!editable() || busy || diverged()) return warn();
      if (blocks().length + sections.length > 20)
        return session.report('Maximum 20 sections.', true);
      const incoming = sections.map(fresh);
      if (
        !incoming.length ||
        !supported(page, { title: 'Preview', presentation: { blocks: incoming } })
      )
        return session.report('Unsupported sections protected.', true);
      history.push(snapshot());
      future.length = 0;
      ((content.presentation ||= {}).blocks ||= []).push(...incoming);
      active = incoming[0].id;
      session.dirty = true;
      paint();
      inspect();
      session.report('Sections added · Unsaved');
      return true;
    },
    decorate(key) {
      if (!editable() || busy || diverged() || !artSource(key)) return warn();
      const layer = element('art', key),
        block = blocks().find((b) => b.id === active && b.type === 'canvas');
      if (!block)
        return this.append([
          {
            type: 'canvas',
            name: 'Artwork',
            heading: '',
            body: '',
            visible: true,
            canvasHeights: { desktop: 420, tablet: 400, phone: 360 },
            elements: [layer],
          },
        ]);
      if (block.elements.length >= 32) return session.report('Maximum 32 layers.', true);
      history.push(snapshot());
      future.length = 0;
      block.elements.push(layer);
      innerLayer = layer.id;
      session.dirty = true;
      paint();
      inspect();
      session.report('Artwork added · Unsaved');
    },
    create: () => q('[data-new]')?.click(),
    insert(row) {
      if (!editable() || diverged() || !/^(gallery-[1-9][0-9]*|[a-f0-9-]{36})$/.test(row.id))
        return false;
      if (blocks().length >= 20) return false;
      const b = {
        id: crypto.randomUUID(),
        type: 'image',
        assetId: row.id,
        alt: row.name.slice(0, 200),
        heading: '',
        body: '',
        visible: true,
      };
      history.push(last);
      future.length = 0;
      ((content.presentation ||= {}).blocks ||= []).push(b);
      active = b.id;
      session.dirty = true;
      paint();
      inspect();
      session.report('Image added · Unsaved');
      return true;
    },
  };
}
