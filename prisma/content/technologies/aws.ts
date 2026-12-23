import type { EntityPageEntry } from "../types";

export default {
  slug: "aws",
  name: "AWS",
  title: "AWS Development Services: Architecture, Build and Cost Control",
  h1: "AWS development services for secure, operable and cost-aware systems",
  metaTitle: "AWS Development Services | Cloud Architecture & Build",
  metaDescription:
    "AWS development services for architecture, serverless and container builds, migration, security and cost control. Learn which services fit and what to avoid.",
  focusKeyword: "aws development services",
  secondaryKeywords: [
    "AWS architecture",
    "serverless development on AWS",
    "AWS migration",
    "AWS cost optimisation",
    "infrastructure as code on AWS",
  ],
  targetAudience:
    "Founders and engineering leads who are launching on AWS, moving to it, or unhappy with the cost and complexity of what they already run",
  eyebrow: "TECHNOLOGY · AWS",
  subheading:
    "We design and build applications on Amazon Web Services with a small set of well-understood services, infrastructure defined in code and clear ownership of cost and security.",
  takeaways: [
    "AWS offers many ways to do the same job. The skill is choosing the fewest services that meet your real requirements.",
    "Account structure, identity and permissions should be set up first, because they are painful to fix later.",
    "Serverless suits uneven and event-driven load; containers suit steady services and portability.",
    "Unexpected bills usually come from idle resources, data transfer and logging volume, all of which can be watched from the start.",
  ],
  sections: [
    {
      heading: "What we do on AWS, and who it helps",
      bodyHtml: `
<p>Amazon Web Services is a large catalogue of infrastructure and managed services. That breadth is useful and also a trap: it is easy to assemble an architecture that no one on the team can explain. We aim for the opposite.</p>

<h3>Typical engagements</h3>
<ul>
  <li><strong>A new product</strong> that needs environments, a delivery pipeline and a sensible base to grow from.</li>
  <li><strong>A migration</strong> from a single server, shared hosting or a data centre.</li>
  <li><strong>A rescue</strong> of an account where resources were clicked together by hand and the bill keeps rising.</li>
  <li><strong>A security or reliability uplift</strong> before a customer review or a busy season.</li>
</ul>

<h3>What you should expect</h3>
<p>An architecture diagram that matches reality, infrastructure you can recreate from code, access that follows least privilege, alerts that reach a named person and a plain explanation of where the money goes. AWS operates under a shared responsibility model: the provider secures the underlying cloud, while you remain responsible for your configuration, identities, data and application code. Much of our work sits on your side of that line. Strategy and provider selection are covered by our <a href="/services/cloud-consulting">cloud consulting</a> service.</p>
`,
    },
    {
      heading: "Picking compute: serverless, containers or servers",
      bodyHtml: `
<p>This is usually the first real decision, and it shapes cost, operations and local development.</p>

<h3>The main options</h3>
<table>
  <thead><tr><th>Option</th><th>Works well for</th><th>Limits to plan for</th></tr></thead>
  <tbody>
    <tr><td>Lambda</td><td>Event handlers, uneven traffic, glue between services</td><td>Execution time limit, cold starts, connection handling to databases</td></tr>
    <tr><td>ECS with Fargate</td><td>Web services and workers in containers without managing hosts</td><td>Pays for running tasks even when quiet</td></tr>
    <tr><td>EKS</td><td>Teams already committed to Kubernetes with many services</td><td>Significant operational overhead and upgrades</td></tr>
    <tr><td>EC2</td><td>Special software, licensing or hardware needs</td><td>You patch and scale the machines</td></tr>
  </tbody>
</table>

<h3>How we choose</h3>
<p>For a typical web product, containers on ECS with Fargate are a calm middle ground. Lambda is excellent for file processing, scheduled jobs and webhooks. We suggest <a href="/technologies/kubernetes">Kubernetes</a> only when there is a team able to run it and a reason that simpler options cannot meet. Mixing models is fine when each piece has a clear purpose.</p>
`,
    },
    {
      heading: "Data, storage and messaging",
      bodyHtml: `
<p>Compute can be swapped later with moderate effort. Data choices are harder to reverse.</p>

<h3>Databases</h3>
<p>For most business applications we start with a managed relational database, RDS or Aurora, usually <a href="/technologies/postgresql">PostgreSQL</a> compatible. It handles joins, constraints and ad hoc questions. DynamoDB is a strong choice for very high, predictable key-based access, but you must know your query patterns in advance, and new questions can require new indexes or a redesign. We do not choose it merely because it is serverless.</p>

<h3>Files and objects</h3>
<p>S3 holds uploads, exports, backups and static assets. Public access stays blocked unless there is a deliberate reason, with time-limited links for private downloads and lifecycle rules to move or expire old objects.</p>

<h3>Queues and events</h3>
<ul>
  <li><strong>SQS</strong> for work that must be done reliably, with a dead letter queue for messages that keep failing.</li>
  <li><strong>SNS</strong> or <strong>EventBridge</strong> to tell several consumers that something happened.</li>
  <li><strong>Step Functions</strong> when a multi-step process needs visible state and retries.</li>
</ul>
<p>Delivery is often at least once, so handlers must be safe to run again.</p>
`,
    },
    {
      heading: "Accounts, identity and security",
      bodyHtml: `
<p>Security on AWS is mostly about configuration and permissions. Getting the foundation right early avoids a disruptive cleanup later.</p>

<h3>The baseline we set up</h3>
<ul>
  <li>Separate accounts for production and non-production under an organisation, so mistakes are contained.</li>
  <li>Single sign-on for people, multi-factor authentication and no everyday use of the root user.</li>
  <li>Roles with temporary credentials for applications and pipelines instead of long-lived access keys.</li>
  <li>Databases and application servers in private subnets, with a load balancer as the public entry.</li>
  <li>Encryption at rest and in transit, secrets in Secrets Manager or Parameter Store.</li>
  <li>Audit logging with CloudTrail and alerts for risky changes.</li>
  <li>Backups with a restore that has actually been rehearsed.</li>
</ul>

<h3>Mistakes we often find</h3>
<p>Wildcard permissions added to get past an error and never narrowed, access keys committed to a repository, security groups open to the whole internet and storage made public for a quick test. These are all preventable with review and automated policy checks in the pipeline.</p>
`,
    },
    {
      heading: "Infrastructure as code and delivery",
      bodyHtml: `
<p>Anything created by hand in the console is hard to reproduce and easy to forget. We define resources in code and apply them through a pipeline.</p>

<h3>Tooling</h3>
<p>Terraform or OpenTofu is a good fit if you want one approach across providers. AWS CDK suits teams that prefer writing infrastructure in a programming language, and CloudFormation is the native layer underneath it. The best tool is the one your team will actually maintain.</p>

<h3>Delivery practice</h3>
<ol>
  <li>Every change is reviewed, with a preview of what will be created, altered or destroyed.</li>
  <li>The same build artifact is promoted from test to production.</li>
  <li>Deployments use health checks and automatic rollback.</li>
  <li>Database changes are backward compatible so old and new versions can run together.</li>
</ol>
<p>Our <a href="/services/devops">DevOps services</a> page goes deeper into pipelines and reliability.</p>
`,
    },
    {
      heading: "Cost, reliability and resilience",
      bodyHtml: `
<p>Cost and reliability are design properties. Neither is well handled as an afterthought.</p>

<h3>Where money goes unnoticed</h3>
<ul>
  <li>Idle or oversized instances and databases, especially in test environments.</li>
  <li>NAT gateway processing and data transfer between zones or out to the internet.</li>
  <li>Verbose logs retained forever.</li>
  <li>Unattached disks and old snapshots.</li>
</ul>
<p>We tag resources by environment and owner, set budgets with alerts and review usage before committing to any discount plan.</p>

<h3>How much resilience do you need</h3>
<p>Running across multiple availability zones is sensible for production. Running across multiple regions is far more complex and costly, because data replication and failover must be designed and rehearsed. We ask how long you can be down and how much data you can lose, then design to those answers rather than to the largest possible architecture. A review of this kind is shown in the illustrative study of a <a href="/case-studies/saas-cloud-cost-reliability-review">SaaS cost and reliability review</a>.</p>
`,
    },
    {
      heading: "When AWS may not be the right choice",
      bodyHtml: `
<p>Using a major cloud is not a requirement for every product.</p>

<h3>Consider alternatives when</h3>
<ul>
  <li>Your application is small and a managed app platform or a single well-maintained server would do the job with far less to learn.</li>
  <li>Your organisation runs on Microsoft identity and licensing, where <a href="/technologies/azure">Azure</a> may fit more naturally.</li>
  <li>Your needs centre on a data or AI service that another provider delivers in a way your team prefers.</li>
  <li>Data residency rules require a location or operator that AWS does not offer you.</li>
  <li>No one will own the account after launch.</li>
</ul>

<h3>About lock-in</h3>
<p>Some dependence is the price of managed services, and it is often worth paying. We reduce needless lock-in by keeping business logic separate from provider interfaces, using standard engines and container images, and keeping an export path for data. We do not add abstraction layers for a migration that may never happen.</p>
`,
    },
    {
      heading: "How we would design a typical web application",
      bodyHtml: `
<p>A concrete outline makes the choices easier to judge. Imagine a subscription product with a web interface, an API, file uploads, scheduled reports and email notifications, run by a small team.</p>

<h3>A sensible starting design</h3>
<ul>
  <li>Static frontend files served through CloudFront, the content delivery network.</li>
  <li>The API in containers on Fargate behind an application load balancer, with at least two tasks in different zones.</li>
  <li>A managed PostgreSQL database in private subnets, with automated backups and a standby where downtime matters.</li>
  <li>Uploads sent directly from the browser to S3 using short-lived signed links, so large files never pass through the API.</li>
  <li>A queue and a worker for report generation and email, with failed messages parked for inspection.</li>
  <li>Scheduled jobs triggered by EventBridge.</li>
  <li>Logs, metrics and alarms in CloudWatch with a defined retention period.</li>
</ul>

<h3>What we would leave out at first</h3>
<p>No Kubernetes cluster, no second region, no large set of microservices and no separate analytics platform. Each can be added when a measured need appears, and leaving them out keeps the system understandable to the people on call.</p>

<h3>What would change the design</h3>
<p>Very spiky traffic might move the API to Lambda, provided database connections are pooled through a proxy. Strict isolation between customers could mean separate databases or accounts. Heavy reporting could justify a read replica or a warehouse. Regulated data may narrow the choice of region and require longer audit retention. We revisit these questions with you as the product grows, because an architecture that was right at launch may not remain right later.</p>

<h3>Proving it before launch</h3>
<p>A design on paper is a hypothesis. Before real users arrive we would restore the database from a backup into a clean environment, stop a running task to confirm it is replaced, send a failing message through the queue to check that someone is alerted and load the API to the expected peak. We would also walk through the first bill line by line and compare it with the estimate. Anything surprising is far cheaper to correct at this stage than after habits and dependencies have formed around it.</p>
`,
    },
  ],
  featuresHeading: "What our AWS development services include",
  features: [
    { title: "Architecture design", description: "A right-sized design with compute, data and network choices explained, including what was rejected and why." },
    { title: "Serverless and container builds", description: "Applications on Lambda or ECS with queues, scheduled work and health checks built for real failure." },
    { title: "Migration", description: "Staged movement from servers or other hosting, with data transfer planning, rehearsal and a rollback path." },
    { title: "Security baseline", description: "Account separation, least-privilege roles, private networking, secret handling and audit logging." },
    { title: "Infrastructure as code", description: "Reproducible environments with reviewed changes applied through an automated pipeline." },
    { title: "Cost and monitoring", description: "Budgets, tagging, dashboards and alerts so spend and failures are seen early." },
  ],
  process: [
    { title: "Discover requirements", description: "We establish traffic shape, data sensitivity, recovery needs, team skills and budget limits." },
    { title: "Lay the foundation", description: "Accounts, identity, networking and pipelines are set up before application resources." },
    { title: "Build or migrate in stages", description: "Workloads move one at a time, each tested and observable before the next." },
    { title: "Prove recovery and load", description: "We restore from backup, simulate failures and test the expected peak." },
    { title: "Operate and tune", description: "We hand over runbooks and review cost and alerts after real usage arrives." },
  ],
  faqs: [
    { question: "Is serverless cheaper than containers?", answer: "It depends on the traffic. Serverless can be economical for intermittent or uneven load because you are not paying for idle capacity. For steady, constant traffic, containers or reserved capacity are often cheaper. We estimate both against your expected usage before recommending one, and revisit after launch." },
    { question: "Can you move our existing application to AWS?", answer: "Yes. We assess the application, its data and its dependencies, then choose between moving it largely as it is or adapting parts to use managed services. We rehearse the data migration and agree a cut-over window and rollback plan before touching production." },
    { question: "Who owns the AWS account?", answer: "You should. We recommend that accounts and billing are held by your organisation, with our access granted through roles that you can remove at any time. Infrastructure code lives in your repositories, so another team can take over without depending on us." },
    { question: "How do you keep the bill under control?", answer: "Budgets and alerts from the first day, resource tagging, log retention limits, scheduled shutdown of non-production resources where practical and regular review of usage. Discount commitments are considered only once the workload is stable enough to know what you will actually use." },
    { question: "Do we need multiple regions?", answer: "Most products do not at first. Multiple availability zones in one region cover many failure cases at far lower complexity. A second region is justified by strict recovery targets, regulatory needs or users spread far apart, and it needs regular failover practice to be trustworthy." },
  ],
  ctaHeading: "Want a second opinion on your AWS setup? Get in touch",
} satisfies EntityPageEntry;
