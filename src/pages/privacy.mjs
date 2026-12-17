import { esc } from '../lib.mjs';

export const LEGAL_UPDATED = '17 December 2026';

export default (c) => {
  const who = c.legalName ? `${esc(c.legalName)} (“${esc(c.name)}”, “we”, “us”)` : `${esc(c.name)} (“we”, “us”)`;
  return {
    path: '/privacy/',
    title: 'Privacy Policy',
    crumb: 'Privacy Policy',
    description: `How ${c.name} collects, uses and protects personal data on www.${c.domain}, including the contact form and the in-browser demo.`,
    body: `
<section class="page-hero" style="padding-bottom:24px">
  <div class="container narrow">
    <span class="label">Legal</span>
    <h1>Privacy Policy</h1>
    <p class="muted">Last updated ${LEGAL_UPDATED}</p>
  </div>
</section>
<section class="section-tight" style="padding-top:0">
  <div class="container narrow prose">
    <nav class="toc" aria-label="On this page"><b>On this page</b><ol>
      <li><a href="#scope">Who we are and scope</a></li><li><a href="#collect">What we collect</a></li><li><a href="#use">How we use it</a></li><li><a href="#basis">Legal basis</a></li>
      <li><a href="#share">Who we share it with</a></li><li><a href="#cookies">Cookies, analytics and the demo</a></li><li><a href="#retention">How long we keep it</a></li><li><a href="#security">Security</a></li>
      <li><a href="#rights">Your rights</a></li><li><a href="#product">The product, when it launches</a></li><li><a href="#changes">Changes</a></li><li><a href="#contact">Contact</a></li></ol></nav>

    <h2 id="scope">1. Who we are and scope</h2>
    <p>This policy explains how ${who} handles personal data collected through this website, www.${esc(c.domain)}. ${esc(c.name)} is a company in development; it has no customers and processes no customer data yet. When it does, customers will be given a separate privacy notice and agreement for that service.</p>

    <h2 id="collect">2. What we collect</h2>
    <p><b>When you use the contact form or email us:</b> your name, work email, institution, your role, the type of institution, the topic you are interested in, roughly how many active agents it has, your message and your consent to be contacted. We only collect what you choose to send.</p>
    <p><b>Automatically, when you visit:</b> like any website, the servers that host this site receive technical information needed to deliver pages, such as your IP address, browser type, the page requested and the time. We do not use this to identify you.</p>
    <p>We do not knowingly collect data from children, and we do not ask for sensitive personal data. Please do not send customer or transaction records, agent documents, identity documents or system logins through the contact form.</p>

    <h2 id="use">3. How we use it</h2>
    <ul>
      <li>To reply to your request and arrange calls about pilots and partnerships.</li>
      <li>To keep a record of our conversations with prospective pilot customers and partners.</li>
      <li>To keep the website secure and working.</li>
    </ul>
    <p>We do not sell personal data, and we do not use it for advertising.</p>

    <h2 id="basis">4. Legal basis</h2>
    <p>We process contact-form data on the basis of your consent, given when you submit the form, and our legitimate interest in responding to business enquiries. Technical data is processed on the basis of our legitimate interest in running a secure website. You may withdraw consent at any time by emailing us.</p>

    <h2 id="share">5. Who we share it with</h2>
    <p>We share personal data only with service providers that help us run this website and handle email, such as our website hosting and email providers, and only as needed for those services. ${c.formEndpoint ? 'Contact-form submissions are processed by our form handler and delivered to our team by email.' : 'The contact form opens your own email app with your message filled in; it is sent from your email account to ours.'} We may disclose data if required by law.</p>
    <p>This website loads fonts from Google Fonts, which means your browser connects to Google's servers and shares your IP address with Google when pages load.</p>
    <p>Some of these providers may process data outside your country. Where that happens we rely on the safeguards those providers offer for international transfers.</p>

    <h2 id="cookies">6. Cookies, analytics and the demo</h2>
    <p>This website does not set cookies and does not use analytics or advertising trackers.</p>
    <p>The interactive demo at <a href="/demo/">/demo</a> saves your actions on fictional sample data, such as your limits and thresholds, the flags you confirmed or cleared and your reasons, the case files you built and whether the draft return is marked ready, in your browser's local storage so they survive a page reload. That data never leaves your device, contains no personal data, and is deleted when you press “Reset demo” or clear your browser's site data.</p>

    <h2 id="retention">7. How long we keep it</h2>
    <p>We keep enquiry emails and form submissions for as long as we are in conversation with you and for up to 24 months after our last contact, unless you ask us to delete them sooner or we need to keep them longer to meet a legal obligation.</p>

    <h2 id="security">8. Security</h2>
    <p>This website is served over HTTPS. Access to enquiries is limited to the people at ${esc(c.name)} who need it. No method of transmission or storage is completely secure, but we take reasonable steps to protect the data we hold.</p>

    <h2 id="rights">9. Your rights</h2>
    <p>Depending on where you live, data protection law, including the Nigeria Data Protection Act 2023, may give you the right to access the personal data we hold about you, correct it, delete it, object to or restrict its use, withdraw consent, and receive a copy of it. To exercise any of these rights, email <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>. We will respond within the time the law requires.</p>
    <p>If you are not satisfied with our response, you may complain to your data protection authority. In Nigeria this is the Nigeria Data Protection Commission.</p>

    <h2 id="product">10. The product, when it launches</h2>
    <p>When ${esc(c.name)} begins pilots, the service will process the names, emails and roles of the staff at each institution who use it, together with the institution's agent register, agent documents (which contain agents' personal data), terminal locations, agent transaction records (with customer identifiers masked where possible), and the flags, decisions, returns and case files built from them. Each institution's data will be private to that institution and will not be used to train AI models. We will publish a privacy notice for that service, after a review of our obligations under the Nigeria Data Protection Act 2023, before any real user data is handled. Our design commitments are described on our <a href="/security/">Security page</a>.</p>

    <h2 id="changes">11. Changes</h2>
    <p>We will update this policy as the website and product change, and show the date of the latest version at the top of this page.</p>

    <h2 id="contact">12. Contact</h2>
    <p>Questions about this policy or your data: <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>.${c.address ? ` Post: ${esc(c.legalName || c.name)}, ${esc(c.address)}.` : ''}</p>
  </div>
</section>
`
  };
};
