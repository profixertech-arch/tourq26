import type { CaseStudyEntry } from "../types";

export default {
  slug: "saas-cloud-cost-reliability-review",
  title: "A Cloud Cost and Reliability Review for a Growing SaaS Company",
  seoTitle: "Cloud Cost and Reliability Review for a SaaS Company",
  client: "Confidential · Software as a service",
  industry: "Technology · B2B SaaS",
  industries: ["Professional Services"],
  challenge:
    "Cloud bills grew faster than the customer base and outages were handled ad hoc, yet nobody could say which services drove cost or which failures mattered most.",
  outcome:
    "The engineering team received a prioritised set of findings covering waste, resilience gaps and missing visibility, with a sequenced plan to address them. Leadership gained a shared view of cost and risk to decide what to fix first.",
  metric: "A prioritised plan",
  metricLabel: "linking cloud spend to reliability risk",
  icon: "/images/icons/team.svg",
  coverAlt:
    "Architecture diagram of a SaaS platform annotated with cost drivers and reliability risks next to a ranked list of recommendations",
  description:
    "How Torq Studio reviewed cloud cost and reliability for a growing SaaS company and produced a prioritised plan, in an illustrative, anonymised case study.",
  date: "2026-12-09",
  services: ["Cloud consulting", "DevOps", "Technology consulting"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client. Because this was a review engagement, the findings below are described qualitatively and no measured results are claimed.</em></p>

<h2>The client and context</h2>
<p>The client was a business-to-business software company whose product ran on a public cloud. It had grown from a small team and a single application into a platform with several services, background workers, a shared database cluster and a set of third-party integrations. Customers used it during working hours, which meant daytime reliability mattered a great deal, and a handful of larger customers had contractual expectations about availability.</p>
<p>The engineering team was capable and busy. Infrastructure had been added as features required it, by whoever was closest to the problem at the time. That is a normal history for a company at this stage, and it produces a typical pattern: a platform that works, costs more than anyone can easily explain, and fails in ways that are fixed rather than prevented.</p>

<h2>The challenge</h2>
<p>Leadership had two linked concerns. The cloud bill rose with every month, and it rose faster than usage. And a few incidents had affected customers, with response relying on the knowledge of two or three people.</p>
<p>The team described what they could and could not see:</p>
<ul>
  <li><strong>Cost without attribution.</strong> The bill arrived as a single large figure, and resources were not consistently labelled, so nobody could say which product or team a cost belonged to.</li>
  <li><strong>Over-provisioning by default.</strong> Capacity had been sized for peak or for fear, and rarely revisited afterwards.</li>
  <li><strong>Unclear resilience.</strong> The team believed that failover worked, but had never proved it, and backup restoration had not been tested recently.</li>
  <li><strong>Thin observability.</strong> Logs and metrics existed, but alerts were noisy, so engineers had learned to ignore some of them.</li>
  <li><strong>Manual operations.</strong> Parts of the infrastructure had been created by hand, so environments differed in ways no one had written down.</li>
</ul>
<p>They asked us for an independent review: an honest view of where the money was going, where the platform was fragile, and what to do first. They did not want a rebuild, and they did not want a report that sat on a shelf.</p>

<h2>Our approach</h2>
<p>We structured the review around two questions that are often treated separately but belong together: what are we paying for, and what happens when it breaks? Cost and reliability trade against each other, and decisions on one affect the other. Our <a href="/services/cloud-consulting">cloud consulting</a> and <a href="/services/devops">DevOps</a> practices both fed the work.</p>

<h3>Read-only access and a short list of interviews</h3>
<p>We worked with read-only access to the cloud account, the deployment configuration and the monitoring tools, and we interviewed engineers across the stack. Read-only access kept the review safe and fast. The interviews mattered at least as much as the tooling, because they revealed what the team feared, what had broken before, and which parts nobody wanted to touch.</p>

<h3>Map the platform, then follow the money</h3>
<p>We first drew the architecture as it actually ran, which differed from the version in the team's documentation. Then we tied spend to components. Where labelling was missing, we inferred ownership from naming, networking and usage patterns, and we marked inferred attributions as such. Even approximate attribution changed the conversation, because it showed which services deserved scrutiny.</p>

<h3>Examine reliability through failure scenarios</h3>
<p>Instead of a generic checklist, we walked through plausible failures: a database node lost, a zone unavailable, a deployment gone wrong, a third-party service slow, a runaway background job. For each, we asked what the customer would see, how the team would find out, and how they would recover. This gave concrete, discussable findings rather than abstract scores.</p>

<h3>Recommend in an order the team can act on</h3>
<p>Every finding carried a rough effort, the benefit if fixed, and the risk of changing it. We ranked them so that cheap, safe improvements came first and larger changes were sequenced behind them.</p>

<h2>What we found</h2>
<p>We describe our findings by theme, in general terms, because the specifics belong to the client.</p>
<ul>
  <li><strong>Idle and oversized resources.</strong> Several environments and instances ran continuously with little use, including old staging setups and compute sized well beyond current needs. Storage had accumulated without lifecycle rules.</li>
  <li><strong>Cost visibility gaps.</strong> Inconsistent labelling prevented attribution, so no team felt responsible for its share of the bill.</li>
  <li><strong>Single points of failure.</strong> Some components had no redundancy, and a few dependencies were shared by services with very different importance.</li>
  <li><strong>Untested recovery.</strong> Backups were taken, but restoration had not been rehearsed, and recovery steps lived in individuals' heads.</li>
  <li><strong>Alert fatigue.</strong> Many alerts were noise and some important symptoms had none, so the on-call experience was stressful and unreliable.</li>
  <li><strong>Configuration drift.</strong> Hand-built resources made environments differ, which made problems hard to reproduce.</li>
</ul>

<h2>What we recommended</h2>
<p>The plan had four horizons, so the team could start immediately without waiting for a large programme.</p>
<ul>
  <li><strong>First, make cost visible.</strong> Adopt a consistent labelling scheme, group spend by service and team, and share it regularly. This is cheap and changes behaviour quickly.</li>
  <li><strong>Second, remove clear waste.</strong> Retire idle environments, resize obvious over-provisioning in lower-risk areas, and add lifecycle rules for storage. Make each change reversible.</li>
  <li><strong>Third, close the worst reliability gaps.</strong> Add redundancy where a single failure would stop customers, rehearse a backup restore, and write short recovery runbooks for the most likely incidents.</li>
  <li><strong>Fourth, improve the foundations.</strong> Define infrastructure as code, standardise environments, and rebuild alerts around customer-visible symptoms so that a page means something.</li>
</ul>
<p>We were explicit about trade-offs. More redundancy costs money, and some cost savings reduce headroom, so we recommended deciding service by service which tier of reliability each deserved. Customer-facing paths with contractual commitments warranted more investment than internal tooling.</p>

<h2>How we delivered the engagement</h2>
<p>The review ran as a short, focused engagement with a clear end.</p>
<ul>
  <li><strong>Week one: discovery.</strong> Access, interviews and architecture mapping.</li>
  <li><strong>Middle weeks: analysis.</strong> Cost attribution, failure scenario walkthroughs and checks on configuration and monitoring.</li>
  <li><strong>Final stage: playback.</strong> We presented findings to engineers first, to catch errors and misreadings, and then to leadership with a ranked plan.</li>
</ul>
<p>Presenting to engineers before leadership was a deliberate choice. It meant the people who would carry out the work had shaped the recommendations, and it let us correct places where we had misunderstood the system.</p>

<h2>The outcome</h2>
<p>The company ended the review with a shared, evidence-based picture: where the platform was spending money, where it was brittle, and a sequence of actions the team had helped shape. Leadership could discuss cost and reliability together, and engineers had a defensible reason to schedule resilience work alongside features.</p>
<p>Because this was a review, the outcome is a plan and a clearer understanding, not a measured saving. Whether and how fast the team realises benefits depends on what they choose to act on.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Label everything.</strong> Attribution is the cheapest and most underrated cost control.</li>
  <li><strong>Test your recovery.</strong> A backup you have never restored is a hope, not a control.</li>
  <li><strong>Tier your services.</strong> Spend reliability where customers feel it.</li>
  <li><strong>Alert on symptoms.</strong> Fewer, meaningful alerts beat many noisy ones.</li>
  <li><strong>Include the engineers.</strong> A review that engineers recognise as accurate gets acted on.</li>
</ul>
<p>If your cloud bill or your incident history is outpacing your understanding, <a href="/contact">get in touch</a> and we can discuss a scoped review.</p>
`,
} satisfies CaseStudyEntry;
