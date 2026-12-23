import type { EntityPageEntry } from "../types";

export default {
  slug: "azure",
  name: "Azure",
  title: "Azure Development Services for Microsoft-Centred Businesses",
  h1: "Azure development services that fit your Microsoft estate and your budget",
  metaTitle: "Azure Development Services | Apps, Identity & Cloud",
  metaDescription:
    "Azure development services for applications, integration, Entra ID sign-in and migration. Learn how to pick the right Azure services and avoid common traps.",
  focusKeyword: "azure development services",
  secondaryKeywords: [
    "Azure application development",
    "Azure migration",
    "Microsoft Entra ID integration",
    "Azure Functions development",
    "Bicep infrastructure as code",
  ],
  targetAudience:
    "IT and product leaders in organisations using Microsoft 365, Windows servers or .NET who want to build or move workloads in the cloud",
  eyebrow: "TECHNOLOGY · AZURE",
  subheading:
    "We build and migrate applications on Microsoft Azure, connecting them to the identity, data and collaboration tools your staff already use, with governance in place from the start.",
  takeaways: [
    "Azure is often the practical cloud when your identity, licensing and operations already run on Microsoft products.",
    "Subscriptions, resource groups, role assignments and policy need a design before the first application is deployed.",
    "App Service and Container Apps cover many web workloads without the overhead of running Kubernetes.",
    "Lifting servers as they are can be a valid first step, but it rarely delivers savings without later changes.",
  ],
  sections: [
    {
      heading: "Why organisations choose Azure",
      bodyHtml: `
<p>The strongest reason is usually not a single service. It is fit. If your staff sign in through Microsoft, your databases are SQL Server and your developers write C#, Azure connects to all of that with less friction than building bridges from elsewhere.</p>

<h3>Common starting points</h3>
<ul>
  <li><strong>Internal applications</strong> that should use the same sign-in and access groups as email and Teams.</li>
  <li><strong>Server estates</strong> with ageing hardware or an expiring data centre arrangement.</li>
  <li><strong>Existing .NET products</strong> that need managed hosting and automated releases.</li>
  <li><strong>Integration needs</strong> between line-of-business systems, partners and Microsoft 365.</li>
</ul>

<h3>Not only for Microsoft technology</h3>
<p>Azure runs Linux, containers, PostgreSQL, Python and Node.js perfectly well. You do not need to rewrite anything in <a href="/technologies/dot-net">.NET</a> to use it. The platform choice and the language choice are separate questions, and we treat them that way.</p>
`,
    },
    {
      heading: "Governance before the first deployment",
      bodyHtml: `
<p>Many Azure estates become confusing because everything was created in one subscription by whoever needed it. A light structure prevents that.</p>

<h3>The foundation</h3>
<ul>
  <li><strong>Subscriptions</strong> separate production from development and give clean billing boundaries.</li>
  <li><strong>Resource groups</strong> hold the parts of one workload that share a lifecycle.</li>
  <li><strong>Naming and tags</strong> identify environment, owner and cost centre.</li>
  <li><strong>Role-based access</strong> assigned to groups rather than individuals, with elevated roles granted only when needed.</li>
  <li><strong>Azure Policy</strong> to restrict regions, require encryption or block public endpoints.</li>
  <li><strong>Budgets and alerts</strong> so spending is noticed within days, not at month end.</li>
</ul>

<h3>Keep it proportionate</h3>
<p>Microsoft publishes landing zone guidance designed for large organisations. A small company can take the principles without the full structure. We size governance to the number of teams, workloads and compliance duties you actually have, and leave room to grow.</p>
`,
    },
    {
      heading: "Choosing application services",
      bodyHtml: `
<p>Several services can host the same application. The differences show up in operations.</p>

<h3>Hosting choices</h3>
<table>
  <thead><tr><th>Service</th><th>Use it for</th><th>Consider instead when</th></tr></thead>
  <tbody>
    <tr><td>App Service</td><td>Web apps and APIs with simple deployment</td><td>You run many cooperating containers</td></tr>
    <tr><td>Container Apps</td><td>Containerised services that scale with events</td><td>You need direct Kubernetes control</td></tr>
    <tr><td>Azure Kubernetes Service</td><td>Large platforms with skilled operators</td><td>A small team would spend its time on the cluster</td></tr>
    <tr><td>Functions</td><td>Triggers, schedules and glue code</td><td>Work is long running or latency sensitive</td></tr>
    <tr><td>Virtual machines</td><td>Software that cannot be changed</td><td>A managed service already does the job</td></tr>
  </tbody>
</table>

<h3>Data services</h3>
<p>Azure SQL Database fits teams coming from SQL Server, though a few server-level features differ, which is when SQL Managed Instance helps. Managed PostgreSQL is a good open source option. Cosmos DB serves globally distributed, key-oriented workloads, but partition key and consistency choices strongly affect cost and behaviour, so we would not use it by habit.</p>
`,
    },
    {
      heading: "Identity and integration",
      bodyHtml: `
<p>This is where Azure projects often deliver the most visible value: people stop keeping separate passwords, and systems stop needing spreadsheets to talk to each other.</p>

<h3>Sign-in with Microsoft Entra ID</h3>
<p>We use standard protocols, OpenID Connect and OAuth, so users sign in with their work account and access follows their groups or app roles. For customer-facing products, external identity is a different design with its own registration, consent and account recovery needs, and we plan it separately. Services authenticate to each other with managed identities, which removes stored passwords from configuration.</p>

<h3>Moving messages and data</h3>
<ul>
  <li><strong>Service Bus</strong> for reliable business messages with ordering options and dead lettering.</li>
  <li><strong>Event Grid</strong> for notifications that something changed.</li>
  <li><strong>Logic Apps</strong> for connector-based workflows that are largely configuration.</li>
  <li><strong>API Management</strong> when several consumers need a governed front door, worth its cost only at some scale.</li>
</ul>
<p>Complex logic belongs in tested code rather than in a visual designer that is hard to review. Our <a href="/services/system-integration">system integration</a> service covers these patterns.</p>
`,
    },
    {
      heading: "Migration without unpleasant surprises",
      bodyHtml: `
<p>Moving to the cloud changes where software runs. It does not by itself improve the software.</p>

<h3>Paths for each workload</h3>
<ol>
  <li><strong>Retire</strong> what nobody uses.</li>
  <li><strong>Keep</strong> what must stay, for now or for good.</li>
  <li><strong>Rehost</strong> onto virtual machines when time is short.</li>
  <li><strong>Replatform</strong> to managed databases or app hosting with limited changes.</li>
  <li><strong>Refactor</strong> only where the business benefit justifies it.</li>
</ol>

<h3>Things to check early</h3>
<p>Hidden dependencies such as file shares, hard-coded server names, scheduled tasks and old authentication methods cause most cut-over trouble. Latency between a moved application and an unmoved database can be severe. Licensing terms can change the cost picture, so confirm them with your licensing provider. We rehearse data movement, agree a rollback point and keep the old environment until results are verified. A <a href="/blog/data-migration-checklist">data migration checklist</a> helps keep this honest.</p>
`,
    },
    {
      heading: "Delivery, monitoring and cost",
      bodyHtml: `
<p>We define infrastructure in Bicep or Terraform and release through GitHub Actions or Azure DevOps, whichever your team already uses. Pipelines authenticate with federated credentials instead of stored secrets.</p>

<h3>Seeing what happens</h3>
<p>Azure Monitor and Application Insights collect requests, dependencies, errors and traces. We set retention deliberately and filter noisy telemetry, because ingestion is charged and dashboards full of noise are ignored. Alerts point at user-visible symptoms such as failed requests or growing queues.</p>

<h3>Cost habits</h3>
<ul>
  <li>Size services from measured use and review after launch.</li>
  <li>Stop or scale down non-production resources outside working hours where possible.</li>
  <li>Watch premium tiers chosen only for one feature.</li>
  <li>Delete orphaned disks, addresses and test resources.</li>
  <li>Consider reservations once usage is predictable.</li>
</ul>
<p>Release discipline is described further under <a href="/services/devops">DevOps</a>.</p>
`,
    },
    {
      heading: "Failure modes and when to choose otherwise",
      bodyHtml: `
<p>Knowing where projects go wrong is as useful as knowing the services.</p>

<h3>What we watch for</h3>
<ul>
  <li>Everyone holding the Owner role because it was quicker.</li>
  <li>Client secrets that expire without anyone tracking them, taking sign-in down.</li>
  <li>Databases exposed to the public internet with a broad firewall rule.</li>
  <li>A single region and untested backups treated as disaster recovery.</li>
  <li>Portal changes that drift from the infrastructure code.</li>
</ul>

<h3>When Azure is not the obvious answer</h3>
<p>If your team's experience and existing systems are on <a href="/technologies/aws">AWS</a>, moving gains little and costs a lot of learning. A very small application may be happier on a simple managed platform. And some business needs are better met by configuring Microsoft 365 or buying a product than by building at all. We say so when that is the case. Where custom work is justified, our <a href="/services/cloud-consulting">cloud consulting</a> engagement settles the architecture and priorities first.</p>
`,
    },
    {
      heading: "An example design: an internal approvals application",
      bodyHtml: `
<p>Suppose staff raise purchase requests that managers approve, finance checks and an accounting system records. This is a common shape, and it shows how the pieces fit.</p>

<h3>A sensible design</h3>
<ul>
  <li>A web application and API on App Service, with a staging slot so a release can be warmed up and then swapped in.</li>
  <li>Sign-in through Entra ID, with app roles for requester, approver and finance, assigned to existing groups.</li>
  <li>Azure SQL Database or managed PostgreSQL for requests, decisions and a history of who did what and when.</li>
  <li>Blob Storage for quotations and invoices, with access granted per request rather than through public links.</li>
  <li>A Service Bus queue between the application and the accounting system, so an outage there does not block approvals.</li>
  <li>A function that sends reminders for requests left waiting.</li>
  <li>Application Insights to show failures and slow requests.</li>
</ul>

<h3>Questions that shape the build</h3>
<p>Who approves when a manager is away? Can an approved request be changed, and does that restart approval? What should happen if accounting rejects a record? How long must attachments be retained? These answers affect the data model far more than the choice of hosting service, so we settle them first.</p>

<h3>Do you need custom code at all</h3>
<p>If the process is short and standard, a low-code workflow inside your existing Microsoft licences may be enough. A custom application is worth it when the rules are intricate, volumes are significant, people outside your organisation take part or the workflow must connect closely with other systems. We would test that question against your real process before proposing a build, and we would check licence terms for any premium connectors the low-code route would need.</p>

<h3>How we would release and check it</h3>
<p>We would ship the smallest useful path first: one request type, one approval level and the record sent to accounting. A pilot group uses it alongside the current process, and we compare outcomes before switching everyone over. During the pilot we watch for requests that stall, notifications that go unnoticed and fields people fill in with workarounds, since each points to a gap in the design. Access reviews matter too. When someone changes role or leaves, their approval rights should follow from group membership, so nobody has to remember to edit the application.</p>
`,
    },
  ],
  featuresHeading: "What our Azure development services include",
  features: [
    { title: "Application development", description: "Web applications and APIs on App Service, Container Apps or Functions, chosen to suit your team and load." },
    { title: "Identity integration", description: "Single sign-on with Microsoft Entra ID, role-based access and managed identities between services." },
    { title: "Cloud migration", description: "Workload assessment, staged movement, rehearsed data transfer and a defined rollback point." },
    { title: "Governance setup", description: "Subscription layout, access groups, policies, tagging and budget alerts sized to your organisation." },
    { title: "Integration", description: "Service Bus, events and APIs linking business systems, partners and Microsoft 365." },
    { title: "Pipelines and monitoring", description: "Infrastructure as code, automated releases, telemetry and actionable alerts." },
  ],
  process: [
    { title: "Assess your estate", description: "We list workloads, identities, dependencies, licences and constraints, then rank what matters." },
    { title: "Design the foundation", description: "We agree governance, networking and access before creating application resources." },
    { title: "Pilot one workload", description: "A contained application proves the pipeline, security model and cost assumptions." },
    { title: "Roll out in waves", description: "Further workloads follow with rehearsed cut-overs and checks against expected results." },
    { title: "Operate and improve", description: "We review spend, alerts and access, and transfer knowledge to your staff." },
  ],
  faqs: [
    { question: "Do we need to rewrite our applications to move to Azure?", answer: "Usually not. Many applications can run on virtual machines, or on managed hosting with modest changes. A rewrite is justified only when the current design blocks something the business needs. We assess each application separately and explain what each path gains and costs." },
    { question: "Is Azure only for Windows and .NET?", answer: "No. Azure supports Linux, containers, open source databases and most popular languages. The advantage for Microsoft users comes from identity, licensing and tooling integration, not from any limit on other technology. A mixed estate is normal and can be run well." },
    { question: "Can users sign in with their existing work accounts?", answer: "Yes. Applications can use Microsoft Entra ID through standard sign-in protocols, so people use their work account and your existing policies such as multi-factor authentication apply. Access inside the application can follow groups or application roles managed by your administrators." },
    { question: "How should we estimate Azure running costs?", answer: "We model the expected usage of compute, database, storage, data transfer and telemetry with the provider's pricing tools, then set budgets and compare against actual bills in the first months. Estimates made before real traffic exists are approximate, so we plan a review." },
    { question: "Who will manage the environment afterwards?", answer: "Your team can, using the infrastructure code and runbooks we leave behind. If you prefer, we can provide ongoing support for updates, cost reviews and incident help. In either case the subscriptions stay under your organisation's ownership." },
  ],
  ctaHeading: "Planning work on Azure? Share your setup and goals with us",
} satisfies EntityPageEntry;
