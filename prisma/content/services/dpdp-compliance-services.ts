import type { EntityPageEntry } from "../types";

export default {
  slug: "dpdp-compliance-services",
  name: "DPDP Compliance Services",
  title: "DPDP Compliance Services: Engineering for India's Data Protection Rules",
  h1: "DPDP compliance services that turn legal duties into working software",
  metaTitle: "DPDP Compliance Services for Software | Torq Studio",
  metaDescription:
    "Hire engineering help for DPDP: data mapping, consent and deletion features, access logs, breach runbooks and vendor fixes, built alongside your legal team.",
  focusKeyword: "DPDP compliance services",
  secondaryKeywords: [
    "DPDP implementation partner",
    "consent management development",
    "data deletion workflow",
    "DPDP gap assessment",
    "privacy engineering India",
  ],
  targetAudience:
    "Founders, CTOs and compliance leads at Indian companies whose apps or internal software handle personal data and need the technical changes built",
  eyebrow: "SERVICE · DPDP COMPLIANCE",
  subheading:
    "Your lawyer decides what the law requires of you. We build the screens, data flows, logs and runbooks that let your software actually do it.",
  takeaways: [
    "This is an engineering service: data mapping, consent records, rights requests, deletion, security safeguards and incident readiness in your real systems.",
    "We work next to your legal adviser. We do not give legal opinions or certify that your organisation is compliant.",
    "Core duties under the DPDP Rules, 2025 apply from May 2027, so an assessment now leaves time to fix older systems in stages.",
    "You receive a written gap list, a prioritised backlog, working changes and documentation your own team can maintain.",
  ],
  sections: [
    {
      heading: "What our DPDP compliance work covers",
      bodyHtml: `
<p>Privacy documents are only half the job. A notice promises something, and the software has to keep the promise. If a user withdraws consent, a marketing tool must stop. If someone asks for erasure, the record must go from more places than the main table. That gap between policy and system behaviour is what we work on.</p>
<h3>Situations where we are useful</h3>
<ul>
<li>You have legal advice or a draft privacy policy, but nobody has translated it into development tasks.</li>
<li>Your app has grown over years and no one can list every place personal data is kept.</li>
<li>A large customer has sent a security and privacy questionnaire that you cannot answer with evidence.</li>
<li>Consent is collected through a single checkbox with no record of version or time.</li>
<li>Staff export customer lists to spreadsheets and share them on chat.</li>
</ul>
<h3>What we do not do</h3>
<p>We are not a law firm or an auditor. We do not decide your legal basis for processing, draft binding legal terms or issue certificates. Where a question needs legal judgement, we write it down clearly and hand it to your adviser. For the background on the law itself, read our guide to <a href="/blog/dpdp-compliance-for-apps-and-software">DPDP compliance for apps and software</a>.</p>
`,
    },
    {
      heading: "The assessment: what we look at and what you receive",
      bodyHtml: `
<p>We start with a time-boxed review of your product, databases, integrations and working habits. It needs read access or screen-shared walkthroughs, plus a person who knows how things really work.</p>
<h3>Areas examined</h3>
<ul>
<li>Every collection point: signup, checkout, forms, uploads, imports and support channels.</li>
<li>Storage: databases, file storage, logs, backups, analytics and test copies.</li>
<li>Outbound flows: payment, messaging, email, CRM, AI services and reporting tools.</li>
<li>Access: who can see and export data, and whether that is recorded.</li>
<li>Deletion: what really happens today when an account is closed.</li>
<li>Incident handling: how you would find out about a leak and identify affected people.</li>
</ul>
<h3>Deliverables</h3>
<table>
<thead><tr><th>Deliverable</th><th>What is in it</th><th>Who uses it</th></tr></thead>
<tbody>
<tr><td>Data inventory</td><td>Data items, stores, purposes, recipients, owners</td><td>Legal, product, engineering</td></tr>
<tr><td>Gap list</td><td>Each gap with evidence and the rule it relates to</td><td>Leadership and counsel</td></tr>
<tr><td>Backlog</td><td>Tasks sized and ordered by risk and dependency</td><td>Delivery team</td></tr>
<tr><td>Open legal questions</td><td>Decisions your adviser must make</td><td>Legal</td></tr>
</tbody>
</table>
<p>Findings are written so a non-developer can act on them. Instead of saying a schema lacks lifecycle handling, we say that closed accounts keep their phone numbers and uploaded documents indefinitely, show where, and set out the change required. Where we could not inspect something, such as a vendor's internal storage, the list says so and names the question to put to that vendor.</p>
<p>You can stop after the assessment and have your own developers do the work.</p>
`,
    },
    {
      heading: "What we build: consent, rights and deletion",
      bodyHtml: `
<h3>Notice and consent records</h3>
<p>We add collection screens in web and mobile apps with itemised, purpose-specific notices supplied or approved by your legal team, versioning for notice text and a consent ledger that records what was agreed, when and where. Withdrawal is designed to be as easy as consent, and it triggers the downstream changes, not just a flag nobody reads.</p>
<h3>Rights requests and grievances</h3>
<p>We build an intake route for access, correction, erasure and nomination requests, identity checks proportionate to the risk, a work queue with due dates and a history of what was done. The Rules require grievance handling within a period not exceeding ninety days, so the queue shows age and overdue items.</p>
<h3>Deletion and retention jobs</h3>
<p>Deletion is usually the hardest part. We map relationships, decide with your counsel which records must be retained under other laws, then write tested jobs that erase or restrict data across stores and processors. We include dry-run reports so nothing is removed by surprise.</p>
<h3>Parental consent</h3>
<p>If users under eighteen are possible, we design age handling and a verifiable parental consent flow, and switch off tracking or targeting that the Act restricts for children, as your adviser directs.</p>
`,
    },
    {
      heading: "What we build: security safeguards and breach readiness",
      bodyHtml: `
<p>Rule 6 of the <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">DPDP Rules, 2025</a> lists minimum safeguards, and they are mostly engineering tasks. As of December 2026 these apply from May 2027.</p>
<h3>Typical work</h3>
<ul>
<li>Encryption for data in transit and at rest, plus masking of sensitive fields on screens and exports.</li>
<li>Role based access, multi-factor login for administrators and removal of shared accounts.</li>
<li>Access and export logging, log retention, and alerts that someone actually reads.</li>
<li>Backups with a tested restore, not just a scheduled job.</li>
<li>Moving passwords and keys out of code, and rotating any that have been exposed.</li>
<li>Scrubbing personal data from logs and from development databases.</li>
</ul>
<h3>Breach runbook</h3>
<p>The Rules require affected people and the Data Protection Board to be informed without delay, with detailed information to the Board within seventy-two hours. We write a runbook with roles, evidence to collect, queries to identify affected users, message templates for your lawyer to approve and a rehearsal. Infrastructure changes often overlap with our DevOps practice, and deeper security review with <a href="/services/cybersecurity-consulting">cybersecurity consulting</a>.</p>
`,
    },
    {
      heading: "How scope, effort and cost are decided",
      bodyHtml: `
<p>We do not publish a flat package price, because a two screen booking app and a ten year old ERP with customer records are very different jobs. We quote after seeing your systems.</p>
<h3>What increases effort</h3>
<ul>
<li>Number of applications, databases and third-party tools holding personal data.</li>
<li>Legacy code with no tests, which makes deletion changes risky.</li>
<li>Unstructured data such as scanned documents, chat logs and email attachments.</li>
<li>Children's data, health data or financial data, where design care rises.</li>
<li>Several languages for notices.</li>
<li>Sector rules that sit alongside DPDP, common in banking and <a href="/industries/insurance">insurance</a>.</li>
</ul>
<h3>Ways to reduce it</h3>
<p>Stop collecting fields you do not use, retire abandoned tools, delete old test copies and name one decision maker. Many teams lower their workload considerably before any code is written.</p>
<h3>Keeping it working</h3>
<p>New features add new data. We suggest a short privacy check in your release process and an inventory review each quarter. This can be handled by your team or through <a href="/services/maintenance-and-support">maintenance and support</a>.</p>
`,
    },
    {
      heading: "Choosing between a tool, a consultant and engineering help",
      bodyHtml: `
<p>Buyers often compare options that solve different parts of the problem. A consent management product will not rewrite your deletion logic, and a legal opinion will not add an audit log.</p>
<table>
<thead><tr><th>Option</th><th>Good at</th><th>Usually leaves open</th></tr></thead>
<tbody>
<tr><td>Privacy lawyer or advisory firm</td><td>Interpretation, notices, contracts, policy</td><td>Changes inside your software</td></tr>
<tr><td>Consent or privacy product</td><td>Consent capture, request workflows, reporting</td><td>Connecting it to your data stores and old systems</td></tr>
<tr><td>Engineering partner</td><td>Data flows, deletion, logging, integrations</td><td>Legal interpretation</td></tr>
</tbody>
</table>
<p>Many organisations need two of the three. If a suitable product exists for part of the job, we will say so and integrate it rather than building a copy. Vendor features and pricing change, so check them on the vendor's own pages. No tool or supplier can make you compliant just by being installed.</p>
<h3>Questions to ask any provider, including us</h3>
<ul>
<li>Which specific changes will be made to our systems?</li>
<li>How will we prove a deletion or withdrawal happened?</li>
<li>Who owns the code and documentation at the end?</li>
<li>Which parts need our lawyer's decision?</li>
<li>What access to personal data will your people need, and how is it controlled?</li>
</ul>
`,
    },
    {
      heading: "Working arrangements and what we need from you",
      bodyHtml: `
<p>We treat your data carefully during the engagement: least-privilege access, masked or synthetic records for development where possible, and contract terms covering our role if we process personal data for you.</p>
<h3>Releasing changes without disruption</h3>
<p>Deletion and consent changes touch live records, so we ship them cautiously: a backup and tested restore first, a run that only reports what would change, review of that report by your team, and then execution in small batches with logs. Consent collected earlier may need a fresh notice, which is a legal call; once it is made, we build the in-app prompt or message flow and track who has seen it.</p>
<h3>From your side</h3>
<ul>
<li>A named product or technology owner who can prioritise.</li>
<li>A legal contact for the open questions.</li>
<li>Access to repositories, environments and vendor admin panels, or people who can walk us through them.</li>
<li>Honest information about workarounds such as spreadsheets and shared drives.</li>
</ul>
<h3>When to begin</h3>
<p>May 2027 is close for any system that needs schema changes, a cleanup of old records or vendor renegotiation. Starting with the inventory now is low risk and useful even if dates shift. You can <a href="/contact">tell us about your systems</a> and we will suggest a sensible first step. Teams that also need the product changed more broadly can combine this with <a href="/services/custom-software-development">custom software development</a>.</p>
`,
    },
  ],
  featuresHeading: "What a DPDP engagement includes",
  features: [
    {
      title: "Data discovery and mapping",
      description:
        "A working inventory of personal data across databases, files, logs, apps and vendors, with owners and purposes.",
    },
    {
      title: "Consent and notice features",
      description:
        "Itemised notices at collection, versioned text, a consent ledger and withdrawal that reaches downstream tools.",
    },
    {
      title: "Rights request workflows",
      description:
        "Intake, identity checks, due dates and an action history for access, correction, erasure and grievance requests.",
    },
    {
      title: "Deletion and retention",
      description:
        "Tested jobs that erase or restrict data across stores, respecting retention duties your adviser identifies.",
    },
    {
      title: "Security safeguards",
      description:
        "Encryption, masking, access control, audit logging, backup restores and removal of secrets from code.",
    },
    {
      title: "Breach readiness",
      description:
        "A runbook, queries to find affected users, draft messages for legal approval and a timed rehearsal.",
    },
  ],
  process: [
    {
      title: "Scoping call",
      description: "We learn what your product does, which data it handles and who is advising you on the law.",
    },
    {
      title: "Assessment",
      description: "We walk through systems and flows, then deliver the inventory, gap list and legal questions.",
    },
    {
      title: "Prioritise",
      description: "Together with your team and counsel we order the work by risk, dependency and effort.",
    },
    {
      title: "Build in stages",
      description: "Security fixes first, then consent, rights and deletion, each released with tests.",
    },
    {
      title: "Rehearse and hand over",
      description: "We run a request and a mock breach end to end, document the results and train your team.",
    },
  ],
  faqs: [
    {
      question: "Can you certify that our company is DPDP compliant?",
      answer:
        "No. We do not issue compliance certificates or legal opinions. We build and document the technical controls and show how they behave, which your legal adviser or auditor can then assess against your obligations.",
    },
    {
      question: "Do we need a lawyer as well?",
      answer:
        "Yes, in most cases. Questions such as your basis for processing, notice wording, retention under other laws and processor contract terms need legal judgement. We prepare those questions clearly so the legal time is used well.",
    },
    {
      question: "Can you work on software another company built?",
      answer:
        "Usually, provided you can give us the source code, database access and someone who can explain the deployment. Where code is missing or undocumented, the assessment says so and explains the options and risks.",
    },
    {
      question: "How long does DPDP implementation take?",
      answer:
        "It depends on how many systems hold personal data and how easy they are to change. A small single application is far quicker than several legacy systems. We give a staged estimate after the assessment rather than guessing beforehand.",
    },
    {
      question: "Will our users see big changes?",
      answer:
        "They will see clearer notices, simpler ways to withdraw consent and a route to make requests. Most of the work, such as logging, access control and deletion jobs, happens behind the scenes and should not disrupt normal use.",
    },
  ],
  ctaHeading: "Start with a DPDP technical assessment",
} satisfies EntityPageEntry;
