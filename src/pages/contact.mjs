import { esc } from '../lib.mjs';

export default (c) => ({
  path: '/contact/',
  title: 'Join the pilot',
  crumb: 'Contact',
  description: `Pilot ${c.name} on your POS agent network, ask about onboarding, or register interest in terms for large networks. Get in touch.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Contact</span>
    <h1>Join the pilot.</h1>
    <p class="lede">Tell us about your agent network: what kind of institution you are, roughly how many agents you have, and how you handle the monthly return today. ${c.name} is in development, so we're talking now with the institutions for our first pilots in Nigeria.</p>
  </div>
</section>

<section class="section">
  <div class="container contact-grid">
    <form class="card" id="contact-form" novalidate data-email="${esc(c.email)}" data-endpoint="${esc(c.formEndpoint)}" aria-describedby="form-intro">
      <p id="form-intro" class="small muted" style="margin-bottom:22px">Fields marked * are required. We use your details only to reply to you. See our <a href="/privacy/">Privacy Policy</a>.</p>
      <div class="form-grid">
        <div class="field"><label for="f-name">Your name *</label><input id="f-name" name="name" autocomplete="name" required data-err="Please enter your name."><span class="err" id="f-name-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-email">Work email *</label><input id="f-email" name="email" type="email" autocomplete="email" required data-err="Please enter a valid email address."><span class="err" id="f-email-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-company">Institution *</label><input id="f-company" name="company" autocomplete="organization" required data-err="Please enter your institution's name."><span class="err" id="f-company-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-role">Your role</label>
          <select id="f-role" name="role"><option value="">Choose one</option><option>Compliance</option><option>Internal audit</option><option>Agent banking or channels</option><option>Risk or fraud</option><option>Technology</option><option>Executive</option><option>Other</option></select></div>
        <div class="field"><label for="f-plan">Interested in</label>
          <select id="f-plan" name="plan"><option value="network">Checks for our agent network</option><option value="onboarding">Onboarding and data mapping</option><option value="enterprise">Terms for a large network</option><option value="pilot">Becoming a pilot partner</option><option value="other">Something else</option></select></div>
        <div class="field"><label for="f-segment">Institution type</label>
          <select id="f-segment" name="segment"><option value="">Choose one</option><option>Commercial bank</option><option>Microfinance bank</option><option>Payment service provider</option><option>Mobile money operator</option><option>Super agent</option><option>Other</option></select></div>
        <div class="field full"><label for="f-sites">How many active agents? <span class="hint">(optional)</span></label>
          <select id="f-sites" name="sites"><option value="">Choose one</option><option>Fewer than 100</option><option>100 to 1,000</option><option>1,000 to 10,000</option><option>More than 10,000</option><option>Not sure</option></select></div>
        <div class="field full"><label for="f-message">Anything else? <span class="hint">(optional)</span></label><textarea id="f-message" name="message"></textarea></div>
        <div class="hp" aria-hidden="true"><label for="f-hp">Leave this empty</label><input id="f-hp" name="company_website" tabindex="-1" autocomplete="off"></div>
        <div class="field full"><label class="check"><input type="checkbox" id="f-consent" name="consent" value="yes" required data-err="Please agree so we can reply to you."><span>I agree that ${esc(c.name)} may use these details to reply to my request, as described in the <a href="/privacy/">Privacy Policy</a>. *</span></label><span class="err" id="f-consent-err" aria-live="polite"></span></div>
      </div>
      <div class="btn-row mt-2"><button class="btn btn-primary" type="submit">Send request</button></div>
      <div class="form-status" id="form-status" role="status" tabindex="-1"></div>
    </form>
    <aside>
      <div class="card">
        <h2 style="font-size:1.6rem">Email us directly</h2>
        <p><a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p class="muted">${esc(c.address)}</p>` : ''}
        <hr class="rule" style="margin:20px 0">
        <h3 style="font-size:1.05rem">What happens next</h3>
        <ol style="padding-left:1.2em;color:var(--ink-2);margin:0">
          <li style="margin-bottom:8px">We reply by email and arrange a call.</li>
          <li style="margin-bottom:8px">We agree what data a pilot would use, how it is anonymised, and how we'll compare our flags with your own reviews.</li>
          <li>If it's a fit, we agree pilot terms in writing. Prices aren't set yet.</li>
        </ol>
      </div>
      <div class="card mt-2"><h3 style="font-size:1.05rem">Please don't send customer data</h3><p class="muted">Transaction records, agent documents and system logins don't belong in this form or a first email. We'll agree a secure, anonymised way to share data once pilot terms are in place.</p><a class="arrow-link" href="/demo/">Try the demo on sample agents</a></div>
    </aside>
  </div>
</section>
`
});
