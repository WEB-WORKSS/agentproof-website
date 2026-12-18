// Agentproof sample data and checks, shared by the build (page visuals) and the in-browser demo.
// Everything here is fictional: the principal, its agents, terminals, transactions, reports and
// documents. The limits are sample values based on the CBN's October 2025 circular as reported
// by Business Post; they are not legal advice and may have changed. Nothing is uploaded, read or
// filed, and no AI runs.

export const MONTH = 'November 2026';
export const DAYS = 30;
export const PRINCIPAL = 'Larkstone Microfinance Bank';
export const DUE = '10 December 2026';
export const DEFAULTS = { agentCap: 1200000, custCap: 100000, near: 5, radius: 500, jump: 100 };
export const NEAR_MIN_DAYS = 10;

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Deterministic noise in [0, 1): the same agent and day always give the same value.
const h = (seed, d) => {
  let x = Math.imul(seed ^ Math.imul(d, 2654435761), 1597334677) >>> 0;
  x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13;
  return (x >>> 0) / 4294967296;
};

/* ---------------- Agents ---------------- */
const NEAR_DAYS = [1, 2, 3, 5, 6, 7, 9, 10, 12, 13, 14, 16, 17, 19, 20, 21, 23, 24, 26, 27, 28, 30];
export const AGENTS = [
  { id: 'A01', seed: 11, name: 'Bisi Stores', town: 'Ikorodu', state: 'Lagos', terminal: 'LMB-T0141', since: 'March 2025', base: 520000 },
  { id: 'A02', seed: 23, name: 'Chuks Phones & POS', town: 'Onitsha', state: 'Anambra', terminal: 'LMB-T0157', since: 'June 2024', base: 880000, overDays: { 7: 1265000, 15: 1310500, 26: 1242000 } },
  { id: 'A03', seed: 37, name: 'Halima Point', town: 'Kano', state: 'Kano', terminal: 'LMB-T0163', since: 'January 2026', base: 720000, nearDays: NEAR_DAYS },
  { id: 'A04', seed: 41, name: 'Gbenga & Sons', town: 'Ibadan', state: 'Oyo', terminal: 'LMB-T0172', since: 'August 2025', base: 610000, driftDays: [3, 4, 9, 10, 11, 17, 18, 24, 25], driftKm: 14.2 },
  { id: 'A05', seed: 53, name: 'Ada Corner Kiosk', town: 'Enugu', state: 'Enugu', terminal: 'LMB-T0188', since: 'May 2025', base: 480000, exclusive: 'A field visit on 4 November found a second POS terminal from another payment provider at the kiosk, and the agent confirmed using it.' },
  { id: 'A06', seed: 67, name: 'Musa Chemist & POS', town: 'Kaduna', state: 'Kaduna', terminal: 'LMB-T0193', since: 'October 2024', base: 560000, custDays: { 5: 150000, 12: 180000, 19: 120000, 26: 135000 }, farDay: 14 },
  { id: 'A07', seed: 71, name: 'Tolu Express', town: 'Abeokuta', state: 'Ogun', terminal: 'LMB-T0201', since: 'February 2026', base: 450000, fraud: { learned: '21 November 2026', amount: 95000, text: 'A customer reported a ₦95,000 withdrawal on 20 November that they say they did not make. On 21 November the bank learned that the police had opened an investigation.' } },
  { id: 'A08', seed: 83, name: 'Grace Ventures', town: 'Port Harcourt', state: 'Rivers', terminal: 'LMB-T0214', since: 'September 2026', base: 390000, file: [
    ['Identity document', 'Expired on 30 September 2026', 'bad'],
    ['Shop address', 'Onboarding form says 12 Aba Road; the utility bill says 40 Ikwerre Road', 'bad'],
    ['Guarantor form', 'Not in the file', 'bad'],
    ['Business registration', 'Matches the onboarding form', 'ok'],
    ['Terminal location', 'Geo-tag matches the address on the onboarding form', 'ok']
  ] },
  { id: 'A09', seed: 97, name: 'Ibrahim Mobile', town: 'Abuja', state: 'FCT', terminal: 'LMB-T0226', since: 'April 2026', base: 350000, jumpFrom: 16, jumpBase: 1020000 }
];
export const agentById = (id) => AGENTS.find((a) => a.id === id);

