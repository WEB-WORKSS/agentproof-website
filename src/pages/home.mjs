import { icon, esc, badge, yes, no, part, ctaBand, founderCards, heroCard, ruleVisual, geoVisual, returnVisual, nearVisual } from '../lib.mjs';
import { STATS, SOURCE_NOTE, SUSPEND, RULES_NOTE } from './shared.mjs';

export const statLinks = (s) => `Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>`;

export default (c) => ({
  path: '/',
  title: `${c.name}: every agent return, checked before the regulator sees it`,
  description: `${c.name} is building a compliance layer for Nigerian banks, microfinance banks and payment providers with POS agents: it checks every agent against the CBN's limits, location and exclusivity rules, flags suspicious patterns, and drafts the monthly return and case files for review. In development; pilot partners wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot partners wanted</span>
      <h1>Every agent return, <em>checked before the regulator sees it.</em></h1>
      <p class="lede">${c.name} helps banks, microfinance banks and payment providers that run POS agent networks in Nigeria stay inside the CBN's agent rules. It reads your agent transaction exports and agent documents, flags agents that breach limits, drift from their registered location or show suspicious patterns, and drafts the monthly return with the evidence attached. Your compliance team reviews and files, instead of assembling spreadsheets by hand.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">${c.name} has no customers yet. The card shows the demo: a fictional microfinance bank with nine agents and sample transactions.</p>
    </div>
    <div class="hero-cards">
      ${heroCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('building')}Banks with agent networks</li>
      <li>${icon('coin')}Microfinance banks</li>
      <li>${icon('layers')}Payment service providers</li>
      <li>${icon('shield')}Compliance &amp; internal audit</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Every agent</b><p>Each agent tested against limits, location and exclusivity. ${badge('dev')}</p></div>
      <div class="hl"><b>Patterns, explained</b><p>Near-limit clusters and sudden jumps, with the reason shown. ${badge('dev')}</p></div>
      <div class="hl"><b>Return, drafted</b><p>The monthly return built from your data, ready to review. ${badge('dev')}</p></div>
      <div class="hl"><b>Works on exports</b><p>A layer over the systems you already run. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The rules</span><h2>The CBN moved the duty <em>to the principal.</em></h2>
      <p class="lede">The CBN has tightened its rules on POS agents and put the reporting duty on the banks and providers behind them. Every month, someone has to show that each agent stayed inside the lines.</p></div>
    <div class="facts-grid f4">
      ${STATS.map((s) => `<article class="fact reveal"><b>${esc(s.figure)}</b><p>${esc(s.text)}</p><span class="src">${statLinks(s)}</span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE} ${RULES_NOTE}</p>
    <div class="grid g-2 mt-3">
      <div><h3>Fraud can't wait for month-end</h3><p class="muted">${esc(SUSPEND.text)} (<a class="text-link" href="${SUSPEND.url}" rel="noopener" target="_blank">${esc(SUSPEND.source)}</a>).</p></div>
      <div><h3>Spreadsheets don't leave a trail</h3><p class="muted">Pulling a month of transactions, cross-checking each agent and writing up the incidents by hand is slow, and hard to defend when someone asks how a decision was made. ${esc(c.name)} keeps the evidence and the reviewer's decision together.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From assembling the return <em>to reviewing it.</em></h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Transaction exports pasted into spreadsheets, agent by agent.</span></li>
        <li>${icon('x')}<span>Limits checked by formula, if anyone has time.</span></li>
        <li>${icon('x')}<span>Location and exclusivity hard to see from the data.</span></li>
        <li>${icon('x')}<span>Agent files checked once, at onboarding.</span></li>
        <li>${icon('x')}<span>The return written up the week it's due.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Each upload checked against every rule, for every agent.</span></li>
        <li>${icon('check')}<span>Breaches and patterns flagged, with the transactions behind them.</span></li>
        <li>${icon('check')}<span>Terminal locations compared with registered addresses.</span></li>
        <li>${icon('check')}<span>Missing or mismatched documents flagged in the agent file.</span></li>
        <li>${icon('check')}<span>A drafted return that only counts what reviewers confirmed.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Five parts, one monthly cycle.</h2><p class="lede">All five are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#rule-checker"><div class="ico">${icon('scale')}</div><h3>Rule checker</h3><p class="muted">Tests every agent against the limits, exclusivity and location rules in the CBN's agent banking guidelines.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#anomaly-flags"><div class="ico c">${icon('chart')}</div><h3>Anomaly flags</h3><p class="muted">Surfaces agents with activity clustered just under limits, sudden volume jumps or terminals used away from home.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#return-drafting"><div class="ico">${icon('doc')}</div><h3>Return drafting</h3><p class="muted">Assembles the monthly return from transaction data and writes the incident summaries for review.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#agent-files"><div class="ico c">${icon('folder')}</div><h3>Agent file reader</h3><p class="muted">Reads onboarding documents and flags missing, expired or mismatched details.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#case-files"><div class="ico">${icon('alert')}</div><h3>Case files</h3><p class="muted">Builds an evidence pack when an agent must be suspended after a fraud report.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/demo/"><div class="ico c">${icon('play')}</div><h3>Try it on sample agents</h3><p class="muted">Nine fictional agents, one month of transactions: change the limits, review flags and draft the return.</p><span class="arrow-link">Open the demo</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>From an export <em>to a return you can file.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Upload</h3><p>Agent transaction exports, terminal locations and agent documents.</p></li>
      <li><h3>Check</h3><p>Every agent tested against each rule you've switched on.</p></li>
      <li><h3>Flag</h3><p>Breaches and patterns, each with the transactions behind it.</p></li>
      <li><h3>Review</h3><p>Your team confirms or clears each flag, with a reason.</p></li>
      <li><h3>File</h3><p>A drafted return and case files, for your team to file.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Rule checker</span>
      <h2>Every agent, <em>every limit, every day.</em></h2>
      <p class="lede">Each day's value per agent is compared with the agent limit, each customer's daily total with the customer limit, and each terminal's location with the registered address. Every breach lists the days, the amounts and the rule it relies on.</p>
      <a class="arrow-link" href="/demo/">See the rule checks in the demo</a>
    </div>
    <div class="reveal">${ruleVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${geoVisual()}</div>
    <div>
      <span class="label">Location</span>
      <h2>Is the terminal <em>where the agent is registered?</em></h2>
      <p class="lede">Since April 2026, agent devices are meant to be tied to the agent's registered location. ${esc(c.name)} compares each terminal's daily location with the registered address and flags the days it was used elsewhere, with the distance.</p>
      <a class="arrow-link" href="/product/#rule-checker">How the location check will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Return drafting</span>
      <h2>The return writes itself. <em>Your team decides what goes in.</em></h2>
      <p class="lede">The draft counts only the flags your reviewers have confirmed, shows what is still waiting, and writes the summary in plain words. Nothing is filed until your team files it.</p>
      <a class="arrow-link" href="/product/#return-drafting">See how returns are drafted</a>
    </div>
    <div class="reveal">${returnVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How principals handle agent compliance today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of handling POS agent compliance</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Spreadsheets and in-house tools</th><th scope="col">Full agent-banking platforms</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Works on data you already export</th><td>${yes()}</td><td>${no('Platform must be adopted')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Every agent checked against every rule</th><td>${part('As time allows')}</td><td>${part('Varies')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Near-limit and volume patterns explained</th><td>${no()}</td><td>${part('Varies')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Monthly return drafted from reviewed flags</th><td>${no('By hand')}</td><td>${part('Reports vary')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Decision trail for each flag</th><td>${no()}</td><td>${part('Varies')}</td><td class="col-us">${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies; individual products differ. ${esc(c.name)}'s column describes the product being built.</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>Rules are checked by code. <em>AI writes the words.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads agent onboarding forms and identity documents.</li><li>Classifies incident and complaint text.</li><li>Explains each flag in plain words.</li><li>Drafts the return summary and letters to agents for review.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Decide whether a rule was broken: limits, distances and dates are checked by fixed rules.</li><li>Accuse an agent: a pattern is a reason to look, not a finding of fraud.</li><li>File anything, or suspend anyone: your team does both.</li><li>Fill in missing data: gaps are shown as gaps.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${nearVisual()}<p class="mock-caption">Sample data: a fictional agent and sample transactions.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Your data</span><h2>Agent data handled like bank data.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Private to your institution</h3><p class="muted">Transactions, agent files and decisions are visible only to the people you authorise. Nothing is shared with other principals.</p></div>
      <div class="card reveal"><div class="ico c">${icon('doc')}</div><h3>Every decision on record</h3><p class="muted">Who confirmed or cleared each flag, when, and why, kept with the evidence.</p></div>
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Reviewed under Nigerian law</h3><p class="muted">Obligations under the Nigeria Data Protection Act 2023 and CBN requirements will be reviewed before the first pilot.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and data</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal"><div class="plans" style="grid-template-columns:1fr"><div class="plan featured"><span class="ribbon">Pricing model</span><h3>Not decided yet</h3><p class="for">Pilots will test whether to charge each institution a monthly fee, a fee based on the size of its agent network, or both.</p><p class="small muted mb-0">${icon('info')} No prices are set. Nothing is charged today.</p></div></div></div>
    <div>
      <span class="label">Pricing</span>
      <h2>Compliance work, <em>not another platform.</em></h2>
      <p class="lede">${esc(c.name)} works on the data you already export, so there is no platform to migrate to. How we charge will be agreed with pilot partners first.</p>
      <a class="arrow-link" href="/pricing/">See the pricing page</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
