// Agentproof in-browser demo. Runs entirely on sample data from model.js.
// Nothing is fetched, read, analysed, filed or sent. State lives in localStorage only.
import { DEFAULTS, AGENTS, MONTH, DAYS, PRINCIPAL, DUE, agentById, days, totals, flags, STATUS, statusChip, returnDraft, caseFor, letter, ngn, ngnFull, dayChart, fileList, locationTable, returnTable } from './model.js';

const KEY = 'agentproof-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sv = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const ICON = {
  back: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  check: sv('<path d="M20 6 9 17l-5-5"/>'),
  flag: sv('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
  chart: sv('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  pin: sv('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  folder: sv('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  doc: sv('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>')
};
const REASONS = ['Explained by the agent, with records', 'Error in the data export', 'Approved in advance (for example, a relocation)', 'Already handled in an earlier review', 'Other'];
const CASE_STATE = { draft: ['s-watch', 'Draft'], issued: ['s-gap', 'Marked as issued'], closed: ['s-ok', 'Closed'] };
const RADII = [250, 500, 1000, 2000];

/* ---------------- State ---------------- */
const fresh = () => ({ v: 1, agentCap: DEFAULTS.agentCap, custCap: DEFAULTS.custCap, near: DEFAULTS.near, radius: DEFAULTS.radius, dec: {}, cases: {}, ready: false });
let st = load();
let flash = null;
let clearing = null;
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { ...fresh(), ...s }; } catch (e) { /* ignore */ }
  return fresh();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }
const S = () => ({ agentCap: st.agentCap, custCap: st.custCap, near: st.near, radius: st.radius, jump: DEFAULTS.jump });
function say(msg, bad = false) { flash = { msg, bad }; }
const fid = (a, f) => `${a.id}-${f.key}`;
const RANK = { ok: 0, review: 1, breach: 2, urgent: 3 };
const open = (a) => flags(a, S()).filter((f) => st.dec[fid(a, f)]?.d !== 'cleared');
const statusOf = (a) => open(a).reduce((w, f) => (RANK[f.level] > RANK[w] ? f.level : w), 'ok');
const radiusText = (m) => (m >= 1000 ? `${m / 1000} km` : `${m} m`);
// A return marked ready stops being ready as soon as anything is left to review.
const draft = () => { const r = returnDraft(S(), st.dec); if (r.pending.length && st.ready) { st.ready = false; save(); } return r; };

