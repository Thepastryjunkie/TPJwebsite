// Uses established offer routes, preserves accepted prices and published order history.
import { escape, toast, table, link } from './ui.js';
import { loadMedia } from './record-assets.js';
import { artworkUpload, folderName } from './shared-artwork.js';
const esc = (v) => escape(String(v ?? '')),
  money = (n) => (Number.isInteger(n) ? '$' + (n / 100).toFixed(2) : 'Unavailable');
const dateTime = (value) => {
  if (!value) return '';
  const d = new Date(value);
  if (!Number.isFinite(d.getTime())) return '';
  const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(d),
    get = (t) => parts.find((p) => p.type === t)?.value;
  return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`;
};
const option = (v, n, selected) =>
  `<option value="${esc(v)}" ${String(v) === String(selected) ? 'selected' : ''}>${esc(n)}</option>`;
const field = (label, name, value = '', attrs = '') =>
  `<label class="form-label">${label}<input name="${name}" value="${esc(value)}" class="form-control" ${attrs}></label>`;
export async function offerManagement(main, api, seasonal, back, initialId=null) {
  const endpoint = seasonal ? 'campaigns' : 'sales',
    label = seasonal ? 'Seasonal campaigns' : 'Sale offers';
  let data;
  main.innerHTML = `<h1>${label}</h1><div class="spinner-border" role="status" aria-label="Loading"></div>`;
  try {
    data = await api(endpoint);
    if (main.isConnected) {const row=initialId&&rows().find(r=>r.id===initialId);if(row)edit(row);else draw();}
  } catch (e) {
    main.innerHTML = `<h1>${label}</h1><p role="alert">${esc(e.message)}</p><button class="btn" data-back>Back</button>`;
    main.querySelector('[data-back]').onclick = back;
  }
  function rows() {
    return seasonal ? data.campaigns : data.sales;
  }
  function state(r) {
    return r.archived_at
      ? 'Archived'
      : seasonal && r.state !== 'published'
        ? r.state === 'draft' ? 'Draft' : 'Closed'
        : r.closed_at
          ? 'Closed'
          : Date.parse(r.ends_at) <= Date.now()
            ? 'Ended'
            : Date.parse(r.starts_at) > Date.now()
              ? 'Scheduled'
              : 'Active';
  }
  async function write(body) {
    await api(endpoint, body);
    data = await api(endpoint);
    if (main.isConnected) draw();
    toast('Local offer records updated');
  }
  function draw() {
    main.innerHTML = `<div class="d-flex align-items-center gap-2 flex-wrap mb-3"><h1 class="me-auto">${label}</h1><button class="btn btn-outline-secondary" data-back>Back to products</button><button class="btn btn-primary" data-new>Create ${seasonal ? 'campaign' : 'sale'}</button></div><p class="text-secondary">Eligible packs and individually priced products. Published history is preserved. All changes in this workspace are local test records.</p><div class="card">${table(
      ['Name', 'Products / sizes', 'Price', 'Ordering window', 'Status', 'Actions'],
      rows().map((r, i) => [
        esc(r.name || r.offer_name || r.category + ' · ' + r.pack_size),
        esc(
          (seasonal ? JSON.parse(r.variants) : [r.category + ':' + r.pack_size])
            .map((key) => {
              const v = data.variants.find((v) => (v.key || v.category + ':' + v.packSize) === key);
              return v ? v.name + (v.section ? '' : ' · ' + (v.size || v.packSize)) : key;
            })
            .join(', '),
        ),
        seasonal
          ? esc(
              (r.rule?.type || r.kind) +
                ' · ' +
                (!r.rule || r.rule.mode === 'regular'
                  ? 'Regular'
                  : r.rule.mode === 'percent'
                    ? r.rule.amount / 100 + '% off'
                    : money(r.rule.amount) + (r.rule.mode === 'amount' ? ' off' : '')),
            )
          : money(r.price_cents),
        esc(new Date(r.starts_at).toLocaleString() + ' – ' + new Date(r.ends_at).toLocaleString()),
        esc(state(r)) +
          (seasonal
            ? `<small class="d-block">${r.rule?.orderLimit ? 'Order limit ' + r.rule.orderLimit + ' · ' : ''}${r.rule?.perOrder ? r.rule.perOrder + ' units per order · ' : ''}${r.rule?.valueLimit ? money(r.rule.valueLimit) + ' max · ' : ''}${r.request_count} requests · ${r.requested_packs} units · ${money(r.claimed_cents)} at publication prices (unpaid or paid)</small>`
            : ''),
        `<div class="btn-list">${!r.archived_at && (seasonal ? r.state === 'draft' : state(r) === 'Scheduled' && !r.requested_packs) ? `<button type="button" class="btn btn-ghost-primary btn-sm" data-edit="${i}">Edit</button>` : ''}${seasonal && r.state === 'draft' && !r.archived_at ? `<button class="btn btn-outline-primary btn-sm" data-action="publish" data-index="${i}">Publish locally</button>` : ''}${!r.archived_at && (seasonal ? r.state === 'published' : ['Scheduled', 'Active'].includes(state(r))) ? `<button class="btn btn-outline-secondary btn-sm" data-action="close" data-index="${i}">Close</button>` : ''}<button class="btn btn-ghost-secondary btn-sm" data-action="${r.archived_at ? 'restore' : 'archive'}" data-index="${i}">${r.archived_at ? 'Restore' : 'Archive'}</button></div>`,
      ]),
    )}</div><output data-error role="alert" class="text-danger"></output>`;
    main.querySelector('[data-back]').onclick = back;
    main.querySelector('[data-new]').onclick = () => edit();
    main.onclick = async (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.edit !== undefined) {
        edit(rows()[Number(b.dataset.edit)]);
        return;
      }
      if (b.dataset.action) {
        const r = rows()[Number(b.dataset.index)];
        const confirmations = {
          publish: 'Publish this campaign using its saved products, prices and ordering dates?',
          close: 'Close this offer? Customers will no longer be able to place new orders using it. Existing order history will be preserved.',
          archive: 'Archive this offer? It will no longer be available for new orders. Existing history will be preserved.',
          restore: 'Restore this archived record? Restoring a closed offer does not reopen it for ordering.'
        };

        if (!confirm(
          confirmations[b.dataset.action] ||
          b.dataset.action + ' this local record?'
        )) return;
        b.disabled = true;
        try {
          await write({
            action: b.dataset.action,
            id: r.id,
            version: seasonal ? r.version : r.owner_version,
          });
        } catch (err) {
          main.querySelector('[data-error]').textContent = err.message;
          b.disabled = false;
        }
      }
    };
  }
  function edit(r) {
    main.onclick = null;
    if(r&&(r.archived_at||(seasonal?r.state!=='draft':state(r)!=='Scheduled'||r.requested_packs))){draw();main.querySelector('[data-error]').textContent='This saved offer is historical or published. Its accepted prices are protected.';return;}
    let image = r?.image || '',
      chosen = new Set(seasonal && r ? JSON.parse(r.variants) : []);
    const variants = data.variants || [],
      key = (v) => (seasonal ? v.key : v.category + ':' + v.packSize);
    main.innerHTML = `<div class="d-flex gap-2 align-items-center flex-wrap mb-3"><h1 class="me-auto">${r ? 'Edit' : 'Create'} ${seasonal ? 'campaign' : 'sale'}</h1><button class="btn btn-outline-secondary" data-back>Back</button></div><form class="card card-body">${field('Offer name', 'name', r?.name || r?.offer_name || '', `${seasonal ? 'required' : ''} maxlength="100"`)}<label class="form-label">Description<textarea class="form-control" name="description" maxlength="1500">${esc(r?.offer_description)}</textarea></label>${
      seasonal
        ? `<label class="form-label">Campaign type<input name="kind" list="campaign-types" required maxlength="80" class="form-control" value="${esc(r?.rule?.type || r?.kind || 'seasonal-preorder')}"><datalist id="campaign-types">${['seasonal-preorder', 'limited-drop', 'Holiday', 'Flash sale', 'Product launch', 'Anniversary', 'Preorder', 'Seasonal'].map((k) => option(k, k)).join('')}</datalist></label><label class="form-label">Campaign pricing<select class="form-select" name="pricing">${[
            ['regular', 'Regular prices'],
            ['price', 'Fixed price ($)'],
            ['percent', 'Percentage off'],
            ['amount', 'Dollar amount off'],
          ]
            .map(([k, t]) => option(k, t, r?.rule?.mode))
            .join(
              '',
            )}</select></label>${field('Price or discount', 'discount', r?.rule?.amount ? r.rule.amount / 100 : '', 'type="number" min=".01" step=".01"')}<div class="row g-2"><div class="col-md">${field('Order limit', 'orderLimit', r?.rule?.orderLimit, 'type="number" min="1"')}</div><div class="col-md">${field('Units per order', 'perOrder', r?.rule?.perOrder, 'type="number" min="1"')}</div><div class="col-md">${field('Promotional claim limit ($)', 'valueLimit', r?.rule?.valueLimit ? r.rule.valueLimit / 100 : '', 'type="number" min=".01" step=".01"')}</div></div><div class="alert alert-warning mt-2" role="note">
  <strong>Current claim accounting</strong>
  <div>Recorded limits count submitted requests, including unpaid orders. Value excludes extras and fees.</div>
  <div class="mt-1">Paid-only allowances, cancellation restoration and partial-refund restoration require verified private-staging workflows and are not locally represented as complete.</div>
</div><h3 class="mt-3">Eligible products and pack sizes</h3><p>Category selections include subcategories. Changing the scope replaces the selection. Mixed packs share their pack price. New products added later require a new selection.</p><input class="form-control mb-2" type="search" placeholder="Find a product or pack" aria-label="Find a product or pack" data-find-target><output class="form-hint" data-selection></output><label class="form-label">Select products<select name="scope" class="form-select"><option value="">Individual products and sizes</option><option value="all">All eligible items</option>${data.categories.map(([k, n]) => option(k, n)).join('')}</select></label><div class="list-group list-group-flush mb-3" style="max-height:260px;overflow:auto">${variants.map((v) => `<label class="list-group-item"><input type="checkbox" class="form-check-input me-2" data-variant value="${esc(key(v))}" ${chosen.has(key(v)) ? 'checked' : ''}>${esc(v.name)} · ${v.size} · ${money(v.priceCents)}<strong class="ms-2 text-primary" data-offer-price></strong></label>`).join('')}</div>`
        : `<label class="form-label">Menu product and pack size<select name="variant" required class="form-select"><option value="">Choose a product or pack</option>${variants.map((v) => option(key(v), v.name + ' · ' + v.packSize + ' · ' + money(v.regularCents), r ? r.category + ':' + r.pack_size : '')).join('')}</select></label><label class="form-label">Discount type<select class="form-select" name="pricing"><option value="price">Set sale price</option><option value="percent">Percentage off</option><option value="amount">Dollar amount off</option></select></label>${field('Price or discount', 'discount', r ? r.price_cents / 100 : '', 'type="number" min=".01" step=".01" required')}<output data-price class="d-block mb-2"></output>`
    }<label class="form-label">Display category<select name="displayCategory" class="form-select"><option value="">Use existing menu category</option>${(data.categories || []).map(([k, v]) => option(k, v, r?.display_category)).join('')}</select></label>${field('Ordering starts (device time)', 'start', dateTime(r?.starts_at), `type="datetime-local" ${seasonal ? 'required' : ''}`)}${field('Ordering ends (device time)', 'end', dateTime(r?.ends_at), 'type="datetime-local" required')}<small class="text-secondary mb-3">Ordering dates control when customers can place orders. Fulfillment dates limit pickup or delivery. Leave both fulfillment dates blank for regular scheduling. Time zone ${esc(Intl.DateTimeFormat().resolvedOptions().timeZone)}. Confirm the device is set to your intended business time zone.</small>${field('Fulfillment starts', 'from', r?.fulfillment_from, 'type="date"')}${field('Fulfillment ends', 'through', r?.fulfillment_through, 'type="date"')}${field('Pack limit', 'limit', r?.pack_limit, 'type="number" min="1" max="10000"')}<section class="card card-body mb-3">
  <h3>Offer artwork</h3>

  <div class="d-flex align-items-center gap-3 mb-3">
    <img data-image-preview hidden
      width="100" height="100"
      class="rounded object-fit-contain"
      alt="Selected offer artwork">

    <div>
      <p data-image class="mb-1">
        No assigned artwork
      </p>
      <small class="text-secondary">
        Save the offer to keep your selection.
      </small>
    </div>
  </div>

  <div class="btn-list">
    <button type="button"
      class="btn btn-outline-primary"
      data-browse-image disabled>
      Choose from Image Library
    </button>

    <button type="button"
      class="btn btn-outline-secondary"
      data-device-image disabled>
      Upload from device
    </button>

    <button type="button"
      class="btn btn-ghost-secondary"
      data-remove-image>
      Remove
    </button>
  </div>

  <div data-art hidden class="mt-3"></div>
  <output data-art-status role="status"></output>
</section><output data-error role="alert" class="text-danger"></output><button class="btn btn-primary">${seasonal ? 'Save campaign draft' : 'Save local sale'}</button></form>`;
    const f = main.querySelector('form'),
      v = f.elements,
      q = (s) => f.querySelector(s),
      status = q('[data-error]');
    main.querySelector('[data-back]').onclick = () => {
      if (confirm('Discard unsaved offer changes?')) draw();
    };
function showImage(row) {
  const preview = q('[data-image-preview]');
  preview.hidden = !image;

  if (image) {
    preview.src = row?.preview || row?.src || image;
  } else {
    preview.removeAttribute('src');
  }

  q('[data-image]').textContent = image
    ? row?.name || 'Artwork assigned'
    : 'No assigned artwork';

  q('[data-remove-image]').disabled = !image;
}

function selectImage(row, lib) {
  const asset = lib.assets.find(a => a.id === row.id);

  if (!asset || asset.archived_at) {
    throw Error('Choose an available registered image.');
  }

  image = asset.existing_src || '/media/' + asset.id;
  showImage(row);

  q('[data-art-status]').textContent =
    'Artwork selected. Save the offer to keep it.';
}

q('[data-remove-image]').onclick = () => {
  image = '';
  showImage();
  q('[data-art-status]').textContent =
    'Artwork removed. Save to keep this change.';
};

showImage();

loadMedia(api)
  .then(lib => {
    if (!f.isConnected) return;

    if (lib.error) {
      q('[data-art-status]').textContent = lib.error;
      return;
    }

    const browse = q('[data-browse-image]');
    const device = q('[data-device-image]');
    const uploadHost = q('[data-art]');

    browse.disabled = false;
    device.disabled = !lib.writable;

    if (image) {
      const existing = lib.assets.find(a =>
        (a.existing_src || '/media/' + a.id) === image
      );

      if (existing) showImage(lib.byId.get(existing.id));
    }

    browse.onclick = () => {
      const dialog = document.createElement('dialog');

      dialog.className = 'card shadow-lg';
      dialog.style.cssText =
        'width:min(900px,94vw);max-height:85vh;overflow:auto;padding:24px';

      dialog.innerHTML = `
        <div class="d-flex align-items-center mb-3">
          <h2 class="me-auto mb-0">Image Library</h2>
          <button type="button" class="btn"
            data-close>Close</button>
        </div>

        <div class="row g-2 mb-3">
          <div class="col-sm">
            <input type="search" class="form-control"
              placeholder="Search images or tags"
              aria-label="Search images">
          </div>

          <div class="col-sm">
            <select class="form-select"
              aria-label="Image folder"></select>
          </div>
        </div>

        <div class="row g-2" data-results></div>
        <p data-library-status role="status"></p>
      `;

      dialog.setAttribute('aria-label', 'Image Library');

      const search = dialog.querySelector('input');
      const folders = dialog.querySelector('select');
      const results = dialog.querySelector('[data-results]');
      const message = dialog.querySelector('[data-library-status]');

      const registered = lib.rows.filter(row =>
        !row.repository &&
        lib.assets.some(a =>
          a.id === row.id && !a.archived_at
        ) &&
        (row.src || (row.stored && row.preview))
      );

      const folder = row =>
        folderName(row, lib.tags.get(row.id) || {});

      folders.add(new Option('All folders', ''));

      for (const name of [...new Set(
        registered.map(folder)
      )].sort()) {
        folders.add(new Option(name, name));
      }

      function render() {
        results.replaceChildren();

        const term = search.value.trim().toLowerCase();

        const found = registered.filter(row => {
          const meta = lib.tags.get(row.id) || {};

          return (
            (!folders.value || folder(row) === folders.value) &&
            [row.name, meta.name, meta.tags, folder(row)]
              .join(' ')
              .toLowerCase()
              .includes(term)
          );
        });

        message.textContent = found.length
          ? found.length + ' available images'
          : 'No matching registered images.';

        for (const row of found) {
          const col = document.createElement('div');
          col.className = 'col-6 col-md-3';

          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'card p-2 w-100 h-100';

          const img = new Image();
          img.src = row.src || row.preview;
          img.alt = '';
          img.loading = 'lazy';
          img.style.cssText =
            'width:100%;height:120px;object-fit:contain';

          const name = document.createElement('span');
          name.className = 'small text-break mt-2';
          name.textContent =
            lib.tags.get(row.id)?.name || row.name;

          button.disabled = true;
          img.onload = () => button.disabled = false;
          img.onerror = () => {
            button.disabled = true;
            name.textContent += ' (Unavailable)';
          };

          button.onclick = () => {
            try {
              selectImage(row, lib);
              dialog.close();
            } catch (err) {
              message.textContent = err.message;
            }
          };

          button.append(img, name);
          col.append(button);
          results.append(col);
        }
      }

      search.oninput = folders.onchange = render;

      dialog.querySelector('[data-close]').onclick =
        () => dialog.close();

      dialog.addEventListener('close', () => {
        dialog.remove();
        if (browse.isConnected) browse.focus();
      }, { once: true });

      document.body.append(dialog);
      render();
      dialog.showModal();
      search.focus();
    };

    device.onclick = () => {
      uploadHost.hidden = !uploadHost.hidden;
    };

    if (lib.writable) {
      artworkUpload(uploadHost, {
        library: lib,
        folder: seasonal ? 'Seasonal' : 'Sale Items',
        onFile: row => selectImage(row, lib),
        onUploaded: () => {
          q('[data-art-status]').textContent =
            'Upload complete. Save the offer to keep it.';
        }
      });
    }
  })
  .catch(err => {
    if (f.isConnected) {
      q('[data-art-status]').textContent = err.message;
    }
  });
    function price() {
      const variant = variants.find((x) => key(x) === v.variant.value),
        entered = Number(v.discount.value);
      if (!variant) {
        q('[data-price]').textContent =
          'Choose a product or pack size.';
        return null;
      }

      if (!v.discount.value || !Number.isFinite(entered) || entered <= 0) {
        q('[data-price]').textContent =
          'Regular ' + money(variant.regularCents) +
          ' · Enter a valid price or discount.';
        return null;
      }
      const cents =
        v.pricing.value === 'percent'
          ? Math.round(variant.regularCents * (1 - entered / 100))
          : v.pricing.value === 'amount'
            ? variant.regularCents - Math.round(entered * 100)
            : Math.round(entered * 100);
      if (!Number.isSafeInteger(cents) ||
          cents < 1 ||
          cents >= variant.regularCents) {
        q('[data-price]').textContent =
          'Regular ' + money(variant.regularCents) +
          ' · Sale price must be positive and below the regular price.';
        return null;
      }

      q('[data-price]').textContent =
        'Regular ' + money(variant.regularCents) +
        ' · Sale ' + money(cents) +
        ' · Savings ' + money(variant.regularCents - cents);
      return { variant, cents };
    }
    if (seasonal) {
      const toggle = () => {
        const active = v.pricing.value !== 'regular';
        v.valueLimit.disabled = !active;
        v.discount.disabled = !active;
        v.discount.required = active;
        v.discount.closest('label').hidden = !active;
      };
      v.pricing.onchange = toggle;
      toggle();
      function inSection(v, id) {
        let section = v.section || (v.category === 'half' ? 'cakes' : v.category);
        const seen = new Set();
        while (section && !seen.has(section)) {
          if (section === id) return true;
          seen.add(section);
          section = data.parents?.[section];
        }
        return false;
      }
      const targets = Array.from(f.querySelectorAll('[data-variant]'));
      function projection() {
        const amount = Math.round(v.discount.valueAsNumber * 100);
        const text = q('[data-find-target]').value.trim().toLowerCase();
        let count = 0,
          invalid = 0;
        targets.forEach((el, i) => {
          const item = variants[i],
            cost = item.priceCents;
          const final =
            v.pricing.value === 'regular'
              ? cost
              : v.pricing.value === 'percent'
                ? Math.round((cost * (10000 - amount)) / 10000)
                : v.pricing.value === 'price'
                  ? amount
                  : cost - amount;
          const valid = final > 0 && (v.pricing.value === 'regular' || final < cost);
          el.closest('label').hidden =
            !!text && !(item.name + ' ' + item.size).toLowerCase().includes(text);
          if (el.checked) {
            count++;
            if (!valid) invalid++;
          }
          el.parentElement.querySelector('[data-offer-price]').textContent = el.checked
            ? valid
              ? ' → ' + money(final)
              : 'Check discount'
            : '';
        });
        q('[data-selection]').textContent =
          count +
          ' of ' +
          targets.length +
          ' selected' +
          (invalid ? ' · ' + invalid + ' need price changes' : '');
      }
      f.addEventListener('input', projection);
      f.addEventListener('change', projection);
      projection();
      v.scope.onchange = () => {
        if (v.scope.value)
          for (const el of f.querySelectorAll('[data-variant]'))
            el.checked =
              v.scope.value === 'all' ||
              inSection(
                variants.find((v) => key(v) === el.value),
                v.scope.value,
              );

        projection();
      };
    } else {
      v.variant.onchange = v.pricing.onchange = v.discount.oninput = price;
      price();
    }
    f.onsubmit = async (e) => {
      e.preventDefault();
      try {
        const startsAt = v.start.value ? new Date(v.start.value).toISOString() : undefined,
          endsAt = new Date(v.end.value).toISOString(),
          from = v.from.value,
          through = v.through.value;
        if (
          (startsAt && endsAt <= startsAt) ||
          endsAt <= new Date().toISOString() ||
          ((from || through) && (!from || !through || from > through))
        )
          throw Error('Choose valid ordering and fulfillment dates.');
        let body = {
          name: v.name.value,
          description: v.description.value,
          image,
          displayCategory: v.displayCategory.value,
          startsAt,
          endsAt,
          fulfillmentFrom: from || null,
          fulfillmentThrough: through || null,
          packLimit: v.limit.value ? Number(v.limit.value) : null,
          ...(r ? { id: r.id, version: seasonal ? r.version : r.owner_version } : {}),
        };
        if (seasonal) {
          const selected = [...f.querySelectorAll('[data-variant]:checked')].map((x) => x.value);
          if (!selected.length) throw Error('Select at least one product or size.');
          Object.assign(body, {
            action: 'save',
            kind: v.kind.value,
            pricing: v.pricing.value,
            orderLimit: v.orderLimit.valueAsNumber || null,
            perOrder: v.perOrder.valueAsNumber || null,
            valueLimit:
              !v.valueLimit.disabled && v.valueLimit.value
                ? Math.round(v.valueLimit.valueAsNumber * 100)
                : null,
            amount: v.pricing.value === 'regular' ? 0 : Math.round(v.discount.valueAsNumber * 100),
            variants: selected,
          });
        } else {
          const p = price();
          if (!p || p.cents < 1 || p.cents >= p.variant.regularCents)
            throw Error('Sale price must be below the regular pack price and above $0.');
          Object.assign(body, {
            action: r ? 'edit' : 'create',
            category: p.variant.category,
            packSize: p.variant.packSize,
            priceCents: p.cents,
          });
        }
        f.inert = true;
        await write(body);
      } catch (err) {
        status.textContent = err.message;
      } finally {
        f.inert = false;
      }
    };
  }
}
