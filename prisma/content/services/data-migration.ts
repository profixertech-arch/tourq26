import type { EntityPageEntry } from "../types";

export default {
  slug: "data-migration",
  name: "Data Migration",
  title: "Data Migration: Move Data Between Systems Without Losing Trust in It",
  h1: "Data migration that moves your data accurately, safely and on schedule",
  metaTitle: "Data Migration Services | Torq Studio",
  metaDescription:
    "Data migration services for system replacements, cloud moves and platform changes: profiling, mapping, cleansing, rehearsals, cutover and validation.",
  focusKeyword: "data migration services",
  secondaryKeywords: [
    "database migration",
    "ETL migration",
    "cloud data migration",
    "data cleansing",
    "zero-downtime migration",
    "data validation",
  ],
  targetAudience:
    "CTOs, IT managers and project leads at growing businesses and enterprises replacing a system, moving to the cloud, merging platforms or changing databases, who cannot afford lost or corrupted data",
  eyebrow: "SERVICE · DATA MIGRATION",
  subheading:
    "We plan and carry out data migrations that preserve accuracy, meet your downtime limits and can be proved correct. You get a rehearsed cutover and evidence that what arrived matches what left.",
  takeaways: [
    "A migration succeeds or fails on preparation: understanding the source data, agreeing the mapping and rehearsing the move repeatedly before the real cutover.",
    "Data quality is the main hidden cost. Old systems accumulate duplicates, gaps and inconsistent codes that surface only when you try to load them into a stricter model.",
    "Validate with evidence, not hope. Counts, checksums, business-rule checks and user acceptance tell you whether the new system can be trusted.",
    "Plan the cutover, the fallback and the downtime window as carefully as the transformation itself.",
  ],
  sections: [
    {
      heading: "What data migration is, and where it goes wrong",
      bodyHtml: `
<p>Data migration is moving data from one system, format or location to another, and making sure the data still means the same thing when it arrives. The trigger may be a new ERP, a move to the cloud, a database engine change, a merger, a SaaS replacement or the retirement of a legacy application.</p>
<p>It sounds mechanical, but copying records is the easy part. The hard parts are understanding what the data really contains, reconciling different structures and meanings, keeping the business running during the move and proving that nothing was lost or changed.</p>

<h3>Why migrations fail</h3>
<ul>
  <li><strong>Late discovery of data quality.</strong> Problems appear during loading, close to the deadline.</li>
  <li><strong>Unclear mapping.</strong> Fields look similar but mean different things in each system.</li>
  <li><strong>One rehearsal, or none.</strong> The first full run happens on cutover night.</li>
  <li><strong>Hidden dependencies.</strong> Reports, integrations and scheduled jobs rely on the old structure.</li>
  <li><strong>No fallback.</strong> If the new system fails, there is no safe way back.</li>
  <li><strong>Business not involved.</strong> Nobody who understands the data signs off the result.</li>
</ul>

<h3>Who we work with</h3>
<p>We handle migrations as stand-alone projects and as part of larger programmes such as <a href="/services/legacy-modernization">legacy modernization</a>, <a href="/services/erp-development">ERP implementation</a> and <a href="/services/cloud-consulting">cloud migration</a>. Our <a href="/blog/data-migration-checklist">data migration checklist</a> gives a practical summary of the checks we use.</p>
`,
    },
    {
      heading: "Planning: scope, inventory and strategy",
      bodyHtml: `
<p>Good migrations are decided mostly on paper, before any data moves.</p>

<h3>Inventory and scope</h3>
<p>We list every data source, its owner, size, format and sensitivity. Then we decide what moves, what is archived and what is retired. Moving everything is rarely necessary or wise. Years of obsolete records slow the project and pollute the new system.</p>

<h3>Choose a migration strategy</h3>
<table>
  <thead><tr><th>Strategy</th><th>How it works</th><th>Good fit</th><th>Trade-off</th></tr></thead>
  <tbody>
    <tr><td>Big bang</td><td>Move everything in one cutover window</td><td>Smaller datasets, tolerance for a downtime window</td><td>High stakes, one chance</td></tr>
    <tr><td>Phased</td><td>Move by module, region or customer group</td><td>Large estates, gradual adoption</td><td>Two systems coexist for a while</td></tr>
    <tr><td>Trickle or continuous</td><td>Initial load, then ongoing change replication</td><td>Near-zero downtime needs</td><td>More tooling and complexity</td></tr>
    <tr><td>Archive and start fresh</td><td>Move only current data, archive the rest</td><td>Old data rarely needed</td><td>Access to history needs a plan</td></tr>
  </tbody>
</table>

<h3>Define success and constraints</h3>
<p>We agree the maximum downtime, accuracy requirements, security rules and regulatory constraints, and decide who signs off. For personal or regulated data we consider obligations such as those under GDPR or sector rules, including where data may be stored and who may see it during the project.</p>

<h3>Risks and fallback</h3>
<p>We list what could go wrong and define a rollback plan before starting, including the point after which rollback is no longer possible.</p>
`,
    },
    {
      heading: "Profiling, mapping and cleansing",
      bodyHtml: `
<p>You cannot migrate data you do not understand. This phase prevents the surprises that derail cutovers.</p>

<h3>Profiling the source</h3>
<p>We analyse the data itself, not just the documentation. We look at completeness, uniqueness, value ranges, formats, referential integrity and odd patterns such as placeholder values. Profiling reveals the actual state of the data and often disagrees with what people believe.</p>

<h3>Mapping source to target</h3>
<p>For each target field we document the source, the transformation rule, defaults and validation. Mappings cover:</p>
<ul>
  <li>Structural differences, such as one table becoming several or the reverse</li>
  <li>Code and status values that mean different things in each system</li>
  <li>Units, currencies, date formats and time zones</li>
  <li>Identifiers and cross-references that must survive the move</li>
  <li>Calculated fields and derived history</li>
</ul>
<p>Business owners review and sign off the mapping, because only they know what the data means.</p>

<h3>Cleansing</h3>
<p>Decide what to fix at the source, what to fix in transformation and what to accept. Typical work includes de-duplicating customers, standardising addresses, resolving orphan records and filling or flagging missing required values. We keep a log of every rule and every record rejected, so nothing disappears silently.</p>

<h3>Special cases</h3>
<p>Attachments, documents, images and large binary content need their own handling. So do audit trails, which regulations sometimes require you to preserve unchanged.</p>
`,
    },
    {
      heading: "Building and rehearsing the migration",
      bodyHtml: `
<p>We treat migration as software: scripted, repeatable and tested. The same process runs many times before the real one.</p>

<h3>Repeatable pipelines</h3>
<p>Extraction, transformation and loading are automated, version-controlled and parameterised. They run the same way in every rehearsal, which means improvements are carried forward and manual steps do not creep in. Where ongoing synchronisation is needed, we use change capture or event streams, drawing on our <a href="/services/system-integration">system integration</a> experience.</p>

<h3>Rehearsals</h3>
<ol>
  <li><strong>Early trial loads</strong> expose structural and data-quality problems while there is time to fix them.</li>
  <li><strong>Full-volume rehearsals</strong> measure real duration and resource needs.</li>
  <li><strong>Dress rehearsal</strong> follows the cutover plan exactly, including timings, roles and communication.</li>
  <li><strong>Timed fallback test</strong> proves you can go back if you must.</li>
</ol>

<h3>Performance and load</h3>
<p>Large migrations need attention to batch sizes, indexes, constraints and network capacity. We tune to meet the downtime window and avoid overloading the source system, which is usually still serving users.</p>

<h3>Security</h3>
<p>Data in motion and in staging areas is encrypted, access is limited and temporary copies are deleted when they are no longer needed. Sensitive fields can be masked for rehearsals in non-production environments. See our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>.</p>
`,
    },
    {
      heading: "Validation, cutover and aftercare",
      bodyHtml: `
<p>A migration is not finished when the load completes. It is finished when you can show that the data is right and the business is running on it.</p>

<h3>Validation layers</h3>
<ul>
  <li><strong>Technical checks.</strong> Row counts, checksums and totals compared between source and target.</li>
  <li><strong>Referential checks.</strong> Every relationship resolves, with no orphans or broken keys.</li>
  <li><strong>Business-rule checks.</strong> Balances, stock levels and order totals reconcile with finance and operations.</li>
  <li><strong>Sampling and spot checks.</strong> Business users review actual records they know well.</li>
  <li><strong>Functional tests.</strong> Key processes, reports and integrations work on the migrated data.</li>
</ul>

<h3>Cutover</h3>
<p>The cutover plan lists every step, owner, duration and decision point. It includes freezing changes in the source, running the final load and delta, validating, switching users and integrations, and a go or no-go checkpoint with agreed criteria. Communication to users and stakeholders is scheduled and clear.</p>

<h3>Hypercare</h3>
<p>For a period after go-live we monitor closely, fix issues quickly and keep the old system available read-only for comparison and fallback. Teams are supported while they learn the new structure.</p>

<h3>Decommissioning and retention</h3>
<p>Once the new system is proven, we archive or securely delete the old data according to your retention rules, document what was done and hand over the migration artefacts, including mappings, scripts and validation evidence, for future audit.</p>
`,
    },
    {
      heading: "Common migration scenarios",
      bodyHtml: `
<p>The principles are shared, but each scenario has its own traps.</p>

<h3>Legacy application replacement</h3>
<p>Old data models carry business rules in code and conventions. We recover these through analysis and interviews. See <a href="/services/legacy-modernization">legacy modernization</a>.</p>

<h3>ERP and finance systems</h3>
<p>Opening balances, open transactions and master data must reconcile exactly. Finance teams sign off, and the timing around period ends matters. Our <a href="/services/erp-development">ERP development</a> work covers the surrounding implementation.</p>

<h3>E-commerce replatforming</h3>
<p>Customers, orders, products and URLs must carry over, with passwords and consent handled properly. See <a href="/services/ecommerce-development">e-commerce development</a>.</p>

<h3>Cloud and database moves</h3>
<p>Moving to managed databases or other engines involves schema conversion, data-type differences and performance tuning. We pair this with <a href="/services/cloud-consulting">cloud consulting</a>.</p>

<h3>SaaS to SaaS or SaaS to custom</h3>
<p>Export formats and API limits dictate what is possible. We work around rate limits and incomplete exports, and keep a copy in a neutral format.</p>

<h3>Mergers and consolidation</h3>
<p>Two sets of customers, products and codes need to be merged, with duplicates resolved and conflicts settled by agreed rules.</p>

<h3>Data for analytics</h3>
<p>Moving data into a warehouse or lake for reporting is handled in our <a href="/services/data-engineering">data engineering</a> practice.</p>
`,
    },
    {
      heading: "Process, cost drivers and how to start",
      bodyHtml: `
<p>We start with an assessment of the data and the constraints, and then plan the migration in stages. Duration depends on data volume, quality, number of sources and the downtime you can tolerate, and we agree it after assessment.</p>

<h3>Typical phases</h3>
<table>
  <thead><tr><th>Phase</th><th>Focus</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Assess</td><td>Sources, volumes, quality, constraints</td><td>Scope and strategy</td></tr>
    <tr><td>Map and cleanse</td><td>Rules, mappings, quality fixes</td><td>Approved mapping and clean-up plan</td></tr>
    <tr><td>Build</td><td>Pipelines, validation, tooling</td><td>Repeatable migration</td></tr>
    <tr><td>Rehearse</td><td>Trial loads, dress rehearsal, fallback test</td><td>Proven plan and timings</td></tr>
    <tr><td>Cut over</td><td>Final load, validation, switch</td><td>Business running on new system</td></tr>
    <tr><td>Support</td><td>Hypercare, decommissioning</td><td>Stable operation and clean exit</td></tr>
  </tbody>
</table>

<h3>What drives cost</h3>
<ul>
  <li><strong>Data volume and number of sources.</strong> More systems mean more mappings and checks.</li>
  <li><strong>Quality.</strong> Poor data multiplies cleansing and review effort.</li>
  <li><strong>Downtime tolerance.</strong> Near-zero downtime requires replication and more rehearsal.</li>
  <li><strong>Regulation.</strong> Audit trails, masking and residency add controls.</li>
  <li><strong>Complexity of transformation.</strong> Restructuring and recalculating history takes design and testing.</li>
</ul>

<h3>Common mistakes</h3>
<ol>
  <li>Leaving cleansing until the end.</li>
  <li>Skipping business sign-off on mappings.</li>
  <li>Running only one rehearsal.</li>
  <li>Having no tested fallback.</li>
  <li>Switching off the old system too soon.</li>
</ol>

<h3>How to start</h3>
<p>Tell us the source and target systems, the data involved and your constraints. We will propose an assessment and plan. Contact us on the <a href="/contact">contact page</a>.</p>
`,
    },
  ],
  featuresHeading: "What our data migration work covers",
  features: [
    {
      title: "Data profiling and assessment",
      description:
        "Analysis of the real source data for completeness, duplicates, formats and integrity, before any commitment on scope or schedule.",
    },
    {
      title: "Mapping and transformation design",
      description:
        "Documented, business-approved rules covering structure, codes, units, identifiers and derived values between old and new systems.",
    },
    {
      title: "Cleansing and de-duplication",
      description:
        "Logged, repeatable fixes for duplicates, gaps and inconsistent values, with nothing rejected or changed without a record.",
    },
    {
      title: "Automated, repeatable pipelines",
      description:
        "Scripted extraction, transformation and loading that run identically in every rehearsal and in the final cutover.",
    },
    {
      title: "Validation and reconciliation",
      description:
        "Counts, checksums, referential and business-rule checks, plus user spot checks, to prove the migrated data is correct.",
    },
    {
      title: "Cutover and hypercare",
      description:
        "A rehearsed cutover plan with go or no-go criteria, a tested fallback and close support after go-live.",
    },
  ],
  process: [
    {
      title: "Assess sources and constraints",
      description:
        "We inventory systems, profile the data, agree downtime and accuracy limits, and recommend a migration strategy.",
    },
    {
      title: "Map and cleanse",
      description:
        "We define the mappings with business owners, set cleansing rules and log every decision for later audit.",
    },
    {
      title: "Build repeatable pipelines",
      description:
        "We script the full migration with validation built in, so every run is consistent and improvements carry forward.",
    },
    {
      title: "Rehearse until it is routine",
      description:
        "We run trial loads, a full-volume rehearsal, a dress rehearsal and a timed fallback test before the real cutover.",
    },
    {
      title: "Cut over, validate and support",
      description:
        "We execute the plan, prove the results, support users through hypercare and retire the old system safely.",
    },
  ],
  faqs: [
    {
      question: "How long does a data migration take?",
      answer:
        "It depends on data volume, quality, the number of source systems and your downtime tolerance. The load itself is often the shortest part. Profiling, mapping, cleansing and rehearsal take the time. We give a realistic plan after assessing the data, instead of estimating blindly from the size of the database.",
    },
    {
      question: "Can you migrate with no downtime?",
      answer:
        "Often with very little. We can do an initial bulk load while the source stays live, then replicate changes continuously and switch over in a short window. It requires more tooling and rehearsal than a single cutover, so we weigh the extra cost against the value of avoiding downtime for your business.",
    },
    {
      question: "How do you make sure no data is lost?",
      answer:
        "We reconcile counts, totals and checksums, check relationships, compare business figures with finance and operations and have users review real records. Every rejected or changed record is logged with the reason. Validation evidence is kept so you can show, later, that the migration was complete and accurate.",
    },
    {
      question: "What about poor-quality data?",
      answer:
        "We find it early through profiling, then agree with you what to fix at the source, what to fix in transformation and what to accept. Cleansing rules are scripted and logged. It is usually the largest hidden effort in a migration, so we plan time and ownership for it.",
    },
    {
      question: "Do we need to move all our historical data?",
      answer:
        "Not necessarily. Many projects move current and recent data and archive the rest in a searchable, secured form. That shortens the migration and keeps the new system clean. Regulatory retention rules and real business need decide what stays accessible, and we help you set those boundaries.",
    },
    {
      question: "Is our data secure during migration?",
      answer:
        "Yes, we design for it. Data is encrypted in transit and in staging, access is limited and logged, rehearsals can use masked data, and temporary copies are deleted afterwards. For regulated or personal data we also consider where it may be processed and align with the obligations that apply to you.",
    },
  ],
  ctaHeading: "Move your data with proof it arrived intact: talk to us about your migration",
} satisfies EntityPageEntry;
