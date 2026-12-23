import type { EntityPageEntry } from "../types";

export default {
  slug: "java",
  name: "Java",
  title: "Java Development Services for Long-Lived Business Systems",
  h1: "Java development services for systems that must run and evolve for years",
  metaTitle: "Java Development Services | Spring Backends | Torq Studio",
  metaDescription:
    "Java development services for transactional backends, integrations and modernisation with Spring Boot. Learn when Java fits and what it takes to run it well.",
  focusKeyword: "java development services",
  secondaryKeywords: [
    "Spring Boot development",
    "Java application modernisation",
    "JVM backend development",
    "enterprise Java integration",
    "Java microservices",
  ],
  targetAudience:
    "CTOs, architects and operations leaders who run or plan transaction-heavy business systems and need them to stay maintainable",
  eyebrow: "TECHNOLOGY · JAVA",
  subheading:
    "We build and modernise Java backends where correctness, throughput and a long service life matter. The aim is a system that a new engineer can understand and safely change.",
  takeaways: [
    "Java suits transactional, integration-heavy systems that will be maintained by changing teams over many years.",
    "The JVM gives strong runtime performance and excellent diagnostics, at the price of higher memory use and slower startup than some alternatives.",
    "Most trouble in Java systems comes from unclear transaction boundaries, object mapping surprises and layers of abstraction nobody needs.",
    "Old Java applications can usually be upgraded in stages without a rewrite, if tests come before changes.",
  ],
  sections: [
    {
      heading: "Where Java is a sound choice",
      bodyHtml: `
<p>Java is a statically typed language running on the Java Virtual Machine, with a large and stable ecosystem. It is rarely the fashionable choice and often the practical one. Libraries for databases, messaging, security, reporting and payment integration have been exercised in demanding environments for a long time.</p>

<h3>Good fits</h3>
<ul>
  <li><strong>Order, ledger and billing systems</strong> where a half-finished operation would cost money and transactions must be explicit.</li>
  <li><strong>Integration hubs</strong> that connect banks, carriers, ERP systems and internal services through APIs, files and queues.</li>
  <li><strong>High-volume event processing</strong> with sustained load and predictable behaviour.</li>
  <li><strong>Organisations already on the JVM,</strong> where operations, monitoring and hiring are built around it.</li>
</ul>

<h3>Why static typing helps here</h3>
<p>In a large codebase, the compiler catches many mistakes that would otherwise surface in production. Automated refactoring is reliable, so renaming a concept across hundreds of files is routine work. That matters most when the people changing the code are not the people who wrote it. Kotlin, which also runs on the JVM and interoperates with Java, is worth considering for teams that want more concise code without leaving the platform.</p>
`,
    },
    {
      heading: "When not to choose Java",
      bodyHtml: `
<p>Java carries weight, and some projects do not need it.</p>

<h3>Poor fits</h3>
<ul>
  <li><strong>A small prototype</strong> whose main purpose is to test a market idea, where a lighter stack gets feedback sooner.</li>
  <li><strong>Memory-constrained or short-lived processes,</strong> such as tiny command tools or bursty serverless functions. Ahead-of-time native compilation reduces startup and memory cost, but adds build time and restrictions on reflection.</li>
  <li><strong>Data science work,</strong> where <a href="/technologies/python">Python</a> has the richer libraries.</li>
  <li><strong>A simple content or brochure site,</strong> which belongs in a web framework or content system.</li>
</ul>

<h3>Alternatives to weigh</h3>
<p><a href="/technologies/dot-net">.NET</a> covers very similar ground and is the natural pick for teams built around C# and Microsoft tooling. Go is attractive for small infrastructure services that need quick startup and modest memory. Node.js suits teams that want TypeScript from end to end. If you already have a working Java system and competent people, switching language seldom pays for itself.</p>
`,
    },
    {
      heading: "Frameworks and architecture decisions",
      bodyHtml: `
<p>Spring Boot is the most common foundation for new Java services, with Quarkus and Micronaut as alternatives that shift more work to build time for faster startup. We choose based on your team and hosting model.</p>

<h3>Shape of the application</h3>
<p>For most new products we recommend a modular monolith. Modules follow business areas such as ordering, billing or inventory, each with a public interface and private data access. Build tooling or architecture tests can stop one module reaching into another. You get simple deployment and local transactions now, and a clean line to split along later if a part needs independent scaling.</p>

<h3>Decisions that have lasting effect</h3>
<table>
  <thead><tr><th>Question</th><th>Default we lean to</th><th>Reason to differ</th></tr></thead>
  <tbody>
    <tr><td>Concurrency model</td><td>Thread per request, with virtual threads where supported</td><td>Streaming workloads that justify reactive code</td></tr>
    <tr><td>Data access</td><td>JPA for simple writes, explicit SQL for reports</td><td>Complex queries favour a SQL-first library</td></tr>
    <tr><td>Service communication</td><td>HTTP with a defined contract</td><td>Queues when the caller need not wait</td></tr>
    <tr><td>Schema changes</td><td>Versioned migrations with Flyway or Liquibase</td><td>Rarely any</td></tr>
  </tbody>
</table>
<p>Reactive programming deserves caution. It can handle many concurrent streams efficiently, but it makes stack traces and debugging harder. Virtual threads give much of the scalability benefit with ordinary sequential code.</p>
`,
    },
    {
      heading: "Data, transactions and integration",
      bodyHtml: `
<p>The value of a business backend is that records stay correct when things go wrong. This is where careful engineering shows.</p>

<h3>Transaction boundaries</h3>
<p>Annotations make transactions look easy, but they have rules. In Spring, a method calling another method on the same object bypasses the proxy, so the expected transaction may not start. Holding a transaction open while calling an external service ties up database connections and can cascade into an outage. We keep transactions short, around the data changes only, and test the failure paths.</p>

<h3>Object mapping pitfalls</h3>
<ul>
  <li>Lazy loading that fires hundreds of queries while building one response.</li>
  <li>Entities returned directly from APIs, which couples clients to the database and can expose fields by accident.</li>
  <li>Concurrent edits overwriting each other because no version column or locking was used.</li>
</ul>

<h3>Messaging and reliability</h3>
<p>When a change must update the database and publish an event, doing them separately invites mismatch. An outbox table written in the same transaction, then delivered by a separate process, solves this. Consumers must tolerate duplicate messages. Every outbound call needs a timeout, and retries need limits and backoff. Read more in our API integration practices and <a href="/services/system-integration">system integration</a> service.</p>
`,
    },
    {
      heading: "Running Java in production",
      bodyHtml: `
<p>The JVM is one of the most observable runtimes available, provided someone uses the tools.</p>

<h3>What we configure</h3>
<ul>
  <li><strong>Memory limits</strong> that account for more than the heap, so containers are not killed unexpectedly.</li>
  <li><strong>A garbage collector</strong> chosen for the workload, tuned only after measuring.</li>
  <li><strong>Connection pool sizing</strong> based on what the database can serve, not on request volume.</li>
  <li><strong>Health endpoints, metrics and tracing</strong> so a slow request can be followed across services.</li>
  <li><strong>Profiling recordings</strong> available in production for diagnosing latency and memory growth.</li>
</ul>

<h3>Startup and scaling</h3>
<p>A JVM service warms up as code is compiled at runtime, so the first requests after a release may be slower. Readiness checks and gradual rollout handle this. If scale to zero is important, we test startup behaviour early rather than discovering it after launch. Deployment pipelines and infrastructure are part of our <a href="/services/devops">DevOps</a> work.</p>
`,
    },
    {
      heading: "Modernising an existing Java application",
      bodyHtml: `
<p>Many organisations depend on Java systems that run an older runtime, an application server that is expensive to operate and libraries that no longer receive fixes. The business logic is often correct and valuable.</p>

<h3>A staged path</h3>
<ol>
  <li>Make the build repeatable and put the code through automated pipelines.</li>
  <li>Add characterisation tests that record what the system does today, including odd behaviour that users rely on.</li>
  <li>Upgrade the runtime and libraries in steps, handling package renames and removed modules as separate changes.</li>
  <li>Move from a heavy application server to an embedded one where it simplifies operations.</li>
  <li>Extract or replace individual capabilities only when there is a concrete reason, such as scaling or release independence.</li>
</ol>

<h3>What we advise against</h3>
<p>Splitting a tangled monolith into many services before untangling it usually produces a distributed tangle, with network failures added. Rewriting everything at once freezes features for a long time and risks losing rules that were never written down. The guide to <a href="/blog/legacy-system-modernization-strategy">modernising legacy systems</a> sets out how to sequence the work.</p>
`,
    },
    {
      heading: "Quality and maintainability",
      bodyHtml: `
<p>Java codebases tend to age through ceremony: interfaces with one implementation, mappers between nearly identical objects and configuration nobody remembers. We keep design proportionate.</p>

<h3>Practices we use</h3>
<ul>
  <li>Plain classes and records before patterns, with abstraction added when a second real case appears.</li>
  <li>Unit tests for rules and integration tests against real databases and brokers in containers.</li>
  <li>Static analysis and dependency vulnerability scanning in the pipeline.</li>
  <li>Short decision records that explain why a choice was made.</li>
  <li>Code review that asks whether the next engineer will understand it.</li>
</ul>
<p>Security follows the same discipline: established authentication libraries, parameterised queries, no unsafe deserialisation of untrusted data and prompt patching of logging and web libraries. Testing depth is matched to risk, as described in our <a href="/blog/software-testing-strategy">software testing strategy</a>.</p>
`,
    },
    {
      heading: "Scoping and estimating a Java project",
      bodyHtml: `
<p>Estimates for Java work go wrong when they count screens and ignore rules, integrations and data. We look at all of them before giving a figure, and we say which parts are still uncertain.</p>

<h3>What has the largest effect on effort</h3>
<ul>
  <li><strong>Number and quality of integrations.</strong> A partner with clear documentation and a test environment is a small task. One that exchanges undocumented files and can only be tested live is not.</li>
  <li><strong>Depth of business rules.</strong> Pricing, eligibility, tax handling and approval chains take longer to agree than to code, so we need access to someone who owns them.</li>
  <li><strong>State of existing code and data.</strong> Missing tests, shared database tables and stored procedures that hold logic all add investigation time.</li>
  <li><strong>Availability and audit needs.</strong> Zero-downtime releases, detailed history and segregation of duties shape the design from the start.</li>
</ul>

<h3>How a first stage might look</h3>
<p>Take an order management backend that must receive orders, reserve stock and notify an accounting system. We would first build one order type end to end: the API, the stock reservation inside a transaction, the outbox record and a consumer that posts to accounting. That thin path exposes the hard questions early, such as what happens when accounting is unavailable, whether a repeated request creates a second order and who resolves a failed message. Later stages add order types, returns and reporting on a base that has already been exercised.</p>

<h3>What we ask from you</h3>
<p>A decision maker who can settle rule questions, access to test environments for connected systems and examples of the awkward cases your staff handle by hand today. Those exceptions often matter more than the normal path, and they are rarely written down. Agreeing early how each one should be handled avoids rework near the release date.</p>
`,
    },
  ],
  featuresHeading: "What our Java development services include",
  features: [
    { title: "Spring Boot backends", description: "Modular services with clear business boundaries, documented APIs, validation, security and versioned database migrations." },
    { title: "Transactional workflows", description: "Ordering, billing and ledger logic with explicit transaction boundaries, concurrency control and audit history." },
    { title: "System integration", description: "Connections to partners and internal platforms over APIs, files and message queues, with retries and reconciliation." },
    { title: "Runtime upgrades", description: "Staged movement to supported Java and framework releases, backed by tests that capture current behaviour." },
    { title: "Performance diagnosis", description: "Profiling, query analysis, pool and memory tuning driven by measurement of the real workload." },
    { title: "Delivery and observability", description: "Automated builds, container packaging, gradual rollout, metrics, tracing and useful alerts." },
  ],
  process: [
    { title: "Review the system and goals", description: "We read the code or requirements, identify critical transactions and note operational pain before proposing any change." },
    { title: "Agree the architecture", description: "We settle module boundaries, data ownership, integration contracts and hosting, and record the reasons." },
    { title: "Deliver in increments", description: "Working features ship behind tests, with demonstrations and review of risk at each step." },
    { title: "Verify under load and failure", description: "We exercise peak traffic, partner outages and duplicate messages before release." },
    { title: "Release and transfer", description: "We roll out gradually, document operations and help your engineers take ownership." },
  ],
  faqs: [
    { question: "Is Java still a good choice for new projects?", answer: "Yes, for systems with substantial business rules, transactions and integrations that will live for a long time. The language and frameworks continue to develop. For a quick experiment or a small content site, a lighter stack is usually better. We recommend based on the workload and your team." },
    { question: "Do you recommend microservices for Java systems?", answer: "Not by default. A modular monolith is simpler to build, test, deploy and debug. Separate services make sense when teams need independent release cycles or one capability has very different scaling or availability needs. Good module boundaries keep that option open without paying its cost early." },
    { question: "Can you upgrade an old Java application without stopping feature work?", answer: "In most cases. We make upgrades in small, releasable steps and keep them in the main branch, so feature work continues alongside. Some jumps involve removed modules or renamed packages that need focused effort, and we identify those during the initial review." },
    { question: "Should we use Java or Kotlin?", answer: "Both run on the JVM and share libraries. Java is widely known and increasingly concise. Kotlin adds null safety in the type system and less boilerplate, but your maintainers need to know it. A mixed codebase is possible, though we prefer one language per module to keep reading easy." },
    { question: "How do you handle performance problems in a Java system?", answer: "We measure first. Profiling, query logs and traces usually point to database access patterns, blocking calls or pool exhaustion rather than the language. We fix the confirmed cause, verify the effect under realistic load and only then consider memory or collector tuning." },
  ],
  ctaHeading: "Building or modernising a Java system? Tell us what it has to do",
} satisfies EntityPageEntry;