/* ---------------- Routing ---------------- */
function route() {
  const [view, id] = location.hash.replace(/^#\/?/, '').split('/');
  if (view === 'agent' && agentById(id)) return { view: 'agent', id };
  if (view === 'return') return { view: 'return' };
  if (view === 'cases') return { view: 'cases' };
  return { view: 'agents' };
}

/* ---------------- Shared pieces ---------------- */
function tabs(r) {
  const pending = draft().pending.length;
  const openCases = Object.values(st.cases).filter((c) => c.state !== 'closed').length;
  const t = (hash, label, on, n, what) => `<a href="${hash}"${on ? ' aria-current="page"' : ''}>${label}${n ? `<span class="count" aria-label="${n} ${what}">${n}</span>` : ''}</a>`;
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo views">${t('#/agents', 'Agents', r.view === 'agents' || r.view === 'agent', 0)}${t('#/return', 'Monthly return', r.view === 'return', pending, 'flags to review')}${t('#/cases', 'Case files', r.view === 'cases', openCases, 'open')}</nav>
    <button class="btn btn-line btn-sm" type="button" data-act="reset">Reset demo</button></div>`;
}
function settings() {
  return `<div class="card settings" aria-label="Rules and thresholds">
    <div class="set"><label for="s-cap">Agent daily limit <span class="hint">₦</span></label><input id="s-cap" type="number" inputmode="numeric" min="100000" max="10000000" step="50000" value="${st.agentCap}"></div>
    <div class="set"><label for="s-cust">Customer daily limit <span class="hint">₦</span></label><input id="s-cust" type="number" inputmode="numeric" min="10000" max="1000000" step="5000" value="${st.custCap}"></div>
    <div class="set"><label for="s-near">“Just under” band <output id="s-near-out" for="s-near">within ${st.near}%</output></label><input id="s-near" type="range" min="1" max="15" step="1" value="${st.near}"></div>
    <div class="set"><span class="lbl" id="s-rad-l">Location radius</span><div class="seg-btns" role="group" aria-labelledby="s-rad-l">${RADII.map((m) => `<button type="button" class="btn btn-line btn-sm" data-rad="${m}" aria-pressed="${st.radius === m}">${radiusText(m)}</button>`).join('')}</div></div>
    <p class="small muted set-note">Sample values based on the CBN's limits as reported in October 2025 (₦1.2m per agent and ₦100,000 per customer a day), which may have changed. A near-limit pattern needs at least 10 days in the band; a volume jump needs a rise of more than ${DEFAULTS.jump}% in the second half of the month.</p>
  </div>`;
}
const flashHtml = () => (flash ? `<p class="flash${flash.bad ? ' bad' : ''}" role="status">${esc(flash.msg)}</p>` : '');

/* ---------------- Views ---------------- */
function viewAgents() {
  const s = S(), r = draft();
  const rows = AGENTS.map((a) => ({ a, t: totals(a), fl: flags(a, s), stt: statusOf(a) }));
  const urgent = rows.filter(({ a, fl }) => fl.some((f) => f.level === 'urgent' && !st.dec[fid(a, f)])).length;
  const breaches = r.confirmed.filter((x) => x.f.level !== 'review').length;
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">${PRINCIPAL} · ${MONTH}</h2><p class="muted">Nine fictional POS agents and one month of sample transactions, checked against the rules below.</p></div></div>
    ${flashHtml()}
    ${settings()}
    <div class="kpis"><div class="kpi alert"><span class="k">Suspend now</span><b>${urgent}</b><span>fraud report not yet acted on</span></div><div class="kpi warn"><span class="k">To review</span><b>${r.pending.length} of ${r.all.length}</b><span>flags without a decision</span></div><div class="kpi"><span class="k">Confirmed</span><b>${breaches}</b><span>rule breaches for the return</span></div><div class="kpi${r.pending.length ? '' : ' good'}"><span class="k">Return due</span><b>${DUE.replace(' 2026', '')}</b><span>${r.pending.length ? 'not ready yet' : st.ready ? 'marked ready, not filed' : 'every flag reviewed'}</span></div></div>
    <div class="card flush"><div class="card-h"><h3>Agents</h3><p class="small muted mb-0">Agent limit ${ngnFull(st.agentCap)} a day, customer limit ${ngnFull(st.custCap)}, location radius ${radiusText(st.radius)}. Cleared flags don't count towards status.</p></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample POS agents with transactions, flags and status</caption>
      <thead><tr><th scope="col">Agent</th><th scope="col" class="num">Transactions</th><th scope="col" class="num">Value</th><th scope="col" class="num">Busiest day</th><th scope="col" class="num">Flags</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead>
      <tbody>${rows.map(({ a, t, fl, stt }) => { const done = fl.filter((f) => st.dec[fid(a, f)]).length; return `<tr${stt === 'urgent' || stt === 'breach' ? ' class="on"' : ''}><th scope="row">${esc(a.name)}<span class="reg">${a.id} · ${esc(a.town)}, ${esc(a.state)} · ${a.terminal}</span></th><td class="num">${t.txns.toLocaleString('en-US')}</td><td class="num">${ngn(t.value)}</td><td class="num${t.peak > st.agentCap ? ' neg' : ''}">${ngn(t.peak)}</td><td class="num">${fl.length ? `${fl.length}${done ? `<span class="reg">${done} reviewed</span>` : ''}` : '—'}</td><td>${statusChip(stt)}</td><td><a class="btn btn-line btn-sm" href="#/agent/${a.id}">Open<span class="sr-only"> ${esc(a.name)}</span></a></td></tr>`; }).join('')}</tbody></table></div></div>`;
}

function flagCard(a) {
  const s = S(), all = flags(a, s);
  if (!all.length) return `<div class="card"><h3>${ICON.flag} Flags</h3><p class="small mb-0">${ICON.check} No flags this month at your current settings: within both limits, at the registered address, one principal, file complete.</p></div>`;
  return `<div class="card"><h3>${ICON.flag} Flags</h3><ul class="alerts mt-1">${all.map((f) => {
    const id = fid(a, f), dec = st.dec[id], cs = st.cases[id]?.state;
    const meta = `<span class="meta">${esc(f.rule)} · ${esc(f.basis)}</span>`;
    if (dec?.d === 'cleared') return `<li class="closed"><span><b class="t">${esc(f.title)}</b><span class="meta">Cleared: ${esc(dec.reason)}</span></span><span class="act"><button class="btn btn-line btn-sm" type="button" data-undo="${id}">Undo<span class="sr-only"> decision on ${esc(f.title)}</span></button></span></li>`;
    const form = clearing === id ? `<form class="dismiss" data-clear="${id}" novalidate><label for="cr-${id}">Why clear this flag? *</label><select id="cr-${id}" name="reason"><option value="">Choose a reason</option>${REASONS.map((r) => `<option>${esc(r)}</option>`).join('')}</select><span class="err" id="cr-${id}-err" aria-live="polite"></span><div class="btn-row"><button class="btn btn-primary btn-sm" type="submit">Clear flag</button><button class="btn btn-line btn-sm" type="button" data-act="cancel-clear">Cancel</button></div></form>` : '';
    let act;
    if (dec?.d === 'confirmed') {
      act = `<span class="done">${ICON.check}${f.level === 'urgent' ? 'Confirmed: agent suspended' : 'Confirmed'}</span>${cs ? `<a class="btn btn-line btn-sm" href="#/cases">Case file: ${CASE_STATE[cs][1].toLowerCase()}</a>` : `<button class="btn btn-primary btn-sm" type="button" data-case="${id}">Build case file</button>`}<button class="btn btn-line btn-sm" type="button" data-undo="${id}">Undo<span class="sr-only"> decision on ${esc(f.title)}</span></button>`;
    } else {
      act = `<button class="btn btn-primary btn-sm" type="button" data-confirm="${id}">${f.level === 'urgent' ? 'Confirm and suspend' : 'Confirm'}</button>${clearing === id ? '' : `<button class="btn btn-line btn-sm" type="button" data-clearing="${id}">Clear…</button>`}`;
    }
    return `<li class="${f.level === 'review' ? 'medium' : 'high'}"><span><b class="t">${esc(f.title)}</b>${meta}</span>${statusChip(f.level)}<span class="txt">${esc(f.text)}</span><span class="txt"><b>What to do:</b> ${esc(f.action)}</span><span class="act">${act}</span>${form}</li>`;
  }).join('')}</ul></div>`;
}

function viewAgent(id) {
  const a = agentById(id), s = S(), i = AGENTS.indexOf(a), t = totals(a), ds = days(a);
  const prev = AGENTS[(i + AGENTS.length - 1) % AGENTS.length], next = AGENTS[(i + 1) % AGENTS.length];
  const far = ds.filter((x) => x.km * 1000 > s.radius);
  return `<div class="demo-head"><a class="arrow-back" href="#/agents">${ICON.back}All agents</a><div class="btn-row"><a class="btn btn-line btn-sm" href="#/agent/${prev.id}">Previous agent</a><a class="btn btn-line btn-sm" href="#/agent/${next.id}">Next agent</a></div></div>
    ${flashHtml()}
    <div class="site-title"><span class="site-no">${a.id}</span><div><h2 class="demo-h" tabindex="-1">${esc(a.name)}, ${esc(a.town)}</h2><p class="muted">${esc(a.state)} State · terminal ${a.terminal} · agent since ${esc(a.since)} · ${t.txns.toLocaleString('en-US')} transactions worth ${ngnFull(t.value)} in ${MONTH}</p></div>${statusChip(statusOf(a))}</div>
    <div class="demo-grid">
      <div class="col">
        <div class="card"><h3>${ICON.chart} Daily value, ${MONTH}</h3><p class="small muted">Busiest day ${ngnFull(t.peak)}. Sample transactions for the demo; in the product, from your transaction exports.</p>${dayChart(a, s)}</div>
        <div class="card"><h3>${ICON.pin} Terminal location</h3>${far.length ? `<p class="small muted">Days the terminal was used more than ${radiusText(s.radius)} from the registered address.</p>${locationTable(a, s)}` : `<p class="small mb-0">${ICON.check} Used within ${radiusText(s.radius)} of the registered address on all ${DAYS} days. Furthest: ${Math.max(...ds.map((x) => x.km)) < 1 ? `${Math.round(Math.max(...ds.map((x) => x.km)) * 1000)} m` : `${Math.max(...ds.map((x) => x.km))} km`}.</p>`}</div>
        <div class="card"><h3>${ICON.doc} Agent file</h3>${a.file ? `${fileList(a)}<p class="small muted mt-1 mb-0">Pre-set for the demo. In the product, read from the onboarding documents.</p>` : `<p class="small mb-0">${ICON.check} Identity document, shop address, guarantor form, business registration and terminal location all present and consistent. Pre-set for the demo.</p>`}</div>
      </div>
      <div class="col">
        ${flagCard(a)}
      </div>
    </div>`;
}

function viewReturn() {
  const r = draft(), cleared = r.all.filter((x) => x.dec?.d === 'cleared').length;
  const pend = r.pending.length ? `<div class="card"><h3>${ICON.flag} Still to review</h3><ul class="checklist">${r.pending.map((x) => `<li class="t"><span><b>${esc(x.a.name)}, ${esc(x.a.town)}</b><a class="text-link" href="#/agent/${x.a.id}">${esc(x.f.title)}</a></span></li>`).join('')}</ul></div>` : '';
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Monthly return, ${MONTH}</h2><p class="muted">Drafted from your decisions. Due ${DUE}. Only confirmed flags are counted.</p></div></div>
    ${flashHtml()}
    <div class="kpis"><div class="kpi${r.pending.length ? ' warn' : ' good'}"><span class="k">Reviewed</span><b>${r.all.length - r.pending.length} of ${r.all.length}</b><span>flags</span></div><div class="kpi"><span class="k">Confirmed</span><b>${r.confirmed.length}</b><span>included in the return</span></div><div class="kpi"><span class="k">Cleared</span><b>${cleared}</b><span>with a reason on record</span></div><div class="kpi${st.ready ? ' good' : ''}"><span class="k">Status</span><b>${st.ready ? 'Ready' : 'Draft'}</b><span>${st.ready ? 'not filed' : r.pending.length ? 'flags still to review' : 'ready to mark'}</span></div></div>
    <div class="demo-grid">
      <div class="col">
        <div class="card"><div class="pack-head"><h3>Draft return</h3>${st.ready ? '<span class="verdict s-ok">Ready for filing</span>' : statusChip('review')}</div>${returnTable(S(), st.dec)}<p class="small muted mt-1 mb-0">A summary for review, not the CBN's official template. In the product, the draft follows the format your institution files in.</p></div>
        <div class="card"><h3>${ICON.doc} Draft summary</h3><p class="plain mb-0">${esc(r.text)}</p></div>
      </div>
      <div class="col">
        ${pend}
        <div class="card"><h3>${ICON.check} Sign-off</h3>${st.ready
          ? `<p class="small">Marked ready for filing. Nothing has been filed: in the product, your team files the return itself.</p><button class="btn btn-line btn-sm" type="button" data-act="unready">Back to draft</button>`
          : `<p class="small">${r.pending.length ? `You can mark the return ready once every flag has a decision. ${r.pending.length} still ${r.pending.length > 1 ? 'need' : 'needs'} one.` : 'Every flag has a decision. Check the draft, then mark it ready.'}</p><button class="btn btn-primary btn-sm" type="button" data-act="ready"${r.pending.length ? ' disabled aria-disabled="true"' : ''}>Mark ready for filing</button>`}</div>
      </div>
    </div>`;
}

function findFlag(id) {
  const [aidp, key] = id.split('-'), a = agentById(aidp), saved = st.cases[id]?.s || DEFAULTS;
  const now = flags(a, S()).find((y) => y.key === key);
  return { a, f: now || flags(a, { ...DEFAULTS, ...saved }).find((y) => y.key === key), current: !!now };
}

function viewCases() {
  const ids = Object.keys(st.cases);
  const cards = ids.map((id) => {
    const { a, f, current } = findFlag(id);
    if (!f) return '';
    const s = current ? S() : { ...DEFAULTS, ...st.cases[id].s };
    const c = caseFor(a, f, s), state = st.cases[id].state;
    return `<article class="card pack"><div class="plot-head"><div><b>${esc(c.kind)}: ${esc(a.name)}, ${esc(a.town)}</b><span class="reg">${esc(f.title)} · ${a.id} · terminal ${a.terminal}</span></div><span class="verdict ${CASE_STATE[state][0]}">${CASE_STATE[state][1]}</span></div>
      ${current ? '' : '<p class="flash bad">This flag doesn\'t appear at your current settings. The case file shows the finding as it was when you built it.</p>'}
      <div class="demo-grid"><div class="col"><div><h4>In the case file</h4><ul class="checklist">${c.docs.map(([d, n]) => `<li><span><b>${esc(d)}</b>${esc(n)}</span></li>`).join('')}</ul></div></div>
      <div class="col"><div><h4>Drafted letter to the agent</h4><pre class="letter">${esc(letter(c, s))}</pre></div></div></div>
      <div class="btn-row mt-1">${state === 'draft' ? `<button class="btn btn-primary btn-sm" type="button" data-issued="${id}">Mark as issued</button>` : ''}${state !== 'closed' ? `<button class="btn btn-line btn-sm" type="button" data-close="${id}">Close case</button>` : `<button class="btn btn-line btn-sm" type="button" data-reopen="${id}">Reopen</button>`}<a class="btn btn-line btn-sm" href="#/agent/${a.id}">Open agent</a><button class="btn btn-line btn-sm" type="button" data-delcase="${id}">Delete case file</button></div>
      <p class="small muted mt-1 mb-0">Nothing is sent from the demo. In the product, your team reviews the letter and issues it.</p></article>`;
  }).join('');
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Case files</h2><p class="muted">Evidence packs for confirmed flags, with a drafted letter to the agent for review.</p></div></div>
    ${flashHtml()}
    ${ids.length ? cards : `<div class="card"><p class="mb-0">No case files yet. Confirm a flag, for example the fraud report at <a class="text-link" href="#/agent/A07">Tolu Express</a> or the location breach at <a class="text-link" href="#/agent/A04">Gbenga &amp; Sons</a>, then choose <b>Build case file</b>.</p></div>`}`;
}

/* ---------------- Render & events ---------------- */
function render(focus) {
  const r = route();
  const body = r.view === 'agent' ? viewAgent(r.id) : r.view === 'return' ? viewReturn() : r.view === 'cases' ? viewCases() : viewAgents();
  app.innerHTML = `${tabs(r)}<div class="demo-body">${body}</div>`;
  flash = null;
  if (focus) { const h = app.querySelector('.demo-h'); if (h) h.focus({ preventScroll: true }); const top = app.getBoundingClientRect().top; if (top < 0 || top > window.innerHeight * 0.6) app.scrollIntoView({ block: 'start' }); }
}
const keepFocus = (sel) => app.querySelector(sel)?.focus();

app.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t || t.disabled) return;
  const d = t.dataset;
  if (d.act === 'reset') { st = fresh(); clearing = null; save(); say('Demo reset. Limits, decisions, case files and the return are back to the start.'); render(true); return; }
  if (d.rad) { st.radius = Number(d.rad); save(); say(`Location radius set to ${radiusText(st.radius)}. Every terminal has been re-checked.`); render(); keepFocus(`[data-rad="${d.rad}"]`); return; }
  if (d.confirm) {
    const { a, f } = findFlag(d.confirm);
    st.dec[d.confirm] = { d: 'confirmed' }; save();
    say(f.level === 'urgent' ? `Recorded: ${a.name} suspended. Build the case file next. Nothing was sent to the agent.` : `Confirmed: “${f.title}”. It now counts in the draft return.`);
    render(true); return;
  }
  if (d.clearing) { clearing = d.clearing; render(); keepFocus(`#cr-${d.clearing}`); return; }
  if (d.act === 'cancel-clear') { const id = clearing; clearing = null; render(); keepFocus(`[data-clearing="${id}"]`); return; }
  if (d.undo) { delete st.dec[d.undo]; save(); say('Decision undone. The flag is back in the review list.'); render(true); return; }
  if (d.case) { st.cases[d.case] = { state: 'draft', s: S() }; const { a, f } = findFlag(d.case); save(); say(`Case file started for ${a.name}: “${f.title}”. See the Case files tab.`); render(true); return; }
  if (d.act === 'ready') { st.ready = true; save(); say('Return marked ready for filing. Nothing was filed from the demo.'); render(true); return; }
  if (d.act === 'unready') { st.ready = false; save(); say('Return is back to draft.'); render(true); return; }
  if (d.issued) { st.cases[d.issued].state = 'issued'; save(); say('Marked as issued. Nothing was sent from the demo.'); render(true); return; }
  if (d.close) { st.cases[d.close].state = 'closed'; save(); say('Case closed.'); render(true); return; }
  if (d.reopen) { st.cases[d.reopen].state = 'draft'; save(); say('Reopened as a draft.'); render(true); return; }
  if (d.delcase) { delete st.cases[d.delcase]; save(); say('Case file deleted.'); render(true); }
});

