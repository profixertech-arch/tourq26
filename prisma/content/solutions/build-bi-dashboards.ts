import type { EntityPageEntry } from "../types";

export default {
  slug: "build-bi-dashboards",
  name: "Build BI Dashboards",
  title: "Build BI Dashboards",
  h1: "Custom BI dashboards and reporting built on numbers your teams trust",
  metaTitle: "Custom BI Dashboard Development | Torq Studio",
  metaDescription:
    "Custom BI dashboard development with governed metrics, reliable data pipelines and fast reporting, built around the decisions your teams make each week.",
  focusKeyword: "custom bi dashboard development",
  secondaryKeywords: [
    "business intelligence dashboards",
    "embedded analytics",
    "custom reporting software",
    "kpi dashboard development",
    "data warehouse dashboards",
  ],
  targetAudience:
    "Executives, finance, operations and product leaders at growing businesses and enterprises who spend more time reconciling spreadsheets than acting on the numbers.",
  eyebrow: "SOLUTION · BUILD BI DASHBOARDS",
  subheading:
    "We build business intelligence dashboards and reporting that start from the decisions you make, draw on consistent definitions of your metrics, and load quickly enough that people actually open them.",
  takeaways: [
    "A dashboard is only as good as the data and definitions behind it. Most BI projects succeed or fail in the data layer, not the charts.",
    "Agree one definition for each core metric, in one place, before building screens. Two versions of revenue will destroy trust faster than any bug.",
    "Design dashboards around decisions and owners, not around the data you happen to have. Every view should answer a question someone asks regularly.",
    "Custom BI is worth considering for embedded analytics inside your product, unusual data sources or strict access rules. For standard internal reporting, an existing BI tool is often enough.",
    "Treat freshness, performance and access control as requirements from the start, because they decide whether people rely on the dashboards.",
  ],
  sections: [
    {
      heading: "When custom BI dashboards are the right answer",
      bodyHtml: `
<p>Established BI tools are good, and many businesses should simply adopt one and invest in the data underneath it. Custom dashboard development makes sense in narrower circumstances, and being honest about which one applies to you saves real money.</p>

<h3>Who typically builds custom</h3>
<ul>
  <li>Software companies that want analytics inside their own product, branded and permissioned per customer.</li>
  <li>Operations teams whose workflow and reporting are the same thing, such as a control-room view with actions attached to each metric.</li>
  <li>Businesses with data in many unusual systems, where connecting a general BI tool means as much engineering as building the layer yourself.</li>
  <li>Organisations with strict access, residency or audit rules that general tools handle poorly.</li>
  <li>Leadership teams that need a single, curated view and not a self-service playground of hundreds of reports.</li>
</ul>

<h3>When to use an existing tool</h3>
<p>If your data sits in a few mainstream systems and the audience is internal analysts, an off-the-shelf BI product connected to a well-modelled warehouse is usually faster and cheaper. We will often recommend exactly that, and help with the modelling. Our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a> explains how we weigh it.</p>

<h3>The question behind every dashboard</h3>
<p>Before any design, we ask what decisions the dashboard will change, who makes them, how often and what they do today. If nobody can answer, the dashboard is a report nobody will read, and it is better not to build it.</p>
`,
    },
    {
      heading: "What goes into a business intelligence platform",
      bodyHtml: `
<p>The visible part is charts and tables. The substantial part sits underneath. We scope both in layers, starting with the metrics that drive the most important decisions.</p>

<h3>The capability map</h3>
<table>
  <thead>
    <tr><th>Layer</th><th>What it covers</th><th>Why it matters</th></tr>
  </thead>
  <tbody>
    <tr><td>Data ingestion</td><td>Connectors, change capture, batch and streaming loads</td><td>Dashboards start with complete, timely source data</td></tr>
    <tr><td>Storage and modelling</td><td>Warehouse, cleaned and conformed tables, history</td><td>One structured home for analysis</td></tr>
    <tr><td>Metric layer</td><td>Named, versioned definitions for revenue, churn, margin and the like</td><td>Every screen computes a number the same way</td></tr>
    <tr><td>Dashboards</td><td>KPI summaries, trends, breakdowns, drill-down, filters</td><td>People see the answer, then investigate why</td></tr>
    <tr><td>Reports and exports</td><td>Scheduled delivery, PDF and spreadsheet output, subscriptions</td><td>Insight reaches people who will not log in</td></tr>
    <tr><td>Alerts</td><td>Thresholds, anomaly flags, notifications to owners</td><td>Problems find people instead of the reverse</td></tr>
    <tr><td>Access control</td><td>Row and column rules, roles, per-customer scoping</td><td>People see only what they should</td></tr>
    <tr><td>Governance</td><td>Lineage, data quality checks, change history</td><td>You can explain and trust any figure</td></tr>
  </tbody>
</table>

<h3>Designing for decisions</h3>
<p>Good dashboards lead with a small number of headline measures, show change against a sensible reference, and let a reader move from summary to detail in a few clicks. We avoid decorative charts and crowded pages, and we test layouts with the people who will use them.</p>

<h3>Self-service in moderation</h3>
<p>Some users do need to explore. We offer guided exploration on top of governed data, so people can slice freely without redefining measures or reaching tables that are not meant to be used.</p>
`,
    },
    {
      heading: "Architecture: pipelines, a modelled warehouse and a metric layer",
      bodyHtml: `
<p>Reliable dashboards rest on dependable data engineering. The architecture should make correct numbers the default and make mistakes visible.</p>

<h3>Ingestion and pipelines</h3>
<p>Data flows from operational databases, SaaS tools, files and event streams into a central store. We favour pipelines that are incremental, repeatable and monitored, with clear handling for late and corrected records. Where possible we avoid querying production systems directly from dashboards, because it slows the product and couples reporting to the schema of the day.</p>

<h3>Modelling the warehouse</h3>
<p>Raw data is cleaned, deduplicated and reshaped into business entities and facts, such as orders, subscriptions, tickets and shipments. Historical changes are preserved where they matter, for example the plan a customer was on last quarter. This is where most of the effort and most of the lasting value sit. Our <a href="/services/data-engineering">data engineering</a> and <a href="/services/business-intelligence">business intelligence</a> teams work on exactly this layer.</p>

<h3>The metric layer</h3>
<p>Metrics are defined once, in code, with a name, a description, an owner and a version. Dashboards, exports and APIs all call the same definition. When finance changes how a figure is calculated, it changes everywhere together and the change is recorded.</p>

<h3>Speed and cost</h3>
<ul>
  <li>Pre-aggregated tables for common summaries so pages load quickly.</li>
  <li>Caching with explicit freshness rules, shown to users on screen.</li>
  <li>Query limits and cost controls so one careless filter cannot stall everyone.</li>
  <li>Right-sized refresh schedules. Not every metric needs minute-level freshness, and fast data costs more to keep.</li>
</ul>
`,
    },
    {
      heading: "Data quality, governance and access control",
      bodyHtml: `
<p>People stop using a dashboard the first time it contradicts what they know. Protecting trust is a continuous discipline, and it is built into the platform instead of handled by heroics.</p>

<h3>Data quality checks</h3>
<p>Automated tests run on every load: row counts against expectations, null and duplicate checks on keys, valid ranges, referential integrity between tables and reconciliation against trusted sources such as the ledger. A failed check blocks the affected dashboards or labels them clearly, rather than quietly showing wrong figures.</p>

<h3>Lineage and documentation</h3>
<p>Every metric links to its definition and to the tables and sources it depends on. A reader can see where a number came from and when it was last refreshed, which turns many arguments about whose figure is right into a two-minute check.</p>

<h3>Access control</h3>
<ul>
  <li>Role-based access to dashboards and datasets.</li>
  <li>Row-level rules, so a regional manager sees only their region, or a customer sees only their own data in an embedded view.</li>
  <li>Column-level masking for sensitive fields such as personal data or salaries.</li>
  <li>Audit logs of who viewed or exported what.</li>
  <li>Single sign-on and offboarding tied to your identity provider.</li>
</ul>

<h3>Privacy and retention</h3>
<p>Analytics often concentrates personal data. We minimise what is loaded, pseudonymise where useful and support deletion requests under regimes such as GDPR, working with your compliance advisers on specifics. Wider platform controls are described in our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>.</p>
`,
    },
    {
      heading: "Embedded analytics, integrations and adjacent systems",
      bodyHtml: `
<p>Many of our BI projects extend beyond an internal portal. Insight is most useful where work happens.</p>

<h3>Embedded analytics for your customers</h3>
<p>If you run a software product, customers increasingly expect usage and performance dashboards inside it. We build multi-tenant analytics with per-customer isolation, white-label styling, caching that scales with the user base and export options. It is a natural companion to <a href="/solutions/build-saas">SaaS product development</a>.</p>

<h3>Integration points</h3>
<ul>
  <li><strong>Operational systems:</strong> ERP, CRM, billing and support data. See our <a href="/solutions/build-erp">ERP solution</a>.</li>
  <li><strong>Subscription and finance data:</strong> recurring revenue and cohort reporting, closely related to <a href="/solutions/build-subscription-billing-platform">subscription billing</a>.</li>
  <li><strong>Product events:</strong> usage, funnels and feature adoption.</li>
  <li><strong>Spreadsheets and files:</strong> the data that lives outside systems, brought in under control.</li>
  <li><strong>Notifications and workflows:</strong> alerts that trigger tasks in other tools.</li>
</ul>

<h3>Moving from reporting to action</h3>
<p>The most effective dashboards end in an action: assign this overdue order, approve this exception, contact this account. We connect metrics to the systems where those actions happen, or to automated steps in a <a href="/solutions/build-workflow-automation-platform">workflow platform</a>, so insight does not stop at a screenshot.</p>

<h3>Predictive and AI features</h3>
<p>Once the data is trustworthy, forecasting, anomaly detection and natural-language querying become practical additions. We introduce them only on top of a sound foundation and validate results against known outcomes. Our <a href="/services/ai-development">AI development</a> team can help when you reach that point.</p>
`,
    },
    {
      heading: "Delivery approach, team and cost drivers",
      bodyHtml: `
<p>We deliver BI in thin vertical slices: one decision area, end to end from source data to screen, before widening. That proves the data and shows users value early.</p>

<h3>How a project runs</h3>
<ol>
  <li><strong>Decision workshop:</strong> we list the decisions, owners and cadence, and rank them by value.</li>
  <li><strong>Data assessment:</strong> we inspect the sources, their quality and gaps, and agree the metric definitions.</li>
  <li><strong>First slice:</strong> pipelines, model, metrics and a first dashboard for the highest-value decision area.</li>
  <li><strong>Validation:</strong> reconcile the numbers with finance and operations before launch, and fix discrepancies at the source.</li>
  <li><strong>Expansion and handover:</strong> further areas, documentation, training and a clear owner for the metric layer.</li>
</ol>

<h3>The team</h3>
<p>A product lead, data engineers, an analytics engineer for modelling and metrics, front-end engineers and a designer for the visual layer, QA with data-validation skills, and a delivery manager. For ongoing evolution, our <a href="/services/dedicated-development-team">dedicated development team</a> model works well.</p>

<h3>What drives cost</h3>
<ul>
  <li>Number and quality of data sources.</li>
  <li>Freshness requirements, from daily to near real time.</li>
  <li>Data volume and query complexity.</li>
  <li>Multi-tenant embedding and white-labelling needs.</li>
  <li>Access-control and compliance requirements.</li>
  <li>Breadth of dashboards, reports and alerts.</li>
</ul>
<p>For general guidance on how scope shapes budgets, see <a href="/blog/how-much-does-custom-software-cost">how much custom software costs</a>.</p>
`,
    },
    {
      heading: "Common failure modes and how we avoid them",
      bodyHtml: `
<p>BI projects have a poor reputation because the same mistakes repeat. These are the ones we guard against.</p>

<h3>The failure checklist</h3>
<ol>
  <li><strong>Starting with charts.</strong> A pretty page over unreliable data gets abandoned. We start with decisions and data.</li>
  <li><strong>Competing definitions.</strong> When sales and finance report different revenue, nobody trusts either. We define metrics once and publish them.</li>
  <li><strong>Reading production databases directly.</strong> It slows the live system and breaks on schema changes. We use a modelled store.</li>
  <li><strong>Everything real-time.</strong> Near-real-time data is expensive and rarely necessary. We match freshness to the decision.</li>
  <li><strong>Hundreds of reports.</strong> Quantity hides quality. We curate a focused set and retire what is unused.</li>
  <li><strong>No data-quality tests.</strong> Silent errors destroy trust. We test every load.</li>
  <li><strong>Ignoring access control.</strong> A leaked salary column ends a project. We design permissions up front.</li>
  <li><strong>No owner after launch.</strong> Dashboards decay without one. We agree ownership and a review rhythm.</li>
</ol>

<h3>How we work with you</h3>
<p>We are a technology and software company working with startups, growing businesses and enterprises. You see working software at regular intervals, hear about risks early and own the code, models and documentation at the end. Browse our <a href="/case-studies">case studies</a>, then <a href="/contact">tell us which decisions you want better numbers for</a> and we will propose a first slice.</p>
`,
    },
  ],
  features: [
    {
      title: "Governed metric layer",
      description:
        "Core measures are defined once with an owner and version, so every dashboard, export and API computes revenue, churn or margin identically.",
    },
    {
      title: "Reliable data pipelines",
      description:
        "Incremental, monitored loads from your databases, SaaS tools and files, with handling for late and corrected records.",
    },
    {
      title: "Decision-focused dashboards",
      description:
        "Headline measures, sensible comparisons and drill-down built around the decisions each team makes, tested with the people who use them.",
    },
    {
      title: "Embedded and white-label analytics",
      description:
        "Multi-tenant dashboards inside your own product, with per-customer isolation, branding, caching and export.",
    },
    {
      title: "Row-level security",
      description:
        "Role, row and column controls so regional managers, customers and executives each see only the data they should, with audit logs.",
    },
    {
      title: "Alerts and scheduled reports",
      description:
        "Threshold and anomaly alerts, subscriptions and scheduled exports that reach owners without anyone opening a dashboard.",
    },
  ],
  process: [
    {
      title: "Decision workshop",
      description:
        "We list the decisions, owners and cadence, rank them by value and decide what the first slice must answer.",
    },
    {
      title: "Data assessment and definitions",
      description:
        "We inspect sources and quality, then agree one definition for each core metric before any screens are designed.",
    },
    {
      title: "Build the first slice",
      description:
        "We deliver pipelines, model, metrics and a dashboard for one decision area end to end, with quality tests on every load.",
    },
    {
      title: "Reconcile and launch",
      description:
        "We validate the numbers with finance and operations, fix discrepancies at the source and launch to a small group first.",
    },
    {
      title: "Expand and hand over",
      description:
        "We add further areas, document the metric layer, train users and agree who owns definitions and quality going forward.",
    },
  ],
  faqs: [
    {
      question: "Should we build custom dashboards or use an existing BI tool?",
      answer:
        "If your data sits in a few mainstream systems and the audience is internal, an existing BI tool on a well-modelled warehouse is usually faster and cheaper. Custom makes sense for embedded analytics in your product, unusual sources, strict access rules or workflow-style views where metrics trigger actions.",
    },
    {
      question: "Why do dashboards from different teams show different numbers?",
      answer:
        "Usually because each team defines the metric differently or reads from a different table. A shared metric layer fixes this by defining each measure once, with an owner and version, so every dashboard and export uses the same calculation. We also add lineage so the source of any figure can be traced.",
    },
    {
      question: "How fresh can the data be?",
      answer:
        "As fresh as the decision requires. Many metrics are fine refreshed daily or hourly, while operational views may need near real time. Faster freshness costs more to build and run, so we agree a refresh target per metric and show the last-updated time on screen.",
    },
    {
      question: "Can we embed dashboards inside our own product for customers?",
      answer:
        "Yes. We build multi-tenant analytics with per-customer data isolation, white-label styling, caching that scales with usage and export options. Security testing focuses on tenant boundaries, since a customer seeing another's data is the main risk.",
    },
    {
      question: "How do you protect sensitive data in reporting?",
      answer:
        "With role, row and column-level access, masking of sensitive fields, single sign-on, audit logs of views and exports, and minimal loading of personal data. Deletion and access requests are supported where regulations such as GDPR apply, and we confirm specifics with your advisers.",
    },
    {
      question: "Do we own the dashboards, models and code?",
      answer:
        "Yes. You receive the source code, data models, metric definitions and documentation, built to standards that your team or another vendor can maintain. We also offer ongoing support and new dashboard development if you want a partner to continue.",
    },
  ],
  ctaHeading: "Ready for numbers your teams trust? Let's scope your dashboards.",
} satisfies EntityPageEntry;
