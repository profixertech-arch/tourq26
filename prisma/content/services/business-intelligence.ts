import type { EntityPageEntry } from "../types";

export default {
  slug: "business-intelligence",
  name: "Business Intelligence & Analytics",
  title: "Business Intelligence and Analytics Services: Dashboards, Reporting and Insight",
  h1: "Business intelligence and analytics services that put the right numbers in front of the right people",
  metaTitle: "Business Intelligence & Analytics Services | Torq Studio",
  metaDescription:
    "Business intelligence and analytics services: KPI design, dashboards, self-service reporting, embedded analytics and governance. See our process and cost drivers.",
  focusKeyword: "business intelligence and analytics services",
  secondaryKeywords: [
    "BI dashboards",
    "KPI reporting",
    "self-service analytics",
    "embedded analytics",
    "data visualisation",
    "operational reporting",
  ],
  targetAudience:
    "Founders, finance and operations leaders and CTOs at startups, growing businesses and enterprises who make decisions from spreadsheets, conflicting reports or dashboards that nobody trusts or uses",
  eyebrow: "SERVICE · BUSINESS INTELLIGENCE & ANALYTICS",
  subheading:
    "We design the measures, dashboards and reporting workflows that help your teams see what is happening and decide what to do next. The focus is on a small set of numbers people trust and actually use.",
  takeaways: [
    "Business intelligence and analytics services pay off when decisions rely on stale spreadsheets, when teams argue about whose numbers are right, or when reports take days to assemble.",
    "Start with the decisions, then define the few measures that inform them. A dashboard with fifty charts answers no question well.",
    "Trusted dashboards depend on trusted data. Agree definitions and fix the data pipeline before polishing the visuals.",
    "Adoption is the real measure of success. A report nobody opens has failed, however clever the design.",
  ],
  sections: [
    {
      heading: "What business intelligence and analytics services are, and who they are for",
      bodyHtml: `
<p>Business intelligence is the practice of turning company data into information people can act on. That includes defining the measures that matter, building dashboards and reports, enabling teams to explore data themselves and, where relevant, embedding analytics inside your own product for customers.</p>
<p>Analytics goes a step further, asking why something happened and what is likely to happen next. Our service covers both: from the first set of key performance indicators to forecasting and deeper analysis, with the data foundations that make them dependable. Those foundations are described under our <a href="/services/data-engineering">data engineering</a> service.</p>

<h3>Signs you would benefit</h3>
<ul>
  <li>Monthly reports are rebuilt by hand in spreadsheets and arrive late.</li>
  <li>Sales, finance and operations quote different figures for the same period.</li>
  <li>Managers ask analysts for every small question and wait days for the answer.</li>
  <li>Dashboards exist but people prefer their own spreadsheets.</li>
  <li>Customers ask for reporting inside your product and you have no way to offer it.</li>
  <li>Leadership cannot see problems until they have already cost money.</li>
</ul>

<h3>Who we work with</h3>
<p>Startups use us to set up a clean view of growth, retention and cash early. Growing businesses move off spreadsheet reporting to a shared system of record. Enterprises engage us to rationalise overlapping reporting tools and bring consistent definitions to many departments.</p>
`,
    },
    {
      heading: "Capabilities and scope",
      bodyHtml: `
<p>BI is a chain from raw data to a decision. We can build the whole chain or strengthen the weakest link.</p>

<h3>KPI and metric design</h3>
<p>Working with leaders to define the measures that matter, how each is calculated, who owns it and what action follows when it moves. Clear definitions stop most arguments before they start.</p>

<h3>Dashboards and operational reporting</h3>
<p>Role-specific views for executives, sales, finance, operations and support, tuned to the decisions each role makes. Some are glanceable, others are detailed working screens.</p>

<h3>Self-service analytics</h3>
<p>A governed semantic layer and well-modelled datasets so that non-specialists can explore data and build their own views without breaking definitions.</p>

<h3>Embedded and customer-facing analytics</h3>
<p>Reports and dashboards built into your application for customers, with tenant-level data isolation and the performance users expect from a product.</p>

<h3>Forecasting and advanced analysis</h3>
<p>Trend analysis, cohort analysis, segmentation and forecasting where the data supports them. Where predictive models are appropriate, our <a href="/services/machine-learning-computer-vision">machine learning</a> and <a href="/services/ai-development">AI development</a> teams can extend the work.</p>

<h3>Scheduled reports and alerts</h3>
<p>Automated delivery of key figures and warnings when a measure crosses a threshold, so people do not have to remember to check.</p>
`,
    },
    {
      heading: "Technical approach and architecture choices",
      bodyHtml: `
<p>The visible part of BI is the dashboard. The valuable part sits underneath: clean data, shared definitions and a model that business users can understand.</p>

<h3>Principles we follow</h3>
<ul>
  <li><strong>One definition per measure.</strong> A metric is defined once in a shared layer and reused by every report.</li>
  <li><strong>Model for questions.</strong> Tables are shaped around business concepts such as customers, orders and time, not around source-system quirks.</li>
  <li><strong>Separate from production.</strong> Reporting reads from an analytical store, never from the live application database.</li>
  <li><strong>Fit the tool to the audience.</strong> Executives want a handful of trends. Analysts want depth and flexibility. The same screen rarely serves both.</li>
  <li><strong>Start small.</strong> A few trusted dashboards beat a sprawling library of half-used ones.</li>
  <li><strong>Performance matters.</strong> A dashboard that takes a minute to load will not be used.</li>
</ul>

<h3>Choices that shape the solution</h3>
<table>
  <thead><tr><th>Decision</th><th>Simpler option</th><th>When to go further</th></tr></thead>
  <tbody>
    <tr><td>Tooling</td><td>Established BI platform</td><td>Custom-built dashboards for product or branding needs</td></tr>
    <tr><td>Data source</td><td>Cloud data warehouse</td><td>Streaming layer for live operational views</td></tr>
    <tr><td>Access</td><td>Curated dashboards</td><td>Governed self-service exploration</td></tr>
    <tr><td>Delivery</td><td>Internal dashboards</td><td>Embedded analytics inside your product</td></tr>
    <tr><td>Analysis</td><td>Descriptive reporting</td><td>Forecasting and modelling</td></tr>
  </tbody>
</table>
<p>We are tool-neutral and recommend based on your data, budget and users. For a worked view of a typical engagement, see our <a href="/solutions/build-bi-dashboards">BI dashboards solution</a>.</p>
`,
    },
    {
      heading: "Dashboards people actually use",
      bodyHtml: `
<p>Many BI projects deliver impressive dashboards that are opened twice. Usage depends on fit with real work.</p>

<h3>Design practices that drive adoption</h3>
<ol>
  <li><strong>Start from a decision.</strong> Each dashboard states which decision it supports and who makes it.</li>
  <li><strong>Lead with the answer.</strong> The top of the page shows the headline measures and whether they are good or bad against a target or prior period.</li>
  <li><strong>Allow drilling down.</strong> From a headline number, a person can find the cause in a few clicks.</li>
  <li><strong>Limit the count.</strong> A handful of well-chosen charts per view, with clear titles, units and time ranges.</li>
  <li><strong>Choose honest charts.</strong> Appropriate chart types, consistent scales and no decorative effects that distort comparison.</li>
  <li><strong>Show data freshness.</strong> Users see when the data was last updated, which builds trust.</li>
</ol>

<h3>Good UX applies to reports too</h3>
<p>Filters should be obvious, loading states clear and mobile views usable. Our <a href="/services/ui-ux-design">UI/UX design</a> team brings the same research and testing discipline to reporting that it applies to products.</p>

<h3>Operational versus strategic views</h3>
<ul>
  <li><strong>Operational dashboards</strong> help teams manage the day: open orders, ticket queues, stock levels. They need fresh data and exception highlighting.</li>
  <li><strong>Strategic dashboards</strong> track trends and goals over months. They need stable definitions and comparisons.</li>
  <li><strong>Analytical workspaces</strong> let specialists investigate. They need flexibility and access to detailed data.</li>
</ul>
`,
    },
    {
      heading: "Governance, security and trust in the numbers",
      bodyHtml: `
<p>The moment two dashboards disagree, people stop trusting both. Governance is what protects trust as reporting grows.</p>

<h3>Metric governance</h3>
<ul>
  <li><strong>A metric dictionary.</strong> Every key measure has a plain-language definition, a formula, an owner and a source.</li>
  <li><strong>Change control.</strong> Changes to definitions are reviewed and announced, with history preserved.</li>
  <li><strong>Certified content.</strong> Reports that have passed review are marked as trusted, separating them from personal experiments.</li>
  <li><strong>Data quality checks.</strong> Automated tests stop a broken feed from reaching a dashboard unnoticed.</li>
</ul>

<h3>Security and access</h3>
<ul>
  <li><strong>Role-based access.</strong> People see the data their job requires and no more.</li>
  <li><strong>Row-level and column-level rules.</strong> Regional managers see their region, and sensitive fields are masked.</li>
  <li><strong>Tenant isolation.</strong> In embedded analytics, one customer can never see another's data.</li>
  <li><strong>Audit logging.</strong> A record of who viewed or exported what.</li>
</ul>

<h3>Privacy and compliance</h3>
<p>Reports often contain personal or financial data. We apply minimisation, masking and retention rules, and design to support laws such as the GDPR where relevant. Your legal advisers confirm which obligations apply to you. Broader controls appear in our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>.</p>
`,
    },
    {
      heading: "Process, timeline and engagement models",
      bodyHtml: `
<p>We deliver reporting in small increments, starting with the dashboard that supports the most valuable decision. People see real numbers within the first stage and refine from there. Timelines depend on data readiness more than on the number of charts, and we agree them after discovery.</p>

<h3>Typical phases</h3>
<table>
  <thead><tr><th>Phase</th><th>Focus</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Discovery</td><td>Decisions, stakeholders, current reports, data</td><td>Prioritised measures and audiences</td></tr>
    <tr><td>Metric design</td><td>Definitions, targets, owners</td><td>Agreed metric dictionary</td></tr>
    <tr><td>Data foundation</td><td>Pipelines and modelled datasets</td><td>Trusted source tables</td></tr>
    <tr><td>First dashboards</td><td>Design, build, review with users</td><td>Live reports for priority roles</td></tr>
    <tr><td>Adoption</td><td>Training, feedback, refinement</td><td>Regular use across teams</td></tr>
    <tr><td>Expansion</td><td>More areas, self-service, embedding</td><td>Broader insight capability</td></tr>
  </tbody>
</table>

<h3>Engagement models</h3>
<ul>
  <li><strong>Reporting assessment.</strong> Review of current reports, data and usage with recommendations.</li>
  <li><strong>Dashboard project.</strong> A defined set of dashboards delivered with the data layer beneath them.</li>
  <li><strong>Embedded analytics build.</strong> Customer-facing reporting integrated into your product, often alongside <a href="/services/saas-development">SaaS development</a>.</li>
  <li><strong>Ongoing analytics partner.</strong> Continuing report development and analysis through our <a href="/services/dedicated-development-team">dedicated development team</a> model.</li>
</ul>
`,
    },
    {
      heading: "Cost drivers and common failure modes",
      bodyHtml: `
<p>BI effort depends on the state of your data and the breadth of reporting. We scope after reviewing the sources and the decisions you want to support.</p>

<h3>What drives cost</h3>
<ul>
  <li><strong>Data readiness.</strong> Messy, scattered or undocumented data is the largest single cost factor.</li>
  <li><strong>Number of source systems.</strong> Each source must be connected, understood and reconciled.</li>
  <li><strong>Metric complexity.</strong> Agreeing what counts as a customer, a sale or a margin takes real discussion.</li>
  <li><strong>Number and variety of audiences.</strong> Executives, teams and external customers each need tailored views.</li>
  <li><strong>Embedded requirements.</strong> Tenant isolation, branding and performance at product quality add work.</li>
  <li><strong>Licensing and infrastructure.</strong> Platform licences and warehouse usage are recurring costs to plan for.</li>
</ul>

<h3>Common failure modes</h3>
<ol>
  <li><strong>Dashboard first, data later.</strong> Attractive screens on top of unreliable numbers.</li>
  <li><strong>No agreed definitions.</strong> Each team calculates revenue in its own way.</li>
  <li><strong>Too many charts.</strong> Everything is shown and nothing is noticed.</li>
  <li><strong>Ignoring the audience.</strong> Reports designed by analysts for analysts, not for the person making the decision.</li>
  <li><strong>No owner.</strong> Dashboards decay when nobody maintains them.</li>
  <li><strong>Treating launch as the end.</strong> Without training and feedback, usage fades.</li>
  <li><strong>Querying live production.</strong> Reporting that slows the application.</li>
</ol>
<p>For wider context on estimating this kind of work, read our guide to <a href="/blog/how-much-does-custom-software-cost">custom software cost</a>.</p>
`,
    },
    {
      heading: "How to start working with us",
      bodyHtml: `
<p>Tell us which decisions you wish you could make with better information, and which reports currently cause trouble. We will ask to see what you use today, including the spreadsheets that people maintain by hand, since these reveal what the business really needs.</p>

<h3>What you receive from the first stage</h3>
<ol>
  <li>A short list of the highest-value decisions and the measures behind them.</li>
  <li>A review of the data needed, with its gaps and risks.</li>
  <li>A phased plan, beginning with one dashboard that people will use within weeks.</li>
</ol>

<h3>What helps us move quickly</h3>
<ul>
  <li>Current reports, spreadsheets and the questions they try to answer</li>
  <li>Access to the main source systems or exports</li>
  <li>A business owner who can agree definitions</li>
  <li>A few future users willing to test early versions</li>
</ul>
<p>For industries with demanding operational reporting, see how this applies in <a href="/industries/logistics">logistics</a> and <a href="/industries/retail">retail</a>. When you are ready, <a href="/contact">contact us</a> and we will set up a discovery conversation.</p>
`,
    },
  ],
  featuresHeading: "What our business intelligence and analytics services cover",
  features: [
    {
      title: "KPI and metric design",
      description:
        "Clearly defined, owned measures tied to decisions, recorded in a shared dictionary so every report speaks the same language.",
    },
    {
      title: "Role-based dashboards",
      description:
        "Focused views for executives, finance, sales, operations and support, designed around the choices each role actually makes.",
    },
    {
      title: "Self-service analytics",
      description:
        "A governed data model that lets non-specialists explore and build views without altering definitions or exposing restricted data.",
    },
    {
      title: "Embedded analytics",
      description:
        "Customer-facing reports built into your product, with tenant isolation, your branding and the responsiveness users expect.",
    },
    {
      title: "Forecasting and analysis",
      description:
        "Trend, cohort and segmentation analysis, with forecasting where the data supports it and clear communication of uncertainty.",
    },
    {
      title: "Alerts and scheduled reporting",
      description:
        "Automated delivery of key figures and warnings when measures cross thresholds, so teams act without having to check.",
    },
  ],
  process: [
    {
      title: "Identify decisions and audiences",
      description:
        "We interview stakeholders, review existing reports and rank the decisions where better information would matter most.",
    },
    {
      title: "Define metrics and data needs",
      description:
        "We agree definitions, owners and targets for each measure and confirm which data is needed and how reliable it is.",
    },
    {
      title: "Build the data foundation",
      description:
        "We connect sources and model trusted datasets, with tests that stop faulty data reaching reports.",
    },
    {
      title: "Design and deliver dashboards",
      description:
        "We prototype with real users, build the priority dashboards and refine them against how people actually work.",
    },
    {
      title: "Drive adoption and extend",
      description:
        "We train teams, collect feedback, retire unused reports and add new areas, with governance to preserve trust as it grows.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between business intelligence and analytics?",
      answer:
        "Business intelligence usually describes what has happened and what is happening now, through dashboards and reports. Analytics goes further, investigating why something happened and what might happen next, using techniques such as cohort analysis, segmentation and forecasting. They share the same data foundation, and most organisations benefit from building reliable reporting before advanced analysis.",
    },
    {
      question: "Which BI tool should we use?",
      answer:
        "It depends on your data, users, budget and existing platforms. Established BI platforms suit most internal reporting and are quicker to deploy. Custom-built dashboards make sense when reporting must be embedded in your own product or match a specific brand and workflow. We are tool-neutral and recommend after reviewing your needs.",
    },
    {
      question: "Why do our reports show different numbers?",
      answer:
        "Usually because each team defines or calculates the measure differently, uses different source data or applies different filters, rather than because someone made an error. The fix is a shared metric dictionary, calculations defined once in a central layer and a single trusted data pipeline. We agree definitions with the people who own each measure.",
    },
    {
      question: "Can you add analytics inside our own product for customers?",
      answer:
        "Yes. Embedded analytics puts dashboards and reports inside your application. The key design issues are strict tenant isolation so customers only see their own data, performance at product standards, consistent branding and a sensible way to handle customisation. We build these as part of the product, often alongside SaaS development.",
    },
    {
      question: "How long before we see useful dashboards?",
      answer:
        "We aim to put a first dashboard in front of real users early, focusing on the one or two decisions that matter most. The timeline depends mainly on how ready the underlying data is. Clean, accessible sources move quickly. Scattered or inconsistent data needs engineering first, which we identify during discovery.",
    },
    {
      question: "How do you make sure people use the dashboards?",
      answer:
        "We design around specific decisions and roles, involve real users from the first prototype, keep views focused and fast, show data freshness and train teams at launch. After release we review usage, retire reports nobody opens and refine the rest. Adoption is treated as the success measure, not the number of dashboards delivered.",
    },
  ],
  ctaHeading: "Decide with better information: talk to us about business intelligence and analytics",
} satisfies EntityPageEntry;
