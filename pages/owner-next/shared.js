import { $, escape, link, icon, tabs, panel, toast, empty } from './ui.js';
export function switcher(host, views, initial = 0) {
  host.innerHTML = tabs(Object.keys(views), 'pane') + '<div class="pane"></div>';
  const content = $('.pane', host);
  function show(index) {
    host.querySelectorAll('[data-pane]').forEach((b) => {
      const active = Number(b.dataset.pane) === index;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active);
    });
    const page = document.createElement('section');
    content.replaceChildren(page);
    Object.values(views)[index](page);
  }
  $('.nav-overflow', host).onclick = (e) => {
    const index = e.target.closest('[data-pane]')?.dataset.pane;
    if (index !== undefined) show(Number(index));
  };
  show(initial);
}
