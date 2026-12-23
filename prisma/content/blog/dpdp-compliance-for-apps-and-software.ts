import type { BlogEntry } from "../types";

export default {
  slug: "dpdp-compliance-for-apps-and-software",
  title: "DPDP Compliance for Apps and Software: What to Build Before May 2027",
  seoTitle: "DPDP Compliance for Apps: What to Build Before 2027",
  description:
    "DPDP compliance for apps and software explained: the 2025 Rules timeline, consent notices, security safeguards, breach reporting and an engineering checklist.",
  excerpt:
    "Most core duties under India's DPDP Rules apply from May 2027. Here is what that means for your screens, database, logs and vendors, and the order to build it in.",
  date: "2026-12-23",
  focusKeyword: "DPDP compliance for apps",
  tags: ["DPDP", "Data Protection", "Compliance", "Security", "Mobile Apps"],
  takeaways: [
    "The DPDP Rules, 2025 were published in the Official Gazette in November 2025, and the main duties for businesses start eighteen months later, in May 2027.",
    "For an app, compliance is mostly product and engineering work: a clear notice, consent you can prove and withdraw, rights requests, security safeguards, breach reporting and deletion.",
    "Start with a data inventory. You cannot write an honest notice or delete a person's data until you know where it is stored and who receives it.",
    "Penalty ceilings in the Act are high, with up to 250 crore rupees for failing to take reasonable security safeguards, so treat security as part of compliance.",
  ],
  body: `
<p>If your app or software collects names, phone numbers, email addresses, location, documents or anything else about identifiable people in India, the Digital Personal Data Protection Act, 2023 is relevant to you. The Act set out the principles. The <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">DPDP Rules, 2025</a> filled in much of the practical detail: what a notice must contain, which security measures are the minimum, how a breach is reported and how long certain data is kept.</p>
<p>The short answer for product teams is this: you should be able to say what personal data you hold, why you hold it, who else receives it, how a person can withdraw consent or ask for deletion, and what you will do if it leaks. This guide turns that into engineering tasks. It reflects the position as of December 2026 and is general information, not legal advice. Please confirm your obligations with a qualified lawyer.</p>

<h2>Timeline: what applies now and what applies from May 2027</h2>
<p>The Rules commence in stages. The gazette notification is dated 13 November 2025, and government announcements around it are dated a day later, so avoid planning to the last day.</p>
<table>
<thead><tr><th>Stage</th><th>Rules</th><th>What it covers</th></tr></thead>
<tbody>
<tr><td>On publication, November 2025</td><td>1, 2 and 17 to 21</td><td>Definitions and the Data Protection Board</td></tr>
<tr><td>One year later, November 2026</td><td>4</td><td>Registration and duties of Consent Managers</td></tr>
<tr><td>Eighteen months later, May 2027</td><td>3, 5 to 16, 22 and 23</td><td>Notice, security, breaches, retention, children, rights and other core duties</td></tr>
</tbody>
</table>
<p>In January 2026 the Ministry of Electronics and Information Technology was <a href="https://www.mondaq.com/india/data-protection/1773554/meity-plans-to-cut-short-dpdp-compliance-timeline-and-notify-cross-border-restrictions-for-sdfs">reported to have proposed a shorter window</a> for at least some obligations. We found no notified amendment doing so as of December 2026. Check the <a href="https://www.meity.gov.in/documents/act-and-policies">MeitY website</a> before you fix your plan, because dates can change.</p>

<h2>Who has to comply, in plain terms</h2>
<p>The <a href="https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf">Act</a> uses a few terms worth learning, because contracts and audits will use them.</p>
<ul>
<li><strong>Data Principal:</strong> the person the data is about. For a child, the parent or lawful guardian acts for them.</li>
<li><strong>Data Fiduciary:</strong> whoever decides why and how the data is processed. If it is your app and your customers, this is usually you.</li>
<li><strong>Data Processor:</strong> someone who processes data on your behalf, such as a hosting provider, an SMS gateway or a support tool.</li>
<li><strong>Significant Data Fiduciary:</strong> a fiduciary notified by the government, with extra duties including impact assessments and audits.</li>
</ul>
<p>The point many teams miss is that hiring a vendor does not move the responsibility. You remain answerable for processing done for you. The Act can also reach businesses outside India that offer goods or services to people in India.</p>

<h3>Consent is not the only basis, but plan for it</h3>
<p>The Act permits certain legitimate uses without consent, for example where a person voluntarily provides data for a specified purpose, or for some legal and employment related needs. These are narrower than many teams assume. Ask your lawyer to map each purpose to a basis, then record that mapping next to your data inventory.</p>

<h2>Step one: build a data inventory</h2>
<p>Every later task depends on knowing what you have. Spend a few focused days listing each data item, where it enters, where it is stored, why it is needed, who receives it and when it should be removed.</p>
<h3>Places teams forget</h3>
<ul>
<li>Application logs that record phone numbers, tokens or full request bodies.</li>
<li>Analytics, crash reporting and advertising kits inside mobile apps.</li>
<li>Spreadsheets exported by sales and support staff.</li>
<li>Test and staging databases copied from production.</li>
<li>Uploaded documents in object storage, often with public links.</li>
<li>Prompts and attachments sent to AI services.</li>
</ul>
<p>Then cut what you do not need. A field you never collect cannot leak, needs no notice and never has to be erased.</p>

<h2>Notice and consent screens that hold up</h2>
<p>Rule 3 says the notice must be understandable on its own, not buried in other information. In clear and plain language it must give an itemised description of the personal data and the specified purpose, along with the goods, services or uses it enables. It must also give the link and any other means to withdraw consent, exercise rights and complain to the Board.</p>
<h3>Product decisions that follow</h3>
<ul>
<li>Show a short, specific notice at the point of collection, with a link to fuller detail.</li>
<li>Ask for consent through a clear affirmative action. Do not pre-tick boxes or bundle unrelated purposes.</li>
<li>Store evidence: who consented, when, to which version of the notice, through which screen.</li>
<li>Make withdrawal as easy as giving consent. If consent took one tap, withdrawal should not need an email to support.</li>
<li>Make withdrawal actually stop processing, including downstream tools and marketing lists.</li>
<li>Offer the notice in the languages your users need. The Act refers to English and the languages in the Eighth Schedule to the Constitution.</li>
</ul>
<p>A simple consent ledger table with user identifier, purpose, notice version, action, time and source is usually enough to start. Treat it as append-only so history is not overwritten.</p>

<h2>Security safeguards the Rules list as a minimum</h2>
<p>Rule 6 is unusually concrete, and it reads like an engineering backlog. Reasonable safeguards must include at least the following.</p>
<ul>
<li>Data security measures such as encryption, obfuscation, masking or virtual tokens.</li>
<li>Access control over the computer resources used by you or your processor.</li>
<li>Visibility into access through logs, monitoring and review, so unauthorised access can be detected and investigated.</li>
<li>Measures for continued processing if data is destroyed or unavailable, such as backups.</li>
<li>Retention of those logs and personal data for one year for detection and investigation, unless another law requires otherwise.</li>
<li>Security provisions in your contracts with processors.</li>
<li>Technical and organisational measures to make sure the safeguards are followed.</li>
</ul>
<p>Practical work usually includes encryption in transit and at rest, role based access with multi-factor login for administrators, central audit logs that record who viewed or exported records, tested restores and removal of secrets from source code. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> goes through these in more depth.</p>

<h2>Breach reporting: prepare before you need it</h2>
<p>Under Rule 7, once you become aware of a personal data breach you must tell each affected person without delay, in plain language, through their account or a registered channel. The message covers what happened and when, likely consequences for them, what you are doing, what they can do to protect themselves and who to contact.</p>
<p>You must also inform the Data Protection Board without delay with a description, then provide updated and detailed information within seventy-two hours of becoming aware, unless the Board allows longer on written request. The Rules do not set a minimum size for a breach in this provision, so do not assume small incidents are exempt.</p>
<h3>Have these ready</h3>
<ol>
<li>A named incident owner and a backup.</li>
<li>Logs good enough to answer whose data was affected.</li>
<li>Draft user and Board messages, reviewed by a lawyer.</li>
<li>A bulk messaging route that works if your main system is down.</li>
<li>A practice run at least once, with the clock running.</li>
</ol>
<p>Other reporting duties, such as CERT-In directions or sector regulator rules, may apply at the same time. Confirm the full list for your business.</p>

<h2>User rights, retention and deletion</h2>
<p>People can ask for information about processing, correction, completion, updating and erasure, can raise grievances and can nominate another person. Rule 14 requires you to publish how to make requests and to operate a grievance system that responds within a reasonable period not exceeding ninety days. Rule 9 requires a prominently published business contact for data questions.</p>
<h3>Deletion is harder than a delete button</h3>
<p>Plan what happens in the main database, search indexes, caches, files, analytics tools, processors and backups. Some records must stay for tax or other legal reasons, so separate "erase" from "restrict and retain for law".</p>
<p>Rule 8 also sets retention points. The Third Schedule sets a three year inactivity period for large e-commerce entities and social media intermediaries with at least two crore registered users in India, and online gaming intermediaries with at least fifty lakh, with a warning to the user at least forty-eight hours before erasure. Separately, Rule 8(3) requires fiduciaries to keep personal data, traffic data and processing logs for at least one year for purposes listed in the Seventh Schedule. Your retention design therefore needs both a floor and a ceiling.</p>

<h2>Children, cross-border data and penalties</h2>
<p>A child is anyone under eighteen. Rule 10 requires verifiable consent from a parent before processing a child's data, with checks that the person claiming to be the parent is an identifiable adult. The Act also restricts tracking, behavioural monitoring and targeted advertising aimed at children, subject to exemptions in the Fourth Schedule. Education, gaming and family apps should design age handling early.</p>
<p>Rule 15 allows transfer of personal data outside India subject to requirements the government may set by order. Know which countries your vendors use. Sector laws may impose stricter localisation.</p>
<p>The Act's Schedule sets ceilings, not fixed fines: up to 250 crore rupees for failing to take reasonable security safeguards, up to 200 crore for failures on breach notification or children's data, up to 150 crore for Significant Data Fiduciary duties and up to 50 crore for other breaches.</p>

<h2>An engineering checklist and a sensible order</h2>
<table>
<thead><tr><th>Order</th><th>Work</th><th>Done when</th></tr></thead>
<tbody>
<tr><td>1</td><td>Data inventory and purpose mapping</td><td>Every store and vendor is listed with an owner</td></tr>
<tr><td>2</td><td>Security gaps: access, logs, backups, secrets</td><td>Rule 6 items have evidence</td></tr>
<tr><td>3</td><td>Notice, consent ledger and withdrawal</td><td>Consent can be proved and reversed</td></tr>
<tr><td>4</td><td>Rights requests and deletion jobs</td><td>A test request completes end to end</td></tr>
<tr><td>5</td><td>Breach runbook and vendor contracts</td><td>A rehearsal meets the deadlines</td></tr>
<tr><td>6</td><td>Children's data and age handling</td><td>Parental consent flow works where needed</td></tr>
</tbody>
</table>
<p>Put these items in the normal product backlog with owners and dates. If you want help doing the engineering, see our <a href="/services/dpdp-compliance-services">DPDP compliance services</a>. If an older system makes deletion or logging difficult, a staged <a href="/blog/legacy-system-modernization-strategy">modernisation plan</a> may be the cheaper path, and apps in regulated areas such as <a href="/industries/fintech">fintech</a> or <a href="/industries/healthcare">healthcare</a> should check sector rules alongside DPDP.</p>
`,
  faqs: [
    {
      question: "When does DPDP compliance become mandatory for apps?",
      answer:
        "Most core duties under the DPDP Rules, 2025, including notice, security safeguards, breach intimation and user rights, start eighteen months after publication in November 2025, which means May 2027. Some provisions about the Board started immediately. As of December 2026 we found no notified amendment moving the date, but check MeitY's website.",
    },
    {
      question: "Does the DPDP Act apply to a small startup?",
      answer:
        "The core duties are not limited to large companies. The government can exempt certain classes of fiduciaries, including startups, from some provisions by notification, so ask your lawyer whether any current notification covers you. Do not assume an exemption because your team or user base is small.",
    },
    {
      question: "Is a privacy policy page enough?",
      answer:
        "No. A privacy policy is one piece. You also need a standalone notice at collection, consent you can prove and withdraw, a way to handle rights requests and grievances, security safeguards, breach reporting and retention rules that your systems actually carry out.",
    },
    {
      question: "How long must logs be kept under the DPDP Rules?",
      answer:
        "Rule 6 requires logs and personal data used for detecting and investigating unauthorised access to be retained for one year, and Rule 8(3) sets a one year minimum for personal data, traffic data and processing logs for specified purposes. Other laws may require longer. Have your lawyer confirm how these apply to you.",
    },
    {
      question: "Does using a cloud or SaaS vendor shift responsibility?",
      answer:
        "No. A vendor processing data for you is a Data Processor, and you remain responsible as the Data Fiduciary. Put security provisions in the contract, confirm the vendor can help with deletion and breach reporting, and keep a current list of every processor you use.",
    },
  ],
  ctaHeading: "Find the DPDP gaps in your app",
  ctaBody:
    "Share how your app collects and stores data. We can map it, list the engineering gaps and suggest an order of work, alongside your legal adviser.",
} satisfies BlogEntry;