app.addEventListener('input', (e) => {
  if (e.target.id === 's-near') app.querySelector('#s-near-out').textContent = `within ${e.target.value}%`;
});

app.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 's-near') { st.near = Number(t.value); save(); say(`“Just under” band set to within ${st.near}% of the agent limit.`); render(); keepFocus('#s-near'); return; }
  if (t.id === 's-cap') {
    const v = Math.round(Number(t.value));
    if (!(v >= 100000 && v <= 10000000)) { say('Enter an agent daily limit between ₦100,000 and ₦10,000,000.', true); render(); keepFocus('#s-cap'); return; }
    st.agentCap = v; save(); say(`Agent daily limit set to ${ngnFull(v)}. Every agent has been re-checked.`); render(); keepFocus('#s-cap'); return;
  }
  if (t.id === 's-cust') {
    const v = Math.round(Number(t.value));
    if (!(v >= 10000 && v <= 1000000)) { say('Enter a customer daily limit between ₦10,000 and ₦1,000,000.', true); render(); keepFocus('#s-cust'); return; }
    st.custCap = v; save(); say(`Customer daily limit set to ${ngnFull(v)}. Every agent has been re-checked.`); render(); keepFocus('#s-cust');
  }
});

app.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, id = f.dataset.clear;
  if (!id) return;
  const reason = f.reason.value, err = f.querySelector('.err');
  if (!reason) { err.textContent = 'Choose a reason, so the record shows why.'; f.reason.setAttribute('aria-invalid', 'true'); f.reason.focus(); return; }
  st.dec[id] = { d: 'cleared', reason }; clearing = null; save(); say(`Flag cleared. Reason recorded: ${reason}. You can undo it at any time.`); render(true);
});

window.addEventListener('hashchange', () => { clearing = null; render(true); });
render(false);
