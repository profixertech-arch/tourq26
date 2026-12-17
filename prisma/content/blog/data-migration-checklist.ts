import type { BlogEntry } from "../types";

export default {
  slug: "data-migration-checklist",
  title: "Data Migration: A Checklist for Moving Between Systems Without Losing Data",
  seoTitle: "Data Migration Checklist: Move Systems Without Loss",
  description:
    "A practical data migration checklist covering discovery, mapping, cleansing, trial runs, cut-over and rollback so you can move between systems without losing data.",
  excerpt:
    "Data migration succeeds when you treat it as a project, not a script: inventory the data, map and clean it, rehearse repeatedly, reconcile the results and keep a rollback ready for cut-over day.",
  date: "2026-12-09",
  focusKeyword: "data migration checklist",
  tags: ["Data Migration", "Legacy Systems", "Data Quality", "Project Management", "Cutover"],
  takeaways: [
    "Data migration fails most often from unknowns, not from code: unmapped fields, dirty records, hidden dependencies and no definition of what correct looks like.",
    "Work in stages: inventory and profile the data, define the mapping and rules, cleanse, build repeatable scripted migrations, rehearse on production-sized copies and reconcile after every run.",
    "Decide the cut-over strategy deliberately, whether big bang, phased or parallel run, and always prepare a tested rollback plan and a freeze window.",
    "Agree acceptance criteria with the business in advance, with counts, totals, sampled records and sign-off, and keep the old system available until you are certain.",
  ],
  body: `
<p>Moving data from one system to another sounds mechanical: export, transform, import. In practice, it is one of the riskiest parts of any replacement or modernisation project, because the data embodies years of decisions, workarounds and mistakes that nobody documented. The old system may enforce rules the new one does not. Fields may mean different things in different years. Records that look identical may be duplicates, and records that look like duplicates may be legitimate. When a migration goes wrong, the damage is rarely visible on day one; it surfaces when an invoice has the wrong customer, a report no longer reconciles or a regulator asks for a record that is gone.</p>
<p>This checklist walks through the full lifecycle, from the first inventory to the decommissioning of the old system. Use it as a project plan skeleton. It applies whether you are replacing a legacy application, consolidating systems after an acquisition, moving to a new platform or changing database technology. Our <a href="/services/data-migration">data migration</a> service follows the same sequence.</p>

<h2>Phase 1: Scope and plan</h2>
<h3>Define the objective and the boundaries</h3>
<p>State in plain language what is moving, to where, by when and why. Decide what is out of scope: archival data that can stay in cold storage, obsolete tables, test records. Every data set you do not migrate is risk and effort you remove, so challenge the assumption that everything must come across. Often the best migration reduces the data first.</p>

<h3>Assemble the right people</h3>
<p>You need a business owner who can decide what correct means, someone who knows how the old system is really used, engineers who understand both platforms, and a person responsible for sign-off. Data migration is not an IT-only task; many of the hardest questions are business questions, such as which of two conflicting records wins.</p>

<h3>Check the constraints early</h3>
<ul>
<li><strong>Downtime tolerance:</strong> can the business stop for hours, a weekend or not at all?</li>
<li><strong>Regulation and retention:</strong> what records must be kept, for how long and in what form? Personal data obligations such as GDPR may affect what you can move, where and how.</li>
<li><strong>Security:</strong> who may see the data during migration, where copies live and how they will be destroyed.</li>
<li><strong>Dependencies:</strong> integrations, reports, scheduled jobs and people who rely on the old system's data.</li>
</ul>

<h3>Choose the approach</h3>
<p>Three broad strategies exist, each with trade-offs. We cover the cut-over decision in more detail below, but decide the direction now because it shapes the tooling.</p>

<h2>Phase 2: Discover and profile the data</h2>
<h3>Build a complete inventory</h3>
<p>List every source: databases, files, spreadsheets, attachments, email archives, third-party tools and the data hiding in people's heads or personal folders. For each, record the owner, the volume, the format, the update frequency and how it is used. Unknown sources are the most common reason migrations miss something.</p>

<h3>Profile quality before you plan around it</h3>
<p>Run profiling queries on the real data, not on documentation. Look for:</p>
<ul>
<li>Null or empty values in fields the new system requires.</li>
<li>Duplicate records and near-duplicates, such as the same customer typed three ways.</li>
<li>Orphaned references, for example orders pointing to deleted customers.</li>
<li>Inconsistent formats in dates, phone numbers, currencies, units and addresses.</li>
<li>Free-text fields used for structured information, which are usually the worst offenders.</li>
<li>Out-of-range values, impossible dates and test data mixed with real data.</li>
<li>Character encoding problems that corrupt names and addresses.</li>
</ul>
<p>The profile turns vague worry into a concrete list of problems with counts, which can then be prioritised and assigned.</p>

<h3>Capture the hidden business rules</h3>
<p>The old system may apply logic that is not in any specification: a status that changes after a date, a calculated field, a code that means something special in one region. Interview long-serving users, read the code and stored procedures, and compare reports. Unrecorded behaviour is one of the key findings of modernisation work, as discussed in our <a href="/blog/legacy-system-modernization-strategy">legacy system modernisation strategy</a>.</p>

<h2>Phase 3: Design the target and the mapping</h2>
<h3>Model the target first</h3>
<p>Understand the destination's data model, constraints and required fields. Resist the temptation to copy the old structure; migration is the moment to fix poor design, but only deliberately and with the new system's needs as the guide. If the target is still being designed, our guide to <a href="/blog/database-choices-for-startups">database choices</a> may help.</p>

<h3>Write the mapping specification</h3>
<p>For every target field, document where the value comes from, what transformation applies, what the default is when the source is empty, and what happens when it is invalid. Include code and status translations in lookup tables. The mapping document is the contract between the business and the engineers; it should be reviewed and signed off by the people who know what the data means.</p>

<h3>Decide how to handle history, identifiers and relationships</h3>
<ul>
<li><strong>Keys:</strong> preserve the old identifiers in a reference field, even if the new system generates its own, so people and integrations can trace records back.</li>
<li><strong>Relationships:</strong> migrate in dependency order, so parents exist before children.</li>
<li><strong>History:</strong> decide whether full history, a summary or only current state comes across, and where older data will remain accessible.</li>
<li><strong>Attachments and files:</strong> migrate them with the records they belong to and verify they open.</li>
<li><strong>Users and permissions:</strong> map roles carefully; access errors are both a usability and a security problem.</li>
<li><strong>Audit trails:</strong> if the old system holds audit history that the business must retain, plan how it will be preserved.</li>
</ul>

<h2>Phase 4: Cleanse</h2>
<p>Poor data moved into a new system is poor data in a more expensive place. Plan cleansing as a distinct workstream.</p>
<ul>
<li><strong>Fix at the source where possible,</strong> so the corrections survive repeated migration runs and the old system improves in the meantime.</li>
<li><strong>Automate rules that are unambiguous,</strong> such as standardising date formats and trimming whitespace.</li>
<li><strong>Route judgement calls to humans,</strong> such as which duplicate to keep, using clear review lists with examples rather than a raw database export.</li>
<li><strong>Keep a log of every change,</strong> so any decision can be explained and, if necessary, reversed.</li>
<li><strong>Archive instead of cleaning</strong> records that are old and unused. It saves time and reduces the surface of the migration.</li>
</ul>
<p>Set a quality threshold up front: which defects block go-live, which are fixed after and which are accepted. Without a threshold, cleansing never ends.</p>

<h2>Phase 5: Build repeatable migrations</h2>
<h3>Script everything</h3>
<p>A migration that depends on manual steps is a migration that cannot be rehearsed reliably. Build it as code or as a pipeline that can run from start to finish, with version control, parameters and logging. Making it re-runnable means you can improve it after each trial and run it again from a clean state.</p>

<h3>Design for idempotence and traceability</h3>
<p>If a run fails halfway, you should be able to restart without creating duplicates. Record for each migrated record the source identifier, the run it came from and the result. Log rejected records with reasons rather than discarding them silently; the rejection list is a work queue for the cleansing team.</p>

<h3>Handle volume and performance</h3>
<p>Estimate runtime from realistic data size, not from small tests. Plan batching, indexing, disabling and rebuilding constraints carefully and resource limits on both systems. If the migration must fit within a short window, measure the real throughput early. Pipeline design is a core part of our <a href="/services/data-engineering">data engineering</a> work.</p>

<h3>Protect the data in transit and at rest</h3>
<p>Use encrypted connections, limit access to the staging area, avoid copying production data to laptops and delete temporary extracts after the project. Where test environments receive production-derived data, anonymise it. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> covers the controls to apply.</p>

<h2>Phase 6: Test, rehearse and reconcile</h2>
<p>Rehearsal is where migrations are won. Plan several complete trial runs on a copy of production data at production size.</p>

<h3>Reconciliation checks to run after every trial</h3>
<table>
<thead>
<tr><th>Check</th><th>What it proves</th><th>How</th></tr>
</thead>
<tbody>
<tr><td>Record counts</td><td>Nothing is missing or duplicated</td><td>Compare source and target counts per entity, accounting for agreed exclusions</td></tr>
<tr><td>Financial and quantity totals</td><td>Values survived intact</td><td>Compare sums such as balances, stock levels and order values</td></tr>
<tr><td>Referential integrity</td><td>Relationships are intact</td><td>Query for orphans and broken references in the target</td></tr>
<tr><td>Field-level sampling</td><td>Mappings and transformations are correct</td><td>Compare records chosen at random and by risk, one by one</td></tr>
<tr><td>Rejection review</td><td>Failures are understood</td><td>Analyse every rejected record and its reason</td></tr>
<tr><td>Business scenario tests</td><td>The new system behaves correctly with the migrated data</td><td>Run key reports, invoices and workflows and compare results with the old system</td></tr>
<tr><td>Performance</td><td>Production volume works at acceptable speed</td><td>Time the migration and test the application on full-size data</td></tr>
</tbody>
</table>
<p>Include edge cases deliberately: the oldest records, the largest customer, special characters, records with missing optional fields and anything the business calls "unusual". Test the rest of the system too; a good approach to deciding what to automate is covered in <a href="/blog/software-testing-strategy">software testing strategy</a>. Involve business users in user acceptance testing with real scenarios from their daily work, since they notice problems that engineers cannot.</p>

<h3>Define acceptance criteria before the final run</h3>
<p>Agree in writing what passes: zero unexplained count differences, financial totals matching exactly, no open critical defects, sign-off from the business owner. A decision made calmly in advance is much safer than one made at three in the morning on cut-over night.</p>

<h2>Phase 7: Plan the cut-over</h2>
<h3>Pick the strategy</h3>
<ul>
<li><strong>Big bang:</strong> migrate everything in a single window and switch over. Simpler to reason about, but high stakes and demands excellent rehearsal and a strong rollback plan.</li>
<li><strong>Phased:</strong> migrate by region, customer group, module or time period. Reduces blast radius and gives you learning, but requires the two systems to coexist and sometimes synchronise.</li>
<li><strong>Parallel run:</strong> operate both systems for a period and compare outputs. Offers the strongest verification at the cost of double work and the discipline to keep both consistent.</li>
</ul>
<p>Often a hybrid works best: migrate the bulk of the historical data ahead of time, then run a final incremental migration of recent changes during a short freeze. Where systems must exchange data in the meantime, see our guidance on <a href="/blog/api-integration-best-practices">API integration best practices</a> and the <a href="/services/system-integration">system integration</a> service.</p>

<h3>Write the runbook</h3>
<p>The cut-over runbook lists every step, who does it, how long it takes and how success is verified. Include communication: who tells users and customers, when and how. Rehearse the runbook end to end, with timings, at least once.</p>

<h3>Freeze and final sync</h3>
<p>Announce a data freeze: after a set time, no one changes data in the old system, or changes are captured for a delta migration. Take a verified backup of both source and target immediately before the final run.</p>

<h3>Prepare rollback</h3>
<p>Define the conditions that trigger rollback and the point of no return after which you can only move forward. Confirm that the old system remains intact and restorable, that DNS, configuration and integrations can be switched back and that people know the decision rule. Test the rollback in a rehearsal; an untested rollback is a hope.</p>

<h2>Phase 8: Go live and stabilise</h2>
<ol>
<li>Execute the runbook, recording times and issues as you go.</li>
<li>Run the reconciliation checks on production and compare with the rehearsal results.</li>
<li>Run smoke tests of critical workflows with the business owner present.</li>
<li>Open access in stages if possible, beginning with a small group of users.</li>
<li>Monitor errors, performance and support requests closely for the first days; staff the support channel generously.</li>
<li>Keep a log of data issues discovered after go-live, with a clear owner and a fast correction path.</li>
</ol>
<p>Expect some surprises. The goal is to find them quickly, fix them within agreed limits and keep trust. Communicate openly with users about known issues and workarounds.</p>

<h2>Phase 9: Verify, archive and decommission</h2>
<ul>
<li>Run final reconciliation after a settling period, such as after the first month-end close, when finance reports will expose discrepancies.</li>
<li>Keep the old system in read-only mode for a defined period, long enough to catch seasonal or periodic processes.</li>
<li>Archive what must be retained, in a durable format with documented access, and delete what must not be kept, with evidence.</li>
<li>Remove integrations, credentials and accounts for the old system so no stale access remains.</li>
<li>Document what was migrated, the decisions made and the known gaps, so future teams do not need to rediscover them.</li>
<li>Hold a retrospective and record lessons.</li>
</ol>

<h2>Common mistakes</h2>
<ul>
<li><strong>Treating it as a final-week task.</strong> Migration work begins at project kickoff, not before go-live.</li>
<li><strong>Skipping profiling.</strong> The first look at the data should not be during the first trial run.</li>
<li><strong>Underestimating cleansing,</strong> which is typically the largest effort.</li>
<li><strong>Rehearsing on small data.</strong> Performance, constraints and edge cases only appear at full volume.</li>
<li><strong>No business sign-off criteria.</strong> Engineers cannot decide what correct means alone.</li>
<li><strong>Forgetting integrations, reports and scheduled jobs</strong> that read the old data.</li>
<li><strong>Turning off the old system too early.</strong></li>
</ul>

<h2>Where to start</h2>
<p>If you are planning a migration, begin with the inventory and a data profile; they cost little and reveal the true scope. Large replacements usually deserve a short <a href="/services/product-discovery">discovery phase</a> to settle scope and risk, and migrations driven by ageing platforms often belong in a wider <a href="/services/legacy-modernization">legacy modernisation</a> programme. Torq Studio plans and executes migrations with rehearsed runbooks and reconciliation at every step. <a href="/contact">Get in touch</a> and we will help you size the work, find the hidden risks and move your data safely.</p>
`,
  faqs: [
    {
      question: "How long does a data migration take?",
      answer:
        "It depends on data volume, quality, the number of sources and how different the target model is. Cleansing and rehearsal usually take longer than the final run. A data profile and inventory in the first weeks gives you a defensible estimate; any figure before that is a guess.",
    },
    {
      question: "How do I make sure no data is lost?",
      answer:
        "Reconcile after every trial and the final run: record counts, financial and quantity totals, referential integrity, field-level sampling and a review of every rejected record. Agree acceptance criteria with the business beforehand, keep verified backups and leave the old system available until you are certain.",
    },
    {
      question: "Should we migrate all historical data?",
      answer:
        "Not necessarily. Moving everything adds cost and risk. Decide with the business what must be live in the new system, what can stay in an archive with documented access and what can be deleted under your retention rules. Regulation may dictate how long certain records must be kept.",
    },
    {
      question: "Is a big bang or phased migration better?",
      answer:
        "Big bang is simpler but riskier, and needs excellent rehearsal and a tested rollback. Phased migration limits the blast radius but requires the systems to coexist. A common compromise is to move bulk history early and run a short freeze for the final incremental sync.",
    },
    {
      question: "What should a rollback plan include?",
      answer:
        "Clear trigger conditions, a point of no return, verified backups of source and target, the steps to switch integrations and configuration back, named decision-makers and a rehearsal of the whole procedure. Keep the old system intact and restorable until the new one has passed its settling period.",
    },
  ],
  ctaHeading: "Move your data with confidence",
  ctaBody:
    "We profile your sources, design the mapping, rehearse the migration and reconcile every run. Tell us what you are moving and when, and we will scope the safest route.",
} satisfies BlogEntry;
