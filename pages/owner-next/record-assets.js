import { mediaRows } from './media-rows.js';
import { escape, toast } from './ui.js';
import { ownerWrites } from './record-api.js';
import { art } from './catalog-art.js';
import { artworkUpload, folderName, repositoryArtwork } from './shared-artwork.js';

export function assetPicker(host, library, choose) {
  assetGrid(host, library, choose);
}

import { prepareImage } from './prepare-image.js';
const key = 'tpj.next.media.organizer.v1';
// A queued File survives a lost response. A new file selection is a separate upload.
const pendingIds = new WeakMap();
export function organization() {
  try {
    return new Map(JSON.parse(localStorage.getItem(key) || '[]'));
  } catch {
    return new Map();
  }
}

export async function loadMedia(api) {
  try {
    const library = await api('media');
    const rows = [...mediaRows(library.assets), ...repositoryArtwork(art, library.assets)];
    const byPath = new Map(),
      byId = new Map();
    for (const row of rows) {
      const src = row.src || row.preview;
      row.path =
        (src || 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=') +
        '#' +
        encodeURIComponent(row.id);
      row.available = !!src;
      byPath.set(row.path, row);
      byId.set(row.id, row);
    }
    const preferences = organization();
    const tags = new Map(
      library.assets.map((a) => [a.id, a.organization || preferences.get(a.id) || {}]),
    );
    const canOrganize = ownerWrites && library.organizationEnabled === true;
    const writable = api.canCreate && library.uploadEnabled === true;
    return {
      rows,
      byId,
      byPath,
      assets: library.assets,
      writable,
      tags,
      canOrganize,
      async organize(id, fields) {
        if (!canOrganize) throw Error('Organization is read only.');
        const row = byId.get(id);
        if (!row || row.repository) throw Error('Image unavailable.');
        const old = tags.get(id) || {};
        const details = {
          name: row.name,
          folder: folderName(row),
          alt: '',
          tags: '',
          star: false,
          ...old,
          ...fields,
        };
        const result = await api('media', {
          action: 'organize',
          id,
          version: old.version || 0,
          details,
        });
        tags.set(id, result.organization);
        return result.organization;
      },
      async original(id) {
        if (!api.connected || !byId.get(id)?.stored) throw Error('Original unavailable.');
        return api.original(id);
      },
      async upload(file, source, crop, folder) {
        if (!writable) throw Error('Uploads unavailable.');
        const input = await prepareImage(file);
        if (source) {
          input.sourceAssetId = source;
          input.crop = crop;
        }
        if (!pendingIds.has(file)) pendingIds.set(file, crypto.randomUUID());
        input.uploadId = pendingIds.get(file);
        const result=await api('media', input);
        if (result.id) pendingIds.delete(file);
        if(result.id){
          const refreshed=await loadMedia(api);
          if(!refreshed.error){
            if(folder && canOrganize){try{await refreshed.organize(result.id,{folder});}catch(err){result.folderError=err.message;}}
            rows.splice(0,rows.length,...refreshed.rows);
            library.assets.splice(0,library.assets.length,...refreshed.assets);
            byId.clear();for(const [k,v] of refreshed.byId)byId.set(k,v);
            byPath.clear();for(const [k,v] of refreshed.byPath)byPath.set(k,v);
            tags.clear();for(const [k,v] of refreshed.tags)tags.set(k,v);
          }else{
            const row={id:result.id,name:file.name,stored:true,available:true,preview:'data:image/jpeg;base64,'+input.thumbnail};row.path=row.preview+'#'+encodeURIComponent(row.id);rows.push(row);byId.set(row.id,row);byPath.set(row.path,row);
            if(folder && canOrganize)result.folderError='Refresh failed. Retry folder assignment.';
            toast('Image uploaded. Refresh Image Library to retrieve its metadata.');
          }
        }
        return result;
      },
    };
  } catch (error) {
    if (/Access denied/.test(error.message)) throw error;
    return {
      rows: [],
      assets: [],
      error: error.message,
      byId: new Map(),
      byPath: new Map(),
      writable: false,
    };
  }
}
export function assetGrid(host, library, choose, action = 'Use artwork', uploadFolder = 'Unsorted') {
  const { tags, rows } = library;
  const meta = (r) => ({...tags.get(r.id),folder:folderName(r,tags.get(r.id)||{})});
  host.innerHTML = `<div class="d-flex flex-wrap gap-2 mb-2">
    <input class="form-control" type="search" placeholder="Find artwork or tags" aria-label="Find artwork">
    <select class="form-select" aria-label="Artwork filter">
      <option>All artwork</option><option>Favorites</option><option>Originals</option><option>Crops</option>
      <option>Mascots</option><option>TPJ &amp; Friends</option><option>Desserts</option>
      <option>Seasonal</option><option>Decorations</option></select>
    </div><div data-artwork-upload></div><div class="art-grid"></div><button type="button" class="btn w-100 mt-2" hidden>Show more</button>`;
  const search = host.querySelector('input'),
    filter = host.querySelector('select');
  for (const name of new Set([...tags.values()].map((item) => item.folder).filter(Boolean))) {
    if (![...filter.options].some((o) => o.value === name)) filter.add(new Option(name, name));
  }
  const grid = host.querySelector('.art-grid'),
    more = host.querySelector(':scope > button');
  let limit = 18;
  function draw() {
    const found = rows.filter((r) => {
      const data = meta(r);
      const crop = !!(r.cropped || r.sourceId);
      return (
        [data.name, r.name, data.tags, data.folder]
          .join(' ')
          .toLowerCase()
          .includes(search.value.trim().toLowerCase()) &&
        [true, data.star, !crop, crop, data.folder === filter.value][
          Math.min(filter.selectedIndex, 4)
        ]
      );
    });
    more.hidden = found.length <= limit;
    grid.textContent = found.length
      ? ''
      : rows.length
        ? 'No matching artwork.'
        : 'No active media.';
    for (const r of found.slice(0, limit)) {
      const data = meta(r);
      const card = document.createElement('article');
      card.className = 'card p-2 text-break';
      card.innerHTML = `<div class="d-flex align-items-center"><strong class="flex-fill">${escape(data.name || r.name)}</strong>
        <button class="btn btn-sm btn-icon" aria-label="Favorite ${escape(r.name)}" aria-pressed="${!!data.star}">${data.star ? '★' : '☆'}</button></div>
        <small>${r.sourceId ? 'Source ' + escape(r.sourceId) : r.cropped ? 'Crop' : 'Original'}</small>
        <details><summary>Organize</summary>
        <label>Collection<select class="form-select"><option value="">Unsorted</option></select></label>
        <label>Tags<input class="form-control" maxlength="200" value="${escape(data.tags || '')}"></label>
        <small>${library.canOrganize ? 'Local database' : 'Read only'} · ${escape(r.id)}</small></details>`;
      const folder = card.querySelector('select'),
        field = card.querySelector('input');
      for (const opt of [...filter.options].slice(4)) folder.add(new Option(opt.text, opt.value));
      folder.value = data.folder || '';
      const star = card.querySelector('button');
      star.type = 'button';
      if (!library.canOrganize || r.repository) star.disabled = field.disabled = folder.disabled = true;
      async function save(favorite) {
        card.inert = true;
        try {
          await library.organize(r.id, {
            star: favorite,
            tags: field.value.trim(),
            folder: folder.value,
          });
          draw();
        } catch (err) {
          toast(err.message);
        } finally {
          card.inert = false;
        }
      }
      field.onchange = folder.onchange = () => save(!!data.star);
      star.onclick = () => save(!data.star);
      const img = new Image();
      img.alt = '';
      img.loading = 'lazy';
      img.className = 'w-100 object-fit-contain rounded mb-2';
      img.height = 118;
      const insert = document.createElement('button');
      insert.type = 'button';
      insert.className = 'btn btn-sm btn-primary mt-2';
      const stored = ownerWrites && r.stored && r.preview;
      insert.textContent = r.src || stored ? action : 'Original unavailable';
      insert.disabled = true;
      insert.onclick = () => choose(stored ? { ...r, src: '/media/' + r.id } : r);
      if (choose) card.append(insert);
      img.onload = () => {
        insert.disabled = !r.src && !stored;
      };
      img.onerror = () => {
        img.hidden = true;
        insert.textContent = 'Artwork unavailable';
      };
      if (r.src || r.preview) {
        img.src = r.src || r.preview;
        card.prepend(img);
      }
      grid.append(card);
    }
  }
  search.oninput = filter.onchange = () => {
    limit = 18;
    draw();
  };
  more.onclick = () => {
    limit += 18;
    draw();
  };
  artworkUpload(host.querySelector('[data-artwork-upload]'),{library,folder:uploadFolder,onFile:uploadFolder==='Cake Builder'&&choose?row=>choose({...row,src:'/media/'+row.id}):undefined,onUploaded:()=>{for(const r of rows){const f=folderName(r,meta(r));if(![...filter.options].some(o=>o.value===f))filter.add(new Option(f,f));}limit=18;filter.selectedIndex=0;search.value='';draw();}});
  draw();
}
