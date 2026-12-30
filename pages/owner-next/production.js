import { escape as esc, table, toast, panel as drawer } from './ui.js';
const cash = (v) => (Number.isFinite(v) ? '$' + (v / 100).toFixed(2) : 'Unknown');
const time = (ms) =>
  new Date(ms)
    .toISOString()
    .slice(11, 19)
    .replace(/^\d\d/, String(Math.floor(ms / 3600000)).padStart(2, '0'));
const option = (id, label) => `<option value="${esc(id)}">${esc(label)}</option>`;
const input = (name, title, attrs = '', v = '') =>
  `<label class="form-label">${esc(title)}<input class="form-control" name="${name}" ${attrs} value="${esc(v)}"></label>`;
const money = 'type="number" min="0" step=".01"';
const select = (name, title, options) =>
  `<label class="form-label">${title}<select class="form-select" name="${name}">${options}</select></label>`;
const submit = (label) => `<button class="btn btn-primary">${label}</button>`;
const panel = (title, html) =>
  `<section class="card card-body mb-3"><h2 class="card-title">${title}</h2>${html}</section>`;
const columns = (...xs) =>
  `<div class="row g-3">${xs.map((x) => `<div class="col-12 col-xl-6">${x}</div>`).join('')}</div>`;
const price = (v) => (v === '' ? null : Math.round(Number(v) * 100));
const tabs = ['Overview', 'Directory', 'Timesheets', 'Labor & profit'];
const minutes = (s) => s.end_min - s.start_min - s.break_min;
const shiftCost = (s) => Math.round((minutes(s) * s.hourly_cents) / 60);
function shiftTable(entries) {
  return entries.length
    ? table(
        ['Member', 'Date', 'Hours', 'Labor', 'Work'],
        entries.map((s) => [
          esc(s.name),
          esc(s.work_date),
          (minutes(s) / 60).toFixed(2),
          cash(shiftCost(s)),
          esc(s.note || s.order_ref || '—'),
        ]),
      )
    : 'No matching shifts.';
}
function overview(host, members, shifts) {
  const date =
    shifts[0]?.work_date ||
    new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date());
  host.innerHTML = `<div class="d-flex flex-wrap align-items-center mb-2"><span class="me-auto">Reporting week ending</span><input aria-label="Week ending" type="date" class="form-control w-auto" value="${date}"></div><div data-week></div>`;
  const picker = host.querySelector('input');
  picker.onchange = () => {
    if (!picker.value) return;
    const days = Array.from({ length: 7 }, (_, i) =>
      new Date(picker.valueAsNumber + (i - 6) * 86400000).toISOString().slice(0, 10),
    );
    const rows = shifts.filter((s) => days.includes(s.work_date));
    const hours = (items) => (items.reduce((n, x) => n + minutes(x), 0) / 60).toFixed(2) + ' hrs';
    const values = [
      ['Recorded hours', hours(rows)],
      ['Recorded labor cost', cash(rows.reduce((n, s) => n + shiftCost(s), 0))],
      ['Active members', members.filter(m=>m.active!==0).length],
      ['Order-linked hours', hours(rows.filter((s) => s.order_ref))],
    ];
    const daily = days.map((d) =>
      [true, false].map((owner) =>
        rows
          .filter(
            (s) => s.work_date === d && s.member_kind && (s.member_kind === 'Owner') === owner,
          )
          .reduce((n, s) => n + minutes(s), 0),
      ),
    );
    const max = Math.max(60, ...daily.flat());
    const bars = daily
      .map(
        (pair, i) =>
          `<div class="flex-fill text-center"><div class="d-flex gap-1 justify-content-center align-items-end" style="height:100px">${pair.map((n, j) => `<div class="rounded-top bg-${j ? 'blue' : 'pink'}" title="${(n / 60).toFixed(2)} hrs" style="width:28%;height:${(n / max) * 100}%"></div>`).join('')}</div><small>${days[i].slice(5)}</small></div>`,
      )
      .join('');
    host.querySelector('[data-week]').innerHTML =
      `<div class="row g-2 mb-3">${values.map(([title, v]) => `<div class="col-6 col-lg-3"><div class="card card-body h-100"><div class="subheader">${title}</div><strong class="h2 mb-0">${v}</strong></div></div>`).join('')}</div>` +
      (rows.length
        ? panel(
            'Working hours by day',
            `<div class="d-flex">${bars}</div><div class="text-center my-2"><span class="status-dot bg-pink"></span> Owner · <span class="status-dot bg-blue"></span> Team</div>` +
              shiftTable(rows.slice(0, 5)),
          )
        : '<p class="text-secondary">No recorded shifts this week.</p>') +
      '<p class="form-hint">Based on shifts in the selected history period. Timers track production separately.</p>';
  };
  picker.onchange();
}
export async function production(main, api) {
  let tab = 0,
    data,
    source,
    offset;
  const q = (s) => main.querySelector(s);
  const currentDay=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago'}).format(new Date());let from=new Date(Date.parse(currentDay)-92*86400000).toISOString().slice(0,10),through=currentDay;
  async function load() {
    main.innerHTML =
      '<span role="status" class="spinner-border"></span> Loading production records';
    try {
      const [production,history]=await Promise.all([api('production'),api.laborPeriod(from,through)]);data={...production,members:history.members,shifts:history.shifts};
      offset = data.now - Date.now();
      if (main.isConnected) draw();
    } catch (e) {
      main.innerHTML = `<div class="alert alert-danger">${esc(e.message)}</div><button class="btn">Retry</button>`;
      q('button').onclick = load;
    }
  }
  async function write(payload, endpoint = 'production') {
    if(!api.canCreate)return;
    const host = q('[data-body]');
    host.inert = true;
    try {
      await api(endpoint, payload);
      if (main.isConnected) {
        await load();
        toast('Record saved');
      }
    } catch (e) {
      q('[role=alert]').textContent = e.message;
    } finally {
      host.inert = false;
    }
  }
  function draw() {
    renderTab();
    if(api.canCreate===false){
      main.querySelectorAll('form button.btn-primary,[data-job]').forEach(b=>b.disabled=true);
      q('[role=alert]').textContent='Owner service · Time and cost records are read only.';
    }
  }
  function renderTab() {
    main.innerHTML = `<div class="d-flex flex-wrap gap-2 align-items-center mb-3"><h1 class="me-auto mb-0">Team &amp; Hours</h1><button class="btn btn-primary" data-tab="2">+ Record hours</button><button class="btn" data-refresh>Refresh</button></div>
  <div class="nav nav-tabs mb-3">${tabs.map((t, i) => `<button class="nav-link ${i === tab ? 'active' : ''}" data-tab="${i}">${t}</button>`).join('')}</div><output role="alert" class="text-danger"></output><div data-body></div>`;
    q('[data-refresh]').onclick = load;
    main.querySelectorAll('[data-tab]').forEach(
      (b) =>
        (b.onclick = () => {
          tab = Number(b.dataset.tab);
          draw();
        }),
    );
    const body = q('[data-body]'),
      { sessions, members, recipes, policy, sources, shifts } = data;
    const people = members.filter(m=>m.active===1)
      .map((m) => option(m.id, m.name + ' · ' + cash(m.hourly_cents) + '/hr'))
      .join('');
    const refs = sources.map((s) => option(s.id, s.label + ' · ' + s.source)).join('');
    const stopped = sessions.filter((s) => s.state === 'stopped');
    if (tab === 0) {
      const jobs = sessions.filter((s) => s.state !== 'stopped');
      const actions = { pause: 'Pause', resume: 'Resume', passive: 'Passive time', stop: 'Stop' };
      const clocks = jobs
        .map((s, i) =>
          panel(
            esc(s.label),
            `<div class="subheader">${esc(members.find((m) => m.id === s.operator)?.name || s.kind)} · ${cash(s.rate)}/hr · ${s.state}</div>
    <strong class="h3 my-2" data-clock="${i}"></strong><div class="btn-list">${Object.entries(
      actions,
    )
      .filter(([a]) => ({ pause: 'paused', resume: 'active', passive: 'passive' })[a] !== s.state)
      .map(
        ([a, t]) =>
          `<button class="btn btn-sm ${a === 'stop' ? 'btn-outline-danger' : ''}" data-job="${i}" data-action="${a}">${t}</button>`,
      )
      .join('')}</div>`,
          ),
        )
        .join('');
      body.innerHTML = columns(
        panel(
          'Start production',
          `<form>${select('operator', 'Team member', option('owner', 'Business owner · ' + cash(policy.rateCents) + '/hr') + people)}
    ${input('label', 'Batch or custom cake', 'required maxlength="120"')}${select('recipe', 'Recipe estimate', option('', 'No recipe selected') + recipes.map((r) => option(r.id, r.name)).join(''))}
    <div data-links></div>${refs ? '<button type="button" class="btn btn-sm mb-3" data-link>Add order or invoice</button>' : '<p class="text-secondary">No orders or invoices yet. You can time a practice batch.</p>'}
    <p>Time and cost are shared by units. Passive time is recorded separately.</p>${submit('Start timer')}</form>`,
        ),
        clocks || panel('Production timers', 'No jobs in progress.'),
      );
      body.insertAdjacentHTML('afterbegin', '<div data-overview></div>');
      overview(q('[data-overview]'), members, shifts);
      if (refs)
        q('[data-link]').onclick = () => {
          const row = document.createElement('div');
          row.className = 'row g-2';
          row.innerHTML = `<div class="col-7">${select('ref', 'Order or invoice', refs)}</div><div class="col-5">${input('units', 'Units', 'type="number" min="1" max="10000" required', 1)}</div><button type="button" class="btn btn-sm mb-2">Remove</button>`;
          row.querySelector('button').onclick = () => row.remove();
          q('[data-links]').append(row);
        };
      q('form').onsubmit = (e) => {
        e.preventDefault();
        const f = new FormData(e.target);
        write({
          action: 'start',
          operator: f.get('operator'),
          label: f.get('label'),
          recipe: f.get('recipe'),
          weights: f.getAll('ref').map((id, i) => ({ id, units: Number(f.getAll('units')[i]) })),
        });
      };
      body.querySelectorAll('[data-job]').forEach(
        (b) =>
          (b.onclick = () => {
            const s = jobs[b.dataset.job];
            write({ id: s.id, action: b.dataset.action, revision: s.revision });
          }),
      );
      const tick = () => {
        if (!body.isConnected) return;
        body.querySelectorAll('[data-clock]').forEach((el) => {
          const s = jobs[el.dataset.clock],
            d = Math.max(0, Date.now() + offset - s.changed);
          el.textContent =
            time(s.active_ms + (s.state === 'active' ? d : 0)) +
            ' active · ' +
            time(s.passive_ms + (s.state === 'passive' ? d : 0)) +
            ' passive';
        });
        if (jobs.length) setTimeout(tick, 1000);
      };
      tick();

      return;
    }
    if (tab === 1) {
      body.innerHTML = columns(
        panel(
          'Add team member',
          `<form>${input('name', 'Full name', 'required maxlength="120"')}${input('role', 'Role', 'maxlength="100"')}${input('email','Contact email','type="email" maxlength="254"')}${input('phone','Contact phone','type="tel" maxlength="40"')}${select('kind', 'Member type', ['Staff', 'Owner', 'Volunteer'].map((x) => option(x, x)).join(''))}${input('rate', 'Hourly rate ($)', money + ' required')}${submit('Add member')}</form>`,
        ),
        panel(
          'Team directory',
          members.length
            ? members
                .map(
                  (m, i) =>
                    `<button class="btn btn-ghost-secondary text-start w-100 mb-2" data-member="${i}"><span class="avatar bg-pink-lt me-2">${esc(m.name.slice(0, 2).toUpperCase())}</span><span class="me-auto text-break">${esc(m.name)}<small class="d-block text-secondary">${esc(m.role || m.kind)}${m.active?'':' · Retired'}</small></span><span class="status status-green">Active</span></button>`,
                )
                .join('')
            : 'No saved team members.',
        ),
      );
      body.querySelectorAll('[data-member]').forEach(
        (btn) =>
          (btn.onclick = () => {
            const m = members[btn.dataset.member],
              entries = shifts.filter((x) => x.member_id === m.id);
            const panelView=drawer(
              esc(m.name),
              `<form data-member-editor>${input('name','Full name','required maxlength="120"',m.name)}${input('role','Role','maxlength="100"',m.role)}${input('email','Contact email','type="email" maxlength="254"',m.email)}${input('phone','Contact phone','type="tel" maxlength="40"',m.phone)}${select('kind','Member type',['Staff','Owner','Volunteer'].map(x=>option(x,x)).join(''))}${input('rate','Hourly rate ($)',money+' required',m.hourly_cents/100)}<label class="form-check"><input name="active" class="form-check-input" type="checkbox" ${m.active?'checked':''}> Active member</label><p class="small text-secondary">Retiring a member preserves prior hours, rates, and costs. New rates apply only to new shifts.</p><output role="alert" class="text-danger"></output>${submit('Save member')}</form>${entries.length ? shiftTable(entries) : 'No recorded hours.'}`,
              true,
            );
            const form=document.querySelector('[data-member-editor]');form.elements.kind.value=m.kind;form.onsubmit=async e=>{e.preventDefault();if(!form.reportValidity())return;if(!form.elements.active.checked&&m.active&&!confirm('Retire this member while preserving prior recorded shifts?'))return;const v=Object.fromEntries(new FormData(form));form.inert=true;try{await api('labor',{action:'member',id:m.id,version:m.version,name:v.name,role:v.role,email:v.email,phone:v.phone,kind:v.kind,rate:price(v.rate),active:!!v.active});panelView.hide();await load();toast('Team member saved');}catch(e){form.querySelector('output').textContent=e.message;}finally{form.inert=false;}};
          }),
      );
      q('form').onsubmit = (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.target));
        write(
          {
            ...f,
            action: 'member',
            id: crypto.randomUUID(),
            version: 0,
            rate: price(f.rate),
            active: true,
          },
          'labor',
        );
      };
      return;
    }
    if (tab === 2) {
      body.innerHTML = columns(
        panel(
          'Record working hours',
          people
            ? `<form>${select('member', 'Team member', people)}${input('date', 'Work date', 'type="date" required')}
    <div class="row"><div class="col-6">${input('start', 'Start time', 'type="time" required')}</div><div class="col-6">${input('end', 'End time', 'type="time" required')}</div></div>
    <div class="row"><div class="col-6">${input('rest', 'Unpaid break (minutes)', 'type="number" min="0" required', 0)}</div><div class="col-6">${input('hourly', 'Hourly rate', 'readonly')}</div></div>
    ${input('reference', 'Associated order (optional)', 'list="job-refs" placeholder="Search by order or invoice reference"')}<datalist id="job-refs">${sources.map((s) => option(s.label + ' · ' + s.source, s.label)).join('')}</datalist>
    <label class="form-label">Work completed<textarea class="form-control" name="note" maxlength="1000" placeholder="Describe the work performed"></textarea></label>
    <output class="d-block mb-3" data-total></output>${submit('Save shift')}</form>`
            : 'Add a member in Directory to record a shift.',
        ),
        panel(
          'Recent shifts',
          `<label class="form-label">Period start<input class="form-control" type="date" data-labor-from value="${from}"></label><label class="form-label">Period end<input class="form-control" type="date" data-labor-through value="${through}"></label><button class="btn mb-3" data-labor-history>Show period (up to 93 days)</button><input class="form-control mb-3" type="search" data-filter-shift placeholder="Member, date or order" aria-label="Filter shifts"><div data-entries></div>`,
        ),
      );
      q('[data-labor-history]').onclick=async()=>{const a=q('[data-labor-from]').value,b=q('[data-labor-through]').value;if(!a||!b||a>b||Date.parse(b)-Date.parse(a)>92*86400000){q('[role=alert]').textContent='Choose up to 93 days.';return;}from=a;through=b;await load();};
      const search = q('[data-filter-shift]');
      search.oninput = () => {
        q('[data-entries]').innerHTML = shiftTable(
          shifts.filter((s) =>
            [s.name, s.work_date, s.order_ref, s.note]
              .join(' ')
              .toLowerCase()
              .includes(search.value.trim().toLowerCase()),
          ),
        );
      };
      search.oninput();
      if (!people) return;
      const f = q('form'),
        read = () => {
          const v = Object.fromEntries(new FormData(f));
          for (const k of ['start', 'end']) v[k] = f.elements[k].valueAsNumber / 60000;
          v.rest = Number(v.rest);
          const found = sources.filter((s) => s.label + ' · ' + s.source === v.reference);
          f.elements.reference.setCustomValidity(
            !v.reference || found.length === 1
              ? ''
              : 'Select a unique order or invoice reference from the list.',
          );
          v.order =
            found.length === 1
              ? found[0].id.replace(/^order:/, '').replace(/^invoice:/, 'INV-')
              : '';
          return v;
        };
      f.oninput = () => {
        const v = read(),
          mins = v.end - v.start - v.rest;
        const rate = members.find((m) => m.id === v.member).hourly_cents;
        f.elements.hourly.value = cash(rate);
        q('[data-total]').innerHTML =
          `<div class="row border-top pt-3 mt-2"><div class="col-6"><div class="subheader">Recorded working hours</div><strong class="h2">${mins > 0 ? (mins / 60).toFixed(2) + ' hrs' : '—'}</strong></div><div class="col-6"><div class="subheader">Calculated labor cost</div><strong class="h2">${mins > 0 ? cash(Math.round((mins * rate) / 60)) : '—'}</strong></div></div>`;
      };
      f.oninput();
      f.onsubmit = (e) => {
        e.preventDefault();
        write({ ...read(), id: crypto.randomUUID(), action: 'shift' }, 'labor');
      };
      return;
    }

    const s = sources.find((x) => x.id === source) || sources[0];
    const estimate = (r) =>
      Number.isFinite(r.recipe?.minutes) && Number.isFinite(r.recipe?.estimatedRate)
        ? Math.round((r.recipe.minutes * r.recipe.estimatedRate) / 60)
        : null;
    const history = panel(
      'Completed production',
      stopped.length
        ? table(
            [
              'Batch',
              'Active plan',
              'Active',
              'Passive plan',
              'Passive',
              'Labor plan',
              'Labor',
              'Variance',
            ],
            stopped.map((r) => [
              esc(r.label),
              r.recipe?.minutes == null ? 'Unknown' : r.recipe.minutes + ' min',
              time(r.active_ms),
              r.recipe?.passive == null ? 'Unknown' : r.recipe.passive + ' min',
              time(r.passive_ms),
              cash(estimate(r)),
              cash(r.cents),
              estimate(r) == null ? 'Unknown' : cash(r.cents - estimate(r)),
            ]),
          )
        : 'No recorded production averages yet.',
    );
    const grouped = new Map();
    for (const job of stopped) {
      const key = job.recipe?.name || job.label;
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key).push(job.active_ms);
    }
    const metrics = grouped.size
      ? panel(
          'Active production time',
          table(
            ['Recipe or batch', 'Runs', 'Average', 'Median'],
            [...grouped].map(([name, a]) => {
              a.sort((a, b) => a - b);
              const n = a.length;
              return [
                esc(name),
                n,
                time(a.reduce((a, b) => a + b, 0) / n),
                time((a[Math.floor(n / 2)] + a[Math.floor((n - 1) / 2)]) / 2),
              ];
            }),
          ),
        )
      : '';
    if (!s) {
      body.innerHTML =
        panel(
          'Operating results',
          'No order or invoice records yet. Actual profit remains unknown.',
        ) +
        history +
        metrics;
      return;
    }
    const fields = {
      revenue: 'Net earned revenue after refunds',
      ingredients: 'Consumed ingredients',
      packaging: 'Packaging',
      supplies: 'Supplies',
      overhead: 'Allocated overhead',
      fees: 'Processing fees',
      target: 'Income replacement goal for this job',
    };
    const shares = stopped.flatMap((r) =>
      r.split.filter((a) => a.id === s.id).map((a) => ({ ...a, kind: r.kind })),
    );
    body.innerHTML =
      select('source', 'Order or invoice', refs) +
      columns(
        panel(
          'Actual amounts ($)',
          `<form><p class="text-secondary">Leave unknown amounts blank. Enter zero only when confirmed. Saved amounts override linked estimates for this report.</p>
  ${Object.entries(fields)
    .map(([k, n]) => input(k, n, money, s.costs?.[k] == null ? '' : s.costs[k] / 100))
    .join('')}${submit('Save actual costs')}</form>`,
        ),
        '<div data-profit></div>',
      ) +
      history +
      metrics;
    if (s.costHistory?.length) {
      const revisions = s.costHistory
        .map(
          ({ revision, recorded, values }) =>
            `<details class="border-top py-2" data-cost-revision="${revision}"><summary>Revision ${revision} · ${esc(new Date(recorded).toLocaleString())}</summary>${table(
              ['Manual entry', 'Saved amount'],
              Object.entries(fields).map(([k, label]) => [label, cash(values[k])]),
            )}</details>`,
        )
        .join('');
      q('form').insertAdjacentHTML(
        'afterend',
        '<h3 class="mt-4">Actual cost history</h3>' + revisions,
      );
    }
    q('[name=source]').value = s.id;
    q('[name=source]').onchange = (e) => {
      source = e.target.value;
      draw();
    };
    const read = () =>
      Object.fromEntries([...new FormData(q('form'))].map(([k, v]) => [k, price(v)]));
    function report() {
      const c = read(),
        revenue = c.revenue ?? s.revenue,
        ingredients = c.ingredients ?? (s.missingIngredients ? null : s.ingredients),
        packaging = c.packaging ?? (s.missingPackaging ? null : s.packaging);
      const labor = shares.length ? shares.reduce((n, a) => n + a.cents, 0) : s.labor;
      const owner = shares.length
        ? shares.filter((a) => a.kind === 'Owner').reduce((n, a) => n + a.cents, 0)
        : s.owner;
      const costs = [ingredients, packaging, labor, c.supplies, c.overhead, c.fees],
        total = costs.every(Number.isFinite) ? costs.reduce((n, v) => n + v, 0) : null;
      const result = total != null && revenue != null ? revenue - total : null;
      const bars = [
        ['Recorded revenue', s.revenue, 'green'],
        ['Labor', s.labor, 'pink'],
        ['Ingredients', s.missingIngredients ? null : s.ingredients, 'yellow'],
        ['Packaging', s.missingPackaging ? null : s.packaging, 'orange'],
        ['Direct gain / loss', s.direct, 'green'],
      ];
      const scale = Math.max(1, ...bars.map(([, v]) => Math.abs(v || 0)));
      const rows = [
        ['Production labor', labor],
        ['Owner compensation', owner],
        ['Other wages', owner == null || labor == null ? null : labor - owner],
        ['Total job cost', total],
        ['Operating profit', result],
        [
          'Recommended job price',
          total == null ? null : Math.ceil((total * 10000) / (10000 - policy.marginBps)),
        ],
        [
          'Income above goal',
          result == null || owner == null || c.target == null ? null : owner + result - c.target,
        ],
      ];
      q('[data-profit]').innerHTML =
        panel(
          'Recorded direct gain / loss',
          bars
            .map(
              ([label, v, color]) =>
                `<div class="d-flex justify-content-between mb-1"><span>${label}</span><strong>${cash(v)}</strong></div>${v == null ? '' : `<div class="progress progress-sm mb-3"><div class="progress-bar bg-${v < 0 ? 'red' : color}" style="width:${(Math.abs(v) * 100) / scale}%"></div></div>`}`,
            )
            .join('') +
            `<div class="border-top pt-2">Direct margin · ${s.direct != null && s.revenue > 0 ? ((s.direct * 100) / s.revenue).toFixed(1) + '%' : 'Unknown'}</div><small>Based on documented handoff costs only.</small>`,
        ) +
        panel(
          'Operating result',
          `${s.source === 'invoice' ? `<p>Collected ${cash(s.paid)} · Refunded ${cash(s.refunded)}</p>` : ''}<p>${shares.length ? 'Using stopped timers allocated by units. Shift labor is excluded to avoid counting time twice.' : 'Using linked shift evidence when available.'}</p>${rows.map(([k, v]) => `<div class="d-flex justify-content-between gap-2 mb-2">${k}<strong>${cash(v)}</strong></div>`).join('')}${result != null && revenue > 0 && result * 10000 < revenue * policy.marginBps ? '<div class="alert alert-warning">Below target operating margin.</div>' : ''}`,
        );
    }
    q('form').oninput = report;
    report();
    q('form').onsubmit = (e) => {
      e.preventDefault();
      write({ action: 'cost', reference: s.id, version: s.version || 0, ...read() });
    };
  }
  await load();
}
