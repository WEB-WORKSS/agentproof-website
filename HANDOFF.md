# Agentproof website: handoff

This site was built from the business concept titled *Agentproof* (dated 14 Dec 2026) and uses that name, as you asked. The items below each need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing

Change these in `src/config.json`, then run `node build.mjs`.

| Item | Current value | Why it matters |
|---|---|---|
| **Founders** | David Adeniyi, Founder & CEO | You named the founder; the title "Founder & CEO" is my default, so correct it if needed. Add anyone else who should be listed. The name appears on the home page, About (`#team`), the footer and the structured data. A LinkedIn URL, photo and short bio are optional; add them in `src/config.json`. |
| **Name** | Agentproof | The concept itself warns that the name Agentproof is already used by AI-agent security products, and it suggested *Tilltrace* instead. You chose to keep Agentproof. Do a trademark and company-name check (CAC search, and a search for the name in software) before you register the company or apply to AWS Activate. |
| **Domain** | `agentproof.site` | A registrar check on 18 Dec 2026 showed `agentproof.site`, `getagentproof.site` and `useagentproof.site` all **available** at US$1.98 for the first year. `agentproof.site` is a working value and has **not been bought**. Buy it, or give me the domain you will use. It should match the email on your AWS application. |
| **Business email** | `hello@agentproof.site` | A working value only. It must be a real mailbox on that domain. |
| **Company LinkedIn** | none | None was verified, so none is linked. Add the URL once the page exists. |
| **Legal entity and country** | none | These are shown once provided. Until a country is set, the Terms have no governing-law clause. |

## 2. Decisions and checks

- **The rules may have changed (most important).** The limits and dates on the site come from reporting on the CBN's October 2025 circular: ₦1.2m a day per agent, ₦100,000 a day per customer, monthly reports by the 10th, and exclusivity and location rules from 1 April 2026. A June 2026 TechCabal headline suggested the CBN later gave POS agents "more room", but the article could not be opened to check what changed. **Confirm the current rules against the CBN's own circulars** before publishing. Every place the limits appear says they are "as reported in October 2025" and may have changed; the numbers live in `src/pages/shared.mjs` (text) and `DEFAULTS` in `src/assets/js/model.js` (demo).
- **Not legal advice.** The site says Agentproof checks rules an institution chooses to apply, that pattern flags are not findings of wrongdoing, and that the institution decides, suspends and files. The Terms have a section "Flags support your decisions; they are not legal advice". Have a lawyer review this, along with the Privacy Policy and the rest of the Terms.
- **Return format.** The demo shows a summary, not the CBN's official template, and says so. Confirm the real format with pilot partners.
- **Bank requirements.** Banks may need outsourcing approvals, data residency or a private deployment. These are listed as open questions, not promises.
- **Prices.** The site says **prices are not set**. Four plans are shown:
  - agent network, monthly per institution scaled to active agents (`?plan=network`), the featured plan
  - onboarding and data mapping (`?plan=onboarding`)
  - large networks with direct feeds or private hosting, marked *Roadmap* (`?plan=enterprise`)
  - pilot partners (`?plan=pilot`)
- **AWS status.** The concept's services are all marked *Proposed*:
  - Bedrock
  - Textract
  - Lambda
  - API Gateway
  - DynamoDB
  - S3

  I added five more, also *Proposed*:
  - Cognito (sign-in for each institution's staff)
  - KMS (encryption keys)
  - EventBridge Scheduler (scheduled checks and deadline reminders)
  - SES (urgent-flag alerts and reminders)
  - CloudWatch + CloudTrail (monitoring and audit)

  Make your Activate application match this list, or tell me what to change. The data Region is listed as an open question.
- **Commitments not in the concept.** These are labelled on `/security` as design commitments. Confirm you are happy to stand behind them:
  - transactions, agent files, flags and decisions are private to each institution and never shared with other principals
  - every flag lists its evidence and the rule it relies on, with the rule's date
  - pattern flags are kept separate from rule breaches; missing data is never filled in
  - the institution confirms, clears, suspends and files; every decision is recorded with who and why
  - customer identifiers can be masked before upload
  - data is not used to train AI models
- **Roadmap items.** Direct data feeds, complaint classification and large-network terms are marked *Roadmap*.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm that both certificates are issued.

## 3. Content choices made for accuracy

**Rules and figures used.** Each was checked against the linked page on 17 Dec 2026, and the site says they describe the market and the rules as reported, not Agentproof:

- Agent limit **₦1.2m** a day and customer limit **₦100,000** a day; exclusivity and location rules effective **1 April 2026** (Business Post, Oct 2025).
- Monthly reports on POS agents due by the **10th** of the following month; limits first introduced in December 2024 (Nairametrics, Oct 2025).
- Principals to suspend an agent immediately on knowledge of a fraud investigation, as described by a law-firm commentary, not the circular itself (LawPavilion, Dec 2025).
- **₦59.33tn** of POS transactions in Q1 2026, down 16.42% from ₦70.98tn a year earlier, from CBN data reported by Vanguard (AllAfrica, Aug 2026).

**Not used:**

- TechCabal articles (terminal counts, and the June 2026 rule change) and an IntelliNews article, which refused access, so none could be checked.
- Competitor names. The comparison table compares ways of working instead: spreadsheets and in-house tools, and full agent-banking platforms.

**The demo** says on screen that everything in it is fictional:

- a fictional microfinance bank (Larkstone Microfinance Bank) with nine agents in Ikorodu, Onitsha, Kano, Ibadan, Enugu, Kaduna, Abeokuta, Port Harcourt and Abuja, the towns used only for setting
- generated daily transactions and terminal locations for November 2026, with one of each case: a clean agent, agent-limit breaches, a just-under-the-limit pattern, location drift, a second provider's terminal, customer-limit breaches, a fraud report requiring suspension, an incomplete agent file and a volume jump
- limits and thresholds that can be changed; no bank system connected, no document read and no AI; explanations and letters come from fixed templates
- nothing filed or sent to anyone

## 4. Consistency across pages

Every page and all the metadata read from `config.json`. These facts are the same everywhere:

- Agentproof · www.agentproof.site · hello@agentproof.site
- founded 2026 · product in development · no customers · first market Nigeria
- AWS services proposed only · prices not set · the institution decides and files

The build fails if it finds a broken internal link, a missing anchor, more than one `<h1>` on a page, or placeholder text.
