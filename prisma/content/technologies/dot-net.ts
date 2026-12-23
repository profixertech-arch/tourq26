import type { EntityPageEntry } from "../types";

export default {
  slug: "dot-net",
  name: ".NET",
  title: ".NET Development Services: ASP.NET Core Apps and Migration",
  h1: ".NET development services for new applications and Framework migrations",
  metaTitle: ".NET Development Services | ASP.NET Core | Torq Studio",
  metaDescription:
    ".NET development services with C# and ASP.NET Core: business applications, APIs, hosting and migration from .NET Framework. See our approach and trade-offs.",
  focusKeyword: ".net development services",
  secondaryKeywords: [
    "ASP.NET Core development",
    "C# development",
    ".NET Framework migration",
    "Entity Framework Core",
    "Blazor development",
  ],
  targetAudience:
    "Businesses with Microsoft-based operations, and teams that own an older .NET Framework application they need to move forward",
  eyebrow: "TECHNOLOGY · .NET",
  subheading:
    "We build C# applications and APIs on modern .NET, and help teams move older Windows-bound systems to a supported, cross-platform foundation in manageable steps.",
  takeaways: [
    "Modern .NET is cross-platform and runs well on Linux and in containers, which is quite different from the older Windows-only .NET Framework.",
    "It is a natural fit where staff already use Microsoft identity, Office and SQL Server, or where the team knows C#.",
    "Framework to modern .NET migration is rarely a single recompile. Web Forms screens and some server technologies need redesign.",
    "Good dependency injection, disciplined data access and correct async code prevent most production problems.",
  ],
  sections: [
    {
      heading: "What .NET is good at",
      bodyHtml: `
<p>.NET is Microsoft's open source development platform, most often used with C#. The modern runtime runs on Linux, Windows and macOS, performs well for web workloads and ships with a consistent set of libraries for configuration, logging, dependency injection and web hosting. That consistency means fewer decisions about plumbing and more time on your actual problem.</p>

<h3>Situations where it fits well</h3>
<ul>
  <li><strong>Line-of-business applications</strong> with many forms, approvals, roles and reports.</li>
  <li><strong>APIs and backends</strong> for web and mobile clients, including high request volumes.</li>
  <li><strong>Microsoft-centred organisations</strong> that sign in with Microsoft Entra ID and rely on SQL Server, Teams or SharePoint.</li>
  <li><strong>Windows integration,</strong> such as desktop utilities or services that talk to Windows-only hardware and software.</li>
  <li><strong>Background services</strong> that process queues, files or scheduled work.</li>
</ul>

<h3>The language</h3>
<p>C# is statically typed, expressive and well supported by editors. Features such as nullable reference types, records and pattern matching help express business rules clearly and catch missing values early, provided warnings are taken seriously and not suppressed.</p>
`,
    },
    {
      heading: "Framework and modern .NET are not the same thing",
      bodyHtml: `
<p>Naming causes real confusion. <strong>.NET Framework</strong> is the older Windows platform. <strong>Modern .NET</strong>, previously called .NET Core, is its cross-platform successor and where new development happens. Framework applications can continue to run on Windows, but they do not gain the newer performance, hosting and language support.</p>

<h3>What typically moves cleanly</h3>
<ul>
  <li>Plain class libraries holding business rules, often with small changes.</li>
  <li>Web API controllers, after updating routing, configuration and filters.</li>
  <li>Data access, with care around behaviour differences in the object mapper.</li>
</ul>

<h3>What needs redesign</h3>
<ul>
  <li><strong>Web Forms</strong> has no direct equivalent. Pages must be rebuilt, commonly in Razor Pages, Blazor or a JavaScript frontend over an API.</li>
  <li><strong>WCF services</strong> may move to REST or gRPC, or to community-maintained server libraries, depending on who consumes them.</li>
  <li><strong>Windows Workflow, AppDomains and remoting</strong> need different approaches.</li>
  <li><strong>Third-party controls</strong> without a modern release must be replaced.</li>
</ul>
<p>We inventory these before estimating. A migration plan that ignores them is a plan for surprises.</p>
`,
    },
    {
      heading: "A migration path that keeps the business running",
      bodyHtml: `
<p>Freezing features for a long rewrite is risky. We prefer to move one slice at a time while the old application stays live.</p>

<h3>Steps we would follow</h3>
<ol>
  <li>Catalogue screens, jobs, integrations and dependencies, and remove what is no longer used.</li>
  <li>Add tests around important calculations and workflows.</li>
  <li>Separate business logic from web pages into libraries that both old and new hosts can reference.</li>
  <li>Place a reverse proxy in front, so individual routes can be served by the new application while others remain on the old one.</li>
  <li>Move routes in order of value and risk, checking results against the old behaviour.</li>
  <li>Retire the Framework application once nothing depends on it.</li>
</ol>

<h3>Shared state is the awkward part</h3>
<p>Sign-in, session data and caches that both applications touch need an explicit plan. So does the database, which usually stays shared during the transition and therefore must change in backward-compatible steps. See our <a href="/services/legacy-modernization">legacy modernization</a> service and the guide to refactoring, rewriting or gradually replacing a system.</p>
`,
    },
    {
      heading: "Architecture and interface choices",
      bodyHtml: `
<p>We keep structure proportionate. A small internal system does not need the layering of a large platform.</p>

<h3>Choosing the interface technology</h3>
<table>
  <thead><tr><th>Option</th><th>Suits</th><th>Watch for</th></tr></thead>
  <tbody>
    <tr><td>Razor Pages or MVC</td><td>Form-driven applications rendered on the server</td><td>Limited rich interactivity without extra script</td></tr>
    <tr><td>Blazor</td><td>Teams wanting interactive screens in C#</td><td>Server mode depends on a live connection; browser mode has a larger first download</td></tr>
    <tr><td>API plus React</td><td>Rich or public-facing interfaces</td><td>Two codebases and a contract to maintain</td></tr>
  </tbody>
</table>
<p>For public products with demanding interfaces we often pair an ASP.NET Core API with <a href="/technologies/react">React</a>. For internal tools, server rendering or Blazor can be faster to deliver and easier to keep.</p>

<h3>Inside the application</h3>
<p>Organising code by feature, with each folder holding its endpoint, rules and data access, tends to be easier to navigate than strict horizontal layers. Extra indirection such as mediator libraries or generic repositories over Entity Framework is added only when it solves a problem you actually have.</p>
`,
    },
    {
      heading: "Data access, async code and common failures",
      bodyHtml: `
<p>A handful of mistakes account for many incidents in .NET services. We review for them deliberately.</p>

<h3>Entity Framework Core</h3>
<p>It is productive and safe for most writes, but queries should be checked. Loading whole entities for a list screen, lazy loading inside loops and filtering in memory after fetching a table are frequent causes of slowness. Read-only queries should not track changes, and complex reporting may be better in SQL or with a lightweight mapper. Concurrency tokens prevent one user silently overwriting another.</p>

<h3>Asynchronous code</h3>
<ul>
  <li>Blocking on a task with <strong>.Result</strong> or <strong>.Wait()</strong> can exhaust the thread pool and stall the whole service.</li>
  <li>Creating a new HTTP client for each call can exhaust sockets; use the client factory.</li>
  <li>Fire-and-forget work inside a request is lost on restart; send it to a durable queue or hosted service.</li>
</ul>

<h3>Dependency lifetimes</h3>
<p>A singleton that captures a scoped database context causes strange, intermittent errors under load. Scope validation during development catches much of this. These are ordinary engineering details, and they decide whether a system is calm or fragile.</p>
`,
    },
    {
      heading: "Hosting, security and operations",
      bodyHtml: `
<p>.NET is often associated with Azure, and the integration there is good, but it is not a requirement.</p>

<h3>Hosting options</h3>
<ul>
  <li>Managed web hosting for a straightforward application and small operations team.</li>
  <li>Containers on a managed service when you need several services or portability.</li>
  <li>Serverless functions for event-driven and intermittent work.</li>
  <li>Windows servers where a dependency truly requires them.</li>
</ul>
<p>We compare these against your existing contracts and skills. Our <a href="/technologies/azure">Azure</a> page covers the Microsoft route, and the same applications can run on AWS in containers.</p>

<h3>Security and observability</h3>
<p>We use the built-in authentication and authorisation system with policy-based rules, delegate sign-in to an identity provider rather than storing passwords where possible, keep secrets in a managed vault and scan packages for known vulnerabilities. Structured logging, metrics and distributed tracing through open standards let you follow a request without attaching a debugger to production.</p>
`,
    },
    {
      heading: "When another platform is the better call",
      bodyHtml: `
<p>.NET is capable, but it is not automatically the answer.</p>

<h3>Look elsewhere if</h3>
<ul>
  <li>Your core work is model training or heavy data science, where <a href="/technologies/python">Python</a> is stronger.</li>
  <li>Your engineers and existing services are built around Java or TypeScript and there is no Microsoft dependency to gain from.</li>
  <li>You need one mobile codebase and your team favours Flutter or React Native. .NET offers cross-platform mobile tooling, but its community is smaller.</li>
  <li>The need is a marketing site or a simple shop, where an existing product will cost far less than custom code.</li>
</ul>

<h3>Buy or build</h3>
<p>For common functions such as accounting or payroll, buying and integrating is usually wiser than building. Custom development pays off where your process is the thing that sets you apart. Our <a href="/blog/build-vs-buy-software-decision-framework">build or buy framework</a> helps with that decision, and <a href="/services/custom-software-development">custom software development</a> describes how we work when building is right.</p>
`,
    },
    {
      heading: "Testing, release and estimating effort",
      bodyHtml: `
<p>A .NET project is predictable when tests, delivery and scope are dealt with from the beginning and not left for the final weeks.</p>

<h3>How we test</h3>
<ul>
  <li><strong>Unit tests</strong> for calculations and rules, with no database or web server involved.</li>
  <li><strong>Integration tests</strong> that start the application in memory and run requests against a real database engine in a container, so query behaviour and constraints are genuine.</li>
  <li><strong>Comparison tests</strong> during migration, sending the same inputs to old and new endpoints and examining differences.</li>
  <li><strong>A small set of browser tests</strong> for the journeys that would stop the business if they broke.</li>
</ul>

<h3>Releasing safely</h3>
<p>The pipeline builds once, runs checks and promotes the same package to each environment. Database migrations are generated, reviewed as SQL and applied as a controlled step, not automatically by every application instance at startup. Feature flags let unfinished parts ship switched off, which keeps branches short and avoids a single large release.</p>

<h3>What drives effort</h3>
<p>For new applications, the number of roles, workflows, integrations and reports matters most. For migrations, the deciding factors are how much logic sits inside page code, how many third-party components lack a modern equivalent, how shared sign-in and session state work and whether anyone can confirm what the old system should do in unusual cases. We review a representative part of the solution before estimating, because a screen count alone says very little. Where uncertainty remains, we would migrate one meaningful slice first and use what it teaches us to plan the rest, rather than commit to a detailed plan built on guesses.</p>

<h3>What you keep at the end</h3>
<p>Source code and pipelines live in your repositories. You receive instructions for building and running the solution from a clean machine, a short record of architectural decisions and runbooks for releases, rollback and common faults. Package versions are recorded so that another engineer can reproduce the build. We would also note which runtime releases have long or short support windows, so that upgrades are planned as routine work instead of becoming another migration project several years later.</p>
`,
    },
  ],
  featuresHeading: "What our .NET development services include",
  features: [
    { title: "ASP.NET Core applications", description: "Business applications with roles, approvals, validation, reporting and audit history, rendered on the server or with a separate frontend." },
    { title: "APIs and services", description: "Typed, documented REST or gRPC interfaces with versioning, authorisation and consistent error handling." },
    { title: "Framework migration", description: "Inventory, risk assessment and route-by-route movement from .NET Framework to supported modern .NET." },
    { title: "Microsoft integration", description: "Single sign-on with Entra ID and connections to SQL Server, Microsoft 365 and other business systems." },
    { title: "Performance review", description: "Query analysis, async and memory fixes and load testing focused on the slow paths users feel." },
    { title: "Pipelines and hosting", description: "Automated build, test and release to cloud or on-premises environments, with monitoring and rollback." },
  ],
  process: [
    { title: "Assess", description: "We review goals or the existing solution, its dependencies and the constraints set by your infrastructure and users." },
    { title: "Plan the shape", description: "We choose interface, data access and hosting options, and for migrations agree the order of slices." },
    { title: "Build and verify", description: "Features are delivered in small increments with automated tests and comparison against current behaviour where one exists." },
    { title: "Release gradually", description: "We route traffic in stages, watch errors and latency, and keep a way back." },
    { title: "Support and hand over", description: "Documentation, runbooks and pairing give your team confidence to maintain the system." },
  ],
  faqs: [
    { question: "Does modern .NET require Windows?", answer: "No. Modern .NET runs on Linux, macOS and Windows, and is commonly deployed in Linux containers. Some libraries and desktop interface technologies remain Windows only, so we check your dependencies before deciding where an application will run." },
    { question: "Can you migrate our Web Forms application?", answer: "Yes, but the screens have to be rebuilt because modern .NET does not include Web Forms. We move business logic into shared libraries, then replace pages gradually behind a proxy so users keep working. The effort depends on how much logic currently lives inside the page code." },
    { question: "Is .NET open source and free to use?", answer: "The modern runtime, libraries and ASP.NET Core are open source and free to use. Costs can still come from commercial development tools, third-party components, database licences such as SQL Server editions and cloud hosting. We list these during planning so they are not a late surprise." },
    { question: "Do we have to use SQL Server with .NET?", answer: "No. Entity Framework Core and other libraries work well with PostgreSQL, MySQL, SQLite and others. SQL Server is a good choice when you already license and operate it. Otherwise PostgreSQL is a common and capable option. We choose based on operations and cost as much as features." },
    { question: "Should we use Blazor or a JavaScript framework?", answer: "Blazor is attractive for internal applications when your team works in C#. A JavaScript framework is usually stronger for public interfaces that need a large component ecosystem, quick first load and hiring flexibility. We can prototype a representative screen if the decision is close." },
  ],
  ctaHeading: "Starting a .NET project or facing a migration? Let us look at it together",
} satisfies EntityPageEntry;
