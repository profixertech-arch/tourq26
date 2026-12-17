import type { BlogEntry } from "../types";

export default {
  slug: "software-maintenance-support-agreement",
  title: "Software Maintenance: What a Good Support Agreement Should Cover",
  seoTitle: "Software Maintenance Agreement: What It Should Cover",
  description:
    "A software maintenance agreement defines scope, response times, security patching and exit terms. Learn what to include, what to question and how to compare offers.",
  excerpt:
    "A good software maintenance agreement spells out what is covered, how fast problems are handled, who does updates and what happens if the relationship ends. Use this guide to review one before you sign.",
  date: "2026-12-06",
  focusKeyword: "software maintenance agreement",
  tags: ["Maintenance", "Support", "SLA", "Contracts", "Operations"],
  takeaways: [
    "A software maintenance agreement should separate four things clearly: corrective fixes, preventive work such as patching and updates, adaptive changes for the environment, and enhancements, which are usually priced differently.",
    "Insist on measurable service levels: severity definitions, response and resolution targets, support hours, escalation paths and how performance is reported.",
    "Cover the unglamorous essentials: security patching, dependency updates, backups and restore tests, monitoring, access control and documentation.",
    "Protect yourself with clear ownership of code, accounts and data, a sensible notice period and handover obligations, so you are never locked in.",
  ],
  body: `
<p>A software maintenance agreement is the contract that defines how a system will be kept working, safe and useful after launch. Done well, it turns a vague promise to "look after it" into specific duties, response times, prices and limits. Done badly, it becomes a source of disputes: the client assumes everything is included, the vendor assumes only emergencies are, and each new request triggers an argument about whether it is a bug or a feature.</p>
<p>This guide covers what a good agreement contains, in the order we would negotiate it, and the questions to ask when comparing offers. It is not legal advice, and any real contract should be reviewed by a lawyer, but it will help you read the commercial and technical parts with confidence.</p>

<h2>Why maintenance deserves its own agreement</h2>
<p>Software is not finished at launch. Dependencies release patches, operating systems and browsers change, third-party interfaces evolve, security vulnerabilities are disclosed and users ask for changes. A system left alone does not stay still; it decays. Planning for the post-launch period belongs in the original budget, as covered in our guide to <a href="/blog/how-much-does-custom-software-cost">custom software development cost</a>, and in a formal arrangement rather than ad hoc favours.</p>
<p>A written agreement also protects continuity. People change jobs, and a verbal understanding with a single developer evaporates when that person moves on. A contract assigns responsibility to an organisation, with defined processes.</p>

<h2>Define what kinds of work are covered</h2>
<p>The single most important clause is the one that explains what the maintenance fee actually buys. Industry practice divides maintenance into four types, and a good agreement says how each is handled.</p>

<h3>Corrective maintenance: fixing defects</h3>
<p>Fixing behaviour that deviates from the agreed specification or from the expected, documented behaviour. The agreement should define what counts as a defect and for how long after delivery the vendor fixes defects at no extra charge, if you have a warranty period. It should also say how defects are classified, because classification drives priority.</p>

<h3>Preventive maintenance: keeping the system healthy</h3>
<p>Work that prevents problems before users see them: updating libraries and frameworks, applying security patches, rotating credentials and certificates, reviewing logs, cleaning up data, tuning performance and maintaining backups. Many clients forget this category entirely, yet it is what most reduces incident risk. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> shows the tasks that belong here.</p>

<h3>Adaptive maintenance: responding to the environment</h3>
<p>Changes needed because something around the system moved: a browser or mobile operating system update, a payment provider changing its interface, a new regulation, a cloud service reaching end of life. Agree who monitors for these changes and how they are scoped and priced. Mobile apps have a heavy adaptive load, since the stores raise their requirements regularly; see <a href="/services/mobile-app-development">mobile app development</a> for how we plan for it.</p>

<h3>Enhancements: new features and improvements</h3>
<p>New capabilities are not maintenance in the strict sense, though they often travel through the same team. A good agreement offers a clear route, for example a monthly bank of hours, a separate estimate process or a dedicated team. Decide how requests are submitted, prioritised, estimated and approved, so enhancements do not consume the hours meant for defects. If you want ongoing improvement as well as upkeep, consider a <a href="/services/dedicated-development-team">dedicated development team</a>.</p>

<h2>Service levels: what to measure and promise</h2>
<p>Service levels are the commitments that can be checked. Without them, "priority support" means nothing.</p>

<h3>Severity definitions</h3>
<p>Define levels in terms of business impact, not technical detail. A typical scheme looks like this, which you should adapt to your product:</p>
<table>
<thead>
<tr><th>Severity</th><th>Description</th><th>Example</th></tr>
</thead>
<tbody>
<tr><td>Critical</td><td>System unavailable or core function failing for most users; data loss or security breach</td><td>Customers cannot check out; production database unavailable</td></tr>
<tr><td>High</td><td>Major function degraded or blocked with no reasonable workaround</td><td>Invoices fail to generate for one client group</td></tr>
<tr><td>Medium</td><td>Function impaired but a workaround exists</td><td>A report exports with the wrong columns</td></tr>
<tr><td>Low</td><td>Cosmetic issue or minor inconvenience</td><td>Misaligned label on a settings page</td></tr>
</tbody>
</table>

<h3>Response and resolution targets</h3>
<p>For each severity, the agreement should state a response target (a human acknowledges and begins work) and a resolution or mitigation target (the problem is fixed or a workaround is in place). Be careful with promises of fixed resolution times for complex faults; a more honest model commits to response, regular updates and a workaround or plan within a stated window. Agree how the clock works: does it run twenty-four hours a day or only in support hours?</p>

<h3>Support hours and channels</h3>
<p>State when support is available, in which time zone and through which channels, such as a ticket system, email and a phone line for critical issues. If your business runs out of hours, you may need on-call cover, which is priced separately and should be explicit. Name the escalation path with real roles, not just a generic address.</p>

<h3>Availability commitments</h3>
<p>If the vendor also hosts or operates the system, the agreement may include an availability target, with definitions of planned maintenance windows and exclusions. Be sceptical of any figure that is not tied to a measurement method. Specify how uptime is measured and reported, and what remedy applies if a target is missed. If you operate your own cloud environment, clarify which components the vendor is responsible for; our <a href="/services/cloud-consulting">cloud consulting</a> and <a href="/services/devops">DevOps</a> teams often define this boundary.</p>

<h3>Reporting</h3>
<p>Ask for a regular report showing tickets by severity, response and resolution times, incidents, patches applied, uptime and hours used. Reports let you see trends, justify the spend and catch a decline in service before it becomes a crisis.</p>

<h2>The operational essentials to write down</h2>
<p>Beyond tickets, a good agreement names the routine duties that keep the system safe and recoverable.</p>

<h3>Security patching and dependency updates</h3>
<p>Specify how often dependencies are reviewed, how vulnerabilities are triaged and the time frames within which critical security patches are applied after disclosure. Include operating system and runtime updates for servers the vendor manages. Describe how changes are tested before release so patching does not itself cause outages.</p>

<h3>Backups and disaster recovery</h3>
<p>State what is backed up, how often, where copies are stored and for how long they are kept. Define the recovery objectives: how much data you can lose and how long recovery may take. Require periodic restore tests, because a backup that has never been restored is unproven. Discuss whether backups cover the database only or also files, configuration and secrets.</p>

<h3>Monitoring and alerting</h3>
<p>Agree on what is monitored: availability, errors, performance, queue depth, disk and certificate expiry. Define who receives alerts and who acts on them. Monitoring that nobody watches is decoration.</p>

<h3>Environments, deployments and change control</h3>
<p>Describe how changes reach production: review, automated tests, staging, approval and a rollback plan. Note release windows and how emergency fixes differ from planned releases. Where testing is thin, maintenance becomes riskier, so a baseline of automated tests is worth funding; see our <a href="/blog/software-testing-strategy">software testing strategy</a> article and the <a href="/services/qa-test-automation">QA and test automation</a> service.</p>

<h3>Access control and confidentiality</h3>
<p>Limit access to what each person needs, use named accounts and require multi-factor authentication. Describe how access is removed when staff leave. Include confidentiality terms and, where personal data is processed, a data processing agreement appropriate to your jurisdiction.</p>

<h3>Documentation and knowledge</h3>
<p>The vendor should keep architecture notes, runbooks, deployment instructions and a record of significant decisions up to date. This is what makes handover possible, and it is the first thing neglected under time pressure.</p>

<h3>Technical debt and health reviews</h3>
<p>Consider a periodic review of system health, such as a quarterly look at dependency age, error trends, performance and the debt register. It turns maintenance from reactive firefighting into planned improvement. See <a href="/blog/technical-debt-measure-and-pay-down">technical debt: how to measure it and when to pay it down</a>.</p>

<h2>Commercial terms to examine</h2>

<h3>Pricing models</h3>
<ul>
<li><strong>Fixed monthly retainer</strong> covering defined services and a bank of hours. Predictable, but check what happens to unused hours and what happens when you exceed them.</li>
<li><strong>Time and materials</strong> for ad hoc support. Flexible, but unpredictable, and it typically offers no guaranteed response times.</li>
<li><strong>Tiered plans</strong> with different response targets and coverage hours. Make sure the tier matches your real risk, not only your budget.</li>
<li><strong>Percentage of build cost</strong> per year. A common rule of thumb, but the right figure depends on the system, and the agreement should still describe the work it pays for.</li>
</ul>

<h3>Exclusions and limits</h3>
<p>Read the exclusions carefully. Common ones include problems caused by third-party changes, misuse, unauthorised modifications, infrastructure the vendor does not control and data issues. Some exclusions are reasonable; the question is whether you understand them and agree they are fair.</p>

<h3>Warranty period</h3>
<p>Separate any initial warranty, when defects in the delivered scope are fixed at no cost, from the paid maintenance that follows. Confirm when the warranty starts and ends, ideally from acceptance of delivery rather than from code completion.</p>

<h3>Liability and insurance</h3>
<p>Agree sensible liability limits and ask whether the vendor carries professional indemnity and cyber insurance. These are matters for legal review, but they should be on the table.</p>

<h2>Ownership, exit and continuity</h2>
<p>This is the section clients skip and later regret.</p>
<ul>
<li><strong>Ownership of code and assets.</strong> Confirm that you own the code, designs and documentation created for you, and list any third-party or vendor-owned components with their licence terms.</li>
<li><strong>Control of accounts.</strong> Source repositories, cloud accounts, domains, app store accounts and certificates should sit in your organisation's name, with the vendor given access, not the other way round.</li>
<li><strong>Data.</strong> State that your data is yours, can be exported in standard formats at any time and will be deleted on request after termination.</li>
<li><strong>Notice period and termination.</strong> A reasonable notice period, such as one to three months, balances flexibility and continuity. Avoid long lock-ins without performance exits.</li>
<li><strong>Handover obligations.</strong> The vendor should assist an orderly transfer to you or a new supplier, including documentation, credentials and a knowledge-transfer session. Define whether this is included or charged.</li>
<li><strong>Dependence on key people.</strong> Ask how the vendor ensures more than one engineer understands your system.</li>
</ul>

<h2>How to compare maintenance offers</h2>
<p>Put offers in a simple matrix and score what matters to you, not the headline price.</p>
<ol>
<li>Does it cover all four types of work, or only reactive fixes?</li>
<li>Are severity levels and response targets defined in terms of business impact?</li>
<li>Is security patching a named, scheduled duty with timelines?</li>
<li>Are backups, restore tests and monitoring described?</li>
<li>Is reporting included and meaningful?</li>
<li>Are enhancements handled through a clear route?</li>
<li>Do you retain ownership of code, accounts and data?</li>
<li>Is the exit clean, with handover support?</li>
<li>Are the people accountable named, and is there cover for absence?</li>
</ol>
<p>Ask for references from clients with similar systems, and ask the vendor how they would have handled a real past incident. The answer reveals more than any brochure.</p>

<h2>Legacy and inherited systems</h2>
<p>If you are taking over a system you did not build, expect to begin with an assessment. The vendor should review code quality, documentation, infrastructure, backups and risks before committing to service levels, and may propose a stabilisation phase. If the system is old and costly to maintain, modernisation may be a better investment than indefinite maintenance; see our <a href="/blog/legacy-system-modernization-strategy">legacy system modernisation strategy</a> and the <a href="/services/legacy-modernization">legacy modernisation</a> service.</p>

<h2>Starting the conversation</h2>
<p>A strong agreement is short enough to be read and specific enough to be enforced. It describes the work, the speed, the safeguards and the exit in plain language. At Torq Studio we offer structured support plans that cover patching, monitoring, backups, defect fixing and a defined route for improvements, and we are happy to review an existing agreement you are unsure about. For the broader picture, see our <a href="/services/custom-software-development">custom software development</a> service, or <a href="/contact">contact us</a> to discuss support for a system you already run.</p>
`,
  faqs: [
    {
      question: "What is the difference between maintenance and support?",
      answer:
        "Support usually means responding to user problems and questions as they arise. Maintenance is broader and includes planned work such as patching, dependency updates, backups, monitoring and adapting to environment changes. A good agreement covers both and states how enhancements are handled separately.",
    },
    {
      question: "How much should a maintenance agreement cost?",
      answer:
        "It depends on system size, risk, hours of cover and the response times you need, so we do not quote a figure here. Compare offers by what they include rather than by price alone, and budget explicitly for it from the beginning of the project.",
    },
    {
      question: "Are bug fixes covered by the maintenance fee?",
      answer:
        "Usually, if the agreement defines a defect and sets the scope. Differences arise over whether something is a bug or a new feature. Settle the definition in writing, keep a warranty period for defects in the delivered scope and use a clear route for enhancement requests.",
    },
    {
      question: "Can I change vendors without losing my software?",
      answer:
        "Yes, if the agreement gives you ownership of the code and data, keeps repositories and cloud accounts in your name, and obliges the vendor to hand over documentation and credentials. Negotiate these terms at the start, when you have the most leverage.",
    },
    {
      question: "Do I need a maintenance agreement for a small internal tool?",
      answer:
        "Probably a lightweight one. Even small tools need patching, backups and someone responsible when they break. A short agreement with a small bank of hours and clear response expectations is cheaper than an emergency with no one assigned.",
    },
  ],
  ctaHeading: "Keep your software healthy after launch",
  ctaBody:
    "Tell us about the system you run and the support you need. We will propose a plan covering patching, monitoring, backups and fixes, with clear service levels and a clean exit.",
} satisfies BlogEntry;
