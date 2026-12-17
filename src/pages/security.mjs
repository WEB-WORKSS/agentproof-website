import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, data and fair findings',
  crumb: 'Security',
  description: `How ${c.name} is designed to keep each institution's agent and transaction data private, show the evidence behind every flag, treat agents fairly, and leave every decision and filing to the institution, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; data</span>
    <h1>Bank data, handled like bank data. <em>Every flag shows its evidence.</em></h1>
    <p class="lede">Institutions will trust ${esc(c.name)} with transaction records, agent documents and compliance decisions, and will rely on its flags in front of the regulator. These are the rules it is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('lock')}</div><h3>Private to your institution</h3><p>Transactions, agent files, flags and decisions belong to your institution and are visible only to the people you authorise. Nothing is shared with other principals.</p></div>
      <div class="card"><div class="ico c">${icon('doc')}</div><h3>Every flag shows its evidence</h3><p>Each flag lists the transactions, locations or documents behind it and the rule it relies on, with the rule's date, so your team or an examiner can check it.</p></div>
      <div class="card"><div class="ico">${icon('scale')}</div><h3>Fair to agents</h3><p>A pattern is a reason to look, not an accusation. Pattern flags are kept separate from rule breaches, and missing data is shown as missing, never filled in.</p></div>
      <div class="card"><div class="ico c">${icon('user')}</div><h3>People decide and file</h3><p>${esc(c.name)} drafts. Your team confirms or clears each flag, suspends agents and files the return. Every decision is recorded with who made it and why.</p></div>
      <div class="card"><div class="ico">${icon('search')}</div><h3>Less customer data</h3><p>Customer identifiers can be masked before upload. Checks work on amounts, dates, terminals and masked IDs; names aren't needed.</p></div>
      <div class="card"><div class="ico c">${icon('ban')}</div><h3>Not used to train models</h3><p>Your transactions, agent documents and decisions are not used to train AI models, ours or anyone else's.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Textract to read agent documents, and Amazon Bedrock to explain flags and draft text. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Read onboarding forms, identity documents, utility bills and agreements.</li><li>Classify incident and complaint text.</li><li>Explain flags in plain words.</li><li>Draft the return summary and letters to agents for review.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Decide whether a rule was broken: limits, distances, dates and counts are checked by fixed rules.</li><li>Fill in transactions, locations or document details it doesn't have.</li><li>Call a pattern fraud, or accuse an agent.</li><li>File anything, suspend anyone or contact an agent.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Staff names, emails and roles</th><td>Sign-in and the decision record</td><td>Used only to run the service; reviewed under the Nigeria Data Protection Act 2023 before any pilot</td></tr>
          <tr><th scope="row">Agent transactions</th><td>Rule and pattern checks, the return</td><td>Customer identifiers masked where possible; encrypted; private to the institution</td></tr>
          <tr><th scope="row">Terminal locations</th><td>Location checks</td><td>Compared with registered addresses; private to the institution</td></tr>
          <tr><th scope="row">Agent documents</th><td>Agent file checks, case files</td><td>Stored as received, encrypted; kept for the period your institution sets</td></tr>
          <tr><th scope="row">Flags, decisions and drafts</th><td>The return and the audit trail</td><td>Kept with who decided, when and why; not shared or used to train models</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. ${esc(c.name)} has no customers and has not checked real agent data; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>Accuracy.</b> How often pattern flags matter, and how many breaches the checks miss, hasn't been measured. Pilots will measure it.</span></li>
      <li>${icon('clock')}<span><b>The rules.</b> The CBN can change its rules. Which circulars apply, and the format of the monthly return, must be confirmed with each partner and kept current.</span></li>
      <li>${icon('clock')}<span><b>Legal and regulatory obligations.</b> What the Nigeria Data Protection Act 2023 and CBN requirements on outsourcing and data mean for ${esc(c.name)} still has to be reviewed with legal advice.</span></li>
      <li>${icon('clock')}<span><b>Hosting and certifications.</b> The AWS Region isn't chosen, and ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about your data?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