const cache = new Map();
export function days(a) {
  if (cache.has(a.id)) return cache.get(a.id);
  const out = [];
  for (let d = 1; d <= DAYS; d++) {
    const r = h(a.seed, d), r2 = h(a.seed + 7, d), r3 = h(a.seed + 13, d);
    let total = a.base * (0.8 + 0.4 * r);
    if (a.overDays?.[d]) total = a.overDays[d];
    if (a.nearDays?.includes(d)) total = 1141000 + Math.round(r3 * 40) * 1000;
    if (a.jumpFrom && d >= a.jumpFrom) total = a.jumpBase * (0.92 + 0.12 * r);
    total = Math.round(total / 500) * 500;
    const txns = Math.round(total / (5200 + 2600 * r2));
    let maxCust = Math.min(95000, Math.round((total * 0.05 + 40000 * r3) / 500) * 500);
    if (a.custDays?.[d]) maxCust = a.custDays[d];
    let km = 0.04 + 0.21 * r3;
    if (a.driftDays?.includes(d)) km = a.driftKm;
    if (a.farDay === d) km = 0.65;
    out.push({ d, total, txns, maxCust, km: Math.round(km * 100) / 100 });
  }
  cache.set(a.id, out);
  return out;
}

const avg = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
export const jumpPct = (a) => { const ds = days(a); return Math.round((avg(ds.slice(15).map((x) => x.total)) / avg(ds.slice(0, 15).map((x) => x.total)) - 1) * 100); };
export function totals(a) {
  const ds = days(a);
  return { value: ds.reduce((s, x) => s + x.total, 0), txns: ds.reduce((s, x) => s + x.txns, 0), peak: Math.max(...ds.map((x) => x.total)) };
}

/* ---------------- Flags ---------------- */
export const STATUS = {
  ok: ['s-ok', 'No flags'],
  review: ['s-watch', 'Review'],
  breach: ['s-under', 'Rule breach'],
  urgent: ['s-urgent', 'Suspend now']
};
const RANK = { ok: 0, review: 1, breach: 2, urgent: 3 };
export const statusChip = (k) => `<span class="verdict ${STATUS[k][0]}">${STATUS[k][1]}</span>`;
const day = (d) => `${d} Nov`;
const dayList = (xs) => xs.map((x) => x.d).join(', ');
const CIRC = 'CBN circular, October 2025, as reported';
const PATTERN = 'Agentproof pattern check, not a CBN rule';

