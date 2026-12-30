import { escape } from './ui.js';
const cash = (n) => (Number.isFinite(n) ? '$' + (n / 100).toFixed(2) : 'Unknown');
const fields = [
  ['activeMinutes', 'Active labor (minutes)'],
  ['passiveMinutes', 'Passive production (minutes)'],
  ['packagingCents', 'Additional packaging ($)'],
  ['suppliesCents', 'Additional supplies ($)'],
  ['overheadCents', 'Allocated overhead ($)'],
  ['feesCents', 'Processing fees ($)'],
  ['sellingCents', 'Expected selling price per unit ($)'],
];
export function estimate(recipe, stock, policy) {
  const plan = recipe.plan || {};
  const costs = recipe.lines.map((l) => {
    const s = stock.get(l.ingredientId);
    return s?.purchase_milli > 0 && Number.isInteger(s.purchase_cents)
      ? (l.quantityMilli * s.purchase_cents) / (s.purchase_milli * (l.yieldCount || 1))
      : null;
  });
  const materials = costs.every(Number.isFinite)
    ? Math.round(costs.reduce((a, b) => a + b, 0))
    : null;
  const labor =
    Number.isFinite(plan.activeMinutes) && policy
      ? Math.round((plan.activeMinutes * policy.rateCents) / 60)
      : null;
  const batch = [
    materials,
    labor,
    plan.packagingCents,
    plan.suppliesCents,
    plan.overheadCents,
    plan.feesCents,
  ];
  const total = batch.every(Number.isFinite) ? batch.reduce((a, b) => a + b, 0) : null;
  const target =
    total !== null && policy
      ? Math.ceil((total * 10000) / (recipe.yieldCount * (10000 - policy.marginBps)))
      : null;
  const revenue = Number.isFinite(plan.sellingCents) ? plan.sellingCents * recipe.yieldCount : null;
  return {
    materials,
    labor,
    total,
    target,
    profit: total !== null && revenue !== null ? revenue - total : null,
  };
}
function summary(recipe, stock, policy) {
  const x = estimate(recipe, stock, policy);
  return `<div class="row g-2">${[
    ['Consumed stock', x.materials],
    ['Owner labor', x.labor],
    ['Batch cost', x.total],
    ['Cost per unit', x.total === null ? null : x.total / recipe.yieldCount],
    ['Suggested selling price per unit', x.target],
    ['Estimated batch profit', x.profit],
  ]
    .map(
      ([k, v]) =>
        `<div class="col-6 col-lg-4"><div class="subheader">${k}</div><strong>${cash(v)}</strong></div>`,
    )
    .join('')}</div>
 ${x.total === null ? '<p class="text-secondary mt-2">Complete all applicable costs for a recommendation. Enter zero only for a confirmed zero.</p>' : x.profit !== null && recipe.plan.sellingCents < x.target ? '<div class="alert alert-warning mt-2">Estimated price falls below the target margin.</div>' : ''}`;
}
export function planning(form, draft, policy, byId, read) {
  const box = document.createElement('section');
  box.className = 'card card-body my-3';
  const input = (k, label, v, max = 100000000) => {
    const step = k.endsWith('Minutes') ? 1 : 0.01;
    return `<label class="form-label col-sm-6 col-xl-4">${label}<input class="form-control" type="number" min="0" max="${max * step}" step="${step}" name="${k}" value="${v == null ? '' : v / (step === 1 ? 1 : 100)}"></label>`;
  };
  box.innerHTML = `<h2 class="card-title">Labor, costs and suggested selling price</h2><div class="mt-3"><h3>Business assumptions</h3><p>Saving updates these defaults for future estimates. Historical snapshots retain their own rates.</p>
 <div class="row g-2">${input('rateCents', 'Owner labor ($/hour)', policy.rateCents, 1000000)}${input('marginBps', 'Operating margin (%)', policy.marginBps, 9999)}${input('cakeMinutes', 'Typical custom cake (minutes)', policy.cakeMinutes, 100000)}</div>
 <button type="button" class="btn btn-outline-secondary mb-2" data-cake-time>Use cake estimate</button><h3>Batch inputs</h3><p>Include only costs outside the recipe lines. Passive time is tracked separately. Fees are a fixed estimate for this batch.</p>
 <div class="row g-2">${fields.map(([k, n]) => input(k, n, draft.plan?.[k], k.endsWith('Minutes') ? 100000 : 100000000)).join('')}</div><div data-estimate class="mt-3" aria-live="polite"></div><small>Advisory only. Published prices stay unchanged.</small></div>`;
  form.querySelector('[data-cost]').after(box);
  const el = (k) => form.elements.namedItem(k);
  for (const k of ['rateCents', 'marginBps', 'cakeMinutes']) el(k).required = true;
  el('cakeMinutes').min = '1';
  form.addEventListener(
    'invalid',
    (e) => {
      if (box.contains(e.target)) box.open = true;
    },
    true,
  );
  const value = (k) =>
    el(k).value === '' ? null : Math.round(el(k).valueAsNumber * (k.endsWith('Minutes') ? 1 : 100));
  const data = () => ({
    plan: Object.fromEntries(fields.map(([k]) => [k, value(k)])),
    policy: Object.fromEntries(['rateCents', 'marginBps', 'cakeMinutes'].map((k) => [k, value(k)])),
  });
  function update() {
    const output = box.querySelector('[data-estimate]');
    try {
      const { plan, policy } = data();
      if (
        !el('yieldCount').validity.valid ||
        [...box.querySelectorAll('input')].some((x) => !x.validity.valid)
      )
        throw Error('Check the estimate inputs.');
      output.innerHTML = summary(
        { plan, lines: read(), yieldCount: el('yieldCount').valueAsNumber },
        byId,
        policy,
      );
    } catch (e) {
      output.textContent = e.message;
    }
  }
  box.querySelector('[data-cake-time]').onclick = () => {
    el('activeMinutes').value = el('cakeMinutes').value;
    el('activeMinutes').dispatchEvent(new Event('input', { bubbles: true }));
  };
  return { data, update };
}
export async function revisions(main, api, r, edit) {
  const dlg = document.createElement('dialog');
  dlg.className = 'card shadow p-3';
  dlg.style.width = 'min(96vw,42rem)';
  dlg.innerHTML =
    '<button class="btn btn-outline-secondary ms-auto">Close</button><h2>Saved recipe revisions</h2><div role="status">Loading…</div>';
  main.append(dlg);
  dlg.querySelector('button').onclick = () => dlg.close();
  dlg.onclose = () => dlg.remove();
  dlg.showModal();
  const body = dlg.querySelector('div');
  try {
    const { history } = await api('recipeHistory:' + r.id);
    if(!Array.isArray(history)||history.some(h=>!Array.isArray(h?.recipe?.lines)))throw Error('Incomplete recipe revision. Keep the current version and restart the dashboard before retrying.');
    let page = 0;
    const pageSize = 10;
    const paint = () => {
      const start = page * pageSize;
      const items = history.slice(start, start + pageSize);
      body.innerHTML =
        items
          .map(({ recipe, stock, policy, savedAt, version }, i) =>
            `<details class="border-top py-2"><summary>${escape(recipe.name)} · v${version} · ${savedAt ? new Date(savedAt).toLocaleString() : 'Earlier version'}</summary><p>${recipe.yieldCount} units · ${policy ? cash(policy.rateCents) + '/hour · ' + policy.marginBps / 100 + '% target' : 'Prior costs unavailable'}</p>${summary(recipe, new Map((Array.isArray(stock)?stock:[]).map((s) => [s.id, s])), policy)}<button data-load="${start + i}" class="btn btn-outline-primary mt-2">Open as a new revision</button></details>`,
          )
          .join('') +
        (history.length
          ? `<div class="d-flex gap-2 align-items-center mt-3"><button type="button" class="btn btn-outline-secondary" data-revision-prev ${page === 0 ? 'disabled' : ''}>Previous</button><span class="text-secondary ms-auto">Revisions ${start + 1}–${Math.min(start + pageSize, history.length)} of ${history.length}</span><button type="button" class="btn btn-outline-secondary" data-revision-next ${start + pageSize >= history.length ? 'disabled' : ''}>Next</button></div>`
          : 'No historical snapshot yet. Save the recipe to start recording revisions.');
    };
    paint();
    body.onclick = (e) => {
      if (e.target.dataset.revisionPrev !== undefined) {
        page = Math.max(0, page - 1);
        paint();
        return;
      }
      if (e.target.dataset.revisionNext !== undefined) {
        if ((page + 1) * pageSize < history.length) page++;
        paint();
        return;
      }
      const item = history[Number(e.target.dataset.load)];
      if (e.target.dataset.load !== undefined && item) {
        dlg.close();
        edit({ ...item.recipe, archived: r.archived });
      }
    };
  } catch (e) {
    body.textContent = e.message;
  }
}
