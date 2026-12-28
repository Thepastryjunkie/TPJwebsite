import { ornament } from './brand.js';
export const $ = (selector, root = document) => root.querySelector(selector);
export const escape = (value) =>
  String(value).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
export const icon = (name) =>
  `<svg aria-hidden="true" class="icon" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><use href="/pages/owner-next/icons.svg#${name}"/></svg>`;
export const action = (name, label, attrs) =>
  `<button class="btn btn-icon btn-ghost-secondary" aria-label="${label}" title="${label}" ${attrs}>${icon(name)}</button>`;
export const link = (id, label, style = '') => `<a href="#${id}" class="${style}">${label}</a>`;
export const empty = (message) =>
  `<div class="empty">${ornament('cakes')}<p class="empty-title">${message}</p></div>`;
export function panel(title, body, side = false) {
  const el = $(side ? '#drawer' : '#dialog');
  const type = side ? 'offcanvas' : 'modal';
  const back = document.activeElement;
  const html = `<div class="${type}-header"><h2 class="${type}-title" id="${el.id}-title">${title}</h2>
    <button type="button" class="btn-close" aria-label="Close" data-bs-dismiss="${type}"></button></div>
    <div class="${type}-body">${body}</div>`;
  el.innerHTML = side
    ? html
    : `<div class="modal-dialog modal-dialog-centered modal-dialog-scrollable"><div class="modal-content">${html}</div></div>`;
  const instance = (side ? tabler.Offcanvas : tabler.Modal).getOrCreateInstance(el);
  el.addEventListener(
    'hidden.bs.' + type,
    () => {
      el.replaceChildren();
      back.focus();
    },
    { once: true },
  );
  el.addEventListener('shown.bs.' + type, () => $('input', el)?.focus(), { once: true });
  instance.show();
  return instance;
}
export function toast(message) {
  $('.toast').textContent = message;
  tabler.Toast.getOrCreateInstance($('.toast')).show();
}
export function tabs(labels, id = 'filter') {
  return `<div class="nav-overflow mb-3" aria-label="Filters"><div class="nav nav-tabs">${labels.map((label, i) => `<div class="nav-item"><button class="nav-link text-nowrap ${i ? '' : 'active'}" data-${id}="${i}" aria-pressed="${!i}">${label}</button></div>`).join('')}</div></div>`;
}
export const table = (columns, rows) =>
  `<div class="card table-responsive"><table class="table table-vcenter card-table ${columns.length >= 5 ? 'table-mobile-md' : ''}"><thead><tr>${columns.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td data-label="${columns[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export const stats = (items) =>
  `<div class="grid grid-bento mb-3">${items
    .map(
      ([
        label,
        value,
        name,
        target,
      ]) => `<div class="card g-col-6 g-col-lg-3"><div class="card-body">
 <div class="float-end text-primary">${icon(name)}</div>${label}<div class="h1 my-2">${value}</div>
 ${target ? link(target, 'View details ↗', 'stretched-link small') : ''}</div></div>`,
    )
    .join('')}</div>`;
