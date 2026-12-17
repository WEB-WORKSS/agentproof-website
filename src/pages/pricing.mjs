import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: a monthly fee per institution, scaled to the agent network',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: a monthly fee for each institution, scaled to the size of its agent network, with onboarding to map its data and larger terms for banks that need direct feeds or private hosting. Prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced to the network, <em>not the hours.</em></h1>
    <p class="lede">This is the model we plan to test. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">Core plan</span>
        <h3>Agent network</h3>
        <p class="for">Banks, microfinance banks and payment providers with POS agents.</p>
        <p><b>A monthly fee per institution</b>, scaled to the number of active agents.</p>
        <ul>${li('Every agent checked against every rule you switch on')}${li('Pattern flags with the reasons shown')}${li('Monthly return drafted from reviewed flags')}${li('Agent file checks and case files')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=network">Ask about your network</a>
      </article>
      <article class="plan">
        <h3>Onboarding</h3>
        <p class="for">Every new institution.</p>
        <p><b>A one-off fee</b> to map your exports and load your agent register.</p>
        <ul>${li('Transaction and terminal exports mapped')}${li('Agent register and documents loaded')}${li('Rules and thresholds set with your team')}</ul>
        <a class="btn btn-line" href="/contact/?plan=onboarding">Ask about onboarding</a>
      </article>
      <article class="plan">
        <h3>Large networks ${badge('roadmap')}</h3>
        <p class="for">Banks with large agent networks or strict hosting needs.</p>
        <p><b>Annual terms</b>, with direct data feeds and, if needed, a private deployment.</p>
        <ul>${li('Direct feeds from core banking and terminal systems')}${li('Hosting arranged to your requirements')}${li('Planned after the first pilots')}</ul>
        <a class="btn btn-line" href="/contact/?plan=enterprise">Register interest</a>
      </article>
      <article class="plan">
        <h3>Pilot partners</h3>
        <p class="for">The first institutions to test ${esc(c.name)}.</p>
        <p><b>Terms agreed in writing</b> with each partner, before any data is shared.</p>
        <ul>${li('An anonymised month of agent data to start')}${li('Our flags compared with your own reviews')}${li('Your feedback shapes the product')}</ul>
        <a class="btn btn-line" href="/contact/?plan=pilot">Talk to us about a pilot</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Agent network checks</th><td>Banks, microfinance banks, payment providers</td><td>Per institution, per month, scaled to active agents</td><td>Not set</td></tr>
          <tr><th scope="row">Onboarding</th><td>The same institutions</td><td>One-off</td><td>Not set</td></tr>
          <tr><th scope="row">Large networks</th><td>Banks with large networks</td><td>Annual terms</td><td>Not set</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${esc(c.name)} is paid by the principal, not by agents, and charges nothing per transaction.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why it's worth paying for</span>
      <h2>Compliance work, <em>done every month.</em></h2>
    </div>
    <p class="lede">This is our assumption, which pilots will test: the monthly check and return take staff time every month, and a breach found late costs more than one found early. ${esc(c.name)} has to cost less than the work it replaces and the risk it reduces.</p>
  </div>
</section>

${ctaBand()}
`
});
