# Agentproof website

A static multi-page site, plus an in-browser demo that checks nine fictional POS agents in Nigeria against the CBN's agent rules and drafts the monthly return. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4334 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published rules and figures, with their sources, are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The sample data and checks: a fictional microfinance bank (Larkstone Microfinance Bank) with nine agents (A01 to A09), one month (November 2026) of generated daily transactions and terminal locations, the rule checks (agent limit, customer limit, location, one principal, suspension after a fraud report), the pattern checks (just under the limit, volume jump), the agent file check, the monthly return draft, case files and the letter template. It is shared by the build (for the page visuals) and the demo. No bank system is connected, no document is read and no AI runs. |
| `src/assets/js/demo.js` | The `/demo` app, with four views:<ul><li>agents (`#/agents`): all nine agents with status, plus settings (agent daily limit, customer daily limit, "just under" band, location radius)</li><li>one agent (`#/agent/A01` to `#/agent/A09`): daily chart against the limit, terminal location, agent file, and flags to confirm or clear with a reason</li><li>monthly return (`#/return`): the draft built from confirmed flags; it can be marked ready only when every flag has a decision, and nothing is filed</li><li>case files (`#/cases`): the evidence and a drafted letter to the agent for each confirmed flag; mark as issued (nothing is sent), close or delete</li></ul>State is kept in `localStorage` under `agentproof-demo-v1`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#rule-checker`, `#anomaly-flags`, `#return-drafting`, `#agent-files`, `#case-files` |
| `/how-it-works/` | |
| `/solutions/` | `#banks`, `#microfinance`, `#payment-providers`, `#compliance-audit` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/agents`, `#/agent/A01`…`#/agent/A09`, `#/return`, `#/cases` |
| `/contact/` | `?plan=network`, `onboarding`, `enterprise`, `pilot` or `other` |
| `/privacy/` | |
| `/terms/` | |
| `404.html` | |

## Rebuilding the share image

Open `tools/og.html` in a headless browser at 1200×630 and save a screenshot to `src/assets/img/og-image.png`. With Microsoft Edge on Windows:

```
msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=4000 --screenshot=<full path>\src\assets\img\og-image.png file:///<full path>/tools/og.html
```

The figures on the card are those of the sample bank at the demo's default settings. If you change the sample data or limits in `model.js`, update the card too.

## Deploying

### Vercel

1. Import the repo. `vercel.json` already sets the build command (`node build.mjs`) and the output directory (`dist`), so there is nothing else to configure.
2. Under Project → Settings → Domains, add **both** `www.<domain>` and `<domain>`.
3. Wait until both show a valid certificate.

If your DNS is on Cloudflare, keep these records set to **DNS only** (grey cloud).

### AWS Amplify Hosting

- Build command: `node build.mjs`
- Output directory: `dist`
- Add a 404 rewrite: source `/<*>`, target `/404.html`, type 404.
