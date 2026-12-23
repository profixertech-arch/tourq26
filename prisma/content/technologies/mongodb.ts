import type { EntityPageEntry } from "../types";

export default {
  slug: "mongodb",
  name: "MongoDB",
  title: "MongoDB Development Services: Document Modelling Done Well",
  h1: "MongoDB development services built around how your application reads data",
  metaTitle: "MongoDB Development Services | Modelling & Scaling",
  metaDescription:
    "MongoDB development services for document modelling, indexing, aggregation, sharding and migration. Learn when a document database fits and when it does not.",
  focusKeyword: "mongodb development services",
  secondaryKeywords: [
    "MongoDB schema design",
    "MongoDB Atlas",
    "aggregation pipeline",
    "MongoDB sharding",
    "document database migration",
  ],
  targetAudience:
    "Teams choosing a document database, or running a MongoDB application that has become slow, inconsistent or hard to change",
  eyebrow: "TECHNOLOGY · MONGODB",
  subheading:
    "We model documents around real access patterns, index them properly and add the validation that keeps flexible data from turning into unpredictable data.",
  takeaways: [
    "MongoDB works best when data is read and written as self-contained documents with a shape that varies between records.",
    "Modelling starts from the queries: embed what is read together, reference what grows without limit or is shared.",
    "Flexible schema does not mean no schema. Validation and versioning need to be deliberate.",
    "Sharding is powerful and hard to undo, so the shard key deserves careful study before it is needed.",
  ],
  sections: [
    {
      heading: "Where a document database earns its place",
      bodyHtml: `
<p>MongoDB stores records as documents, structured much like the objects an application already uses. One document can hold nested objects and lists, so a single read can return everything a screen needs.</p>

<h3>Good fits</h3>
<ul>
  <li><strong>Catalogues</strong> where a laptop, a sofa and a software licence have very different attributes.</li>
  <li><strong>Content and configuration</strong> with nested, evolving structure.</li>
  <li><strong>Event and device data,</strong> including time series collections designed for that shape.</li>
  <li><strong>User profiles, carts and sessions</strong> read and written as a unit.</li>
  <li><strong>Systems expected to outgrow one server</strong> with data that partitions cleanly by a key.</li>
</ul>

<h3>Poor fits</h3>
<p>If your records are highly interconnected, reporting needs constantly change and correctness depends on rules spanning many entities, a relational database such as <a href="/technologies/postgresql">PostgreSQL</a> is usually the better starting point. Accounting ledgers are a typical example. Choosing MongoDB only to avoid designing a schema postpones the design work and makes it harder later.</p>
`,
    },
    {
      heading: "Modelling documents around access patterns",
      bodyHtml: `
<p>Relational design starts from entities. Document design starts from questions: what does the application read, how often and together with what.</p>

<h3>Embed or reference</h3>
<table>
  <thead><tr><th>Situation</th><th>Usual choice</th></tr></thead>
  <tbody>
    <tr><td>Child data is always shown with the parent and is bounded</td><td>Embed</td></tr>
    <tr><td>The list can grow without limit, such as comments or readings</td><td>Separate collection</td></tr>
    <tr><td>Data is shared by many parents and changes often</td><td>Reference</td></tr>
    <tr><td>A historical snapshot is wanted, such as price at purchase</td><td>Copy into the document</td></tr>
  </tbody>
</table>

<h3>Deliberate duplication</h3>
<p>Copying a customer name into an order can make reads fast, but someone must decide whether a later name change should update old orders. We write that decision down for every duplicated field. Unbounded arrays are a classic mistake: documents grow, updates become expensive and there is a hard size limit on a single document.</p>
`,
    },
    {
      heading: "Validation, versioning and consistency",
      bodyHtml: `
<p>Flexibility helps while a product is finding its shape. Without discipline it produces five spellings of the same field and code full of defensive checks.</p>

<h3>Keeping data predictable</h3>
<ul>
  <li>JSON schema validation on collections for required fields, types and allowed values.</li>
  <li>A schema layer or typed models in the application, such as Mongoose or generated types.</li>
  <li>A version field so code can recognise older document shapes.</li>
  <li>Unique indexes for identities that must never repeat.</li>
</ul>

<h3>Transactions and durability</h3>
<p>Updates to a single document are atomic, which covers many cases when the model is good. Multi-document transactions exist on replica sets and sharded clusters, but if most operations need them, the model or the database choice is probably wrong. Write concern and read preference decide how durable and how fresh results are. Reading from secondaries can return stale data, which is fine for a report and wrong for an account balance. We set these per operation with the business consequence in mind.</p>
`,
    },
    {
      heading: "Indexes and the aggregation pipeline",
      bodyHtml: `
<p>A MongoDB deployment without suitable indexes behaves well in development and poorly in production, where collections are large.</p>

<h3>Indexing practice</h3>
<ul>
  <li>Order compound index fields by how queries use them: equality matches, then sort, then range is a useful guideline.</li>
  <li>Use partial indexes for subsets and expiry indexes for data that should be removed automatically.</li>
  <li>Check plans with explain and watch the ratio of documents examined to documents returned.</li>
  <li>Remove indexes that are not used, since each one costs memory and write time.</li>
</ul>

<h3>Aggregation</h3>
<p>The aggregation pipeline filters, groups, joins and reshapes data in stages. Put filtering early so indexes apply and later stages handle less. The lookup stage can join collections, but heavy reliance on it suggests the model does not match the queries. For repeated expensive summaries, we precompute results into a reporting collection. For broad business analysis, sending data to a warehouse through change streams or a pipeline keeps reporting from disturbing the application. Our <a href="/services/data-engineering">data engineering</a> service covers that route.</p>
`,
    },
    {
      heading: "Replication, sharding and operations",
      bodyHtml: `
<p>Production deployments run as replica sets, so another member can take over if the primary fails. Applications must handle the brief interruption during an election with retryable operations.</p>

<h3>Sharding</h3>
<p>Sharding spreads a collection across servers by a shard key. A good key has many distinct values, spreads writes evenly and appears in most queries. A key that only increases sends all new writes to one place. A key absent from queries forces requests to every shard. Changing a key later is possible but disruptive, so we do not shard until measurements call for it.</p>

<h3>Managed or self-run</h3>
<p>MongoDB Atlas handles provisioning, backups, upgrades and monitoring, and runs on the major cloud providers. Self-managed clusters give more control and need real operational skill. Services offering compatibility with the MongoDB protocol differ in supported features, so we test your actual queries before relying on one. Infrastructure choices connect with our <a href="/services/cloud-consulting">cloud consulting</a> work.</p>
`,
    },
    {
      heading: "Security and common failure modes",
      bodyHtml: `
<p>Exposed, unauthenticated databases are a well-known source of leaks. The basics are simple and must not be skipped.</p>

<h3>Security baseline</h3>
<ul>
  <li>Authentication enabled, with separate least-privilege users for each service.</li>
  <li>Network access limited to known sources, never open to the world.</li>
  <li>Encrypted connections and encrypted storage, with field level encryption for especially sensitive values.</li>
  <li>Input type checking so that user-supplied objects cannot become query operators.</li>
  <li>Backups that are restored in tests, not only scheduled.</li>
</ul>

<h3>Failures we see repeatedly</h3>
<ol>
  <li>Collections modelled exactly like relational tables, with joins rebuilt in application code.</li>
  <li>Arrays that grow for the life of a record.</li>
  <li>Working data and indexes exceeding memory, so latency climbs suddenly.</li>
  <li>A new client connection opened for each request instead of a shared pool.</li>
  <li>Old document shapes that nobody migrated, breaking a feature months later.</li>
</ol>
`,
    },
    {
      heading: "Migrating to or from MongoDB",
      bodyHtml: `
<p>Sometimes the right answer is to remodel within MongoDB. Sometimes part of the data belongs elsewhere. We decide from evidence about queries and pain points, not preference.</p>

<h3>A careful path</h3>
<ol>
  <li>Profile the data to find the actual shapes, types and anomalies present.</li>
  <li>Design the target model around current and planned access patterns.</li>
  <li>Convert with repeatable scripts that report records they could not handle.</li>
  <li>Keep both stores in step during transition using change streams or careful dual writing with reconciliation.</li>
  <li>Compare results, switch reads, then switch writes and keep a way back.</li>
</ol>
<p>Remodelling in place can often happen gradually, updating documents as they are touched and backfilling the rest in batches. Our <a href="/services/data-migration">data migration</a> service handles validation and cut-over. Applications are commonly written with <a href="/technologies/node-js">Node.js</a> or <a href="/technologies/python">Python</a>, and we tune the access code along with the database.</p>
`,
    },
    {
      heading: "An example: modelling a product catalogue",
      bodyHtml: `
<p>A catalogue with many product types is a natural document workload, and it shows where the decisions lie.</p>

<h3>One document per product</h3>
<p>Each product holds common fields such as name, category, status and brand, plus an attributes section that differs by category. Variants such as size and colour can be embedded while their number stays modest, because the product page shows them together. Validation requires the common fields and applies type rules to known attributes.</p>

<h3>What we would keep separate</h3>
<ul>
  <li><strong>Reviews,</strong> which grow without limit. The product can carry a small summary and a few recent entries.</li>
  <li><strong>Stock levels,</strong> which change far more often than descriptions and need careful atomic updates.</li>
  <li><strong>Price history,</strong> kept as its own records.</li>
  <li><strong>Orders,</strong> which copy the product name and price at purchase so later edits do not alter them.</li>
</ul>

<h3>Filtering and search</h3>
<p>Shoppers filter by many attributes in unpredictable combinations. A compound index cannot cover every mix, so we would index the most common paths, consider the attribute pattern or wildcard indexes for the long tail and use a search index where typo tolerance and relevance ranking matter. We test these against realistic product counts, since a small development catalogue hides slow plans.</p>

<h3>Keeping it healthy</h3>
<p>Imports from suppliers are the usual source of inconsistency. We validate and normalise incoming records before writing, keep rejected rows visible to someone who can correct them and make imports safe to repeat using a stable supplier identifier. When a category gains a new attribute, we decide whether to backfill older products or let code treat the value as absent.</p>

<h3>Questions to settle before building</h3>
<p>Who edits products, and can two people change the same one at once? Do you need drafts and approval before a change is visible to shoppers? Are prices the same in every region and currency? How quickly must an edit appear in search results? Each answer affects the model. Drafts may need separate documents or a published copy. Concurrent editing calls for a version check on update, so one person's work does not silently replace another's. Regional pricing may belong in its own collection if it changes often or varies across many markets. A short workshop on these points is far cheaper than remodelling a populated catalogue, and it gives the team a shared vocabulary for the product data.</p>
`,
    },
  ],
  featuresHeading: "What our MongoDB development services include",
  features: [
    { title: "Document modelling", description: "Collections designed from real queries, with clear rules for embedding, referencing and duplicated fields." },
    { title: "Index and query tuning", description: "Plan analysis, compound and partial indexes and pipeline improvements measured on realistic volumes." },
    { title: "Data validation", description: "Schema validation, typed access and versioned documents to keep a flexible store consistent." },
    { title: "Scaling design", description: "Replica set configuration, capacity planning and shard key analysis before growth forces a rushed choice." },
    { title: "Migration", description: "Remodelling or moving data with repeatable scripts, reconciliation and staged cut-over." },
    { title: "Operations and security", description: "Access control, network restriction, backup testing, monitoring and alerting." },
  ],
  process: [
    { title: "Map access patterns", description: "We list the reads and writes the product performs, their frequency and their consistency needs." },
    { title: "Design or review the model", description: "Documents, indexes and validation are shaped around those patterns, with trade-offs noted." },
    { title: "Implement and load test", description: "We build the data layer and test it with volumes that resemble expected growth." },
    { title: "Migrate and release", description: "Existing data moves in checked batches with reconciliation and a rollback plan." },
    { title: "Monitor and refine", description: "Slow operations, memory pressure and index use are reviewed as real traffic arrives." },
  ],
  faqs: [
    { question: "Is MongoDB schemaless?", answer: "The server does not require every document to match a fixed structure, but your application always assumes one. We make that assumption explicit with validation rules, typed models and versioning. This keeps the flexibility to evolve while preventing silent inconsistencies that are costly to clean up later." },
    { question: "Does MongoDB support transactions?", answer: "Yes. Single document operations are atomic, and multi-document transactions are available on replica sets and sharded clusters. They add overhead, so a good model keeps related data together where it can. Where business rules constantly span many records, a relational database may serve better." },
    { question: "When should we shard?", answer: "When measurements show that a single replica set cannot handle the data size or write load, and simpler steps such as better indexes, archiving or a larger instance are exhausted. Because the shard key affects performance for a long time, we analyse query patterns before choosing it." },
    { question: "Can you fix a slow MongoDB application without remodelling?", answer: "Often, at least partly. Adding the right indexes, trimming returned fields, fixing connection handling and restructuring pipelines can help a great deal. If the slowness comes from a model that fights the queries, we explain that and propose a gradual remodelling of the affected collections." },
    { question: "Should we use MongoDB or PostgreSQL?", answer: "Choose by the data and the questions you ask of it. Self-contained, varied documents read as a unit favour MongoDB. Related records, strict integrity and changing reporting favour PostgreSQL, which can also store JSON. We are happy to compare both against your main use cases." },
  ],
  ctaHeading: "Designing or repairing a MongoDB data model? Let us review it with you",
} satisfies EntityPageEntry;