export function flags(a, s) {
  const ds = days(a), out = [];
  const over = ds.filter((x) => x.total > s.agentCap);
  if (over.length) out.push({ key: 'cap', level: 'breach', rule: 'Agent daily limit', basis: CIRC,
    title: `Over the agent daily limit on ${over.length} day${over.length > 1 ? 's' : ''}`,
    text: `Daily value went above the ${ngnFull(s.agentCap)} limit on ${over.map((x) => `${day(x.d)} (${ngnFull(x.total)})`).join(', ')}.`,
    action: 'Confirm the breach, warn the agent in writing and include it in the monthly return.', days: over.map((x) => x.d) });
  const lo = s.agentCap * (1 - s.near / 100);
  const near = ds.filter((x) => x.total >= lo && x.total <= s.agentCap);
  if (near.length >= NEAR_MIN_DAYS) out.push({ key: 'near', level: 'review', rule: 'Just under the limit', basis: PATTERN,
    title: `Just under the limit on ${near.length} of ${DAYS} days`,
    text: `Daily value landed within ${s.near}% of the ${ngnFull(s.agentCap)} limit on ${near.length} days, between ${ngnFull(Math.min(...near.map((x) => x.total)))} and ${ngnFull(Math.max(...near.map((x) => x.total)))}. Activity clustered just under a limit can mean transactions are being split or moved to stay inside it. It can also mean a busy, honest agent.`,
    action: 'Review the agent\'s transactions on these days and decide whether to confirm or clear.', days: near.map((x) => x.d) });
  const far = ds.filter((x) => x.km * 1000 > s.radius);
  if (far.length) out.push({ key: 'geo', level: 'breach', rule: 'Registered location', basis: CIRC,
    title: `Terminal used away from the registered address on ${far.length} day${far.length > 1 ? 's' : ''}`,
    text: `The terminal's location was more than ${s.radius >= 1000 ? `${s.radius / 1000} km` : `${s.radius} m`} from the registered address on ${far.map((x) => `${day(x.d)} (${x.km < 1 ? `${Math.round(x.km * 1000)} m` : `${x.km} km`})`).join(', ')}.`,
    action: 'Ask the agent to explain. Moving needs the bank\'s written approval in advance.', days: far.map((x) => x.d) });
  const cust = ds.filter((x) => x.maxCust > s.custCap);
  if (cust.length) out.push({ key: 'cust', level: 'breach', rule: 'Customer daily limit', basis: CIRC,
    title: `A customer over the daily limit on ${cust.length} day${cust.length > 1 ? 's' : ''}`,
    text: `One customer's transactions at this agent went above the ${ngnFull(s.custCap)} customer limit on ${cust.map((x) => `${day(x.d)} (${ngnFull(x.maxCust)})`).join(', ')}.`,
    action: 'Confirm the breach, remind the agent of the customer limit and include it in the return.', days: cust.map((x) => x.d) });
  if (a.exclusive) out.push({ key: 'excl', level: 'breach', rule: 'One principal only', basis: CIRC,
    title: 'Working for another provider', text: a.exclusive,
    action: 'Confirm with the agent and either end the other arrangement or end this agency.', days: [] });
  if (a.fraud) out.push({ key: 'fraud', level: 'urgent', rule: 'Suspend on a fraud investigation', basis: 'CBN circular, as described by LawPavilion',
    title: 'Fraud investigation: suspend the agent', text: `${a.fraud.text} The agent kept transacting after that date.`,
    action: 'Suspend the agent now, record when and how, and build the case file.', days: ds.filter((x) => x.d >= 20).map((x) => x.d) });
  if (a.file) {
    const bad = a.file.filter((f) => f[2] === 'bad');
    out.push({ key: 'file', level: 'review', rule: 'Complete agent file', basis: 'Bank\'s own onboarding checklist',
      title: `${bad.length} problems in the agent file`, text: bad.map((f) => `${f[0]}: ${f[1].charAt(0).toLowerCase()}${f[1].slice(1)}`).join('. ') + '.',
      action: 'Ask the agent for the missing or updated documents before the next review.', days: [] });
  }
  const j = jumpPct(a);
  if (j > s.jump) out.push({ key: 'jump', level: 'review', rule: 'Sudden volume jump', basis: PATTERN,
    title: `Volume up ${j}% in the second half of the month`,
    text: `Average daily value rose from ${ngnFull(Math.round(avg(ds.slice(0, 15).map((x) => x.total))))} in the first half of November to ${ngnFull(Math.round(avg(ds.slice(15).map((x) => x.total))))} in the second, starting on ${day(a.jumpFrom || 16)}. A jump like this can be new business, or a terminal being lent out.`,
    action: 'Ask the agent what changed, and check the terminal location log for the same days.', days: ds.filter((x) => x.d >= (a.jumpFrom || 16)).map((x) => x.d) });
  return out;
}
export const status = (a, s) => flags(a, s).reduce((w, f) => (RANK[f.level] > RANK[w] ? f.level : w), 'ok');

