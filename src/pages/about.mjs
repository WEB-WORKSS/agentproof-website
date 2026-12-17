import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS, SUSPEND } from './shared.mjs';

const src = (s) => `(<a class="text-link" href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>)`;

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian regtech startup building compliance software for the banks, microfinance banks and payment providers behind POS agent networks.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>Agent banking works <em>when the principal can see it.</em></h1>
    <p class="lede">${c.name} is an early-stage Nigerian regtech company building software that checks POS agent networks against the CBN's rules and drafts the monthly return, so the institutions behind the agents can see problems before the regulator does.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>POS agents are how millions of Nigerians withdraw cash, deposit and pay. Nigerian POS transactions were worth ${esc(STATS[3].figure)} in the first quarter of 2026 alone ${src(STATS[3])}.</p>
      <p>The CBN has tightened the rules: daily limits per agent and per customer, one principal per agent, terminals tied to a registered location, and a detailed monthly report by the 10th ${src(STATS[0])} ${src(STATS[1])}. ${esc(SUSPEND.text)} ${src(SUSPEND)}.</p>
      <p class="mb-0">Most of that work still happens in spreadsheets, or not at all. Full agent-banking platforms exist, but replacing one is a large project. What's missing is a compliance layer that works on the data a principal already has. That's what ${c.name} is building, and it has to prove itself in pilots.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Give every institution behind a POS agent a clear, honest view of whether its network is inside the rules, and the evidence to act when it isn't.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot partners teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>The rule checker, anomaly flags, return drafting, agent file reader and case files; the architecture on AWS; and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Run an anonymised month of agent data with banks, microfinance banks and payment providers in Nigeria; compare our flags with their own reviews; confirm the return format.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>Direct data feeds, complaint classification, and options for large networks with strict hosting needs.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Show the evidence</h3><p>Every flag lists the transactions, locations or documents behind it, and the rule it relies on.</p></div>
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Be fair to agents</h3><p>Patterns are reasons to look, not findings. Missing data is shown as missing.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>The decision is yours</h3><p>We check and draft. Your team confirms, suspends and files.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for banks, microfinance banks and payment providers in Nigeria with POS agents to pilot with.')}
`
});
