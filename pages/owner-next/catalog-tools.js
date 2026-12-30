import { $, escape, panel, toast, link } from './ui.js';
export const states = ['Available', 'Draft', 'Sold out', 'Unavailable', 'Hidden', 'Archived'];
const options = (list, value) =>
  list.map((n) => `<option ${value === n ? 'selected' : ''}>${escape(n)}</option>`).join('');
export const stateOf = (p) => p.status || (p.seasonal ? 'Seasonal' : 'Available');
export function controls(main, id, products, media, connected) {
  const categories = [...new Map(products.map(p=>[p.categoryId||p.category,p.category])).entries()];
  const states = [...new Set([...products.map(stateOf), ...['Available','Draft','Sold out','Unavailable','Hidden','Archived']])];
  const saved = 'tpj.next.catalog.' + (connected ? 'records.' : '') + id;
  const host = $('#register');
  const filters = document.createElement('div');
  filters.className = 'd-flex gap-2 flex-wrap mb-3';
  filters.innerHTML = `<div class="dropdown"><button id="category-filter" class="btn dropdown-toggle" data-bs-toggle="dropdown">All categories</button>
 <div class="dropdown-menu">${[['','All categories'], ...categories].map(([key,n], i) => `<button class="dropdown-item" data-category="${i}">${escape(n)}</button>`).join('')}</div></div>
 <select class="form-select w-auto" aria-label="Product status">${options(['All statuses', ...states])}</select>
 <select class="form-select w-auto" aria-label="Sort items">${options(['Catalog order', 'A to Z', 'Price low to high', 'Price high to low'])}</select>
 ${!connected && (id === 'menu' || id === 'seasonal') ? '<button class="btn btn-primary" id="campaign">Schedule offering</button>' : ''}`;
  host.before(filters);
  const [status, sort] = filters.querySelectorAll('select');
  status.value = states.includes(localStorage.getItem(saved))
    ? localStorage.getItem(saved)
    : 'All statuses';
  let category = '';
  const refresh = () => $('input[type=search]', host).dispatchEvent(new Event('input'));
  filters.onchange = () => {
    localStorage.setItem(saved, status.value);
    refresh();
  };
  filters.onclick = (e) => {
    if (e.target.dataset.category) {
      category = categories[Number(e.target.dataset.category) - 1]?.[0] || '';
      $('#category-filter').textContent = categories.find(v=>v[0]===category)?.[1] || 'All categories';
      refresh();
    }
  };
  main.addEventListener('click', (e) => {
    const i = e.target.closest('[data-edit-item]')?.dataset.editItem;
    if (i === undefined) return;
    const p = products[i];
    if (connected) return connected(p);
  });
  return (rows) =>
    rows
      .filter(
        (p) =>
          (!category || (p.categoryId||p.category) === category) &&
          (!status.selectedIndex ? stateOf(p)!=='Archived' : stateOf(p) === status.value),
      )
      .sort(
        (a, b) =>
          [0, a.name.localeCompare(b.name), a.price - b.price, b.price - a.price][
            sort.selectedIndex
          ],
      );
}
