import { library, registerBlocks, properties, layers, movable, brand } from './creative.js';
import { $, link, action, escape, toast } from './ui.js';
import { media, products } from './commerce.js';
import { pageStudio } from './record-pages.js';
import { assetPicker, loadMedia } from './record-assets.js';
import { catalogActions } from './record-products.js';
import { ownerWrites, environment, signOut, download } from './record-api.js';
import { designBrowser } from './compositions.js';
import { canvasTools } from './canvas-tools.js';
let editor;
const drafts = new Map();
const sharedFonts = new Map();
function scopes(p) {
  return [
    'Entire menu',
    p.seasonal ? 'Seasonal collection' : 'Regular collection',
    (p.seasonal ? 'Seasonal' : 'Regular') + ' / ' + p.category,
    'Product / ' + p.name,
  ];
}
function applyFont(ed, p) {
  const family =
    scopes(p)
      .map((s) => sharedFonts.get(s))
      .filter(Boolean)
      .pop() || 'Georgia';
  ed.getWrapper().components().at(0)?.addStyle({ 'font-family': family });
}
const menus = {
  File: ['Save in tab', 'Duplicate page'],
  Edit: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste', 'Duplicate layer', 'Delete', 'Select all'],
  Insert: ['Design templates', 'Sections', 'Elements', 'Text', 'Media', 'Insert'],
  Layout: [
    'Properties',
    'Align left',
    'Center',
    'Align right',
    'Group',
    'Ungroup',
    'Bring forward',
    'Send backward',
    'Align tops',
    'Align middles',
    'Align bottoms',
    'Align edges left',
    'Align centers',
    'Align edges right',
    'Distribute horizontally',
    'Distribute vertically',
  ],
  View: [
    'Guides',
    'Snap to grid',
    'Rulers',
    'Actual size',
    'Fit canvas',
    'Focus',
    'Desktop',
    'Tablet',
    'Landscape',
    'Mobile',
    'Zoom in',
    'Zoom out',
    'Preview',
  ],
  Page: ['Pages', 'Page Manager', 'Page settings', 'New page'],
  Window: [
    'Layers',
    'Brand Kit',
    'Pin layers',
    'Dock left',
    'Dock right',
    'Float panel',
    'Collapse panel',
    'Hide panels',
    'Reset workspace',
  ],
};
function menu(product, session) {
  return Object.entries(menus)
    .map(([label, items]) => {
      if (product && label === 'Page') return '';
      return `<div class="dropdown"><button class="btn btn-sm btn-ghost-light" data-bs-toggle="dropdown">${label}</button>
   <div class="dropdown-menu">${(session && label === 'File'
     ? [
         ...(ownerWrites ? [product ? 'Save catalog' : 'Save draft', 'Recovery copy'] : []),
         'Export canvas',
         ...(!product ? ['Duplicate page'] : []),
       ]
     : items
   )
     .filter(
       (name) =>
         (!product || name !== 'Duplicate page') &&
         (session || !['Page Manager', 'Page settings'].includes(name)) &&
         (!session || ownerWrites || !['New page', 'Duplicate page'].includes(name)),
     )
     .map(
       (name) =>
         `<button class="dropdown-item" data-menu="${name}">${name === 'Insert' ? 'Section' : name}</button>`,
     )
     .join('')}</div></div>`;
    })
    .join('');
}
export function closeEditor() {
  if (!editor) return;
  if (!editor.connected) drafts.set(editor.route, editor.getProjectData());
  editor.destroy();
  editor = null;
}
export function studio(main, id, session) {
  const model = session?.catalog;
  const key = model
    ? id === 'new-product'
      ? model.create()
      : id === 'design-menu'
        ? model.rows()[0]?.id
        : id.slice('design-custom-'.length)
    : null;
  if(model&&!key){main.innerHTML='<h1>Product Studio</h1><p>Create a product first.</p>'+link('items','Open Products','btn btn-primary');return;}
  if (model) model.choose(key);
  const p = model
    ? model.rows().find((r) => r.id === key)
    : products.find((_, i) => id === 'design-' + i);
  const title = model
    ? p.name
    : p
      ? p.name
      : id === 'event-design'
        ? 'Cake & Sip'
        : 'The winter collection';
  const tools = [
    ['plus', 'Insert'],
    ['layout-grid', 'Design templates'],
    ['list', 'Sections'],
    ['box', 'Elements'],
    ['typography', 'Text'],
    ['photo', 'Media'],
    ['stack', 'Layers'],
    ['palette', 'Brand Kit'],
    ['tools', 'Properties'],
  ];
  if (!p) tools.unshift(['folders', 'Pages']);
  if (p) tools.unshift(['shopping-bag', 'Menu styles']);
  main.innerHTML = `<div class="studio"><header>${link(p ? 'items' : 'home', p?'← Products':'← Home')}<strong>${p ? 'Product' : 'Website'} Studio</strong>
 <small class="ms-auto">${session ? 'Save changes before leaving' : 'Unavailable'}</small>${p?'':link('settings-website', 'Settings')}
 <nav class="d-flex flex-wrap" aria-label="Studio menu">${session ? '<button class="btn btn-sm btn-ghost-light" id="logout">Sign out</button>' : ''}${menu(p, session)}</nav></header>
 <div class="toolbar">
 ${[
   ['arrow-back-up', 'Undo'],
   ['arrow-forward-up', 'Redo'],
   ['device-desktop', 'Desktop'],
   ['device-tablet', 'Tablet'],
   ['device-mobile', 'Mobile'],
   ['eye', 'Preview'],
 ]
   .map(([glyph, name]) => action(glyph, name, 'data-command="' + name + '"'))
   .join('')}
 <button class="btn btn-sm btn-ghost-primary" data-tool="Properties" id="context">Properties</button>
 ${action('stack', 'Pin layers', 'id="pin-layers" aria-pressed="false"')}
 <div class="btn-group" role="toolbar" aria-label="Alignment">${[
   ['align-left', 'Align left'],
   ['align-center', 'Center'],
   ['align-right', 'Align right'],
 ]
   .map(([glyph, cmd]) => action(glyph, cmd, `data-command="${cmd}"`))
   .join('')}</div>
 <div data-quick aria-label="Selection controls"></div>
 ${session && ownerWrites ? '<button class="btn btn-primary btn-sm" data-commit>' + (model ? 'Save catalog' : 'Save draft') + '</button>' : ''}</div>
 <div class="work"><aside id="layer-tree" hidden><div class="d-flex align-items-center justify-content-between"><h3 class="mb-0 me-auto">Layers</h3>${action('chevron-down', 'Collapse layers', 'data-fold')}${action('pin', 'Float layers', 'data-layer-float')}${action('x', 'Unpin layers', 'id="unpin-layers"')}</div><div data-tree-body></div></aside><div id="canvas"></div><section id="studio-tools" hidden></section>
 <div id="dock">${tools.map(([glyph, name]) => action(glyph, name, 'data-tool="' + name + '"')).join('')}</div></div></div>`;
  editor = grapesjs.init({
    container: '#canvas',
    height: '100%',
    width: 'auto',
    storageManager: false,
    telemetry: false,
    cssIcons: '',
    panels: { defaults: [] },
    assetManager: { upload: false, custom: true },
    layerManager: { custom: true },
    canvas: { scripts: [], styles: [] },
    avoidInlineStyle: !!session,
    deviceManager: {
      devices: [
        { name: 'Desktop', width: '' },
        { name: 'Tablet', width: '768px' },
        { name: 'Landscape', width: '568px' },
        { name: 'Mobile', width: '320px' },
      ],
    },
    components: session?.pages
      ? []
      : `<section style="text-align:center;background:#fff7f0;color:#522b23;padding:36px 12px;font-family:Georgia">
  <img width="180" style="max-width:100%" src="${escape(p?.photos?.[0] || '/images/brand/TPJMascotCupcakeCake.png')}" alt="${escape(title)}">
  <h1 style="font-size:34px">${escape(title)}</h1><p>${p ? escape(p.category) + ' · $' + p.price.toFixed(2) : 'Small batches from The Pastry Junkie'}</p></section>`,
  });
  const ed = editor;
  ed.route = id;
  ed.connected = !!session;
  if (session) $('#logout').onclick = signOut;
  let pages;
  registerBlocks(ed);
  const status = document.createElement('footer');
  status.className = 'studio-status';
  $('.studio').append(status);
  if (session) {
    const label = document.createElement('output');
    label.id = 'connection-status';
    label.role = 'status';
    status.after(label);
  }
  function summary() {
    status.textContent =
      (p ? 'Product' : 'Website') +
      ' Studio · ' +
      ed.getDevice() +
      ' · ' +
      ed.Canvas.getZoom() +
      (session ? '% · ' + environment : '% · Tab only');
  }
  summary();
  ed.on('canvas:zoom device:select', summary);
  if (!session && drafts.has(id)) ed.loadProjectData(drafts.get(id));
  if (p && !session) applyFont(ed, p);
  const productPanel = document.createElement('div');
  if (model) {
    const fields = document.createElement('div');
    productPanel.append(fields);
    const root = ed.getWrapper().components().at(0);
    root.set('tpjManaged', true);
    const part = (tag) => root.components().models.find((c) => c.get('tagName') === tag);
    const heading = part('h1'),
      desc = part('p'),
      image = part('img');
    const purchase = root.append({
      tagName: 'button',
      name: 'Shopping bag',
      attributes: { type: 'button', 'data-purchase': 'true' },
      draggable: false,
      removable: false,
    })[0];
    const price = root.append({ tagName: 'strong', name: 'Price' })[0];
    for (const [part, name] of [
      [root, 'Product'],
      [heading, 'Product name'],
      [desc, 'Description'],
      [image, 'Product image'],
    ])
      part.set('name', name);
    const textStyle = (el, style, base) => {
      if(style.family)window.TPJLoadTypeface(ed.Canvas.getDocument(),style.family).catch(()=>session.report('Font preview unavailable.',true));
      el.addStyle({
        'font-family': style.family || 'inherit',
        'font-size': (style.size || base) + 'px',
        'font-weight': String(style.weight || (el === heading ? 700 : 400)),
        'font-style': style.italic ? 'italic' : 'normal',
        'text-align': style.align || 'inherit',
        'letter-spacing': (style.spacing ?? 0) + 'px',
        'line-height': String(style.lineHeight ?? 1.3),
        'text-transform': style.casing || 'none',
        'text-decoration': style.decoration || 'none',
        'text-shadow':
          {
            soft: '0 2px 6px #421a1226',
            lift: '0 3px 0 #f6c6da',
            outline: '1px 0 #421a12,-1px 0 #421a12,0 1px #421a12,0 -1px #421a12',
          }[style.effect] || 'none',
        color: style.color || 'inherit',
        display: 'block',
      });
    };
    function update(product, style, src, view) {
      const set = (el, val) => {
        if (el.getEl()?.textContent !== val) el.components([{ type: 'textnode', content: val }]);
      };
      set(heading, product.name || 'New product');
      set(desc, product.description || '');
      set(price, product.price > 0 ? '$' + (product.price / 100).toFixed(2) : 'Price required');
      textStyle(heading, style.title, view === 'popup' ? 32 : 24);
      textStyle(desc, style.description, 16);
      textStyle(price, style.price, 18);
      const surface = style.surface;
      const popup = view === 'popup',
        button = popup ? style.action : style.bag;
      purchase.set('name', popup ? 'Popup action' : 'Shopping bag');
      set(purchase, popup ? 'Add to shopping bag' : 'Add to bag');
      textStyle(purchase, button, 15);
      purchase.addStyle({
        background: button.background || '#86274d',
        color: button.color || '#ffffff',
        padding: '10px 18px',
        border: '0',
        'border-radius': (button.radius ?? 22) + 'px',
        'align-self': 'center',
      });
      const order =
        surface.layerOrder ||
        (surface.layout === 'title-first'
          ? ['title', 'image', 'description', 'actions']
          : ['image', 'title', 'description', 'actions']);
      for (const [node, key] of [
        [heading, 'title'],
        [desc, 'description'],
        [image, 'image'],
        [price, 'actions'],
        [purchase, 'actions'],
      ])
        node.addStyle({
          order: String(order.indexOf(key) * 2 + Number(node === purchase)),
          margin: '0',
        });
      root.addStyle({
        display: 'flex',
        'flex-direction': 'column',
        'align-items': 'stretch',
        gap: (surface.gap ?? (surface.layout === 'compact' ? 4 : 14)) + 'px',
      });
      image.addStyle({
        'align-self': 'center',
        'max-height': surface.layout === 'compact' ? '150px' : popup ? '340px' : '260px',
        height: surface.layout === 'photo-top' ? '240px' : 'auto',
      });
      root.addStyle({
        'max-width': view === 'popup' ? '640px' : '390px',
        margin: '32px auto',
        background: surface.background || '#fff7f0',
        padding: (surface.padding ?? 24) + 'px',
        'border-radius': (surface.radius ?? 16) + 'px',
        'box-sizing': 'border-box',
        'overflow-wrap': 'anywhere',
      });
      image.addStyle({
        display: src ? 'inline-block' : 'none',
        width: (style.image.imageScale || 100) + '%',
        'object-fit': style.image.fit || 'contain',
        'border-radius': (style.image.radius || 0) + 'px',
      });
      if (src) image.set('src', src);
    }
    const draw = () => model.editProduct(fields, update);
    draw();
    catalogActions(productPanel, model, () => {
      if (id === 'new-product') {
        id = 'design-custom-' + key;
        history.replaceState(null, '', '#' + id);
      }
      draw();
    });
    session.report(
      'Card, bag and popup styles save to the catalog · Freeform layout stays in this tab',
    );
  }
  if (session?.pages) pages = pageStudio(ed, session);
  const box = $('#studio-tools');
  const tree = $('#layer-tree'),
    treeBody = $('[data-tree-body]');
  let pinned = false;
  function paintTree() {
    if (!pinned || !tree.isConnected) return;
    const previous = treeBody.querySelector('input')?.value;
    const top = tree.scrollTop;
    layers(ed, treeBody);
    if (previous) {
      const search = treeBody.querySelector('input');
      search.value = previous;
      search.oninput();
    }
    tree.scrollTop = top;
  }
  function pin(value) {
    pinned = value;
    tree.hidden = !value;
    if (value) movable(tree, !!p, ed);
    $('#pin-layers').setAttribute('aria-pressed', String(value));
    if (pinned && box.dataset.open === 'Layers') box.hidden = true;
    paintTree();
    ed.refresh();
  }
  const observer = new ResizeObserver(() => {
    if (!box.hidden) box.studioLayout?.();
    if (pinned) tree.studioLayout?.();
  });
  observer.observe(box.parentElement);
  ed.on('destroy', () => observer.disconnect());
  $('#pin-layers').onclick = () => pin(!pinned);
  $('#unpin-layers').onclick = () => pin(false);
  let refreshScheduled = false;
  ed.on('component:add component:remove page:select', () => {
    if (!pinned || refreshScheduled) return;
    refreshScheduled = true;
    queueMicrotask(() => {
      refreshScheduled = false;
      paintTree();
    });
  });
  if (model && matchMedia('(min-width:1200px)').matches) pin(true);
  const snippets = [
    '<section style="padding:30px;background:#f8e4eb"><h2>Seasonal favorites</h2></section>',
    '<h2>New heading</h2>',
    '<p>Double-click to edit this text</p>',
  ];
  function open(tool) {
    if (tool === 'Layers' && pinned) pin(false);
    box.hidden = false;
    box.dataset.open = tool;
    box.classList.toggle('floating', localStorage.getItem('tpj.next.float') === 'true');
    box.innerHTML = `<div class="d-flex align-items-center mb-2"><strong class="me-auto">${tool}</strong>${action('chevron-down', 'Collapse panel', 'data-fold')}${action('pin', 'Float or dock', 'id="float"')}${action('x', 'Close panel', 'id="hide"')}</div><div id="options"></div>`;
    $('#hide').onclick = () => (box.hidden = true);
    movable(box, !!p, ed);
    const options = $('#options');
    if (pages && tool === 'Pages') {
      options.append(pages.host);
      return;
    }
    if (model && tool === 'Menu styles') {
      options.append(productPanel);
      return;
    }
    if (session && tool === 'Media') {
      if (session.media.error) {
        options.textContent = 'Media unavailable';
        return;
      }
      if (session.media.writable) {
        const label = document.createElement('label');
        label.className = 'form-label';
        label.innerHTML =
          'Upload artwork<input type="file" class="form-control" accept="image/jpeg,image/png,image/webp">';
        options.append(label);
        label.querySelector('input').onchange = async (event) => {
          const file = event.target.files[0];
          if (!file) return;
          label.inert = true;
          try {
            await session.media.upload(file);
            const updated = await loadMedia(session.api);
            if (updated.error) throw Error('Upload sent. List unavailable.');
            if (!options.isConnected) return;
            Object.assign(session.media, updated);
            pages?.refreshArt();
            open('Media');
            session.report('Uploaded locally');
          } catch (err) {
            session.report(err.message, true);
          } finally {
            label.inert = false;
          }
        };
      }
      const picker = document.createElement('div');
      options.append(picker);
      assetPicker(picker, session.media, (row) => {
        const chosen = ed.getSelected();
        if (
          chosen?.is('image') &&
          !chosen.getAttributes()['data-asset-id'] &&
          !chosen.parent()?.get('tpjManaged') &&
          chosen.get('draggable') !== false
        ) {
          chosen.set('src', row.preview && row.stored ? row.preview : row.src);
          chosen.addAttributes({ alt: row.name });
          session.report('Canvas artwork replaced · Export to keep');
          return;
        }
        if (pages?.insert(row)) return;
        ed.addComponents({
          type: 'image',
          src: row.preview && row.stored ? row.preview : row.src,
          style: { width: '180px' },
          attributes: { 'data-asset-id': row.id, alt: row.name },
        });
        session.report('Canvas image · Not mapped to a saved field');
      });
      return;
    }
    const selected = ed.getSelected() || ed.getWrapper().components().at(0);
    function button(label, run) {
      const b = document.createElement('button');
      b.className = 'btn w-100 mb-2';
      b.textContent = label;
      b.onclick = run;
      options.append(b);
      return b;
    }
    if (tool === 'Menu styles' && p) {
      options.innerHTML =
        '<p>Typography cascades down the menu. Choose Inherit to remove an override.</p>';
      for (const scope of scopes(p)) {
        const label = document.createElement('label');
        label.className = 'form-label mb-3';
        label.textContent = scope;
        const select = document.createElement('select');
        select.className = 'form-select';
        for (const font of ['', 'Georgia', 'Arial', 'Courier New']) {
          select.add(new Option(font || 'Inherit', font));
        }
        select.value = sharedFonts.get(scope) || '';
        select.onchange = () => {
          sharedFonts.set(scope, select.value);
          applyFont(ed, p);
        };
        label.append(select);
        options.append(label);
      }
    }
    if (tool === 'Media')
      media.forEach((path) => {
        const b = button('', () =>
          ed.getSelected()?.is('image')
            ? ed.getSelected().set('src', path)
            : ed.addComponents({ type: 'image', src: path, style: { width: '180px' } }),
        );
        b.innerHTML = `<img src="${escape(path)}" alt="Insert image" height="72">`;
      });
    if (tool === 'Insert' || tool === 'Text')
      snippets.forEach((html, i) => {
        if (i || tool === 'Insert')
          button(['Seasonal section', 'Heading', 'Paragraph'][i], () => ed.addComponents(html));
      });
    if (tool === 'Layers') layers(ed, options);
    library(ed, tool, options, button);
    if ((!session || ownerWrites) && ['Sections', 'Design templates', 'Elements'].includes(tool))
      designBrowser(options, tool, pages, ed, open);
    if (pages && ['Sections', 'Design templates'].includes(tool)) {
      const saved = document.createElement('section');
      saved.className = 'border-bottom pb-2 mb-3';
      options.prepend(saved);
      pages.presets(saved);
      if (tool === 'Design templates') {
        const layout = document.createElement('section');
        options.prepend(layout);
        pages.layout(layout);
      }
    }
    if (tool === 'Pages') {
      ed.Pages.getAll().forEach((page, i) =>
        button(
          (ed.Pages.getSelected() === page ? '✓ ' : '') + (page.getName() || 'Page ' + (i + 1)),
          () => {
            ed.Pages.select(page);
            open('Pages');
          },
        ),
      );
    }
    if (tool === 'Brand Kit') {
      if (pages) {
        const kit = document.createElement('section');
        options.append(kit);
        pages.typography(kit);
        options.insertAdjacentHTML('beforeend', '<h3 class="mt-3">Canvas-only styles</h3>');
      }
      brand(ed, selected, options, button);
    }
    if (tool === 'Properties') properties(ed, selected, options);
  }
  if (['new-product', 'design-menu'].includes(id) && model) open('Menu styles');
  function productContext(c) {
    open('Menu styles');
    const options = productPanel.querySelector('[data-text-layer]');
    const name = c.getName();
    const part = { 'Shopping bag': 'bag', 'Product image': 'image', Product: 'surface' }[name];
    if (part) {
      const panel = productPanel.querySelector('[data-part="' + part + '"]');
      if (panel) {
        panel.open = true;
        panel.scrollIntoView({ block: 'center' });
      }
    } else if (options) {
      options.value =
        {
          'Product name': 'title',
          Description: 'description',
          Price: 'price',
          'Popup action': 'action',
        }[name] || 'title';
      options.dispatchEvent(new Event('change'));
      productPanel.querySelector('[data-text-layer]')?.scrollIntoView({ block: 'center' });
    }
  }
  const toolsAPI = canvasTools(ed, main, pages, model ? productContext : null, open);
  ed.on('component:selected', (component) => {
    $('#context').textContent = pages?.context(component)?.label || component.getName();
    if (!box.hidden && box.dataset.open === 'Properties') open('Properties');
  });
  main.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (
      b.id === 'context' &&
      model &&
      ed.getSelected() &&
      ed.getSelected().closestType?.('wrapper') !== ed.getSelected()
    ) {
      productContext(ed.getSelected());
      return;
    }
    if (b.id === 'context' && pages && ed.getSelected()) {
      const target = pages.context(ed.getSelected());
      if (target) {
        open(target.tool);
        if (target.role) {
          const role = box.querySelector('[data-role]');
          if (role) {
            role.value = target.role;
            role.dispatchEvent(new Event('change'));
            role.focus();
          }
        }
        if (target.focus) {
          const control = box.querySelector(target.focus);
          if (control) {
            const details = control.closest('details');
            if (details) details.open = true;
            control.focus();
          }
        }
        return;
      }
    }
    if (b.hasAttribute('data-commit')) {
      if (pages) {
        open('Pages');
        pages.save();
      }
      if (model) {
        open('Menu styles');
        productPanel.querySelector('[data-save-product]').click();
      }
      return;
    }
    if (pages && b.dataset.menu === 'New page') {
      open('Pages');
      pages.create();
      return;
    }
    const command = b.dataset.command || b.dataset.menu;
    if (toolsAPI.run(command)) return;
    const tool =
      b.dataset.tool || (['Pages', ...tools.map((t) => t[1])].includes(command) ? command : null);
    if (pages && ['Page Manager', 'Page settings', 'Duplicate page'].includes(command)) {
      open('Pages');
      if (command === 'Duplicate page') pages.duplicate();
      else pages.manage(command === 'Page settings');
      return;
    }
    if (command === 'Guides') $('#canvas').classList.toggle('guides');
    if (command === 'Export canvas') download({ project: ed.getProjectData() });
    if (command === 'Save catalog' || command === 'Save draft') $('[data-commit]').click();
    if (command === 'Recovery copy')
      model ? model.recover() : pages.host.querySelector('[data-copy]').click();
    if (command === 'Save in tab') {
      drafts.set(id, ed.getProjectData());
      toast('Snapshot kept until refresh');
    }
    if (command === 'New page' || command === 'Duplicate page') {
      const source = ed.Pages.getSelected().getMainComponent();
      const page = ed.Pages.add({
        name: 'Page ' + (ed.Pages.getAll().length + 1),
        component: command === 'New page' ? '' : source.components().map((c) => c.clone().toJSON()),
      });
      ed.Pages.select(page);
      if (session) {
        session.dirty = true;
        session.report('Canvas duplicate · Export before switching records');
      }
      open('Pages');
    }
    if (command === 'Pin layers') pin(!pinned);
    if (['Dock left', 'Dock right', 'Float panel', 'Collapse panel'].includes(command)) {
      if (box.hidden) open(box.dataset.open || 'Properties');
      if (command === 'Collapse panel') box.querySelector('[data-fold]').click();
      else
        box.studioDock(
          command === 'Float panel' ? 'float' : command === 'Dock left' ? 'left' : 'right',
        );
    }
    if (command === 'Reset workspace') {
      const prefix = 'tpj.next.panel.' + (p ? 'product' : 'website') + '.';
      for (const k of Object.keys(localStorage))
        if (k.startsWith(prefix)) localStorage.removeItem(k);
      box.studioReset?.();
      tree.studioReset?.();
      pin(false);
      box.hidden = true;
      $('#dock').hidden = false;
      ed.Canvas.setZoom(100);
      ed.refresh();
    }
    if (command === 'Hide panels') {
      box.hidden = true;
      pin(false);
    }
    if (command === 'Zoom in' || command === 'Zoom out')
      ed.Canvas.setZoom(
        Math.min(180, Math.max(30, ed.Canvas.getZoom() + (command === 'Zoom in' ? 10 : -10))),
      );
    if (['Align left', 'Center', 'Align right'].includes(command)) {
      const selected = ed.getSelected();
      const value = command.split(' ').pop().toLowerCase();
      let mapped = selected;
      while (mapped && !mapped.getAttributes()['data-record']) mapped = mapped.parent();
      if (pages && (mapped || !selected)) pages.align(value);
      else if(model&&selected&&['Product name','Description','Price','Popup action'].includes(selected.getName())){
productContext(selected);
const field=productPanel.querySelector('[data-property=align]');field.value=value;field.dispatchEvent(new Event('input'));
}else if (selected) selected.addStyle({ 'text-align': value });
      else toast('Select a text layer first');
    }
    if (tool) {
      if (!box.hidden && box.dataset.open === tool) box.hidden = true;
      else open(tool);
    }
    if(model&&['Undo','Redo'].includes(command)&&box.dataset.open==='Menu styles'){
model.historyStep(command==='Redo');return;
}
if (command === 'Undo') pages ? pages.historyStep(false) : ed.UndoManager.undo();
    if (command === 'Redo') pages ? pages.historyStep(true) : ed.UndoManager.redo();
    if (command === 'Focus') {
      box.hidden = true;
      $('#dock').hidden = !$('#dock').hidden;
      tree.hidden = !pinned || $('#dock').hidden;
    }
    if (['Desktop', 'Tablet', 'Landscape', 'Mobile'].includes(command)) {
      ed.setDevice(command);
      pages?.deviceChange(command);
      if (!box.hidden && box.dataset.open === 'Properties') open('Properties');
    }
    summary();
    if (command === 'Preview') {
      box.hidden = true;
      const active = ed.Commands.isActive('preview');
      if (active) ed.stopCommand('preview');
      else ed.runCommand('preview');
      $('#dock').hidden = !active;
      tree.hidden = !pinned || !active;
      b.setAttribute('aria-pressed', !active);
    }
  };
}
