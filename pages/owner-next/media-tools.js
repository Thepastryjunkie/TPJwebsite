import { $, escape, icon, panel, toast, action } from './ui.js';
const metadata = new Map();
export const info = (path) =>
  metadata.get(path) || {
    name: path.startsWith('blob:') ? 'Local preview' : path.split('/').pop(),
    folder: path.startsWith('blob:') ? 'Local previews' : path.split('/')[2],
    tags: '',
    alt: '',
    star: false,
  };
export function mediaTools(main, media, products, library) {
  if (library) {
    const local = library.tags;
    for (const row of library.rows)
      metadata.set(row.path, {
        name: row.name,
        folder: row.stored ? 'Unsorted' : 'Artwork',
        tags: '',
        alt: '',
        star: false,
        ...local.get(row.id),
      });
  }
  const update = async (path, value) => {
    if (library) value = await library.organize(library.byPath.get(path).id, value);
    metadata.set(path, value);
  };
  const holder = $('#register');
  const bar = document.createElement('div');
  bar.className = 'd-flex flex-wrap gap-2 mb-3';
  bar.innerHTML = `<select class="form-select w-auto" aria-label="Folder" hidden></select><select class="form-select w-auto" aria-label="Sort images"><option>Library order</option><option>Name</option><option>Favorites first</option></select><button class="btn" aria-pressed="false">${icon('heart')} Favorites</button>`;
  holder.before(bar);
  const [folder, sort] = bar.querySelectorAll('select');
  const rail = main.querySelector('[data-folders]');
  const sync = () =>
    rail
      .querySelectorAll('[data-folder-index]')
      .forEach((b) =>
        b.classList.toggle('active', Number(b.dataset.folderIndex) === folder.selectedIndex),
      );
  const fav = $('button', bar);
  const refresh = () => $('input[type=search]', holder).dispatchEvent(new Event('input'));
  function folders() {
    const current = folder.value;
    folder.replaceChildren(new Option('All folders', ''));
    for (const f of new Set(media.map((p) => info(p).folder)))
      folder.add(new Option(f, f, false, current === f));
    rail.innerHTML = `<h2 class="subheader">Folders</h2><div class="nav nav-pills flex-column">${[...folder.options].map((opt, i) => `<button class="nav-link" data-folder-index="${i}">${icon(i?'folders':'photo')} ${escape(i?opt.text:'All images')}</button>`).join('')}</div>`;
    rail.onclick = (ev) => {
      const btn = ev.target.closest('[data-folder-index]');
      if (btn) {
        folder.selectedIndex = Number(btn.dataset.folderIndex);
        const destination=main.querySelector('#upload-folder');if(destination&&!destination.disabled)destination.value=folder.value||'Unsorted';
        sync();
        refresh();
      }
    };
    sync();
  }
  folders();
  if (library?.canOrganize) {
    const selection = (library.selection = new Set());
    const batch = document.createElement('form');
    batch.className = 'card card-body mb-3';
    batch.hidden = true;
    batch.innerHTML = `<div class="d-flex align-items-center gap-2"><strong class="flex-fill" data-count></strong><button class="btn btn-sm" type="reset">Clear selection</button></div>
    <small class="text-secondary text-break mb-2" data-names></small>
    <div class="row g-2 align-items-end"><label class="col-sm-4 form-label">Move to folder<input class="form-control" name="folder" maxlength="140" placeholder="Keep current"></label>
    <label class="col-sm-4 form-label">Append tags<input class="form-control" name="tags" maxlength="200" placeholder="Comma separated"></label>
    <label class="col-sm-4 form-label">Favorites<select class="form-select" name="favorite"><option value="">Keep current</option><option value="add">Add</option><option value="remove">Remove</option></select></label></div>
    <button class="btn btn-primary mt-2">Update selected images</button><div role="alert" class="text-danger" data-error></div>`;
    holder.before(batch);
    const summary = () => {
      batch.hidden = !selection.size;
      $('[data-count]', batch).textContent = selection.size + ' selected across filters';
      $('[data-names]', batch).textContent = [...selection]
        .map((path) => info(path).name)
        .join(' · ');
    };
    holder.addEventListener('change', (e) => {
      const index = e.target.dataset.pick;
      if (index === undefined) return;
      if (e.target.checked) selection.add(media[index]);
      else selection.delete(media[index]);
      summary();
    });
    batch.onreset = () => {
      selection.clear();
      $('[data-error]', batch).textContent = '';
      summary();
      refresh();
    };
    batch.onsubmit = async (e) => {
      e.preventDefault();
      const data = new FormData(batch),
        folder = data.get('folder').trim(),
        favorite = data.get('favorite');
      const split = (value) =>
        value
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean);
      const tags = split(data.get('tags'));
      const error = $('[data-error]', batch);
      if (!folder && !favorite && !tags.length) {
        error.textContent = 'Choose at least one change.';
        return;
      }
      const changes = [...selection].map((path) => {
        const next = { ...info(path) };
        if (folder) next.folder = folder;
        if (favorite) next.star = favorite === 'add';
        if (tags.length) next.tags = [...new Set([...split(next.tags || ''), ...tags])].join(', ');
        return [path, next];
      });
      if (changes.some(([, next]) => next.tags.length > 200)) {
        error.textContent = 'Combined tags exceed 200 characters. Shorten them before saving.';
        return;
      }
      batch.inert = holder.inert = true;
      try {
        for (const [path, next] of changes) {
          if (!batch.isConnected) break;
          await update(path, next);
          selection.delete(path);
        }
        if (!selection.size) {
          batch.reset();
          toast('Selected image details updated');
        }
      } catch (err) {
        error.textContent = `${changes.length - selection.size} saved. Remaining images still selected. ${err.message}`;
      } finally {
        batch.inert = holder.inert = false;
        if (batch.isConnected) {
          folders();
          summary();
          refresh();
        }
      }
    };
  }
  bar.onchange = () => {
    sync();
    refresh();
  };
  fav.onclick = () => {
    fav.setAttribute('aria-pressed', fav.getAttribute('aria-pressed') !== 'true');
    refresh();
  };
  main.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-fav],[data-meta]');
    if (!b) return;
    const path = media[b.dataset.meta ?? b.dataset.fav];
    const record = info(path);
    if (b.dataset.fav !== undefined) {
      b.disabled = true;
      try {
        await update(path, { ...record, star: !record.star });
      } catch (err) {
        toast(err.message);
        return;
      } finally {
        b.disabled = false;
      }
      refresh();
      return;
    }
    const uses = products.filter((p) => p.photos.includes(path)).map((p) => p.name);
    const modal = panel(
      'Image information',
      `<img src="${escape(path)}" alt="" class="media-proof rounded mb-3"><p>${library ? escape('ID ' + library.byPath.get(path).id + ' · ' + (library.byPath.get(path).sourceId ? 'Source ' + library.byPath.get(path).sourceId : 'Original')) : 'Used in sample products · ' + escape(uses.join(', ') || 'None')}</p>
  <form class="editor-form">${Object.entries({
    name: 'Display name',
    folder: 'Folder',
    tags: 'Tags',
    alt: 'Alternative text',
  })
    .map(
      ([k, v]) =>
        `<label>${v}<input class="form-control" name="${k}" maxlength="${{ name: 180, alt: 500, tags: 200 }[k] || 140}" value="${escape(record[k])}" ${k === 'name' || k === 'folder' ? 'required' : ''}></label>`,
    )
    .join('')}
  <p>${library ? (library.canOrganize ? 'Local database' : 'Read only') : 'Tab only'} · The original path and artwork stay unchanged.</p>
  <button class="btn btn-primary">Keep metadata</button></form>`,
      true,
    );
    if (library && !library.canOrganize)
      $('#drawer form')
        .querySelectorAll('input,button')
        .forEach((el) => (el.disabled = true));
    $('#drawer form').onsubmit = async (e) => {
      e.preventDefault();
      const form = e.target;
      form.inert = true;
      try {
        await update(path, { ...record, ...Object.fromEntries(new FormData(form)) });
      } catch (err) {
        toast(err.message);
        return;
      } finally {
        form.inert = false;
      }
      modal.hide();
      folders();
      refresh();
      toast('Image details updated');
    };
  });
  return (rows) =>
    rows
      .filter(
        (path) =>
          (!folder.value || folder.value === info(path).folder) &&
          (fav.getAttribute('aria-pressed') !== 'true' || info(path).star),
      )
      .sort((a, b) =>
        sort.selectedIndex === 1
          ? info(a).name.localeCompare(info(b).name)
          : sort.selectedIndex === 2
            ? Number(info(b).star) - Number(info(a).star)
            : 0,
      );
}
export function mediaCards(rows, mode, media, library) {
  const grid = mode === 'grid';
  return `<div class="row row-cards g-3 ${grid ? 'row-cols-2 row-cols-xl-3' : 'row-cols-1'}">${rows
    .map((path) => {
      const i = media.indexOf(path),
        record = info(path),
        asset = library?.byPath.get(path);
      return `<div class="col"><article class="card card-sm overflow-hidden h-100 ${grid ? '' : 'flex-row align-items-center'}">
  <button class="border-0 p-0 bg-white img-labeled ${grid ? 'w-100' : ''}" data-photo="${i}" aria-label="Preview ${escape(record.name)}">${asset && !asset.available ? '<span class="asset-photo d-grid align-items-center text-secondary">Preview unavailable</span>' : `<img loading="lazy" class="asset-photo ${grid ? 'card-img-top' : 'small-photo'}" src="${escape(path)}" alt="${escape(record.alt)}">`}${record.star || asset?.sourceId ? `<span class="img-label img-label-top-end">${record.star ? icon('heart') : ''}${asset?.sourceId ? 'Crop' : ''}</span>` : ''}</button>
  <div class="card-body p-2 flex-fill text-break"><strong class="card-title">${escape(record.name)}</strong><div class="text-secondary small">${escape(record.folder)}</div></div>
  <div class="card-footer p-1 d-flex align-items-center justify-content-end">${library?.canOrganize ? `<input type="checkbox" class="form-check-input ms-1 me-auto" aria-label="Select ${escape(record.name)}" data-pick="${i}" ${library.selection?.has(path) ? 'checked' : ''}>` : ''}<div class="btn-list card-actions" role="toolbar" aria-label="Image actions">${action('heart', 'Favorite', 'data-fav="' + i + '" aria-pressed="' + record.star + '"')}${action('pencil', 'Image details', 'data-meta="' + i + '"')}</div></div></article></div>`;
    })
    .join('')}</div>`;
}
