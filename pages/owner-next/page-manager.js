import { escape } from './ui.js';
export const types = [
  'announcement',
  'about',
  'contact',
  'events',
  'sale',
  'seasonal-preorder',
  'limited-drop',
];
export function manager(host, pages, current, select) {
  const rows = pages
    .map((page) => ({ page, body: JSON.parse(page.content) }))
    .sort((a, b) => (a.body.navOrder ?? 100) - (b.body.navOrder ?? 100));
  host.innerHTML = `<summary>Manage pages (${rows.length})</summary><input type="search" class="form-control my-2" aria-label="Search pages" placeholder="Title or address"><select class="form-select mb-2" aria-label="Page status"><option>All pages</option><option>Draft</option><option>Published</option><option>Scheduled</option></select><div data-list></div>`;
  const [search, filter] = host.querySelectorAll('input,select'),
    list = host.querySelector('[data-list]');
  function draw() {
    list.replaceChildren();
    for (const group of ['Navigation', 'Other pages']) {
      const section = document.createElement('section');
      section.innerHTML = `<h4 class="subheader mt-2">${group}</h4>`;
      for (const { page: p, body: b } of rows) {
        const status =
          p.scheduled_revision != null
            ? 'Scheduled'
            : (p.live_revision ?? p.published_revision) != null
              ? 'Published'
              : 'Draft';
        if (
          (group === 'Navigation') !== !!b.navVisible ||
          (filter.selectedIndex && status !== filter.value) ||
          ![b.title, p.slug, p.template]
            .join(' ')
            .toLowerCase()
            .includes(search.value.trim().toLowerCase())
        )
          continue;
        const row = document.createElement('button');
        row.className =
          'list-group-item list-group-item-action py-2 text-break ' +
          (p.id === current ? 'active' : '');
        row.innerHTML = `<strong>${escape(b.navLabel || b.title || p.slug)}</strong><small class="d-block">${escape(p.slug || p.template)} · ${status} · r${p.draft_revision}</small>`;
        row.onclick = () => select(p.id);
        section.append(row);
      }
      if (section.children.length > 1) list.append(section);
    }
    if (!list.children.length) list.textContent = 'No matching pages.';
  }
  search.oninput = filter.onchange = draw;
  draw();
}
export function pageSettings(host, page, content, enabled, apply) {
  const values = { ...content, ...content.presentation };
  host.innerHTML = `<summary>Navigation and SEO</summary><fieldset ${enabled ? '' : 'disabled'}>
 ${!page.id ? `<label class="form-label">Page type<select class="form-select" data-page-field="template">${types.map((v) => `<option ${page.template === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>` : ''}
 ${[
   ['navLabel', 'Menu label', 50],
   ['navOrder', 'Menu order', 1000],
   ['shareTitle', 'Search title', 120],
   ['shareDescription', 'Search description', 280],
 ]
   .map(
     ([key, label, max]) =>
       `<label class="form-label d-block mt-2">${label}<input class="form-control" data-page-field="${key}" ${key === 'navOrder' ? 'type="number" min="1" max="1000" required' : 'maxlength="' + max + '"'} value="${escape(values[key] ?? (key === 'navOrder' ? 100 : ''))}"></label>`,
   )
   .join('')}
 ${[
   ['navVisible', 'Show in navigation'],
   ['listed', 'Include in listings'],
   ['indexable', 'Allow indexing'],
 ]
   .map(
     ([key, label]) =>
       `<label class="form-check"><input type="checkbox" class="form-check-input" data-page-field="${key}" ${content[key] ? 'checked' : ''}>${label}</label>`,
   )
   .join('')}
 <button class="btn btn-sm btn-primary">Apply page settings</button></fieldset>
 <h4 class="mt-3">Revision and visibility</h4><p>Draft ${page.draft_revision} · Live ${page.live_revision ?? page.published_revision ?? '—'}</p>
 <p>${page.scheduled_revision == null ? 'No scheduled revision reported' : `Scheduled r${page.scheduled_revision} · ${escape(page.scheduled_from || '')} – ${escape(page.scheduled_until || '')}`}</p>
 <small>Use the publication controls to publish, schedule, hide or restore a saved revision.</small>`;
  host.querySelector('button').onclick = () => {
    const edits = {};
    for (const input of host.querySelectorAll('[data-page-field]')) {
      if (!input.reportValidity()) return;
      edits[input.dataset.pageField] =
        input.type === 'checkbox'
          ? input.checked
          : input.type === 'number'
            ? input.valueAsNumber
            : input.value.trim();
    }
    apply(edits);
  };
}
export async function proof(root, api, input) {
  const html = (await api('pages', { ...input, action: 'preview' })).html;
  if (!root.isConnected || typeof html !== 'string') return;
  const modal = document.createElement('dialog');
  modal.className = 'site-proof';
  modal.innerHTML = `<div class="btn-list p-2"><strong class="me-auto">Storefront preview</strong>${[
    ['Desktop', '100%'],
    ['Tablet', '768px'],
    ['Mobile', '375px'],
  ]
    .map(([label, w]) => `<button class="btn btn-sm" data-proof-width="${w}">${label}</button>`)
    .join(
      '',
    )}<button class="btn-close" aria-label="Close preview"></button></div><iframe title="Storefront proof" sandbox="" referrerpolicy="no-referrer"></iframe>`;
  root.append(modal);
  const frame = modal.querySelector('iframe');
  frame.srcdoc =
    `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline' ${location.origin}; img-src data: ${location.origin}; font-src ${location.origin}; form-action 'none'; base-uri 'none'"><style>body{pointer-events:none}</style>` +
    html;
  modal.onclick = (e) => {
    if (e.target.dataset.proofWidth) frame.style.width = e.target.dataset.proofWidth;
    if (e.target.matches('.btn-close')) modal.close();
  };
  modal.onclose = () => modal.remove();
  modal.showModal();
}
