import type { EntityPageEntry } from "../types";

export default {
  slug: "build-customer-portal",
  name: "Build Customer Portal",
  title: "Build Customer Portal",
  h1: "Custom customer portal development that lets customers help themselves",
  metaTitle: "Customer Portal Development Company | Torq Studio",
  metaDescription:
    "Customer portal development for businesses that want secure self-service: accounts, orders, invoices, documents and support, connected to your systems.",
  focusKeyword: "customer portal development",
  secondaryKeywords: [
    "custom customer portal",
    "self-service portal development",
    "client portal software",
    "b2b customer portal",
    "customer account portal",
  ],
  targetAudience:
    "Operations, customer success and technology leaders at B2B and B2C businesses whose customers still phone, email or chase staff for order status, invoices, documents and account changes.",
  eyebrow: "SOLUTION · BUILD CUSTOMER PORTAL",
  subheading:
    "We build secure customer portals that give people direct access to their orders, invoices, documents and support history, backed by your own systems of record. Fewer status calls for your team, fewer delays for your customers.",
  takeaways: [
    "A customer portal pays off when a large share of your inbound contact is people asking for information you already hold: order status, invoices, documents, contract details.",
    "The portal is a window onto your systems of record, not a new database. Most of the engineering effort sits in the integrations and permission model, not the screens.",
    "Identity is the hard part for B2B: companies, multiple users per company, roles, invitations and the moment someone leaves the customer's organisation.",
    "Launch with the two or three tasks that generate the most contact and expand once usage proves where the value is.",
    "Treat the portal as a product with an owner, analytics and a backlog, not a one-off project that is finished at launch.",
  ],
  sections: [
    {
      heading: "What a customer portal is for, and when it is worth building",
      bodyHtml: `
<p>A customer portal is a secure, logged-in area where customers can see and do things that would otherwise need a phone call or an email to your staff. It might show order status, let a buyer download invoices, approve a quote, update delivery details, raise a support request or review a contract. The value is simple: the customer gets an answer immediately, and your team stops being a human search engine.</p>

<h3>The signals that a portal is justified</h3>
<ul>
  <li>Your account managers or support staff spend a noticeable part of the week answering "where is my order" and "can you resend that invoice".</li>
  <li>Customers need to share documents with you repeatedly, such as forms, certificates, proofs or signed agreements, and they arrive by email in inconsistent formats.</li>
  <li>Information is spread across an ERP, a CRM, a billing tool and a shared drive, and no single employee can see the whole customer picture quickly.</li>
  <li>Your customers are businesses with several people involved in buying, approving and paying, each needing different visibility.</li>
  <li>Competitors or larger customers have started to expect self-service as a baseline.</li>
</ul>

<h3>When not to build</h3>
<p>If your customer base is small and you speak to each customer weekly, a shared folder and a good account manager may be a better investment. If your requirement is only a support inbox, a packaged helpdesk may be enough. Our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a> covers how we weigh this, and we will tell you honestly when a configured product is the sensible choice.</p>

<h3>B2B and B2C portals are different problems</h3>
<p>A consumer portal usually has one person per account and high volume, so ease of sign-up and low support cost dominate. A business portal has companies, teams, roles and approval chains, so permissions and integration depth dominate. We scope the two differently from the first conversation.</p>
`,
    },
    {
      heading: "Core features of a custom customer portal",
      bodyHtml: `
<p>The feature list should come from your contact logs, not from a brainstorm. We start by categorising why customers get in touch today, then build the self-service version of the most frequent reasons first.</p>

<h3>The capability map</h3>
<table>
  <thead>
    <tr><th>Area</th><th>What customers can do</th><th>What it saves your team</th></tr>
  </thead>
  <tbody>
    <tr><td>Account and profile</td><td>Update contacts, addresses, notification preferences, manage their own users</td><td>Routine data-change requests</td></tr>
    <tr><td>Orders and projects</td><td>Track status, view history, reorder, see delivery or milestone progress</td><td>Status enquiries</td></tr>
    <tr><td>Invoices and payments</td><td>View statements, download invoices, pay online, see outstanding balances</td><td>Copy requests and payment chasing</td></tr>
    <tr><td>Documents</td><td>Download contracts and certificates, upload requested files with tracking</td><td>Email attachment handling</td></tr>
    <tr><td>Quotes and approvals</td><td>Review, comment on and approve quotes or change requests</td><td>Back-and-forth email threads</td></tr>
    <tr><td>Support</td><td>Raise and follow requests, search a knowledge base, see history</td><td>Phone and email triage</td></tr>
    <tr><td>Notifications</td><td>Email or in-app alerts when something changes or needs attention</td><td>Proactive status updates sent by hand</td></tr>
  </tbody>
</table>

<h3>Features we usually defer</h3>
<p>Chat, community forums, complex analytics and a mobile app are valuable in some cases but rarely belong in release one. We keep the first release narrow, measure usage and then invest where customers actually spend their time.</p>

<h3>Design for the person with the task</h3>
<p>Most portal visits are short and purposeful. The customer wants one answer and one action. Our <a href="/services/ui-ux-design">UI/UX design</a> work focuses on getting people to that answer in a couple of clicks, on a phone as often as on a desktop.</p>
`,
    },
    {
      heading: "Identity, roles and permissions",
      bodyHtml: `
<p>The portal exposes real customer data, so the access model deserves as much attention as any feature. Getting it wrong either locks people out or, much worse, shows one customer another's information.</p>

<h3>The identity model for business customers</h3>
<p>We model an organisation as the account, with several users belonging to it, each holding one or more roles. A buyer might place orders, a finance contact might see invoices only, and an administrator might invite colleagues. Some customers have parent and subsidiary structures or separate sites, which need hierarchical visibility. We settle these rules early because they shape the data model.</p>

<h3>Sign-in and account lifecycle</h3>
<ul>
  <li>Invitation-based onboarding, so an administrator brings colleagues in without a support ticket.</li>
  <li>Strong authentication, with multi-factor sign-in available and single sign-on for larger customers that use their own identity provider.</li>
  <li>Clean offboarding: when someone leaves the customer's company, their access can be removed quickly and their activity history stays intact.</li>
  <li>Password reset and recovery flows that are secure without being a support burden.</li>
</ul>

<h3>Data isolation</h3>
<p>Every query that returns customer data is scoped to the organisation and the user's role on the server, never only in the interface. We test the boundaries deliberately, including attempts to guess identifiers and access another account's records, because this is the most important failure to prevent.</p>

<h3>Audit and accountability</h3>
<p>Sensitive actions such as changing bank details, adding users or approving a quote are logged with who, what and when. That gives your staff something to check when a customer disputes a change, and it supports your own internal controls.</p>
`,
    },
    {
      heading: "Integrating with ERP, CRM, billing and support tools",
      bodyHtml: `
<p>A portal that holds its own copy of orders and invoices is a second system to keep in step. The portal should present data from the systems that already own it, and write changes back to them. This is where most of the delivery effort goes, and where the quality of the finished product is decided.</p>

<h3>Decide the system of record for every field</h3>
<p>Orders usually live in the ERP, relationships and contacts in the CRM, invoices and payments in accounting or billing, tickets in a helpdesk. For each piece of data, we name one owner and treat the portal as a view and a controlled way to request changes. Where data does not exist anywhere yet, such as customer-uploaded documents, the portal becomes the owner.</p>

<h3>Common integration patterns</h3>
<ul>
  <li><strong>Read through an API layer:</strong> the portal calls a thin service we build that normalises data from several back-end systems, so the front end never talks to them directly.</li>
  <li><strong>Event-driven updates:</strong> when an order changes status in the ERP, an event updates the portal and can trigger a notification.</li>
  <li><strong>Write-back with validation:</strong> a customer changing an address or approving a quote creates a request that the source system validates and confirms.</li>
  <li><strong>Scheduled synchronisation:</strong> for slower-moving data such as price lists or product catalogues.</li>
</ul>

<h3>Dealing with older systems</h3>
<p>Not every back end has a modern interface. Where an older ERP only exports files or exposes limited endpoints, we build an adaptation layer rather than forcing the portal to inherit its quirks. This is the territory of our <a href="/services/system-integration">system integration</a> and <a href="/services/api-development">API development</a> practices, and it is covered in our guide to <a href="/blog/api-integration-best-practices">API integration best practices</a>.</p>

<h3>Failure behaviour</h3>
<p>Back-end systems go down for maintenance. The portal should say clearly what it cannot show right now, keep working for everything else, and recover without manual intervention.</p>
`,
    },
    {
      heading: "Security, privacy and trust",
      bodyHtml: `
<p>Customers entrust you with commercial and personal data, and a portal puts it on the public internet. We design for that reality from the first sprint instead of adding hardening at the end.</p>

<h3>Baseline security controls</h3>
<ul>
  <li>Encryption in transit and at rest, with secrets kept out of source code and rotated regularly.</li>
  <li>Server-side authorisation on every request, with tests that try to cross account boundaries.</li>
  <li>Rate limiting and monitoring on sign-in and sensitive endpoints to slow credential attacks.</li>
  <li>Secure file handling: size and type limits on uploads, malware scanning where the risk justifies it, and private storage with short-lived download links.</li>
  <li>Logging and alerting for unusual activity, with a documented incident process.</li>
  <li>Dependency and infrastructure patching on a routine, not an emergency, basis.</li>
</ul>

<h3>Privacy and data handling</h3>
<p>The portal will hold personal data about your customers' staff. Depending on where you and your customers operate, laws such as the GDPR may apply, which affects consent, retention, access requests and deletion. We build the mechanisms, such as export and deletion paths and clear retention rules, and recommend that your own legal adviser confirms the obligations that apply to you.</p>

<h3>Payments inside the portal</h3>
<p>If customers can pay invoices online, we use certified payment providers so card details are handled by the provider and never stored in your system. This keeps your compliance scope small.</p>

<h3>The wider checklist</h3>
<p>Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> lists the practices we apply across projects, and we walk through the specifics for your portal during discovery.</p>
`,
    },
    {
      heading: "Delivery approach: from contact audit to adoption",
      bodyHtml: `
<p>A portal succeeds when customers actually use it, so our plan includes adoption from the start. The phases below are described without fixed durations because timelines depend on integrations and the number of customer types.</p>

<h3>Phase 1: Discovery and contact audit</h3>
<p>We review where customer contact comes from, interview account managers and support staff, speak to a handful of customers if you are willing, and map the systems involved. We finish with a prioritised scope for release one, a data and permissions model and an integration plan.</p>

<h3>Phase 2: Design and prototype</h3>
<p>We prototype the most common journeys, such as finding an order or downloading an invoice, and test them with real customers or colleagues who play the role. The aim is to remove friction before a line of production code exists.</p>

<h3>Phase 3: Build and integrate</h3>
<p>We build the identity layer, the integration services and the first set of features together, so that real data is flowing early. You see working software on a regular cadence, not at the end.</p>

<h3>Phase 4: Pilot with selected customers</h3>
<p>We invite a small group of friendly customers, watch how they use it and fix what confuses them. Support staff are trained to point people to the portal and to see what the customer sees.</p>

<h3>Phase 5: Launch and improve</h3>
<p>We roll out gradually, with communication that tells customers what they gain and how to sign in. After launch we review usage, remaining contact reasons and feedback, then plan the next release. For help thinking about how scope affects budget, see <a href="/blog/how-much-does-custom-software-cost">how much custom software costs</a>.</p>
`,
    },
    {
      heading: "Team, cost drivers and how to avoid common failures",
      bodyHtml: `
<p>We do not quote without understanding your systems and customers, but we can explain what drives effort and where portal projects usually go wrong.</p>

<h3>The team</h3>
<ul>
  <li>A product lead who owns priorities and represents your customers.</li>
  <li>A solution architect for the identity model and integrations.</li>
  <li>Front-end and back-end engineers, with a designer focused on clarity and accessibility.</li>
  <li>QA engineers who test permissions and integrations as carefully as screens.</li>
  <li>A delivery manager to keep communication regular and risks visible.</li>
</ul>

<h3>What drives cost</h3>
<ul>
  <li>The number and quality of back-end systems to integrate.</li>
  <li>Complexity of the organisation, role and permission model.</li>
  <li>Single sign-on, multiple languages and accessibility requirements.</li>
  <li>Payment, document signing or e-commerce features inside the portal.</li>
  <li>Data migration or clean-up needed before customers can see accurate information.</li>
</ul>

<h3>Common failure modes</h3>
<ol>
  <li><strong>Launching with stale or wrong data.</strong> A portal exposes data quality problems instantly. We audit data early and fix the source.</li>
  <li><strong>Building features nobody asked for.</strong> We let the contact audit drive scope.</li>
  <li><strong>Weak permissions.</strong> We test account boundaries as a first-class requirement.</li>
  <li><strong>No adoption plan.</strong> If customers are not told or nudged, they keep phoning. We plan communication and staff behaviour.</li>
  <li><strong>No owner after launch.</strong> We agree who maintains the backlog and reviews usage.</li>
</ol>

<h3>Working with us</h3>
<p>We are a technology and software company working with startups, growing businesses and enterprises. Explore our <a href="/services/web-application-development">web application development</a> practice, then <a href="/contact">tell us about your customers</a> and what they keep asking for.</p>
`,
    },
  ],
  features: [
    {
      title: "Self-service account area",
      description:
        "Customers manage their own details, users and notification preferences, so routine changes stop turning into support tickets.",
    },
    {
      title: "Live orders, projects and invoices",
      description:
        "Status, history, statements and downloads drawn directly from your ERP, CRM and billing tools rather than a stale copy.",
    },
    {
      title: "Roles and organisation structure",
      description:
        "Multiple users per customer, role-based visibility, invitations and clean offboarding, with strict data isolation between accounts.",
    },
    {
      title: "Secure document exchange",
      description:
        "Customers download contracts and certificates and upload requested files with tracking, replacing scattered email attachments.",
    },
    {
      title: "Integrated support and notifications",
      description:
        "Requests, knowledge base search and proactive alerts that tell customers what changed before they have to ask.",
    },
    {
      title: "Audit trail and monitoring",
      description:
        "Sensitive actions are logged, unusual activity is flagged, and usage reporting shows which features customers actually rely on.",
    },
  ],
  process: [
    {
      title: "Contact audit and discovery",
      description:
        "We analyse why customers contact you today, map the systems involved and agree a focused scope for release one.",
    },
    {
      title: "Journey design and prototype",
      description:
        "We prototype the highest-volume journeys and test them with real users before committing to full build.",
    },
    {
      title: "Identity, integration and build",
      description:
        "We build the permission model, integration layer and first features together so real data flows from the start.",
    },
    {
      title: "Pilot with selected customers",
      description:
        "A small group of customers uses the portal, and we fix friction while training staff to support and promote it.",
    },
    {
      title: "Launch, adoption and iteration",
      description:
        "We roll out with clear communication, track usage against remaining contact reasons and plan the next releases.",
    },
  ],
  faqs: [
    {
      question: "How much of our existing contact volume can a customer portal remove?",
      answer:
        "It depends on how much of your contact is simple information requests. We run a contact audit first and categorise the reasons customers get in touch, then build self-service for the most frequent ones. We do not promise a figure up front because it varies widely by business.",
    },
    {
      question: "Does the portal need its own database, or can it use our existing systems?",
      answer:
        "Mostly it should read from your existing systems of record through an integration layer, and write changes back with validation. It keeps its own storage only for data that does not live elsewhere, such as uploaded documents, user accounts and preferences.",
    },
    {
      question: "How do you stop one customer seeing another customer's data?",
      answer:
        "Every request is authorised on the server and scoped to the customer organisation and the user's role. We test account boundaries deliberately, including attempts to access other records by guessing identifiers, and we log sensitive actions for audit.",
    },
    {
      question: "Can customers sign in with their own company login?",
      answer:
        "Yes, where it is worthwhile. For larger business customers we can support single sign-on through their identity provider, alongside standard email sign-in with multi-factor authentication for everyone else.",
    },
    {
      question: "Can we start small and add features later?",
      answer:
        "Yes, and we recommend it. Release one should cover the two or three tasks that generate the most contact. Usage data and customer feedback then show where to invest next, which avoids paying for features nobody uses.",
    },
    {
      question: "Do we own the code and data after launch?",
      answer:
        "Yes. You receive the source code, documentation and data model, and we build to standards that your team or another vendor can maintain. We can also continue as a support and development partner if you want one.",
    },
  ],
  ctaHeading: "Give your customers answers without the phone call. Let's scope your portal.",
} satisfies EntityPageEntry;
