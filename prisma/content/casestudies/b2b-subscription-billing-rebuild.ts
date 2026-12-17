import type { CaseStudyEntry } from "../types";

export default {
  slug: "b2b-subscription-billing-rebuild",
  title: "Rebuilding Subscription Billing for a B2B Software Company",
  seoTitle: "Subscription Billing Rebuild for a B2B Software Firm",
  client: "Confidential · Software",
  industry: "Software · B2B SaaS",
  industries: ["SaaS"],
  challenge:
    "Pricing had grown into plans, add-ons, usage tiers and one-off contract terms, and invoices were assembled by hand in spreadsheets each month. Finance dreaded month-end and customers disputed bills.",
  outcome:
    "Pricing, usage, invoicing and payment collection now run from one billing service that finance can configure and audit. Month-end is a review of exceptions instead of a rebuild of every invoice.",
  metric: "Billing finance trusts",
  metricLabel: "driven by rules rather than spreadsheets",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Finance dashboard listing subscriptions, upcoming invoices, failed payments and revenue adjustments for business customers",
  description:
    "How Torq Studio rebuilt subscription billing for a B2B software company, covering plans, usage, invoicing and collections, in an illustrative composite case study.",
  date: "2026-12-02",
  services: ["SaaS development", "Custom software development", "API development", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a business-to-business software company that had grown from a handful of customers to a long list of accounts of very different sizes. Early on it sold one plan at one price. Over several years it added annual and monthly terms, seat-based pricing, usage-based charges for a heavy feature, optional add-ons, negotiated discounts for larger accounts and a few custom contracts that did not fit any pattern.</p>
<p>Billing had started as a simple integration with a payment provider. Each new pricing idea was handled by a patch in the application code or, more often, by a finance analyst working in a spreadsheet at the end of the month. By the time we were asked to help, nobody could describe the full set of billing rules without opening three different places.</p>

<h2>The challenge</h2>
<p>The company did not have a payments problem. Cards were charged successfully. It had a <em>pricing logic</em> problem hidden inside an invoicing process.</p>
<ul>
  <li><strong>Rules lived in people's heads.</strong> Discounts, minimum commitments and grandfathered prices were remembered, not recorded, so two analysts could produce different invoices for the same account.</li>
  <li><strong>Usage was reconciled manually.</strong> Metered charges were exported from the application, cleaned up in a spreadsheet and keyed into invoices, so late or duplicated events caused disputes.</li>
  <li><strong>Plan changes were fragile.</strong> Upgrades, downgrades and mid-cycle seat changes needed proration, and handling them by hand produced credits and corrections that customers noticed.</li>
  <li><strong>Collections were reactive.</strong> Failed payments were found by someone scanning a report, and there was no consistent retry or reminder sequence.</li>
  <li><strong>Finance and product were blocked on each other.</strong> Launching a new price meant an engineer change, and finance could not see what a change would do to existing customers.</li>
</ul>
<p>The leadership team wanted to experiment with pricing without dreading the consequences. That was only possible if billing became a system with explicit rules instead of a monthly project.</p>

<h2>Our approach</h2>
<p>We started by writing down what the company actually charged. Over a few workshops with finance, sales operations and support, we assembled a catalogue of every plan, add-on and special arrangement in force, and then marked which ones the company wanted to keep selling and which it wanted to retire. That exercise alone surfaced contradictions that had been costing time for years.</p>

<h3>Model billing as data, not code</h3>
<p>The core design decision was to represent products, prices, billing periods, discounts and commitments as configuration that finance could review, rather than conditions scattered through application code. A price became a record with a start date and an end date. A customer's subscription became a set of items attached to those prices. A change in pricing created a new version instead of overwriting the old one, so historic invoices could always be explained.</p>

<h3>Buy the payments rail, build the logic</h3>
<p>We did not rebuild card processing. Charging, tokenised card storage and bank debits stayed with a hosted payment provider, which keeps card data out of the client's systems and shrinks the compliance burden under PCI DSS. What we built was the layer above it: the engine that decides what to charge, when and why. We considered adopting an off-the-shelf billing product and weighed it honestly. The client's mix of usage charges and negotiated terms would have required so many workarounds that the custom layer was the lower-risk option, but we wrote down the criteria under which a packaged product would have won, and we kept the integration boundaries clean so the payment provider could be swapped later.</p>

<h3>Treat usage events as a ledger</h3>
<p>Metered usage was the area most likely to go wrong. We designed an ingestion API that accepted usage events with an idempotency key, a timestamp and an account reference, and stored them immutably. Invoicing then read from that ledger for a billing period. Duplicates were rejected at the door, late events were assigned to the correct period by their own timestamp, and any adjustment was a new, explained entry rather than an edit. The patterns are close to those we describe in our guide to <a href="/blog/api-integration-best-practices">API integration best practices</a>.</p>

<h3>Be explicit about money</h3>
<p>Money handling is where small decisions cause large problems. We stored amounts as integers in the smallest currency unit, recorded the currency on every line, fixed a single rounding rule applied at one defined point, and kept tax calculation behind its own interface so jurisdictional rules could change without touching pricing logic.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Product and price catalogue</strong> with versioned prices, effective dates, plan families, add-ons and a clear way to mark offerings as legacy.</li>
  <li><strong>Subscription engine</strong> handling trials, renewals, seat changes, upgrades and downgrades with proration, and scheduled changes at renewal.</li>
  <li><strong>Usage metering API</strong> with idempotent ingestion, period assignment and customer-visible usage summaries.</li>
  <li><strong>Invoice generation</strong> producing consistent invoices, credit notes and statements, with draft invoices that finance can inspect before they are finalised.</li>
  <li><strong>Collections workflow</strong> using the payment provider's events to retry failed charges on a defined schedule, notify customers, and escalate to a person when needed.</li>
  <li><strong>Finance console</strong> for configuring prices, approving exceptions, issuing credits, and exporting entries to the accounting system.</li>
  <li><strong>Customer billing portal</strong> where account admins download invoices, update payment details and see current plan and usage.</li>
</ul>
<p>This design reflects the principles in our <a href="/solutions/build-subscription-billing-platform">subscription billing platform</a> work, delivered as a focused <a href="/services/saas-development">SaaS development</a> engagement with the product team.</p>

<h2>How we delivered</h2>
<p>Replacing billing is risky because mistakes reach customers directly, so we designed the rollout around proving correctness before anyone was charged by the new system.</p>
<ul>
  <li><strong>Phase one: parallel run.</strong> The new engine calculated invoices in the background for every account while the old process stayed in charge. We compared the results line by line, and every difference became either a bug in the engine or a documented, intentional correction.</li>
  <li><strong>Phase two: new customers.</strong> New sign-ups were billed by the new system, which meant no migration risk and a real production workload.</li>
  <li><strong>Phase three: migration by cohort.</strong> Existing accounts moved in groups, starting with the simplest plans and finishing with the custom contracts, each with a rollback path.</li>
  <li><strong>Phase four: self-service and collections.</strong> The customer portal and the automated retry sequence went live once core invoicing was stable.</li>
</ul>
<p>We wrote the rules for proration, rounding and period boundaries as automated test cases with worked examples that finance had signed off, which turned arguments about edge cases into a shared reference. Release automation and monitoring followed our <a href="/services/devops">DevOps</a> practice, with alerts on failed invoice runs and webhook backlogs.</p>

<h2>The outcome</h2>
<p>Pricing became something the company could change deliberately. Finance can see how an invoice was produced, trace any line back to a price version or a usage event, and approve exceptions inside the system rather than around it. Plan changes prorate consistently, failed payments follow a defined sequence, and customers can retrieve their own invoices instead of emailing for them.</p>
<p>We are deliberately not quoting numbers. The change the team described was the end of the monthly scramble: the close became a review of flagged exceptions, and product could propose a pricing change knowing finance could simulate it first.</p>

<h2>What we would tell a similar company</h2>
<ul>
  <li><strong>Inventory your real pricing first.</strong> Most billing complexity is undocumented history, and writing it down is half the project.</li>
  <li><strong>Version everything.</strong> Overwriting a price destroys your ability to explain a past invoice.</li>
  <li><strong>Run in parallel before you switch.</strong> Comparing old and new outputs finds the rules nobody remembered.</li>
  <li><strong>Keep the payment rail separate.</strong> Own the logic, rent the card handling.</li>
  <li><strong>Give finance a console.</strong> If every change needs an engineer, the bottleneck has only moved.</li>
</ul>
<p>Billing sits close to API design, and our <a href="/services/api-development">API development</a> team can help if your usage events come from several systems. If month-end is a project at your company, <a href="/contact">talk to us</a> about what a rebuild would involve.</p>
`,
} satisfies CaseStudyEntry;
