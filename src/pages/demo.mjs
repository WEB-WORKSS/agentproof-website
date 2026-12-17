import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample POS agents',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: nine fictional POS agents and one month of transactions for a fictional microfinance bank; change the limits, confirm or clear flags, build case files and watch the monthly return draft itself.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Check nine POS agents. <em>On sample data.</em></h1>
    <p class="lede">A fictional microfinance bank has nine agents across Nigeria and a monthly return due. Change the limits and thresholds, open an agent to see its month against the rules, confirm or clear each flag with a reason, build case files with drafted letters, and watch the return draft itself from your decisions.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The bank, its agents, terminals, transactions, fraud report and agent documents are fictional; the towns are used only for setting. The limits are sample values based on the CBN's rules as reported in October 2025, which may have changed. No bank system is connected, no document is read and no AI runs: flags are calculated from the sample data, and every explanation and letter comes from a fixed template. Nothing is filed or sent to anyone. ${c.name} itself is in development. Your settings and decisions are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Try it on your own agents?</h2><p>We're looking for banks, microfinance banks and payment providers in Nigeria for our first pilots.</p></div>
      <div class="btn-row"><a class="btn btn-accent" href="/contact/?plan=network">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=pilot">Become a pilot partner</a></div>
    </div>
  </div>
</section>
`
});
