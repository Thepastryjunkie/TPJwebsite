// Work in the canvas frame's coordinate space. Persist integer percentages only after release.
export function installGestures(ed, resolve) {
  const seen = new WeakSet();
  function attach() {
    const doc = ed.Canvas.getDocument();
    if (!doc || seen.has(doc)) return;
    seen.add(doc);
    doc.addEventListener(
      'pointerdown',
      (event) => {
        if (event.button !== 0 || event.shiftKey) return;
        const node = event.target.closest('[data-design-layer]'),
          section = node?.closest('[data-record]');
        if (!node || !section) return;
        const binding = resolve(section.dataset.record, node.dataset.designLayer);
        if (!binding) return;
        const { layers, device, commit } = binding,
          parent = node.parentElement;
        const rect = parent.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const items = layers.map((layer) => ({
          pos: layer.positions[device],
          el: parent.querySelector('[data-design-layer="' + CSS.escape(layer.id) + '"]'),
        }));
        if (items.some(({ el }) => !el)) return;
        const bounds = items.reduce(
          (b, { pos: p }) => [
            Math.min(b[0], p.x),
            Math.min(b[1], p.y),
            Math.max(b[2], p.x + p.w),
            Math.max(b[3], p.y + p.h),
          ],
          [100, 100, 0, 0],
        );
        const start = [event.clientX, event.clientY];
        let dx = 0,
          dy = 0,
          moving = false;
        const offsets = items.map(({ el }) => el.style.translate);
        function axis(delta, width, a, b) {
          const step = Number(localStorage.getItem('tpj.snap')) || 0;
          const px = step && !event.altKey ? Math.round(delta / step) * step : delta;
          let offset = Math.round((100 * px) / width);
          if (step && !event.altKey)
            for (const guide of [0, 50, 100])
              for (const edge of [a, b, (a + b) / 2]) {
                if (Math.abs(((edge + offset - guide) * width) / 100) < 5)
                  offset = Math.round(guide - edge);
              }
          return Math.max(-a, Math.min(100 - b, offset));
        }
        function move(e) {
          if (e.pointerId !== event.pointerId) return;
          const x = e.clientX - start[0],
            y = e.clientY - start[1];
          if (!moving && Math.hypot(x, y) < 4) return;
          moving = true;
          e.preventDefault();
          e.stopImmediatePropagation();
          dx = axis(x, rect.width, bounds[0], bounds[2]);
          dy = axis(y, rect.height, bounds[1], bounds[3]);
          for (const { el } of items)
            el.style.translate = (dx * rect.width) / 100 + 'px ' + (dy * rect.height) / 100 + 'px';
        }
        function finish(e) {
          if (e.pointerId !== event.pointerId) return;
          doc.removeEventListener('pointermove', move, true);
          doc.removeEventListener('pointerup', finish, true);
          doc.removeEventListener('pointercancel', finish, true);
          if (!moving) return;
          items.forEach(({ el }, i) => (el.style.translate = offsets[i]));
          if (e.type === 'pointerup' && (dx || dy) && node.isConnected) commit(dx, dy);
        }
        node.setPointerCapture(event.pointerId);
        doc.addEventListener('pointermove', move, true);
        doc.addEventListener('pointerup', finish, true);
        doc.addEventListener('pointercancel', finish, true);
      },
      true,
    );
  }
  ed.on('canvas:frame:load load', attach);
  attach();
}
