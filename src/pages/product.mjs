import { icon, esc, badge, ctaBand, ruleVisual, nearVisual, returnVisual, fileVisual, caseVisual } from '../lib.mjs';
import { URLS, RULES_NOTE } from './shared.mjs';

const F = (id, n, title, stage, what, benefit, when, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 05</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('layers')} <b>When it runs:</b> ${when}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: rule checker, anomaly flags, return drafting, agent files and case files',
  crumb: 'Product',
  description: `The ${c.name} product in detail: a rule checker for the CBN's agent limits, location and exclusivity rules, anomaly flags, monthly return drafting, an agent file reader and case files for fraud suspensions. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>A compliance layer <em>over your agent data.</em></h1>
    <p class="lede">${c.name} is software for the banks, microfinance banks and payment providers behind Nigeria's POS agents. All five parts below are in development and have not been used on real agent data yet. The visuals on this page come from the in-browser demo: a fictional bank, sample agents and sample transactions.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${F('rule-checker', 1, 'Rule checker', 'dev',
      `<p>${c.name} tests every agent against the rules in the CBN's agent banking guidelines that you switch on: the daily limit per agent, the daily limit per customer, one principal per agent, and use of the terminal at the registered location. As reported in October 2025, the limits are ₦1.2 million a day per agent and ₦100,000 a day per customer (<a class="text-link" href="${URLS.businesspost}" rel="noopener" target="_blank">Business Post</a>).</p><p>Each breach lists the days, the amounts or distances, and the rule it relies on. ${esc(RULES_NOTE)}</p>`,
      'a breach found by you, with the evidence, is a better conversation than one found by an examiner.',
      'on every data upload; daily once direct feeds are connected.',
      ruleVisual())}
    ${F('anomaly-flags', 2, 'Anomaly flags', 'dev',
      `<p>Some risks don't break a rule outright. ${c.name} looks for patterns: activity clustered just under a limit, a sudden jump in volume, a terminal used away from home on market days. You set how close is "just under" and how big a jump is worth a look.</p><p>A pattern is a reason to review, not a finding. Each flag explains what it saw and what would make it innocent, and your reviewer decides.</p>`,
      'structuring and lent-out terminals rarely show up as a single breach.',
      'on every data upload.',
      nearVisual())}
    ${F('return-drafting', 3, 'Return drafting', 'dev',
      `<p>The CBN asked financial institutions for detailed monthly reports on their POS agents' activities, due by the 10th of the following month (<a class="text-link" href="${URLS.nairametrics}" rel="noopener" target="_blank">Nairametrics, Oct 2025</a>). ${c.name} assembles the return from your transaction data and writes the incident summaries.</p><p>The draft counts only flags your reviewers have confirmed, lists what is still waiting, and stays a draft until your team files it in the format the CBN asks for.</p>`,
      'the return is due every month, and the hours spent assembling it are hours not spent investigating.',
      'continuously through the month, ready for review before the 10th.',
      returnVisual())}
    ${F('agent-files', 4, 'Agent file reader', 'dev',
      `<p>${c.name} reads onboarding forms, identity documents, utility bills and agency agreements, and checks them against each other and against the agent's record: an expired ID, an address that doesn't match, a missing guarantor form.</p><p>The same check runs again when documents are updated, so files don't go stale after onboarding.</p>`,
      'a complete, current agent file is the first thing anyone asks for when something goes wrong.',
      'when an agent is onboarded and whenever documents change.',
      fileVisual())}
    ${F('case-files', 5, 'Case files', 'dev',
      `<p>When an agent must be suspended after a fraud report, ${c.name} gathers the agent file, the transactions, the terminal location log, the report and the suspension record into one case file, with a drafted notice to the agent for your team to review.</p><p>The same pack can be built for any confirmed breach that needs a warning letter or an exit.</p>`,
      'suspensions are expected as soon as you know of an investigation, and the evidence has to hold up later.',
      'whenever a fraud report or a confirmed breach needs action.',
      caseVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Rule checker</th><td>${badge('dev')}</td><td>Demo, on nine fictional agents, with limits and a location radius you can change</td></tr>
          <tr><th scope="row">Anomaly flags</th><td>${badge('dev')}</td><td>Demo, with a near-limit band and a jump threshold you can change</td></tr>
          <tr><th scope="row">Return drafting</th><td>${badge('dev')}</td><td>Demo; the draft updates as you confirm or clear flags, and nothing is filed</td></tr>
          <tr><th scope="row">Agent file reader</th><td>${badge('dev')}</td><td>Demo; the file check is pre-set and no document is read</td></tr>
          <tr><th scope="row">Case files</th><td>${badge('dev')}</td><td>Demo; contents and letters come from templates and nothing is sent</td></tr>
          <tr><th scope="row">Direct, near real-time data feeds</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Complaint classification</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