/* ---------------- Monthly return ---------------- */
export const RETURN_ROWS = [
  ['cap', 'Agents over the agent daily limit'],
  ['cust', 'Agents with a customer over the customer daily limit'],
  ['geo', 'Agents transacting away from their registered location'],
  ['excl', 'Agents working for another provider'],
  ['fraud', 'Agents suspended after a fraud report'],
  ['other', 'Other confirmed concerns: patterns and agent files']
];
const OTHER = ['near', 'jump', 'file'];
const rowKey = (k) => (OTHER.includes(k) ? 'other' : k);
export function network() {
  const t = AGENTS.map(totals);
  return { agents: AGENTS.length, value: t.reduce((s, x) => s + x.value, 0), txns: t.reduce((s, x) => s + x.txns, 0) };
}
// dec: { 'A02-cap': { d: 'confirmed' | 'cleared', reason } }
export function returnDraft(s, dec = {}) {
  const all = AGENTS.flatMap((a) => flags(a, s).map((f) => ({ a, f, id: `${a.id}-${f.key}`, dec: dec[`${a.id}-${f.key}`] })));
  const pending = all.filter((x) => !x.dec);
  const confirmed = all.filter((x) => x.dec?.d === 'confirmed');
  const rows = RETURN_ROWS.map(([k, label]) => [label, confirmed.filter((x) => rowKey(x.f.key) === k).length, pending.filter((x) => rowKey(x.f.key) === k).length]);
  const n = network();
  const breaches = confirmed.filter((x) => x.f.level === 'breach');
  const susp = confirmed.filter((x) => x.f.key === 'fraud');
  const text = `In ${MONTH}, ${PRINCIPAL}'s ${n.agents} agents processed ${n.txns.toLocaleString('en-US')} transactions worth ${ngn(n.value)}. ` +
    (breaches.length ? `Reviewers confirmed ${breaches.length} rule breach${breaches.length > 1 ? 'es' : ''} at ${new Set(breaches.map((x) => x.a.id)).size} agent${new Set(breaches.map((x) => x.a.id)).size > 1 ? 's' : ''}: ${breaches.map((x) => `${x.f.rule.toLowerCase()} (${x.a.name}, ${x.a.town})`).join('; ')}. ` : 'Reviewers confirmed no rule breaches. ') +
    (confirmed.filter((x) => x.f.level === 'review').length ? `They also confirmed ${confirmed.filter((x) => x.f.level === 'review').length} other concern${confirmed.filter((x) => x.f.level === 'review').length > 1 ? 's' : ''} for follow-up. ` : '') +
    (susp.length ? susp.map((x) => `${x.a.name} (${x.a.town}) was suspended after the bank learned of a fraud investigation on ${x.a.fraud.learned}.`).join(' ') + ' ' : '') +
    (pending.length ? `${pending.length} flag${pending.length > 1 ? 's are' : ' is'} still awaiting review and ${pending.length > 1 ? 'are' : 'is'} not included.` : 'Every flag has been reviewed.');
  return { all, pending, confirmed, rows, text, n };
}

