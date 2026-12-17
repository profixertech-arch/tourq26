import type { EntityPageEntry } from "../types";

export default {
  slug: "legal",
  name: "Legal Services",
  title: "Legal Services",
  h1: "Legal software development for firms and in-house teams that run on matters",
  metaTitle: "Legal Software Development | Torq Studio",
  metaDescription:
    "Legal software development for law firms and legal teams: matter management, client portals, document automation and secure integrations.",
  focusKeyword: "legal software development",
  secondaryKeywords: [
    "law firm software development",
    "legal practice management software",
    "legal document automation",
    "legal client portal",
    "legal tech development",
    "contract management software",
  ],
  targetAudience:
    "Law firms, in-house legal departments, legal service providers and legal technology startups building or modernising their systems",
  eyebrow: "INDUSTRY · LEGAL SERVICES",
  subheading:
    "We build the software that legal work runs on: matter and case management, client portals, document assembly, deadline tracking and the integrations between them. Confidentiality and auditability are designed in from the first commit.",
  takeaways: [
    "Legal software value comes from matter-centred design: every document, task, deadline, time entry and message should attach to the matter it belongs to.",
    "Confidentiality, access separation and audit trails are central requirements in legal work, including ethical walls between teams or clients.",
    "Most firms should integrate with established tools for email, billing and document storage and build custom software only for their own workflows and client experience.",
    "AI can speed up review, drafting support and intake, but it must be supervised, grounded in the firm's sources and clear about its limits.",
  ],
  sections: [
    {
      heading: "How legal work shapes the software it needs",
      bodyHtml: `
<p>Legal work is organised around matters, clients, deadlines and documents. It is also deeply dependent on trust, which means that what the software does with confidential information matters as much as what it can do. Many firms run their practice on a patchwork: a practice management package, a billing tool, a document store, shared email and a great deal of spreadsheet tracking. The gaps between those tools are where hours and errors accumulate.</p>

<h3>Pressures we see most often</h3>
<ul>
  <li><strong>Time capture and billing leakage.</strong> Work that is not recorded is not billed. Fee earners lose time to re-keying and reconciling what they did.</li>
  <li><strong>Document sprawl.</strong> Drafts, versions and correspondence live in email, local drives and several repositories, making it hard to find the current version.</li>
  <li><strong>Deadline risk.</strong> Limitation periods, filing dates and contractual notice windows are missed when tracked in personal calendars.</li>
  <li><strong>Client expectations.</strong> Clients want status updates, secure document exchange and fixed or predictable pricing, and expect the experience of a modern digital service.</li>
  <li><strong>Pressure on margins.</strong> Alternative providers and client procurement push firms to deliver routine work more efficiently.</li>
</ul>

<h3>Build, buy or combine</h3>
<p>Mature practice management and billing platforms exist, and many firms should keep them. Custom work earns its place where the firm has a distinctive process, a client-facing product, a high-volume legal service or a technology business of its own. Our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a> sets out how we weigh the choice, and our <a href="/services/custom-software-development">custom software development</a> team builds the pieces that off-the-shelf tools cannot cover.</p>
`,
    },
    {
      heading: "Systems we build and integrate for legal teams",
      bodyHtml: `
<p>Legal software varies enormously between a personal injury practice, a corporate transactions team and an in-house legal department. These are the building blocks we are asked for most.</p>

<h3>Matter and case management</h3>
<p>A matter management system holds the parties, the key facts, tasks, deadlines, documents, notes and time for each piece of work. Well-designed workflows reflect your practice areas: a conveyancing file moves through different stages than a litigation file. We build structured intake, task templates per matter type and dashboards that show partners the state of the whole book of work. The <a href="/solutions/build-workflow-automation-platform">workflow automation platform</a> pattern is the foundation.</p>

<h3>Client portals</h3>
<p>A portal gives clients a secure place to see progress, upload identity and supporting documents, review and sign drafts, and pay invoices. That replaces long email chains with attachments and reduces status-update calls. See <a href="/solutions/build-customer-portal">Build Customer Portal</a> for the capabilities we usually include.</p>

<h3>Document management and assembly</h3>
<p>Document assembly turns client and matter data into first drafts of standard documents, using clause libraries and conditional logic maintained by lawyers. Paired with versioning, comparison and structured storage, it cuts repetitive drafting. Our <a href="/solutions/build-document-management-system">document management system</a> page covers the repository side.</p>

<h3>Contract lifecycle tools</h3>
<p>In-house teams often need request intake, approval routing, a searchable contract repository and renewal and obligation reminders. These are workflow and data problems that suit custom software better than a heavy enterprise suite.</p>

<h3>Time, billing and reporting</h3>
<p>We build integrations that capture time from calendars, documents and email prompts, feed it into billing, and give management reliable reporting on utilisation, matter profitability and work in progress.</p>
`,
    },
    {
      heading: "Data, integration and migration realities in legal",
      bodyHtml: `
<p>Legal systems are unusually document-heavy and email-centric. Integration quality decides whether lawyers adopt a new tool or work around it.</p>

<h3>Common integration points</h3>
<ul>
  <li>Email and calendar platforms, where filing messages to the right matter should take one click or happen automatically.</li>
  <li>Document and file storage services, with permissions that follow the matter.</li>
  <li>Accounting and billing systems, including trust or client account arrangements, which have strict rules in many jurisdictions.</li>
  <li>E-signature providers and court or registry e-filing services where they offer APIs.</li>
  <li>Identity verification and conflict-check tools used during client onboarding.</li>
  <li>CRM and marketing systems that track client relationships and enquiries.</li>
</ul>

<h3>Migrating years of matters</h3>
<p>Moving from an old practice system is a data project before it is a software project. Matter records, contacts, documents and billing history need mapping, cleaning and reconciling. We migrate in stages, validate against the source, and keep the old system read-only until the firm is satisfied. Our guides to <a href="/blog/legacy-system-modernization-strategy">legacy modernization</a> and <a href="/blog/api-integration-best-practices">API integration</a> describe the patterns we use.</p>

<h3>Structure beats free text</h3>
<p>Value comes from capturing key facts as structured data: parties, dates, jurisdictions, claim types, outcome. Structured data drives reporting, deadline calculation and automation, and it only has to be entered once.</p>

<h3>Questions to answer before building</h3>
<ol>
  <li>What is the matter, and how is it identified across every system?</li>
  <li>Who may see which matters, and what separation is required between teams or clients?</li>
  <li>Where does the authoritative copy of each document live?</li>
  <li>How are deadlines calculated, and who verifies the rules?</li>
</ol>
`,
    },
    {
      heading: "Confidentiality, security and professional obligations",
      bodyHtml: `
<p>Law firms and legal teams hold some of the most sensitive information any business handles. Professional rules about confidentiality, privilege, conflicts and client money differ by jurisdiction and regulator, so firms should take advice from their own compliance and risk functions. Software can make those obligations easier to meet, or easier to breach.</p>

<h3>Access control and ethical walls</h3>
<p>Permissions should be matter-based and enforceable. If a firm needs to keep one team away from another team's client, the system must block access, not rely on goodwill. We build access models with groups, matter-level restrictions, wall records and logging of attempted access.</p>

<h3>Audit and traceability</h3>
<p>We record who opened, changed, shared or exported a document or record, and when. That trail supports internal review, client assurance questionnaires and incident investigation.</p>

<h3>Encryption and secure sharing</h3>
<ul>
  <li>Encryption in transit and at rest, with managed keys.</li>
  <li>Expiring, permissioned links for client sharing, in place of attachments sent by email.</li>
  <li>Strong authentication for staff and clients, including multi-factor.</li>
  <li>Controls on download, printing and external sharing where a client requires them.</li>
</ul>

<h3>Privacy and data residency</h3>
<p>Client data may include personal data, health or financial detail. Laws such as GDPR affect retention, access requests and cross-border transfer. Some clients also require data to stay in a particular region. We design hosting and retention to your obligations and your clients' outsourcing terms. See our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> for the baseline controls we apply to every build.</p>
`,
    },
    {
      heading: "Realistic AI and automation in legal work",
      bodyHtml: `
<p>Legal work involves a lot of reading, comparing and drafting, which makes it a natural fit for language-model tools. It is also a profession where an invented citation or a missed clause has real consequences. We build AI features around those risks.</p>

<h3>Where AI helps today</h3>
<ul>
  <li><strong>Document review support.</strong> Extracting key terms, dates and obligations from contracts, flagging unusual clauses for a lawyer to examine.</li>
  <li><strong>Search over the firm's own knowledge.</strong> Question answering over precedents, know-how notes and past advice, with links back to source documents.</li>
  <li><strong>Drafting assistance.</strong> First drafts of routine letters and summaries from structured matter data, always reviewed by a fee earner.</li>
  <li><strong>Intake and triage.</strong> Collecting facts from prospective clients, checking completeness and routing to the right team. See <a href="/solutions/build-ai-chatbot">Build AI Chatbot</a>.</li>
  <li><strong>Admin automation.</strong> File naming, matter coding and time-entry suggestions.</li>
</ul>

<h3>Where we advise caution</h3>
<p>We do not build tools that present unverified output as legal authority. Retrieval-based designs, which cite the documents they used, are safer than free generation. Data handling matters too: client documents should not be sent to services whose terms allow reuse for training. We configure providers appropriately, log usage and keep a lawyer in the loop. Our <a href="/services/ai-development">AI development</a> team and article on <a href="/blog/ai-workflow-automation-for-business">AI workflow automation</a> explain how we evaluate these features before launch.</p>
`,
    },
    {
      heading: "How we deliver legal software",
      bodyHtml: `
<p>Lawyers are busy, sceptical of tools that add steps and rightly protective of client information. Adoption is the main delivery risk, so we involve fee earners and support staff throughout.</p>

<h3>Delivery phases</h3>
<table>
  <thead>
    <tr><th>Phase</th><th>What happens</th><th>What you get</th></tr>
  </thead>
  <tbody>
    <tr><td>Discovery</td><td>Observe how matters actually flow, interview partners, associates and support staff, review current tools and risks</td><td>Process map, scope and phased roadmap</td></tr>
    <tr><td>Design</td><td>Model matter types, permissions and documents; prototype the highest-value screens</td><td>Validated workflows and a security model</td></tr>
    <tr><td>Build</td><td>Develop in short cycles with integrations to email, storage and billing</td><td>Working releases to a pilot group</td></tr>
    <tr><td>Pilot</td><td>Run with one practice group, gather feedback and refine</td><td>Proven behaviour and trained champions</td></tr>
    <tr><td>Rollout and support</td><td>Expand by practice area, migrate data in stages, monitor and improve</td><td>A system the firm actually uses</td></tr>
  </tbody>
</table>

<h3>Engagement models</h3>
<ul>
  <li><strong>Fixed-scope project</strong> for a defined tool such as a client portal or intake system.</li>
  <li><strong>Product partnership</strong> for legal technology companies building a product. See <a href="/solutions/build-saas">Build SaaS</a>.</li>
  <li><strong>Dedicated team</strong> for firms with a continuing roadmap, through our <a href="/services/dedicated-development-team">dedicated development team</a> model.</li>
</ul>
<p>We deliver source code, documentation and runbooks, so the system remains yours.</p>
`,
    },
    {
      heading: "Why legal software projects fail, and how we avoid it",
      bodyHtml: `
<p>Failures in legal technology are rarely technical. They are about people, process and trust.</p>

<h3>Common failure modes</h3>
<ul>
  <li><strong>Designing for the partner, not the day-to-day user.</strong> If associates and secretaries find a tool slower than their current habit, they will not use it. We test with the people who do the daily work.</li>
  <li><strong>Digitising a bad process.</strong> Automating a convoluted workflow produces a faster convoluted workflow. We simplify first.</li>
  <li><strong>Weak permissions.</strong> A system that cannot enforce confidentiality cannot be used for sensitive work. We build the access model first and test it hard.</li>
  <li><strong>Unplanned migration.</strong> Legacy matter data is messy. We budget time for cleaning and validation.</li>
  <li><strong>Over-trusting AI output.</strong> Unverified generated content in client work is a risk. We design review steps and citations in.</li>
  <li><strong>Neglected change management.</strong> Training, champions and clear benefits matter as much as code.</li>
</ul>

<h3>Working with us</h3>
<p>You get a small senior team, a backlog you can see and regular working releases. Our guide on <a href="/blog/how-to-choose-a-software-development-company">choosing a software development company</a> lists questions worth asking any supplier. Legal teams often work alongside <a href="/industries/government">government</a>, <a href="/industries/insurance">insurance</a> and <a href="/industries/professional-services">professional services</a> clients, and we apply many of the same patterns there. To discuss your situation, <a href="/contact">get in touch</a>.</p>
`,
    },
  ],
  featuresHeading: "Where we help in legal services",
  features: [
    {
      title: "Matter and case management",
      description:
        "Structured matters with parties, tasks, deadlines, documents and notes, with workflows tailored to each practice area.",
    },
    {
      title: "Secure client portals",
      description:
        "Client-facing spaces for status updates, document exchange, e-signature and invoice payment, replacing long email chains.",
    },
    {
      title: "Document assembly and management",
      description:
        "Clause libraries, templated drafting, versioning and structured storage so the current document is always easy to find.",
    },
    {
      title: "Contract workflow tools",
      description:
        "Request intake, approval routing, searchable repositories and renewal reminders for in-house legal departments.",
    },
    {
      title: "Time, billing and reporting",
      description:
        "Time capture, billing integrations and reporting on utilisation, work in progress and matter profitability.",
    },
    {
      title: "Supervised AI for legal work",
      description:
        "Document review support, knowledge search with citations and drafting assistance, all with lawyer review and careful data handling.",
    },
  ],
  process: [
    {
      title: "Observe real matter flow",
      description:
        "We watch how matters move from intake to closure, and talk to partners, fee earners and support staff to find where time and accuracy are lost.",
    },
    {
      title: "Design access and workflows",
      description:
        "We model matter types, permissions and ethical walls first, then prototype the screens people will use every day.",
    },
    {
      title: "Build with integrations",
      description:
        "We develop in short cycles, connecting email, document storage, billing and e-signature so lawyers are not re-keying information.",
    },
    {
      title: "Pilot with one group",
      description:
        "We launch with a single practice area, gather feedback, refine and train champions before expanding.",
    },
    {
      title: "Roll out and support",
      description:
        "We migrate data in stages, expand by practice area, and monitor usage and performance with an ongoing improvement backlog.",
    },
  ],
  faqs: [
    {
      question: "Should we build custom legal software or buy a practice management product?",
      answer:
        "For standard practice management and billing, a mature product is often the sensible choice. Custom software makes sense for distinctive workflows, client-facing services, high-volume standardised work, or when you are building a legal technology product. Many firms combine both, integrating a packaged core with custom portals, intake and automation around it.",
    },
    {
      question: "How do you protect client confidentiality in the software?",
      answer:
        "We build matter-level access control, ethical walls, audit logging, encryption and secure sharing from the start. Permissions are enforced by the system, not by convention, and are tested as a core part of delivery. We also review hosting, data residency and subprocessors against your clients' outsourcing and security requirements.",
    },
    {
      question: "Can you integrate with our email, document storage and billing tools?",
      answer:
        "Usually, yes. We connect to mainstream email, calendar, storage, accounting and e-signature platforms through their APIs, and assess each integration's limits during discovery. The goal is that lawyers file, sign and bill from where they already work, instead of switching between systems.",
    },
    {
      question: "Is it safe to use AI with client documents?",
      answer:
        "It can be, with the right design. We choose providers whose terms prevent reuse of your data, keep documents within your approved regions, log usage, and use retrieval so answers cite source documents. A qualified lawyer reviews any output before it reaches a client. We recommend your risk team approves each use case.",
    },
    {
      question: "How do you migrate data from our existing practice system?",
      answer:
        "We treat migration as its own workstream. We map fields, clean duplicates, migrate in stages, and reconcile against the source before cutover. The old system stays read-only for a defined period so nothing is lost and staff can check historical records with confidence.",
    },
    {
      question: "How do you get lawyers to adopt the new system?",
      answer:
        "By involving them early and making the daily path shorter than the old one. We prototype with real fee earners, pilot in a single practice group, train champions and measure usage. Adoption problems usually come from friction or poor fit, so we fix those quickly during the pilot.",
    },
  ],
  ctaHeading: "Tell us which matters, documents or client touchpoints slow you down",
} satisfies EntityPageEntry;
