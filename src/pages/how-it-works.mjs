import { icon, esc, ctaBand, fileVisual, ruleVisual, nearVisual, returnVisual, caseVisual, geoVisual } from '../lib.mjs';
import { SUSPEND } from './shared.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from agent exports to a reviewed return',
  crumb: 'How it works',
  description: `How ${c.name} will work: upload agent transaction exports and documents, check every agent against the CBN's rules, flag breaches and patterns, record each reviewer's decision, and draft the monthly return and case files.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Five steps <em>from export to return.</em></h1>
    <p class="lede">This is how a month of agent activity will run through ${esc(c.name)}, from the first upload to a return your team can file. Everything shown is in development; the visuals come from the demo, with a fictional bank, sample agents and sample transactions.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Upload what you already have', 'Agent transaction exports, terminal location data and agent documents are uploaded, in the formats your systems produce.', ['No platform to replace: a layer over existing data.', 'Customer identifiers can be masked before upload.', 'Each upload is kept as received.'], fileVisual())}
    ${step(2, 'Check every agent', 'Each agent is tested against each rule you have switched on, with the limits you set.', ['Daily limits per agent and per customer.', 'Terminal location against the registered address.', 'One principal per agent.'], ruleVisual())}
    ${step(3, 'Flag patterns', 'Activity that stays inside the rules but looks wrong is flagged for review.', ['Days clustered just under a limit.', 'Sudden jumps in volume.', 'Repeated use away from home.'], nearVisual())}
    ${step(4, 'Review and decide', 'Your reviewers confirm or clear each flag, with a reason, and act on urgent ones.', ['Each decision recorded with who, when and why.', 'Fraud reports go to the top of the list.', 'Case files built for suspensions and warnings.'], caseVisual())}
    ${step(5, 'Draft the return', 'The monthly return is drafted from confirmed flags, with a plain-words summary.', ['Shows what is confirmed and what is still waiting.', 'Ready to review before the 10th.', 'Filed by your team, not by us.'], returnVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">The hard parts</span>
      <h2>What the data can't settle alone.</h2>
      <p class="lede">${esc(c.name)} is designed around the limits of checking from exports, and says so in every flag. How well it separates real risk from busy, honest agents is what pilots have to show.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>Rules change.</b> The CBN can revise limits and deadlines. Every rule ${esc(c.name)} checks will carry the date and the circular it comes from, and limits can be changed in settings.</span></li>
      <li>${icon('check')}<span><b>Exports differ.</b> Each core banking system and terminal provider exports data differently. Mapping those formats is the first job in every pilot.</span></li>
      <li>${icon('check')}<span><b>Patterns aren't proof.</b> A busy agent can look like a structuring one. A pattern flag says what it saw and leaves the decision to a person.</span></li>
      <li>${icon('check')}<span><b>Some things can't wait.</b> ${esc(SUSPEND.text)} (<a class="text-link" href="${SUSPEND.url}" rel="noopener" target="_blank">${esc(SUSPEND.source)}</a>). Fraud reports go to the top of the list as soon as they arrive.</span></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${geoVisual()}</div>
    <div>
      <span class="label">What it isn't</span>
      <h2>Evidence for your decisions, <em>not a verdict on your agents.</em></h2>
      <p class="lede">${esc(c.name)} doesn't file returns, suspend agents or replace your compliance officer. It gives your team the checks, the evidence and a draft, so decisions are faster and easier to defend.</p>
      <div class="notice neutral mt-2">${icon('info')}<p class="mb-0">Every decision to confirm, clear, suspend or file stays with your institution.</p></div>
    </div>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo lets you check nine fictional agents for one month, change the limits and thresholds, confirm or clear flags, and watch the return draft itself.')}
`
});