/* ---------------- Case files ---------------- */
export function caseFor(a, f, s) {
  const ds = days(a), t = totals(a);
  const docs = [
    ['Agent file', `${a.name}, ${a.town}: onboarding form, identity document and agency agreement`],
    ['Transactions', `${MONTH}: ${t.txns.toLocaleString('en-US')} transactions worth ${ngnFull(t.value)} on terminal ${a.terminal}`],
    ['Terminal location log', `Daily distance from the registered address; furthest ${Math.max(...ds.map((x) => x.km))} km`],
    ['The rule', `${f.rule} (${f.basis})`]
  ];
  if (f.key === 'fraud') docs.push(['Fraud report', `Customer complaint of 20 November and notice of the police investigation, ${a.fraud.learned}`], ['Suspension record', 'Date, time and person who suspended the agent']);
  if (f.key === 'geo') docs.push(['Location exceptions', `Days away from the registered address: ${dayList(ds.filter((x) => x.km * 1000 > s.radius))} November`]);
  if (f.key === 'excl') docs.push(['Field visit report', '4 November, with a photo of the second terminal']);
  if (f.key === 'file') docs.push(['Document checklist', 'Each item in the file, with what is missing or does not match']);
  const kind = f.key === 'fraud' ? 'Suspension case file' : f.level === 'review' ? 'Review file' : 'Breach case file';
  return { id: `${a.id}-${f.key}`, a, f, kind, docs };
}
export function letter(c, s) {
  const { a, f } = c;
  const ask = {
    fraud: `Your agency is suspended with effect from ${a.fraud.learned}, while the investigation is under way. Please stop using terminal ${a.terminal} for ${PRINCIPAL} transactions until we write to you again.`,
    cap: `Please keep each day's transactions within ${ngnFull(s.agentCap)}. A further breach may lead to suspension.`,
    cust: `Please do not allow any customer's transactions to go above ${ngnFull(s.custCap)} in a day.`,
    geo: `Please use terminal ${a.terminal} only at your registered address. To move, you need our written approval in advance.`,
    excl: `Please confirm within 7 days whether you will end the other arrangement or end your agency with ${PRINCIPAL}.`,
    near: 'Please explain the pattern of transactions on these days and send any records that support it.',
    jump: 'Please explain the increase in transactions and confirm that only you and your staff use the terminal.',
    file: 'Please send the missing or updated documents within 14 days.'
  }[f.key];
  const body = {
    fraud: `On ${a.fraud.learned} we learned that the police are investigating a customer's report of a ${ngnFull(a.fraud.amount)} withdrawal made at your terminal on 20 November, which the customer says they did not make.`,
    excl: 'During our field visit on 4 November we found a second POS terminal from another payment provider at your kiosk, and you confirmed that you use it. Under the CBN\'s rules, an agent may work for only one principal.'
  }[f.key] || f.text;
  return `To: ${a.name}, ${a.town}, ${a.state}
Re: Agent ${a.id}, terminal ${a.terminal}: ${f.rule.toLowerCase()}, ${MONTH}

Dear ${a.name},

${body}

${ask}

This letter is a draft prepared for review by ${PRINCIPAL}'s compliance team.

${PRINCIPAL}
Agent banking compliance`;
}

/* ---------------- Formatting ---------------- */
const commas = (n) => String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const ngnFull = (n) => `${n < 0 ? '−' : ''}₦${commas(n)}`;
export const ngn = (n) => {
  const a = Math.abs(n), s = n < 0 ? '−' : '';
  if (a >= 1e9) return `${s}₦${(a / 1e9).toFixed(2)}bn`;
  if (a >= 1e6) return `${s}₦${(a / 1e6).toFixed(2)}m`;
  return `${s}₦${Math.round(a / 1000)}k`;
};

