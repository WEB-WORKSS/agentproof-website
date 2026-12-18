import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose]
const SERVICES = [
  ['Amazon Bedrock', 'Explains flags in plain words, classifies incident and complaint text, and drafts return summaries and letters to agents for review.'],
  ['Amazon Textract', 'Reads agent onboarding forms, identity documents, utility bills and agency agreements.'],
  ['AWS Lambda', 'Runs the rule checks, pattern checks, location comparisons and return calculations on each upload.'],
  ['Amazon API Gateway', 'Serves the compliance web app and file uploads, and later direct data feeds from core banking and terminal systems.'],
  ['Amazon DynamoDB', 'Stores agents, terminals, rules and their effective dates, flags, decisions and return drafts.'],
  ['Amazon S3', 'Stores transaction exports, agent documents and case files as received.'],
  ['Amazon Cognito', 'Sign-in for each institution and the people it invites, with each institution\'s data kept private.'],
  ['AWS KMS', 'Manages the keys that encrypt stored data.'],
  ['Amazon EventBridge Scheduler', 'Runs scheduled checks and return-deadline reminders.'],
  ['Amazon SES', 'Sends urgent-flag alerts and reminder emails.'],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alarms for the service, and a record of administrative actions.']
];
const FROM_CONCEPT = 6;

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Textract for agent documents, AWS Lambda for rule and pattern checks, Amazon Bedrock to explain flags and draft returns, and DynamoDB, S3 and API Gateway behind the compliance app. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for checking agents.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no bank system is connected, no document is read, no AI runs, and nothing is uploaded, filed or sent.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a month of agent data would be checked.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 520" role="img" aria-labelledby="arch-t arch-d" font-family="Manrope, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Compliance teams upload agent transaction exports, terminal locations and agent documents through the web app, and later core banking and terminal systems send data directly, all through Amazon API Gateway with sign-in through Amazon Cognito. AWS Lambda runs the rule and pattern checks against a dated table of CBN rules kept by Agentproof. Lambda uses Amazon Textract to read agent documents and Amazon Bedrock to explain flags and draft the return and letters. Exports, documents and case files are stored in Amazon S3, encrypted with AWS KMS, and agents, rules, flags and decisions are kept in Amazon DynamoDB. Amazon EventBridge Scheduler runs scheduled checks and Amazon SES sends alerts and reminders. CloudWatch and CloudTrail provide monitoring and audit. The return is filed by the institution, not by Agentproof.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#5d6383"/></marker></defs>
        <g fill="#fff" stroke="#c0c5dc" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="66" rx="10"/><rect x="20" y="150" width="160" height="66" rx="10"/><rect x="20" y="260" width="160" height="66" rx="10" stroke-dasharray="5 4"/><rect x="20" y="380" width="160" height="66" rx="10" fill="#e6f7f3"/>
          <rect x="220" y="190" width="170" height="66" rx="10"/>
          <rect x="425" y="20" width="170" height="66" rx="10" fill="#e6e9fb"/>
          <rect x="425" y="146" width="170" height="70" rx="10"/>
          <rect x="640" y="20" width="320" height="62" rx="10"/><rect x="640" y="104" width="320" height="62" rx="10"/><rect x="640" y="188" width="320" height="62" rx="10"/><rect x="640" y="272" width="320" height="62" rx="10"/>
          <rect x="220" y="400" width="375" height="62" rx="10"/><rect x="640" y="400" width="320" height="62" rx="10"/>
        </g>
        <g font-size="14" font-weight="700" fill="#14173a">
          <text x="100" y="70" text-anchor="middle">Compliance web app</text><text x="100" y="180" text-anchor="middle">Agent documents</text><text x="100" y="290" text-anchor="middle">Core banking feeds</text><text x="100" y="410" text-anchor="middle">Return to the CBN</text>
          <text x="305" y="220" text-anchor="middle">API Gateway</text>
          <text x="510" y="48" text-anchor="middle">Rules table</text>
          <text x="510" y="178" text-anchor="middle">AWS Lambda</text>
          <text x="800" y="48" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="132" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="216" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="300" text-anchor="middle">Amazon DynamoDB</text>
          <text x="407" y="428" text-anchor="middle">EventBridge Scheduler + Amazon SES</text>
          <text x="800" y="428" text-anchor="middle">Cognito · CloudWatch · CloudTrail</text>
        </g>
        <g font-size="12" fill="#5d6383">
          <text x="100" y="90" text-anchor="middle">exports, reviews, decisions</text>
          <text x="100" y="200" text-anchor="middle">forms, IDs, bills, agreements</text>
          <text x="100" y="310" text-anchor="middle">direct data, later</text>
          <text x="100" y="430" text-anchor="middle">filed by your team</text>
          <text x="305" y="240" text-anchor="middle">app, uploads, feeds</text>
          <text x="510" y="68" text-anchor="middle">CBN limits, dated</text>
          <text x="510" y="198" text-anchor="middle">rule and pattern checks</text>
          <text x="800" y="68" text-anchor="middle">onboarding forms, IDs, bills, agreements</text>
          <text x="800" y="152" text-anchor="middle">flag explanations, return and letter drafts</text>
          <text x="800" y="236" text-anchor="middle">exports, documents, case files</text>
          <text x="800" y="320" text-anchor="middle">agents, rules, flags, decisions, drafts</text>
          <text x="407" y="448" text-anchor="middle">scheduled checks, alerts, reminders</text>
          <text x="800" y="448" text-anchor="middle">sign-in, monitoring, audit</text>
        </g>
        <g stroke="#5d6383" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 73 C200 73 200 210 218 210"/>
          <path d="M180 183 C200 183 200 220 218 220"/>
          <path d="M180 293 C200 293 200 236 218 236" stroke-dasharray="5 4"/>
          <path d="M390 223 C408 223 405 190 423 190"/>
          <path d="M510 86 L510 144"/>
          <path d="M595 160 C618 160 618 51 638 51"/><path d="M595 170 C620 170 620 135 638 135"/><path d="M595 190 C620 190 620 219 638 219"/><path d="M595 204 C618 204 618 303 638 303"/>
          <path d="M510 398 L510 218"/>
          <path d="M20 80 C4 80 4 413 18 413" stroke-dasharray="2 4"/>
        </g>
        <g fill="#3b4cca" font-size="11" font-weight="700"><text x="20" y="500">All services: Proposed · Shaded: kept by Agentproof or outside it · Dashed: future connection · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="table-note">The first ${FROM_CONCEPT} services are the core of the plan. The rest cover sign-in, encryption, scheduling, email and monitoring.</p>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Rules are code, not AI</h3><p>Limits, distances, dates and counts are checked in Lambda against a dated rules table. Bedrock explains the result and drafts text; it never decides whether a rule was broken.</p></div>
      <div class="card reveal"><div class="ico">${icon('clock')}</div><h3>Every rule has a date</h3><p>Each rule records the circular it comes from and when it took effect, so a check can be re-run under the rules that applied at the time.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>People decide</h3><p>${esc(c.name)} flags and drafts. Your team confirms, clears, suspends and files, and every decision is recorded with who made it.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Data formats</h3><p class="muted mb-0">Every core banking system and terminal provider exports differently, and some location data may be missing or coarse. Which formats to support first is decided with pilot partners.</p></div>
      <div class="card"><h3>Pattern accuracy</h3><p class="muted mb-0">We haven't measured how often a pattern flag turns out to matter. Until we have, every pattern flag says what it saw and leaves the decision to a reviewer.</p></div>
      <div class="card"><h3>Return format</h3><p class="muted mb-0">The CBN sets the format of the monthly return. The draft will follow it once confirmed with pilot partners; for now the demo shows a summary, not the official template.</p></div>
      <div class="card"><h3>Hosting and residency</h3><p class="muted mb-0">Banks may need data kept in a particular place or on their own infrastructure. The AWS Region, and whether a private deployment is needed, are still to be decided.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for banks, microfinance banks and payment providers willing to share an anonymised month of agent data and compare our flags with what their own reviews found.')}
`
});
