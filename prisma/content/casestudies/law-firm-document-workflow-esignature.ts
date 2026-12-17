import type { CaseStudyEntry } from "../types";

export default {
  slug: "law-firm-document-workflow-esignature",
  title: "A Document Workflow and E-Signature System for a Mid-Sized Law Firm",
  seoTitle: "Document Workflow and E-Signature for a Law Firm",
  client: "Confidential · Legal",
  industry: "Legal · Mid-sized law firm",
  industries: ["Legal"],
  challenge:
    "Matter documents lived in shared drives and email attachments, versions were reconciled by hand, and getting a contract signed meant printing, chasing and scanning. Nobody could say quickly which version was current.",
  outcome:
    "Documents now sit in matter-based workspaces with version history, review steps and access controls, and signing happens electronically with a full audit trail. Fee earners spend less time chasing and more time on the work itself.",
  metric: "One matter, one trail",
  metricLabel: "for documents, approvals and signatures",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Matter workspace showing a contract's version history, review comments and a signature request with status for each signer",
  description:
    "How Torq Studio built matter-based document management and e-signature workflows for a law firm, in an illustrative, anonymised composite case study.",
  date: "2026-12-10",
  services: ["Custom software development", "Web application development", "System integration", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a mid-sized law firm with several practice groups, including corporate, property and employment work. Its fee earners produced and exchanged documents all day: drafts of agreements, markups from the other side, signed originals, supporting evidence. Each matter involved a team, a client, often another firm, and sometimes a counterparty who was not especially organised.</p>
<p>The firm's tools were typical of its size: a practice management system for time and billing, shared network folders for documents, email for almost everything else, and a mixture of printed signature pages and an ad hoc e-signature account used by whoever had remembered to renew it.</p>

<h2>The challenge</h2>
<p>For a law firm, a document problem is a risk problem, and the partners knew it.</p>
<ul>
  <li><strong>Version confusion.</strong> Drafts moved by email, so several "final" versions existed at once. Finding out which one a client had approved meant searching inboxes.</li>
  <li><strong>Inconsistent filing.</strong> Folder structures varied by team, and documents saved to a personal drive were invisible to colleagues when someone was away.</li>
  <li><strong>Slow signing.</strong> A signature on an agreement involved printing, couriering or scanning, and chasing signatories by email. Nobody had a single view of who had signed.</li>
  <li><strong>Weak access control.</strong> Sensitive matters were protected by folder permissions that had drifted over the years, and the firm could not easily show who had opened what.</li>
  <li><strong>Information barriers.</strong> Where the firm acted for clients with conflicting interests, it needed to keep teams apart, and enforcing that by convention rather than by system worried the risk partner.</li>
</ul>
<p>The firm did not want to tear out its practice management system, which people relied on. It wanted a disciplined document and signing layer that worked with it.</p>

<h2>Our approach</h2>
<p>We began by following several matters from instruction to completion and listing every place a document changed hands. We interviewed a cross-section of people, including partners, associates, paralegals and the firm's risk and IT staff, because they each saw a different part of the problem. We also asked each group which of its habits it could change and which it could not, since a system that demands wholesale behaviour change from lawyers rarely succeeds.</p>

<h3>The matter is the organising principle</h3>
<p>We structured everything around the matter rather than around folders. Each matter has a workspace, a team with defined roles, and a standard set of document categories, such as instruction, drafts, correspondence and executed documents. Because a matter is also the unit in the practice management system, we integrated with it to create workspaces automatically when a new matter opened and to keep the client and matter numbers in sync, so documents were filed correctly from the first day.</p>

<h3>Version control that lawyers understand</h3>
<p>We kept version handling simple and visible. Every save creates a new version, one version is marked current, and the history shows who changed what and when. We supported check-out for editing in the firm's word processor through its desktop integration, so lawyers continued working in familiar tools, and we added a compare function to produce a readable redline between any two versions. Documents could be shared with clients and counterparties through expiring secure links rather than as attachments, which reduced the volume of loose copies in circulation.</p>

<h3>Access control and ethical walls</h3>
<p>Security was designed around the roles on a matter. Access defaulted to the matter team and was granted by exception, never by inheritance from a broad folder. For sensitive matters, the system supported ethical walls: named users or groups could be excluded from a matter, and the exclusion overrode any other permission. Every access to a document was written to an audit log the risk team could search. Data was encrypted in transit and at rest, and the firm retained control over its encryption keys and retention schedules. We were careful not to describe the build as certified for anything; we gave the firm's advisers the documentation to assess it against their professional obligations.</p>

<h3>Electronic signature with an evidence trail</h3>
<p>For signing, we weighed building our own against integrating an established e-signature provider. Provider-grade signing involves identity checks, tamper-evident sealing and legal recognition that differs by jurisdiction and by document type, so we integrated a provider rather than reinventing it. Our work was the workflow around it: preparing the signing package from the matter workspace, placing signature blocks from a template, sending in a defined order, tracking each signer's status and automatically filing the completed, sealed document with its audit certificate back into the matter. We told the firm plainly that some documents, in some jurisdictions, still require wet-ink signatures or specific formalities, and we built a flag so that a document type known to need them could not be routed to e-signature by mistake.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Matter workspaces</strong> created automatically from the practice management system, with standard structure and role-based teams.</li>
  <li><strong>Document store</strong> with full version history, current-version marking, comparison, and secure external sharing links.</li>
  <li><strong>Review and approval workflows</strong> letting a partner sign off a draft before it leaves the firm, with comments and a record of who approved which version.</li>
  <li><strong>E-signature workflow</strong> with template signature blocks, sequential or parallel signing, reminders, status tracking and automatic filing of executed documents.</li>
  <li><strong>Ethical walls and access auditing</strong> with exclusion rules, an access log and alerts on unusual activity.</li>
  <li><strong>Search</strong> across document text and metadata, restricted to what each user may see.</li>
  <li><strong>Retention and legal hold</strong> controls so closed matters are retained, archived or destroyed according to the firm's policy.</li>
  <li><strong>Integrations</strong> with email filing, the word processor and the practice management system.</li>
</ul>
<p>The platform is closely related to our <a href="/solutions/build-document-management-system">document management system</a> work and delivered as bespoke <a href="/services/custom-software-development">custom software development</a>, with integrations under our <a href="/services/system-integration">system integration</a> service. More about the sector is on our <a href="/industries/legal">legal industry page</a>.</p>

<h2>How we delivered</h2>
<p>Lawyers are rightly sceptical of tools that slow them down, so the rollout was about earning goodwill one practice group at a time.</p>
<ul>
  <li><strong>Phase one: pilot group.</strong> One practice group moved its new matters into the system, with a dedicated contact for questions. We adjusted the structure and the integration based on their daily friction.</li>
  <li><strong>Phase two: e-signature.</strong> Signing launched for a limited set of document types, chosen with the risk partner, where e-signature was well accepted.</li>
  <li><strong>Phase three: remaining practice groups.</strong> Other teams joined in turn, each with a short training session built around its own documents and a champion to answer questions.</li>
  <li><strong>Phase four: legacy filing.</strong> Active matters were migrated from the shared drives, with a clean-up of duplicates, and the old folders were made read-only and then archived.</li>
</ul>
<p>We invested in the migration of live matters because a half-migrated system is worse than none. Training used the firm's own documents, and the team tracked adoption by looking at where documents were actually being saved. Hosting, backups, monitoring and releases followed our <a href="/services/devops">DevOps</a> practice, including tested restoration of a matter workspace, which the firm asked to see before go-live.</p>

<h2>The outcome</h2>
<p>Documents now live where the matter lives. Fee earners can open a matter and see the current version, the history and the agreed review state without asking anybody. Signing happens from the same workspace, with every signer's status visible and the executed document filed automatically with its audit record.</p>
<p>For the partners, the change was in assurance: access was by role, ethical walls were enforced by the system, and the risk team could answer a question about who had accessed a document. We are deliberately not quoting figures. What the firm reported was less chasing of signatures, fewer arguments about which version was final, and associates who stopped keeping private copies for safety.</p>

<h2>What we would tell a similar firm</h2>
<ul>
  <li><strong>Organise around the matter.</strong> It matches how lawyers think and how the rest of the firm's systems work.</li>
  <li><strong>Let lawyers keep their tools.</strong> Integrate with the word processor and email instead of replacing them.</li>
  <li><strong>Buy the signature, build the workflow.</strong> Provider-grade signing is a specialist problem; the process around it is yours.</li>
  <li><strong>Check signing rules by document type.</strong> Build in a guard for documents that need other formalities.</li>
  <li><strong>Migrate live matters properly.</strong> Parallel systems breed doubt and duplicate copies.</li>
</ul>
<p>If your documents are scattered across drives and inboxes, <a href="/contact">get in touch</a> and we will help you plan a matter-based approach that fits your firm.</p>
`,
} satisfies CaseStudyEntry;
