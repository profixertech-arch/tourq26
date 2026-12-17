import type { CaseStudyEntry } from "../types";

export default {
  slug: "legacy-erp-data-migration",
  title: "Migrating Two Decades of Data from a Legacy ERP to a Modern Platform",
  seoTitle: "Legacy ERP Data Migration to a Modern Platform",
  client: "Confidential · Distribution and manufacturing",
  industry: "Manufacturing · Distribution group",
  industries: ["Manufacturing"],
  challenge:
    "Decades of customer, product and financial data sat in an ageing ERP with inconsistent structures, and the business needed to move to a new platform without losing history or stopping trading.",
  outcome:
    "The data moved in rehearsed stages, reconciled against the old system at every step, and the business cut over over a single weekend with a tested way back. Staff opened the new platform to find the history they expected.",
  metric: "History intact",
  metricLabel: "reconciled at every migration step",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Reconciliation screen comparing record counts and balances between a legacy ERP and a new platform, with exceptions listed",
  description:
    "How Torq Studio planned and ran a legacy ERP data migration for a distribution group, with rehearsals and reconciliation, in an illustrative, anonymised case study.",
  date: "2026-12-08",
  services: ["Data migration", "Legacy modernization", "Data engineering", "QA & test automation"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a group that manufactured some products and distributed many others to trade customers. Its operations ran on an ERP that had been installed long ago and customised repeatedly. The software vendor had reduced support, the hardware was ageing, and only a few people understood how particular modules had been altered. The business had chosen a modern platform to replace it. Our role was the migration: getting the right data, in the right shape, into the new system safely.</p>
<p>The new platform's implementation was handled by a separate team. We worked alongside them on the data, which is often the least visible and most consequential part of an ERP change.</p>

<h2>The challenge</h2>
<p>Twenty years of use leaves residue. Customer records were duplicated under slightly different names. Products had been renumbered twice, with old and new codes both appearing in open orders. Free-text fields held information that should have been structured, such as delivery instructions or credit notes. Some tables had been bent to purposes their designers never intended, such as using a spare field to flag a special price agreement.</p>
<p>The risks were plain:</p>
<ul>
  <li><strong>Loss of history</strong> that customer service, finance and auditors relied on, such as past orders, price agreements and ledger entries.</li>
  <li><strong>Dirty data carried forward</strong>, turning the new platform into an expensive copy of the old problems.</li>
  <li><strong>Downtime</strong> in a business that took orders every day and could not pause for a long migration window.</li>
  <li><strong>Hidden logic.</strong> Behaviour encoded in old customisations that nobody had documented, which would silently vanish at cut-over.</li>
</ul>
<p>The business also had a hard deadline, because support for the old system was ending. That meant the plan needed to be careful and finite, not open-ended.</p>

<h2>Our approach</h2>
<p>We treated the migration as an engineering project with its own design, tests and rehearsals, not as a one-off export. We drew on the practices we describe in our <a href="/services/data-migration">data migration</a> work and our <a href="/services/legacy-modernization">legacy modernization</a> practice.</p>

<h3>Profile before promising</h3>
<p>Before choosing a strategy, we profiled the source data: which tables held what, how complete fields were, how many records were duplicated, and where values broke the system's own rules. This produced a picture of the real condition of the data, and it moved several decisions from opinion to evidence. It also let us tell the business honestly which clean-up needed their judgement.</p>

<h3>Decide what moves, and how much</h3>
<p>Not everything needed to migrate in full. We worked with the business to sort data into three groups: master data that must move completely, such as customers, suppliers and products; open transactions that must move exactly, such as open orders and unpaid invoices; and history that could move in a summarised or archived form. Ledger history moved in full for audit reasons, while some old operational detail went to a searchable archive instead of the live system. Each group had a different standard of care, which kept the project focused.</p>

<h3>Cleanse with the business, not around it</h3>
<p>Duplicate customers and renumbered products cannot be fixed by a script alone. We built matching rules that proposed merges and presented uncertain cases to people who knew the customers. Decisions were recorded, so the same question was never asked twice, and the rules improved with each pass.</p>

<h3>Reconcile everything</h3>
<p>Our central rule was that every migration step produced a reconciliation: record counts, control totals, and balances compared between old and new. If the numbers did not agree, the step was not finished. This approach, familiar from our <a href="/services/data-engineering">data engineering</a> work, made progress measurable without anyone having to trust our word.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Extraction and profiling tooling</strong> that read the legacy database without disturbing it and produced data quality reports.</li>
  <li><strong>Transformation pipelines</strong> mapping old structures to the new platform's model, with every rule documented and version-controlled.</li>
  <li><strong>Matching and cleansing workflows</strong> with a review screen for business users to confirm merges and corrections.</li>
  <li><strong>Reconciliation reports</strong> comparing counts, totals and spot-checked records between systems after each run.</li>
  <li><strong>A cut-over runbook</strong> listing every step, owner, check and rollback decision point in order.</li>
  <li><strong>A read-only archive</strong> for older history, so the new platform stayed lean without losing access to past records.</li>
</ul>
<p>This was part of a wider move toward the kind of platform described in our guidance on <a href="/solutions/build-erp">building ERP systems</a>, and it has parallels with the plant-level work in our <a href="/case-studies/manufacturer-shop-floor-erp-rollout">shop floor ERP rollout case study</a>.</p>

<h2>How we delivered</h2>
<p>We ran the migration as a series of rehearsals, each more realistic than the last.</p>
<ul>
  <li><strong>Rehearsal one: structure.</strong> A first full run exposed mapping errors and data that violated assumptions. Nobody expected it to pass, and it did not.</li>
  <li><strong>Rehearsal two: cleansing.</strong> With matching rules in place, business users reviewed uncertain records and the results improved sharply in quality, if not in speed.</li>
  <li><strong>Rehearsal three: timed dress rehearsal.</strong> We ran the complete sequence against a copy of production, with the actual runbook and the actual people, to learn how long cut-over would take and where it could fail.</li>
  <li><strong>Cut-over weekend.</strong> We froze changes in the old system, ran the final migration, performed the agreed reconciliations and a set of business checks, and only then declared the new platform live.</li>
</ul>
<p>Because the legacy system stayed untouched and readable, a rollback path existed until the business was comfortable. We kept the old system available read-only for a defined period afterwards, for questions that only history could answer. Automated checks from our <a href="/services/qa-test-automation">QA and test automation</a> practice verified key business outcomes, such as that an open order produced the same total and tax treatment in both systems.</p>

<h2>The outcome</h2>
<p>The business cut over to the new platform over a weekend and opened on Monday with its customers, products, open orders and financial history in place. Where the legacy system's quirks had been carried in free-text fields, they were turned into structured data that the new platform could use. Finance could reconcile balances to the old system, and auditors could see how every figure had moved.</p>
<p>We are not quoting numbers because this is an illustrative account. The measure the business cared about was simpler: on the first morning, customer service found the answers they were used to finding.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Profile the data first.</strong> You cannot plan a migration around data you have not looked at.</li>
  <li><strong>Decide what not to migrate.</strong> An archive is a legitimate home for old detail.</li>
  <li><strong>Rehearse the whole thing.</strong> Run the full sequence, with the real runbook, more than once.</li>
  <li><strong>Reconcile at every step.</strong> Control totals turn a nervous conversation into a checklist.</li>
  <li><strong>Keep a way back.</strong> A tested rollback makes the final decision calmer.</li>
</ul>
<p>The manufacturing context, with its mix of production and trading data, is covered on our <a href="/industries/manufacturing">manufacturing industry page</a>. If a platform change is coming and the data worries you, <a href="/contact">get in touch</a> and we can look at your source systems together.</p>
`,
} satisfies CaseStudyEntry;
