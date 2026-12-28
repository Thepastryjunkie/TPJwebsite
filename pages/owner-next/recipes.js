import { $, escape, link, table, empty, stats } from './ui.js';
import { download } from './record-api.js';
const money = (c) => (c == null ? 'Unavailable' : '$' + (c / 100).toFixed(2));
const option = (v, label) => `<option value="${escape(v)}">${escape(label)}</option>`;
export async function recipes(main, api, privateStage, session) {
  if (privateStage) {
    main.innerHTML =
      '<h1>Recipe Manager</h1>' +
      empty('Recipe details are unavailable in Owner service.') +
      link('stock-review', 'View stock mappings', 'btn');
    return;
  }
  main.innerHTML = '<div class="spinner-border" role="status" aria-label="Loading recipes"></div>';
  let data;
  try {
    data = await api('recipes');
    if (
      !Array.isArray(data.recipeTargets) ||
      !Array.isArray(data.recipes) ||
      !Array.isArray(data.stock)
    )
      throw Error('Incomplete inventory response.');
  } catch (error) {
    main.innerHTML = `<h1>Recipe Manager</h1><p role="alert">${escape(error.message)}</p><button class="btn">Retry</button>`;
    $('button', main).onclick = () => location.reload();
    return;
  }
  if (!main.isConnected) return;
  const ingredients = data.stock.filter((i) => i.kind === 'ingredient'),
    byId = new Map(ingredients.map((r) => [r.id, r])),
    saved = new Map(data.recipes.map((r) => [r.item_id, r]));
  const targets = new Map(data.recipeTargets);
  const category = (id) => id.split(':')[0];
  const status = (id) => {
    const r = saved.get(id);
    return !r?.lines?.length
      ? 'Unmapped'
      : r.lines.some((l) => !byId.has(l.ingredientId))
        ? 'Review'
        : 'Mapped';
  };
  main.innerHTML = `<div class="d-flex flex-wrap align-items-center gap-2 mb-3"><h1 class="me-auto">Recipe Manager</h1>${link(api ? 'stock-review' : 'inventory', 'Inventory', 'btn')}<button class="btn btn-primary" data-create>New recipe</button></div>
 <p>${api ? 'Inventory · Versioned recipes' : 'Unavailable'} · Planning never changes stock.</p>
 <div id="register"><div data-metrics></div><div class="card mt-3"><div class="card-body row g-2"><label class="col-md-6">Find a recipe<input class="form-control" type="search" placeholder="Product, variant or ingredient"></label>
 <label class="col-6 col-md-3">Category<select class="form-select" data-family><option value="">All targets</option>${[...new Set([...targets.keys()].map(category))].map((k) => option(k, k)).join('')}</select></label>
 <label class="col-6 col-md-3">Status<select class="form-select" data-status><option value="">All statuses</option><option>Mapped</option><option>Unmapped</option><option>Review</option></select></label></div><div data-results></div></div></div>
 <section data-editor hidden class="card card-body"></section>`;
  const q = (s) => $(s, main),
    register = q('#register'),
    editor = q('[data-editor]');
  let limit = 30;
  function draw() {
    const all = [...targets],
      mapped = all.filter(([k]) => status(k) === 'Mapped').length;
    q('[data-metrics]').innerHTML = stats([
      ['Mapped', mapped, 'folders'],
      ['Missing or incomplete', all.length - mapped, 'box'],
      ['Ingredients', ingredients.length, 'package'],
    ]);
    const query = q('[type=search]').value.trim().toLowerCase(),
      family = q('[data-family]').value,
      filter = q('[data-status]').value;
    const rows = all.filter(
      ([id, name]) =>
        (!family || category(id) === family) &&
        (!filter || status(id) === filter) &&
        [id, name, ...(saved.get(id)?.lines || []).map((l) => byId.get(l.ingredientId)?.name)]
          .join(' ')
          .toLowerCase()
          .includes(query),
    );
    q('[data-results]').innerHTML = rows.length
      ? table(
          ['Recipe target', 'Status', 'Version', 'Actions'],
          rows
            .slice(0, limit)
            .map(([id, name]) => [
              escape(name),
              `<span class="status status-${status(id) === 'Mapped' ? 'green' : 'orange'}">${status(id)}</span>`,
              saved.get(id)?.version ?? '—',
              `<div class="btn-list"><button class="btn btn-sm" data-recipe="${escape(id)}">${saved.has(id) ? 'Edit' : 'Create'}</button>${saved.get(id)?.lines.length ? `<button class="btn btn-sm" data-duplicate="${escape(id)}">Duplicate</button>` : ''}</div>`,
            ]),
        ) +
        (rows.length > limit
          ? `<button class="btn w-100" data-more>Show more · ${rows.length - limit} remaining</button>`
          : '')
      : empty('No matching recipe targets');
  }
  register.oninput = () => {
    limit = 30;
    draw();
  };
  register.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-more')) {
      limit += 30;
      draw();
    } else if (b.dataset.recipe || b.dataset.duplicate)
      edit(b.dataset.recipe || b.dataset.duplicate, !!b.dataset.duplicate);
  };
  q('[data-create]').onclick = () => {
    if (editor.hidden) edit();
  };
  function close() {
    session.dirty = false;
    editor.hidden = true;
    editor.replaceChildren();
    register.hidden = false;
    q('[data-create]').hidden = false;
    draw();
  }
  function edit(id, copy = false) {
    register.hidden = true;
    editor.hidden = false;
    q('[data-create]').hidden = true;
    const existing = saved.get(id),
      version = copy ? 0 : existing?.version || 0;
    const lines = structuredClone(existing?.lines || []);
    const locked = lines.some(
      (l) =>
        !byId.has(l.ingredientId) ||
        Object.keys(l).some((k) => !['ingredientId', 'quantityMilli','yieldCount'].includes(k)),
    );
    editor.innerHTML = `<div class="d-flex justify-content-between"><h2>${copy ? 'Duplicate recipe' : version ? 'Edit recipe · v' + version : 'New recipe'}</h2><button class="btn btn-sm" data-close>Back to library</button></div>
 <form><fieldset ${locked || !ingredients.length ? 'disabled' : ''}><label class="form-label d-block">Product, variant or component<select required class="form-select" name="target" ${id && !copy ? 'disabled' : ''}><option value="">Choose an unmapped target</option>${[
   ...targets,
 ]
   .filter(([key]) => (id && !copy ? id === key : !saved.has(key)))
   .map(([k, v]) => option(k, v))
   .join('')}</select></label>
 <h3>Ingredients per finished unit</h3><div data-lines></div><button type="button" class="btn btn-sm mb-3" data-add-line>Add ingredient</button>
 <div class="form-fieldset row g-2"><label class="col-sm-6">Units to prepare<input class="form-control" type="number" name="yieldCount" required min="1" max="10000" value="1"></label>
 <label class="col-sm-6">Servings per unit<input class="form-control" type="number" name="servings" min="1" max="10000" required value="1"></label></div>
 <h3>Production estimate</h3><div data-plan aria-live="polite"></div><p>Scaling is for this calculation only. Save records per-unit quantities. Allergen and supplier details require separate review.</p>
 <div class="btn-list"><button class="btn btn-primary">Save recipe</button><button type="button" class="btn" data-export>Export draft</button></div></fieldset>
 <div role="alert" class="text-danger mt-2">${locked ? 'Unsupported ingredient references protected.' : !ingredients.length ? 'No inventory ingredients available.' : ''}</div></form>`;
    const form = q('[data-editor] form'),
      field = q('fieldset'),
      target = form.elements.target;
    if (id && !copy) target.value = id;
    q('[data-close]').onclick = () => {
      if (!session.dirty || confirm('Discard unsaved recipe changes?')) close();
    };
    session.dirty = copy;
    function add(line = {}) {
      const el = document.createElement('div');
      el.className = 'row align-items-end g-2 mb-2';
      el.dataset.divisor=line.yieldCount||1;
      el.innerHTML = `<label class="col-sm-5">Ingredient<select class="form-select" required>${ingredients.map((i) => option(i.id, i.name)).join('')}</select></label>
 <label class="col-5 col-sm-3">Quantity ${line.yieldCount?'per '+line.yieldCount+' units':''}<input class="form-control" required type="number" step=".001" min=".001" max="1000000" value="${line.quantityMilli ? line.quantityMilli / 1000 : ''}"></label>
 <label class="col-5 col-sm-3">Unit<select class="form-select"></select></label><button type="button" aria-label="Remove ingredient" class="col-2 col-sm-1 btn">×</button>`;
      const [item, unit] = el.querySelectorAll('select'),
        amount = $('input', el);
      if (line.ingredientId) item.value = line.ingredientId;
      function units() {
        const u = byId.get(item.value)?.unit;
        unit.innerHTML = (['Pound', 'Oz'].includes(u) ? ['Pound', 'Oz'] : [u || 'Unknown'])
          .map((v) => option(v, v))
          .join('');
        unit.value = u;
        amount.step = u === 'Count' ? '1' : '.001';
        amount.min=amount.step;
      }
      units();
      item.onchange = () => {
        amount.value = '';
        units();
        compute();
      };
      $('button', el).onclick = () => {
        el.remove();
        session.dirty = true;
        compute();
      };
      q('[data-lines]').append(el);
    }
    function compute() {
      const used = new Set(),
        payload = [],
        n = form.elements.yieldCount.valueAsNumber,
        servings = form.elements.servings.valueAsNumber;
      let total = 0,
        valid = true,
        known = true;
      const rows = Array.from(q('[data-lines]').children, (el) => {
        const [item, unit] = el.querySelectorAll('select'),
          i = byId.get(item.value);
        if (!i) {
          valid = false;
          return ['Unavailable', '—', '—', '—'];
        }
        const amount = $('input', el).valueAsNumber,
          raw = amount * 1000 * (unit.value === i.unit ? 1 : i.unit === 'Pound' ? 1 / 16 : 16),
          m = Math.round(raw);
        const okay =
          !used.has(i.id) &&
          Number.isSafeInteger(m) &&
          Math.abs(raw - m) < 1e-6 &&
          m > 0 &&
          m <= 1e9 &&
          (i.unit !== 'Count' || m % 1000 === 0);
        if (!okay) valid = false;
        used.add(i.id);
        const divisor=Number(el.dataset.divisor);
        payload.push({ ingredientId: i.id, quantityMilli: m,...(divisor>1?{yieldCount:divisor}:{}) });
        const cost =
          okay && Number.isSafeInteger(i.purchase_cents) && i.purchase_milli > 0
            ? (m * i.purchase_cents) / (i.purchase_milli*divisor)
            : null;
        if (cost == null) known = false;
        else total += cost;
        const need = m * n/divisor;
        return [
          escape(i.name),
          okay ? need / 1000 + ' ' + escape(i.unit) : 'Check amount or duplicate',
          okay && Number.isSafeInteger(i.quantity_milli)
            ? Math.max(0, need - i.quantity_milli) / 1000
            : 'Unavailable',
          money(cost == null ? null : cost * n),
        ];
      });
      q('[data-plan]').innerHTML = !form.checkValidity()
        ? 'Complete the required fields.'
        : rows.length
          ? table(['Ingredient', 'Required', 'Shortfall', 'Cost'], rows) +
            `<p class="my-3">Per unit <strong>${money(known ? total : null)}</strong> · Serving ${money(known ? total / servings : null)} · Batch ${money(known ? total * n : null)}</p>`
          : 'Add an ingredient.';
      return valid && payload.length && payload.length <= 50
        ? { action: 'recipe', id: target.value, version, lines: payload }
        : null;
    }
    const alert = q('[data-editor] [role=alert]');
    form.oninput = () => {
      session.dirty = true;
      compute();
    };
    q('[data-add-line]').onclick = () => {
      add();
      session.dirty = true;
      compute();
    };
    q('[data-export]').onclick = () => {
      const result = compute();
      if (result && form.reportValidity()) download(result);
      else alert.textContent = 'Complete the recipe first.';
    };
    if(api?.local===false)form.querySelector('button.btn-primary').disabled=true;
    form.onsubmit = async (e) => {
      e.preventDefault();
      if(api?.local===false)return;
      const body = compute();
      if (!body || locked || !targets.has(body.id)) {
        alert.textContent =
          'Use 1–50 distinct ingredients with positive quantities exact to one thousandth of a stock unit.';
        return;
      }
      session.saving = true;
      q('[data-close]').disabled = true;
      field.disabled = true;
      try {
        if (api) await api('recipes', body);
        const record = { item_id: body.id, version: version + 1, lines: body.lines };
        if (!api) examples.set(body.id, record);
        saved.set(body.id, record);
        close();
        q('[data-status]').value = 'Mapped';
        q('[data-family]').value = '';
        q('[type=search]').value = '';
        draw();
      } catch (err) {
        alert.textContent = err.message;
        if (api && err.message.startsWith('Recipe changed.')) {
          const compare = document.createElement('button');
          compare.className = 'btn btn-sm';
          compare.type = 'button';
          compare.textContent = 'Compare saved recipe';
          alert.append(document.createElement('br'), compare);
          compare.onclick = async () => {
            compare.disabled = true;
            try {
              const current = (await api('recipes')).recipes.find((row) => row.item_id === body.id);
              if (!current) throw Error();
              const display = (lines) =>
                table(
                  ['Ingredient', 'Quantity'],
                  lines.map((line) => [
                    escape(byId.get(line.ingredientId)?.name || line.ingredientId),
                    line.quantityMilli / 1000 / (line.yieldCount||1) +
                      ' ' +
                      escape(byId.get(line.ingredientId)?.unit || ''),
                  ]),
                );
              const result = document.createElement('section');
              result.className = 'text-body my-2';
              result.innerHTML = `<h3>Saved · v${Number(current.version)}</h3>${display(current.lines)}<h3>Your attempted save · v${version}</h3>${display(body.lines)}<p>Export any edits you want to keep before reloading.</p><button type="button" class="btn">Reload saved version</button>`;
              $('button', result).onclick = () => {
                if (confirm('Discard this draft and reload the saved version?')) {
                  saved.set(body.id, current);
                  session.dirty = false;
                  edit(body.id);
                }
              };
              compare.replaceWith(result);
            } catch {
              compare.disabled = false;
              compare.textContent = 'Comparison unavailable · Retry';
            }
          };
        }
      } finally {
        session.saving = false;
        if (q('[data-close]')) q('[data-close]').disabled = false;
        field.disabled = false;
      }
    };
    if (lines.length) lines.forEach(add);
    else if (ingredients.length) add();
    if (!locked && ingredients.length) compute();
  }
  draw();
}
