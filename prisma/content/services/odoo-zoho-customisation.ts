import type { EntityPageEntry } from "../types";

export default {
  slug: "odoo-zoho-customisation",
  name: "Odoo and Zoho Customisation",
  title: "Odoo and Zoho Customisation Services",
  h1: "Odoo and Zoho customisation that fits your process without trapping your upgrades",
  metaTitle: "Odoo & Zoho Customisation Services India | Torq Studio",
  metaDescription:
    "Odoo and Zoho customisation in India: custom modules, Deluge and Creator apps, integrations and data migration, with platform limits, costs and upgrade safety.",
  focusKeyword: "Odoo and Zoho customisation",
  secondaryKeywords: [
    "Odoo custom module development",
    "Zoho Creator development",
    "Zoho Deluge scripting",
    "Odoo integration services",
    "Zoho CRM customisation",
    "ERP customisation India",
  ],
  targetAudience:
    "Operations heads, finance teams and founders in India who use or are choosing Odoo or Zoho and need it to match real workflows",
  eyebrow: "SERVICE · ODOO AND ZOHO",
  subheading:
    "We configure, extend and integrate Odoo and Zoho so your team works in one system, while keeping customisation small enough that upgrades stay manageable.",
  takeaways: [
    "Configure first, extend second and rewrite last. Every custom line is something to test at each upgrade.",
    "Edition and plan decide what is technically possible: Odoo Online does not run custom modules, and Zoho applications have API and request limits.",
    "Clean data and a named process owner matter more to success than the number of features.",
    "Keep source code, admin access and documentation in your own hands.",
  ],
  sections: [
    {
      heading: "What Odoo and Zoho customisation means",
      bodyHtml: `
<p>Odoo is a suite of business applications covering areas such as sales, inventory, accounting, manufacturing and HR. Zoho is a family of cloud products, including CRM, Books, Inventory and Creator, its low-code application builder. Odoo and Zoho customisation is the work between signing up and actually running the business on them: configuration, custom fields and workflows, scripts or modules, integrations, reports and data migration.</p>

<h3>Situations we are asked to solve</h3>
<ul>
  <li>Sales teams keep a spreadsheet because the CRM does not reflect how quotes are approved.</li>
  <li>Stock, billing and accounts live in separate tools and disagree.</li>
  <li>An implementation stalled after setup, with nobody sure what was changed.</li>
  <li>A specific step, such as job work, dealer schemes or site measurement, has no standard screen.</li>
</ul>
<p>We are an independent development company. We do not claim partner status with Odoo or Zoho, and licences are bought from the vendor or an authorised reseller of your choice.</p>
`,
    },
    {
      heading: "Editions, plans and what each allows",
      bodyHtml: `
<p>Many project surprises come from discovering a limit after buying. Check these before anything else.</p>

<h3>Odoo</h3>
<p>Odoo has a free open-source Community edition and a paid Enterprise offering. Odoo's <a href="https://www.odoo.com/pricing-plan">pricing page</a> shows, as of December 2026, that its Standard plan runs on Odoo Online without custom modules, while the Custom plan adds hosting choices including Odoo.sh and on-premise, Odoo Studio, multi-company and external API access. If your requirement needs code or outside systems talking to Odoo, confirm the plan first.</p>

<h3>Zoho</h3>
<p>Zoho products are cloud hosted and extended through settings, workflow rules, the Deluge scripting language, Creator apps and APIs. Allowances differ by product and plan. For example, Zoho's <a href="https://www.zoho.com/creator/help/api/v2.1/things-to-know.html">Creator API notes</a> state a maximum of 200 records per request and 50 requests per minute per endpoint per public IP address, with the daily total set by subscription. A bulk sync has to be designed around such figures.</p>

<table>
  <thead><tr><th>Consideration</th><th>Odoo</th><th>Zoho</th></tr></thead>
  <tbody>
    <tr><td>Hosting</td><td>Vendor cloud, Odoo.sh or your own, depending on plan</td><td>Vendor cloud</td></tr>
    <tr><td>Deep code changes</td><td>Python modules where hosting permits</td><td>Within platform extension points</td></tr>
    <tr><td>Upgrade effort</td><td>Custom modules need porting and testing</td><td>Platform updates itself; scripts still need checking</td></tr>
    <tr><td>Server care</td><td>Yours if self-hosted</td><td>Vendor's</td></tr>
  </tbody>
</table>
<p>Neither is better in general. Our comparison of <a href="/blog/zoho-vs-odoo-vs-custom-erp">Zoho, Odoo and a custom ERP</a> helps you decide by requirement.</p>
`,
    },
    {
      heading: "Odoo customisation work",
      bodyHtml: `
<p>Odoo's modular design makes extension practical when done with discipline.</p>

<h3>What we build</h3>
<ul>
  <li>Custom modules that inherit standard behaviour instead of editing core files.</li>
  <li>Approval chains, validation rules and automated actions.</li>
  <li>Printed documents and invoices laid out for your business.</li>
  <li>Screens for shop floor, warehouse or field staff with only the fields they need.</li>
  <li>Integrations with gateways, couriers, devices and other software.</li>
</ul>

<h3>Keeping upgrades possible</h3>
<p>Odoo releases new versions regularly, and custom modules are generally tied to a version. We keep modules small and separate, write tests for business rules, avoid overriding more than necessary and record why each change exists. Before an upgrade, you can then decide which customisations to port, which the new version has made unnecessary and which to retire.</p>

<h3>Community or Enterprise</h3>
<p>Community can be a sound base if the applications it includes cover your needs and you have someone to run the server, backups and security patches. Missing Enterprise features are sometimes filled by third-party modules of uneven quality, so we review the code and maintenance history before recommending one.</p>
`,
    },
    {
      heading: "Zoho customisation work",
      bodyHtml: `
<p>Zoho rewards careful configuration. Much can be done without code, and what needs code should be readable by the next person.</p>

<h3>Typical work</h3>
<ul>
  <li>CRM layouts, modules, pipelines, blueprints and role based access.</li>
  <li>Deluge functions for calculations, record creation and calls to other services.</li>
  <li>Creator applications for processes such as inspections, requests or site visits.</li>
  <li>Sync between Zoho CRM, Books and Inventory with your own rules.</li>
  <li>Dashboards that management actually reads.</li>
</ul>

<h3>Designing around limits</h3>
<p>Scripts that run once per record can exhaust allowances on a large import. We batch work, queue heavy jobs, cache lookups, handle rejected requests with retry and backoff, and log failures where an administrator can see them. We also estimate expected call volume against your plan before building.</p>

<h3>Avoiding script sprawl</h3>
<p>After a few years, many accounts contain unnamed workflows that nobody dares switch off. We use naming conventions, a simple register of automations and one owner per process. That register is often the most valuable handover document.</p>
`,
    },
    {
      heading: "Integrations and India specific needs",
      bodyHtml: `
<p>A business suite rarely stands alone. Connections are where value and risk both concentrate.</p>

<h3>Common connections</h3>
<ul>
  <li><strong>Accounting.</strong> Some firms keep Tally for books while operations move to Odoo or Zoho. See <a href="/services/tally-integration">Tally integration</a>.</li>
  <li><strong>Messaging.</strong> Order, service and payment updates through <a href="/services/whatsapp-automation">WhatsApp automation</a>, with recorded consent.</li>
  <li><strong>Payments.</strong> Links and status updates from your gateway reflected on invoices.</li>
  <li><strong>Tax.</strong> GST configuration and e-invoicing where it applies. Verify applicability with your tax adviser and the official <a href="https://einvoice1.gst.gov.in/">e-invoice portal</a>.</li>
  <li><strong>Your own apps.</strong> A customer or dealer portal that reads from the suite through its API.</li>
</ul>

<h3>Rules for reliable sync</h3>
<ul>
  <li>One owner per field, documented.</li>
  <li>External identifiers stored on both sides to prevent duplicates.</li>
  <li>Queues and retries instead of hoping both systems are up.</li>
  <li>An exceptions list that a named person checks.</li>
</ul>
`,
    },
    {
      heading: "Data migration, training and adoption",
      bodyHtml: `
<p>Software that staff avoid is a cost with no return. Adoption is designed, not announced.</p>

<h3>Migration steps</h3>
<ol>
  <li>Choose what history to move; open items and recent years usually matter most.</li>
  <li>Deduplicate customers and products and agree naming rules.</li>
  <li>Load into a test environment and reconcile counts, stock and balances.</li>
  <li>Freeze the old system at a planned cutover and load the final changes.</li>
  <li>Keep read access to the old records for reference and audit.</li>
</ol>

<h3>Helping people switch</h3>
<p>Train by role using your own transactions. Give each team a one page guide for daily tasks. Appoint an internal champion who can answer small questions and collect change requests. Release in stages, starting with the process that hurts most, so staff see benefit before being asked to change everything.</p>
<p>Our <a href="/services/data-migration">data migration</a> service handles larger or messier moves.</p>
<h3>Roles and permissions</h3>
<p>Decide who can see cost prices, edit invoices, approve discounts and export customer lists before users are invited. Give every person their own login, remove access on the day someone leaves and keep administrator rights to a very small group. Suites make it easy to grant broad access during a rushed setup and hard to take it back later, so review roles after the first month of real use and again at each major change.</p>
`,
    },
    {
      heading: "Cost, timeline and engagement",
      bodyHtml: `
<p>Effort follows process complexity more than company size. We start with a discovery of your workflows and give a phased estimate.</p>

<h3>Configured suite or custom build</h3>
<p>Configuring a suite is usually the smaller job when your process is close to the standard. A custom CRM or ERP takes more effort because screens, rules, permissions, reports and upkeep are all yours to build and maintain. Vendor licence fees are on each vendor's pricing page. For what drives the custom alternative, see <a href="/blog/crm-development-cost-in-india">CRM development cost in India</a> and <a href="/blog/erp-development-cost-in-india">ERP development cost in India</a>.</p>

<h3>What drives your figure</h3>
<ul>
  <li>Number of departments and processes in scope.</li>
  <li>Amount of custom logic versus configuration.</li>
  <li>Integrations and data quality.</li>
  <li>Hosting choice and upgrade expectations.</li>
</ul>
<p>We work by fixed phase, time and materials or ongoing support, whichever suits how settled your requirements are.</p>
`,
    },
    {
      heading: "Rescuing a stalled implementation and knowing when to stop",
      bodyHtml: `
<p>Some clients arrive halfway through. We begin with an audit rather than more code.</p>

<h3>What the audit checks</h3>
<ul>
  <li>Which customisations exist, who asked for them and whether they are used.</li>
  <li>Changes made to core code or undocumented scripts.</li>
  <li>Access rights, shared logins and former staff accounts.</li>
  <li>Backup, test environment and upgrade path.</li>
  <li>Data quality and reconciliation with the books.</li>
</ul>
<p>The result is a keep, fix, remove list.</p>

<h3>When customisation is the wrong answer</h3>
<p>If most of your value lies in an unusual workflow and you find yourself replacing large parts of the suite, a purpose built system may cost less to live with. Our <a href="/solutions/build-erp">custom ERP</a> page describes that route. Equally, if a standard process would serve you well, changing the process is cheaper than changing the software, and we will tell you so.</p>
`,
    },
  ],
  featuresHeading: "What our customisation work includes",
  features: [
    { title: "Process discovery", description: "Current workflows, roles and pain points mapped before deciding what to configure or build." },
    { title: "Odoo modules", description: "Upgrade-aware extensions that inherit standard behaviour and are documented and tested." },
    { title: "Zoho automation", description: "Blueprints, workflow rules, Deluge functions and Creator apps with a clear register of automations." },
    { title: "Integrations", description: "Connections to accounting, payments, messaging and your own applications with retries and logs." },
    { title: "Data migration", description: "Cleaning, test loads, reconciliation and a planned cutover from spreadsheets or older systems." },
    { title: "Audit and rescue", description: "Review of a stalled or tangled setup, with a prioritised plan to keep, fix or remove." },
  ],
  process: [
    { title: "Map and decide fit", description: "We study processes and confirm which platform, edition and plan can support them." },
    { title: "Configure the standard", description: "Core setup, roles and data structures are completed before custom work starts." },
    { title: "Build the gaps", description: "Modules, scripts and integrations are developed in a test environment and reviewed with users." },
    { title: "Migrate and train", description: "Data is loaded and reconciled, and each role practises its daily tasks." },
    { title: "Support and upgrade", description: "We handle fixes, change requests and version or platform updates as agreed." },
  ],
  faqs: [
    { question: "Should I choose Odoo or Zoho?", answer: "Choose by process and operating preference. Zoho suits teams wanting vendor hosted applications with configuration and scripting. Odoo suits those needing deeper code changes or manufacturing and inventory flows they want to shape, provided the plan and hosting allow it. Test your hardest scenario in both before deciding." },
    { question: "Can custom modules run on Odoo Online?", answer: "Odoo's pricing page indicates that Odoo Online, the hosting included with the Standard plan, is for databases without custom modules. Custom code needs Odoo.sh or your own server under a suitable plan. Confirm the current terms with Odoo before buying, since plans change." },
    { question: "Will customisation break during upgrades?", answer: "It can. Odoo modules usually need porting between versions, and Zoho scripts should be rechecked when fields or platform behaviour change. Small isolated changes, tests for key rules and written documentation reduce the effort considerably, but upgrade time still belongs in your budget." },
    { question: "Can you take over work done by another vendor?", answer: "Yes. We need administrator access, source code or script exports and an account of known problems. We audit first, because changing undocumented automation blindly can disrupt billing or stock. Ownership of code from the previous vendor should be checked in your agreement with them." },
    { question: "Do we have to move everything at once?", answer: "No. Phasing by process is usually safer. For example, sales may move first while accounting stays where it is, joined by an integration. Define the source of truth at each stage so staff never have to guess which number is correct." },
    { question: "Who buys and owns the licences?", answer: "Your business does, directly from the vendor or a reseller you choose, so the account stays under your control. Our fee covers development and services. Keeping ownership separate means you can change developers without losing access to your system or data." },
  ],
  ctaHeading: "Make the suite fit: walk us through the process that frustrates your team",
} satisfies EntityPageEntry;
