import type { EntityPageEntry } from "../types";

export default {
  slug: "postgresql",
  name: "PostgreSQL",
  title: "PostgreSQL Development Services: Schema, Speed and Safety",
  h1: "PostgreSQL development services for data you can trust and query quickly",
  metaTitle: "PostgreSQL Development Services | Design & Tuning",
  metaDescription:
    "PostgreSQL development services: schema design, query tuning, migrations, replication and recovery planning. See how we keep your database fast and dependable.",
  focusKeyword: "postgresql development services",
  secondaryKeywords: [
    "PostgreSQL performance tuning",
    "database schema design",
    "PostgreSQL migration",
    "row level security",
    "database backup and recovery",
  ],
  targetAudience:
    "Product and engineering teams whose application depends on a relational database that is new, slowing down or due to be moved",
  eyebrow: "TECHNOLOGY · POSTGRESQL",
  subheading:
    "We design schemas, fix slow queries, plan migrations and set up recovery for PostgreSQL, so the database protects your data instead of becoming the thing everyone fears touching.",
  takeaways: [
    "PostgreSQL is a sound default for business applications because it combines strict relational guarantees with flexible features such as JSONB and full text search.",
    "Constraints in the database prevent bad data that application checks alone will eventually let through.",
    "Most performance problems are solved by reading query plans and indexing for real access patterns, not by larger servers.",
    "A backup counts only after it has been restored successfully.",
  ],
  sections: [
    {
      heading: "Why PostgreSQL, and what it is good for",
      bodyHtml: `
<p>PostgreSQL is an open source relational database with a long record of reliability and an unusually wide feature set. It enforces transactions and constraints properly, while also handling semi-structured data, geography, search and custom types through built-in features and extensions.</p>

<h3>Good fits</h3>
<ul>
  <li><strong>Transactional applications</strong> such as ordering, booking, billing and account management.</li>
  <li><strong>Multi-tenant software</strong> that needs strict separation between customers.</li>
  <li><strong>Mixed data,</strong> where most fields are structured and some vary by record.</li>
  <li><strong>Location features</strong> using the PostGIS extension.</li>
  <li><strong>Moderate search and vector similarity</strong> without running a second system, using full text search or an extension such as pgvector.</li>
</ul>

<h3>Why one database often beats several</h3>
<p>Each additional datastore brings another backup plan, another security model and a synchronisation problem. Starting with PostgreSQL and adding a specialised system only when measurements demand it keeps a small team effective. Our article on <a href="/blog/database-choices-for-startups">database choices for startups</a> expands on this.</p>
`,
    },
    {
      heading: "Schema design that holds up",
      bodyHtml: `
<p>The schema outlives most application code. Time spent here is returned many times.</p>

<h3>What we do by default</h3>
<ul>
  <li>Normalise the core model so each fact is stored once, and denormalise later with a stated reason.</li>
  <li>Declare foreign keys, unique constraints, not-null and check constraints.</li>
  <li>Use exact numeric types for money and timestamps with time zone for events.</li>
  <li>Choose keys deliberately: sequential identifiers are compact, random ones are hard to guess but can fragment indexes, and time-ordered identifiers are a useful middle path.</li>
  <li>Record who changed what where auditing is required.</li>
</ul>

<h3>Where JSONB belongs</h3>
<p>JSONB is excellent for attributes that genuinely vary, such as product specifications or third-party payloads kept for reference. It is a poor place for fields you filter, join or constrain constantly, because the database cannot enforce their shape as easily. A useful test is whether the business would be upset if a value were missing or misspelled. If so, make it a column.</p>

<h3>Range and exclusion rules</h3>
<p>Some rules that are hard in application code are simple here. An exclusion constraint can prevent two bookings for the same room from overlapping, even when two requests arrive at the same instant.</p>
`,
    },
    {
      heading: "Indexing and query performance",
      bodyHtml: `
<p>Guessing at performance wastes time. The database will tell you what it is doing if you ask.</p>

<h3>Method</h3>
<ol>
  <li>Find the queries that consume the most total time, using the statement statistics extension.</li>
  <li>Run <strong>EXPLAIN</strong> with execution details on realistic data volumes.</li>
  <li>Look for full scans of large tables, poor row estimates and sorts that spill to disk.</li>
  <li>Change one thing, measure again and keep the change only if it helps.</li>
</ol>

<h3>Index types worth knowing</h3>
<table>
  <thead><tr><th>Index</th><th>Typical use</th></tr></thead>
  <tbody>
    <tr><td>B-tree</td><td>Equality, ranges and ordering</td></tr>
    <tr><td>GIN</td><td>JSONB, arrays and full text search</td></tr>
    <tr><td>GiST</td><td>Geometry, ranges and exclusion constraints</td></tr>
    <tr><td>BRIN</td><td>Very large tables naturally ordered by time</td></tr>
  </tbody>
</table>
<p>Partial indexes cover only the rows you query, and column order in a composite index matters. Every index also slows writes and takes space, so unused ones are removed. Note that declaring a foreign key does not automatically index the referencing column.</p>
`,
    },
    {
      heading: "Concurrency, vacuum and connections",
      bodyHtml: `
<p>PostgreSQL uses multiversion concurrency control: updates create new row versions, so readers and writers rarely block each other. That design has consequences worth understanding.</p>

<h3>Vacuum</h3>
<p>Old row versions must be cleaned up. Autovacuum does this, but heavily updated tables may need more aggressive settings. A transaction left open for hours can stop cleanup across the database and cause steady bloat. We monitor for long transactions and dead rows.</p>

<h3>Locks and isolation</h3>
<p>The default isolation level allows some anomalies when two processes read and then write the same data. Depending on the case, we use atomic update statements, row locks, a version column or serialisable transactions with retry logic. Queue tables can use skip-locked reads so workers do not collide.</p>

<h3>Connections</h3>
<p>Each connection is a server process with real memory cost. Serverless functions and many application instances can exhaust the limit quickly. A pooler such as PgBouncer or a managed proxy solves this, though transaction pooling restricts session features, which the application must respect.</p>
`,
    },
    {
      heading: "Changes and migrations without downtime",
      bodyHtml: `
<p>Schema changes on a busy database can lock tables and stop the application. The safe approach is to change in compatible steps.</p>

<h3>Safe change patterns</h3>
<ul>
  <li>Build indexes concurrently so writes continue.</li>
  <li>Add constraints as not valid first, then validate in a separate step.</li>
  <li>Expand and contract: add the new column, write to both, backfill in batches, switch reads, then remove the old one.</li>
  <li>Set a lock timeout so a migration fails fast instead of queueing everyone behind it.</li>
</ul>

<h3>Moving from another database</h3>
<p>Migrating from MySQL, SQL Server, Oracle or a document store involves type mapping, stored logic, collation and case sensitivity differences and application queries that relied on old behaviour. We test converted data with counts and key totals, rehearse the cut-over and plan how to go back. See <a href="/services/data-migration">data migration services</a> and our migration checklist.</p>
`,
    },
    {
      heading: "Availability, backup and security",
      bodyHtml: `
<p>Replication and backup solve different problems. A replica protects against a failed server. It will faithfully copy an accidental delete.</p>

<h3>Recovery design</h3>
<ul>
  <li>Regular base backups plus archived write-ahead log for point-in-time recovery.</li>
  <li>Copies stored away from the primary, with restricted deletion rights.</li>
  <li>Scheduled restore tests that measure how long recovery actually takes.</li>
  <li>Standby servers where downtime tolerance requires fast failover.</li>
</ul>
<p>Read replicas can offload reporting, but they may lag, so a user might not see their own recent change if reads are routed carelessly.</p>

<h3>Access control</h3>
<p>The application should not connect as a superuser. We create separate roles for the application, migrations and reporting, require encrypted connections and keep the server off the public internet. Row level security can enforce tenant separation inside the database, provided it is tested carefully and table owners and pooling do not bypass it. Our note on <a href="/blog/multi-tenant-saas-architecture">multi-tenant architecture</a> compares isolation models.</p>
`,
    },
    {
      heading: "When to use something else",
      bodyHtml: `
<p>PostgreSQL covers a lot of ground, but not all of it equally well.</p>

<h3>Consider another store when</h3>
<ul>
  <li><strong>Large analytical scans</strong> over huge histories slow the transactional database; a columnar warehouse is built for that.</li>
  <li><strong>Sub-millisecond caching</strong> and ephemeral counters belong in an in-memory store.</li>
  <li><strong>Search is the product,</strong> with sophisticated relevance, typo tolerance and facets, which a dedicated search engine handles better.</li>
  <li><strong>Write volume exceeds one primary</strong> and the data partitions naturally, where distributed databases may help.</li>
  <li><strong>Data lives on a device,</strong> where SQLite is the usual answer.</li>
</ul>

<h3>Managed or self-hosted</h3>
<p>Managed services on <a href="/technologies/aws">AWS</a>, <a href="/technologies/azure">Azure</a> and other providers handle patching and backups and are our usual recommendation. Self-hosting gives control over extensions and configuration, and requires someone who will own it at night. Compare <a href="/technologies/mongodb">MongoDB</a> if your records are naturally self-contained documents.</p>
`,
    },
    {
      heading: "An example: designing a booking system",
      bodyHtml: `
<p>Appointment and room booking looks simple and hides several database problems. Walking through it shows how we think about design.</p>

<h3>The core tables</h3>
<p>Customers, resources such as rooms or practitioners, bookings and payments. Each booking refers to one customer and one resource, holds a time range and a status, and keeps the price agreed at the time, so later price changes do not rewrite history.</p>

<h3>Preventing double booking</h3>
<p>Checking for a free slot and then inserting is not safe, because two requests can both pass the check. We would put the rule in the database with an exclusion constraint on resource and time range, limited to active statuses so a cancelled booking frees the slot. The application catches the conflict and offers another time.</p>

<h3>Related concerns</h3>
<ul>
  <li><strong>Time zones.</strong> Store instants with time zone awareness and keep the location's zone name, so recurring local times survive clock changes.</li>
  <li><strong>Payments.</strong> Give each provider event a unique key, so a repeated notification cannot record the same payment twice.</li>
  <li><strong>Holds.</strong> A temporary reservation during checkout needs an expiry and a job that releases it.</li>
  <li><strong>History.</strong> Keep status changes in their own table to answer disputes.</li>
  <li><strong>Reporting.</strong> Summaries for utilisation can use materialised views refreshed on a schedule.</li>
</ul>

<h3>What grows later</h3>
<p>As the booking table gets large, an index matched to the calendar query keeps the common screen fast. Partitioning by date may help with archiving, but it complicates uniqueness and exclusion rules, so we would not apply it until the size of the data gives a clear reason. The same habit applies throughout: write the rule once, where it cannot be bypassed, and optimise the queries people actually run.</p>

<h3>Testing the rules</h3>
<p>We would test this design with concurrent requests, not only one at a time. A test that fires many attempts at the same slot should end with exactly one confirmed booking. We would also replay a payment notification, move a booking across a clock change and load enough history to see how the calendar query behaves. These checks are quick to write at the start and very hard to reconstruct after customers have found the faults. Each becomes part of the automated test run, so a later change to the schema cannot quietly remove a protection.</p>
`,
    },
  ],
  featuresHeading: "What our PostgreSQL development services include",
  features: [
    { title: "Schema design", description: "Relational models with constraints, sensible types and documented decisions that keep bad data out." },
    { title: "Query tuning", description: "Plan analysis, indexing and query rewrites based on measured slow paths with realistic data." },
    { title: "Safe migrations", description: "Versioned, staged schema changes and data backfills that keep the application available." },
    { title: "Database migration", description: "Movement from other engines with type mapping, validation checks and a rehearsed cut-over." },
    { title: "Backup and recovery", description: "Point-in-time recovery, off-site copies, restore testing and failover planning." },
    { title: "Security and monitoring", description: "Least-privilege roles, tenant isolation, encrypted connections and alerts on health signals." },
  ],
  process: [
    { title: "Review data and workload", description: "We study the schema, query statistics, growth, incidents and recovery expectations." },
    { title: "Prioritise findings", description: "You receive a ranked list separating urgent risks from worthwhile improvements." },
    { title: "Change safely", description: "Fixes are tested on a realistic copy, then applied in small reversible steps." },
    { title: "Verify and monitor", description: "We confirm the effect with measurements and set alerts for connections, lag, storage and vacuum." },
    { title: "Document and hand over", description: "Your team gets runbooks for migrations, restores and common problems." },
  ],
  faqs: [
    { question: "Our database is slow. Do we need a bigger server?", answer: "Not necessarily. Missing indexes, repeated queries from the application, bloat and connection exhaustion are common causes that more hardware only hides for a while. We look at query statistics and execution plans first. If the workload truly needs more resources, the evidence will show which." },
    { question: "Can you work on a database without seeing production data?", answer: "Often yes. Schema, query statistics and plans reveal a great deal. For realistic testing we can use a copy with personal fields masked or synthetic data of similar shape and volume. Any access to production is agreed with you, limited and logged." },
    { question: "Is PostgreSQL suitable for multi-tenant software?", answer: "Yes. You can use a shared schema with a tenant column, a schema per tenant or a database per tenant. They differ in isolation, operational effort and cost. A shared schema with well-tested row level security is a common choice, while stricter contracts may call for separation." },
    { question: "How do you avoid downtime during schema changes?", answer: "We break changes into backward compatible steps, build indexes concurrently, backfill in small batches and set lock timeouts. The application is updated to work with both old and new structures during the transition. Some changes still need a short window, and we say so in advance." },
    { question: "How often should backups be tested?", answer: "Regularly and automatically if possible, and always after major changes to the backup setup. The test should restore to a separate environment, check the data and record how long it took. That duration tells you whether your recovery promises are realistic." },
  ],
  ctaHeading: "Database slow, risky or due for a move? Tell us what you are seeing",
} satisfies EntityPageEntry;
