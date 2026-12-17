import { icon, esc, ctaBand, heroCard, ruleVisual, returnVisual, caseVisual } from '../lib.mjs';
import { STATS, SUSPEND } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta) => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const limits = STATS[0], monthly = STATS[1], april = STATS[2], value = STATS[3];

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: banks, microfinance banks, payment providers and compliance teams',
  crumb: 'Who it\'s for',
  description: `${c.name} is for the principals behind Nigeria's POS agents: deposit money banks with agent networks, microfinance banks, payment service providers deploying POS through agents, and the compliance and internal audit teams who answer for them.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>For the principal <em>behind every agent.</em></h1>
    <p class="lede">Under the CBN's rules, the bank or provider behind an agent answers for that agent. ${esc(c.name)} is built for them. Jump to: <a class="text-link" href="#banks">banks with agent networks</a>, <a class="text-link" href="#microfinance">microfinance banks</a>, <a class="text-link" href="#payment-providers">payment service providers</a>, <a class="text-link" href="#compliance-audit">compliance and internal audit</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'banks', 'building', 'Banks with agent networks',
      'Deposit money banks that run POS agent networks, from a few hundred agents to many thousands.',
      `Every agent must stay within ${esc(limits.figure.split(' / ')[0])} a day, and each customer within ${esc(limits.figure.split(' / ')[1])} (<a class="text-link" href="${limits.url}" rel="noopener" target="_blank">${esc(limits.source)}</a>). At network scale, checking that by hand isn't realistic, and the monthly return is due by the 10th.`,
      'Upload each month\'s agent exports, review the flags by severity, and let the return draft itself from confirmed findings.',
      'Coverage of every agent, not a sample, and a return the team can stand behind.',
      heroCard(), `<a class="arrow-link" href="/contact/?plan=enterprise">Talk to us about a bank network</a>`)}
    ${seg(c, 'microfinance', 'coin', 'Microfinance banks',
      'Microfinance banks that reach customers through agents, often with a small compliance team.',
      `They carry the same reporting duty as larger banks (<a class="text-link" href="${monthly.url}" rel="noopener" target="_blank">${esc(monthly.source)}</a>) with far fewer people to do it.`,
      'Run every rule check and draft the return without building in-house tools, and spend the team\'s time on the agents that need attention.',
      'A complete monthly check without hiring for it.',
      ruleVisual(), `<a class="arrow-link" href="/contact/?plan=network">Check your agents with us</a>`)}
    ${seg(c, 'payment-providers', 'layers', 'Payment service providers',
      'Payment service providers and fintechs that deploy POS terminals through agent networks.',
      `Since ${esc(april.figure)}, agents may work for only one principal and devices are meant to be tied to the agent's registered location (<a class="text-link" href="${april.url}" rel="noopener" target="_blank">${esc(april.source)}</a>). Terminals move, and agents with several providers are hard to spot.`,
      'Compare each terminal\'s location with the registered address, and record exclusivity findings from field visits against the agent.',
      'Location and exclusivity checked on every terminal, with the evidence kept.',
      returnVisual(), `<a class="arrow-link" href="/contact/?plan=network">Talk to us about your terminals</a>`)}
    ${seg(c, 'compliance-audit', 'shield', 'Compliance &amp; internal audit',
      'The compliance officers and internal auditors who sign off on agent banking at any of the above.',
      `${esc(SUSPEND.text)} (<a class="text-link" href="${SUSPEND.url}" rel="noopener" target="_blank">${esc(SUSPEND.source)}</a>). Decisions like that need evidence that holds up later.`,
      'Review flags with the evidence attached, record each decision with a reason, and build case files for suspensions and warnings.',
      'A trail from data to decision for every agent, ready when an examiner asks.',
      caseVisual(), `<a class="arrow-link" href="/contact/?plan=pilot">Join the pilot</a>`)}
  </div>
</section>

<section class="section section-white">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0">The rules and figures on this page are as reported about Nigeria's POS agent market, including ${esc(value.figure)} of POS transactions in the first quarter of 2026 (<a class="text-link" href="${value.url}" rel="noopener" target="_blank">${esc(value.source)}</a>). They are not results from ${esc(c.name)}, which has no customers yet. The visuals use a fictional bank, sample agents and sample transactions.</p></div>
  </div>
</section>

${ctaBand()}
`
});