/* ---------------- Visual helpers (HTML strings) ---------------- */
export function dayChart(a, s) {
  const ds = days(a);
  const W = 320, H = 130, top = Math.max(s.agentCap * 1.15, ...ds.map((x) => x.total * 1.05));
  const bw = W / DAYS, y = (v) => H - (v / top) * H;
  const lo = s.agentCap * (1 - s.near / 100);
  const bars = ds.map((x, i) => {
    const cls = x.total > s.agentCap ? 'd-over' : x.total >= lo ? 'd-near' : 'd-ok';
    const mark = (x.km * 1000 > s.radius || x.maxCust > s.custCap) ? `<circle cx="${(i * bw + bw / 2).toFixed(1)}" cy="${(y(x.total) - 6).toFixed(1)}" r="2.6" class="d-mark"/>` : '';
    return `<rect x="${(i * bw + 1).toFixed(1)}" y="${y(x.total).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${(H - y(x.total)).toFixed(1)}" class="${cls}"/>${mark}`;
  }).join('');
  const t = totals(a);
  return `<svg class="dchart" viewBox="0 0 ${W} ${H + 16}" role="img" aria-label="Daily transaction value for ${esc(a.name)} in ${MONTH}: ${ngn(t.value)} in total, highest day ${ngnFull(t.peak)}, against a daily limit of ${ngnFull(s.agentCap)}.">
    <rect x="0" y="${y(s.agentCap).toFixed(1)}" width="${W}" height="${(y(lo) - y(s.agentCap)).toFixed(1)}" class="d-band"/>${bars}
    <line x1="0" x2="${W}" y1="${y(s.agentCap).toFixed(1)}" y2="${y(s.agentCap).toFixed(1)}" class="d-cap"/>
    <text x="0" y="${H + 13}" class="d-t">1 Nov</text><text x="${W / 2}" y="${H + 13}" class="d-t" text-anchor="middle">15 Nov</text><text x="${W}" y="${H + 13}" class="d-t" text-anchor="end">30 Nov</text>
  </svg><div class="key"><span><i class="k-ok"></i>Daily value</span><span><i class="k-near"></i>Within ${s.near}% of the limit</span><span><i class="k-over"></i>Over the limit</span><span><i class="k-cap"></i>Agent limit ${ngn(s.agentCap)}</span><span><i class="k-mark"></i>Location or customer flag</span></div>`;
}

export function flagList(a, s) {
  const fs = flags(a, s);
  if (!fs.length) return `<ul class="alerts"><li class="closed"><span><b class="t">No flags this month</b><span class="meta">Within the limits, at the registered address, file complete.</span></span>${statusChip('ok')}</li></ul>`;
  return `<ul class="alerts">${fs.map((f) => `<li class="${f.level === 'review' ? 'medium' : 'high'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.rule)} · ${esc(f.basis)}</span></span>${statusChip(f.level)}<span class="txt">${esc(f.text)}</span></li>`).join('')}</ul>`;
}

export function fileList(a) {
  return `<ul class="checklist file-list">${a.file.map(([k, v, st]) => `<li class="${st === 'bad' ? 't' : ''}"><span><b>${esc(k)}</b>${esc(v)}</span></li>`).join('')}</ul>`;
}

export function locationTable(a, s) {
  const far = days(a).filter((x) => x.km * 1000 > s.radius);
  return `<table class="ledger cost"><caption class="sr-only">Days ${esc(a.name)}'s terminal was used away from the registered address</caption><thead><tr><th scope="col">Day</th><th scope="col" class="num">Distance</th><th scope="col" class="num">Value</th></tr></thead><tbody>${far.map((x) => `<tr><th scope="row">${x.d} November</th><td class="num">${x.km < 1 ? `${Math.round(x.km * 1000)} m` : `${x.km} km`}</td><td class="num">${ngnFull(x.total)}</td></tr>`).join('')}</tbody></table>`;
}

export function returnTable(s, dec = {}) {
  const r = returnDraft(s, dec);
  return `<table class="ledger cost ret"><caption class="sr-only">Draft monthly return, ${MONTH}</caption><thead><tr><th scope="col">Item</th><th scope="col" class="num">Confirmed</th><th scope="col" class="num">Awaiting review</th></tr></thead><tbody>
    <tr><th scope="row">Active agents</th><td class="num">${r.n.agents}</td><td class="num">—</td></tr>
    <tr><th scope="row">Transactions</th><td class="num">${r.n.txns.toLocaleString('en-US')}</td><td class="num">—</td></tr>
    <tr><th scope="row">Value</th><td class="num">${ngn(r.n.value)}</td><td class="num">—</td></tr>
    ${r.rows.map(([l, c, p]) => `<tr${p ? ' class="pend"' : ''}><th scope="row">${l}</th><td class="num">${c}</td><td class="num">${p || '—'}</td></tr>`).join('')}
  </tbody></table>`;
}
