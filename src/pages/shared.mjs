// Published figures and rules used on the site. Each was checked against the linked page
// on 17 Dec 2026. They describe Nigeria's POS agent market and the CBN's rules as reported,
// not Agentproof's results.

export const URLS = {
  businesspost: 'https://businesspost.ng/banking/cbn-limits-pos-agents-daily-transactions-to-n1-2m-customers-to-n100000/',
  nairametrics: 'https://nairametrics.com/2025/10/06/cbn-directs-banks-to-submit-monthly-reports-on-pos-agents-activities',
  lawpavilion: 'https://blog.lawpavilion.com/?p=9223',
  allafrica: 'https://allafrica.com/stories/202608280177.html'
};

export const STATS = [
  { figure: '₦1.2m / ₦100,000', text: 'daily transaction limits per POS agent and per customer, in the CBN circular of October 2025 as reported by Business Post. Nairametrics reported that the limits were first introduced in December 2024.', source: 'Business Post, Oct 2025', url: URLS.businesspost },
  { figure: '10th', text: 'of each month: the deadline the CBN set for all financial institutions to send detailed monthly reports on their POS agents\' activities for the month before.', source: 'Nairametrics, Oct 2025', url: URLS.nairametrics },
  { figure: '1 April 2026', text: 'the date the circular\'s agent exclusivity and location rules took effect: one principal per agent, and devices geo-fenced or tagged to the agent\'s registered location.', source: 'Business Post, Oct 2025', url: URLS.businesspost },
  { figure: '₦59.33tn', text: 'of POS transactions in Nigeria in the first quarter of 2026, down 16.42% by value from ₦70.98tn a year earlier, according to CBN data reported by Vanguard.', source: 'AllAfrica (Vanguard), Aug 2026', url: URLS.allafrica }
];

export const SUSPEND = {
  text: 'A December 2025 commentary by LawPavilion describes the circular as requiring principals to suspend an agent immediately once they know of a fraud investigation, and argues that the daily limits call for real-time monitoring.',
  source: 'LawPavilion, Dec 2025', url: URLS.lawpavilion
};

export const RULES_NOTE = 'Limits and deadlines are as reported in October 2025. The CBN may revise them; Agentproof will keep a dated table of the rules it checks, and you should confirm current rules with the CBN circulars themselves.';

export const SOURCE_NOTE = 'These figures describe Nigeria\'s POS agent market and the CBN\'s rules as reported between 2025 and 2026. They are not results achieved by Agentproof, which has no customers yet.';
