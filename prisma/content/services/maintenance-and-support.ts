import type { EntityPageEntry } from "../types";

export default {
  slug: "maintenance-and-support",
  name: "Maintenance & Support",
  title: "Software Maintenance and Support Services for Live Systems",
  h1: "Software maintenance and support that keeps live systems dependable",
  metaTitle: "Software Maintenance and Support Services | Torq Studio",
  metaDescription:
    "Software maintenance and support services: bug fixing, security updates, monitoring, dependency upgrades and small improvements, with clear priorities and scope.",
  focusKeyword: "software maintenance and support services",
  secondaryKeywords: [
    "application support",
    "bug fixing service",
    "software upkeep",
    "dependency upgrades",
    "production monitoring",
    "take over existing codebase",
  ],
  targetAudience:
    "Business owners, product managers and IT leads who depend on a live application and need someone accountable for keeping it secure, working and able to change",
  eyebrow: "SERVICE · MAINTENANCE & SUPPORT",
  subheading:
    "We look after applications after launch: fixing faults, applying updates, watching production and making small improvements, under priorities and response terms agreed in writing.",
  takeaways: [
    "Software that is not maintained still changes around you, because libraries, operating systems, browsers, app stores and third-party APIs keep moving.",
    "A useful agreement defines severity levels, response times, what is included and what counts as new development.",
    "Taking over an existing codebase starts with access, a health check and a safe release path, not with immediate rewrites.",
    "Preventive work such as upgrades and restore tests should have reserved capacity, or urgent requests will consume all of it.",
  ],
  sections: [
    {
      heading: "What maintenance and support actually cover",
      bodyHtml: `
<p>Launch is the start of a system's working life. From then on it meets real users, unexpected data and a surrounding environment that does not stand still. Support deals with what goes wrong today. Maintenance stops more from going wrong tomorrow.</p>

<h3>The four kinds of maintenance</h3>
<table>
  <thead><tr><th>Kind</th><th>Purpose</th><th>Typical work</th></tr></thead>
  <tbody>
    <tr><td>Corrective</td><td>Fix what is broken</td><td>Defects, failed jobs, data errors</td></tr>
    <tr><td>Adaptive</td><td>Keep up with change around you</td><td>Platform, API and store requirement updates</td></tr>
    <tr><td>Preventive</td><td>Reduce future risk</td><td>Upgrades, tests, refactoring, restore drills</td></tr>
    <tr><td>Perfective</td><td>Make it better</td><td>Performance, usability, small features</td></tr>
  </tbody>
</table>

<h3>Who this is for</h3>
<ul>
  <li>Companies whose original developers have moved on or are no longer available.</li>
  <li>Teams whose developers are fully occupied with new features while the current product decays.</li>
  <li>Businesses that rely on an internal tool that nobody is formally responsible for.</li>
  <li>Products that have launched and need steady care without hiring a full team.</li>
</ul>

<h3>When you may not need it</h3>
<p>A simple brochure site on a managed platform may need only occasional attention, which can be bought as needed. A system due to be retired shortly deserves security fixes and little else. And if your own engineers have capacity, a short handover and documentation exercise may serve you better than a continuing contract.</p>
`,
    },
    {
      heading: "Severity, response and clear agreements",
      bodyHtml: `
<p>Most frustration with support comes from unspoken expectations. One side thinks a request is urgent and included, the other thinks it is routine and extra. Writing this down early avoids the argument.</p>

<h3>Severity levels</h3>
<table>
  <thead><tr><th>Level</th><th>Meaning</th><th>Handling</th></tr></thead>
  <tbody>
    <tr><td>Critical</td><td>System down, data at risk or security breach</td><td>Immediate attention within agreed hours</td></tr>
    <tr><td>High</td><td>A key function fails with no reasonable workaround</td><td>Prioritised ahead of planned work</td></tr>
    <tr><td>Normal</td><td>A fault with a workaround</td><td>Scheduled into the next cycle</td></tr>
    <tr><td>Low</td><td>Cosmetic issues and minor requests</td><td>Batched when convenient</td></tr>
  </tbody>
</table>

<h3>Terms worth agreeing</h3>
<ul>
  <li><strong>Response and resolution are different.</strong> A response time says when someone engages. A fix depends on the cause, which may sit with a supplier.</li>
  <li><strong>Coverage hours.</strong> Business hours in which time zone, and what happens outside them.</li>
  <li><strong>The boundary of scope.</strong> A new report or workflow is development, even when it arrives as a support ticket.</li>
  <li><strong>Unused capacity.</strong> Whether it carries forward, and for how long.</li>
  <li><strong>Exit.</strong> Who holds credentials, code and documentation when the arrangement ends.</li>
</ul>
<p>Our article on the <a href="/blog/software-maintenance-support-agreement">software maintenance and support agreement</a> goes through these clauses in more detail.</p>
`,
    },
    {
      heading: "Taking over software someone else built",
      bodyHtml: `
<p>Many support relationships begin with a system we did not write. That is normal, and it is manageable if the first weeks are spent reducing uncertainty before changing behaviour.</p>

<h3>What we secure first</h3>
<ul>
  <li>Ownership of the source repository, domain names, cloud accounts and app store accounts, held in your name.</li>
  <li>A working copy of the code that can be built from a clean machine.</li>
  <li>Backups that we have restored, not merely seen listed.</li>
  <li>A list of scheduled jobs, external services, certificates and keys with their renewal dates.</li>
</ul>

<h3>The initial health check</h3>
<p>We review outdated and vulnerable dependencies, test coverage, error logs, slow queries, access rights and the deployment process. The result is a short, ranked list: what could hurt soon, what should be scheduled and what can be left alone. The approach is close to a <a href="/services/technical-due-diligence">technical due diligence</a> exercise, focused on keeping the system running.</p>

<h3>When the news is difficult</h3>
<p>Occasionally the source code does not match what is running, a framework no longer receives fixes or a key person's laptop held the only build steps. We tell you plainly and propose a staged remedy. A rewrite is rarely the first answer. Isolating the fragile part and replacing it gradually is usually less risky, as set out in our <a href="/services/legacy-modernization">legacy modernization</a> service.</p>
`,
    },
    {
      heading: "Monitoring, incidents and root causes",
      bodyHtml: `
<p>If your customers report outages before your supplier does, support is only reactive. Monitoring turns a phone call into an alert that arrives first.</p>

<h3>What we watch</h3>
<ul>
  <li>Availability of key pages and endpoints, checked from outside your infrastructure.</li>
  <li>Error rates and response times for the journeys that matter, such as sign-in and payment.</li>
  <li>Background jobs and queues, which often fail silently.</li>
  <li>Disk, memory and database capacity trends, before they reach a limit.</li>
  <li>Certificate, domain and key expiry.</li>
  <li>Failures from third-party services you depend on.</li>
</ul>

<h3>Handling an incident</h3>
<ol>
  <li>Acknowledge and assess the impact.</li>
  <li>Restore service, by rollback or workaround where that is faster than a fix.</li>
  <li>Keep you informed at agreed intervals in plain language.</li>
  <li>Correct the underlying cause once users are no longer affected.</li>
  <li>Record what happened and what will change, without assigning blame.</li>
</ol>

<h3>Repeat faults</h3>
<p>Restarting a service every week is not support. We track recurring symptoms and treat the pattern as its own item, because one proper fix often removes a steady stream of tickets. The record of symptoms, cause and remedy is kept with the code, where the next person to meet a similar fault can find it without asking anyone. Data problems deserve the same care: correcting a record by hand is fine once, and a sign of a missing validation the second time.</p>
`,
    },
    {
      heading: "Updates, security patching and platform change",
      bodyHtml: `
<p>Neglected dependencies are one of the quietest sources of risk. Nothing appears wrong until a vulnerability is published or a provider switches off an old interface, and then a large upgrade must happen under pressure.</p>

<h3>A steady upgrade habit</h3>
<p>We apply small updates regularly, with automated checks, and plan major version moves as their own pieces of work. Security fixes are triaged by real exposure: a flaw in a library that handles public input matters more than one in a development tool that never reaches production.</p>

<h3>Change that arrives from outside</h3>
<ul>
  <li>Mobile operating system releases and app store policy deadlines.</li>
  <li>Retirement of language runtimes, database versions and cloud services.</li>
  <li>New browser behaviour around cookies and permissions.</li>
  <li>Changes to payment, messaging, map and identity APIs.</li>
  <li>Privacy and data protection rules that affect how information is stored.</li>
</ul>

<h3>Testing the safety net</h3>
<p>Updates are only cheap when you can tell quickly whether something broke. Where tests are thin, we add them around the most important journeys first, using the approach in our <a href="/services/qa-test-automation">QA and test automation</a> service. Backups are restored on a schedule, access is reviewed and leavers are removed. These jobs are dull and they prevent the worst days.</p>
`,
    },
    {
      heading: "Engagement models and cost drivers",
      bodyHtml: `
<p>There is no single right arrangement. It depends on how much the system changes and how costly an hour of downtime is to you.</p>

<h3>Common models</h3>
<ul>
  <li><strong>Reserved monthly capacity.</strong> A set amount of time for fixes, upgrades and improvements, with priorities you control. Suits systems that are actively used and evolving.</li>
  <li><strong>Time and materials.</strong> Pay for work as it arises. Suits quiet systems, though availability cannot be promised in the same way.</li>
  <li><strong>Defined support cover.</strong> Agreed response terms for incidents, with development quoted separately.</li>
  <li><strong>Embedded help.</strong> Engineers working within your team, described under our <a href="/services/dedicated-development-team">dedicated development team</a> model.</li>
</ul>

<h3>What affects cost</h3>
<ol>
  <li>Required coverage hours and response speed, especially nights and weekends.</li>
  <li>Size and age of the codebase and the number of platforms.</li>
  <li>Quality of tests, documentation and deployment automation.</li>
  <li>Number of integrations, each of which can change independently.</li>
  <li>Compliance duties such as audit records and restricted data access.</li>
</ol>
<p>Cost usually falls after the first period if preventive work is funded, because fewer things break and changes become safer. If everything goes to urgent tickets, it tends to do the opposite.</p>
`,
    },
    {
      heading: "Reporting, communication and staying in control",
      bodyHtml: `
<p>You should be able to see what you are paying for and what is coming. We keep requests in a shared tracker, so nothing lives only in a chat thread or an inbox.</p>

<h3>What a periodic review includes</h3>
<ul>
  <li>Work completed and time used.</li>
  <li>Incidents, their causes and the follow-up actions.</li>
  <li>Trends in errors, performance and capacity.</li>
  <li>Upgrades due and platform deadlines ahead.</li>
  <li>Recommendations, with the consequence of postponing each.</li>
</ul>

<h3>Common failure modes of support arrangements</h3>
<ol>
  <li><strong>One person knows everything.</strong> Holidays and departures become crises. Written runbooks and shared access prevent this.</li>
  <li><strong>Fixes made directly on the server.</strong> They vanish at the next release. Every change should go through version control.</li>
  <li><strong>Everything marked urgent.</strong> Severity definitions keep attention on what truly is.</li>
  <li><strong>No time for prevention.</strong> Reserve it explicitly.</li>
  <li><strong>Supplier lock-in.</strong> Keep accounts and repositories in your name from the start.</li>
</ol>

<h3>Getting started</h3>
<p>Tell us what the system does, what it is built with, what worries you and who currently has access. It also helps to know which dates matter to your business, such as seasonal peaks, renewals or audits, so risky changes can be scheduled around them. We will propose an initial health check and a support arrangement sized to the result, rather than a standard package chosen before we have seen anything.</p>
`,
    },
  ],
  featuresHeading: "What our maintenance and support includes",
  features: [
    {
      title: "Defect fixing",
      description:
        "Faults are triaged by severity, reproduced, fixed and covered by a test where practical so they stay fixed.",
    },
    {
      title: "Security and dependency updates",
      description:
        "Regular patching ranked by real exposure, with major upgrades planned before they become emergencies.",
    },
    {
      title: "Production monitoring",
      description:
        "Availability, errors, background jobs, capacity and expiry dates watched so problems surface early.",
    },
    {
      title: "Backup and recovery checks",
      description:
        "Backups restored on a schedule, with written recovery steps and a clear view of what could be lost.",
    },
    {
      title: "Small improvements",
      description:
        "Performance, usability and minor feature work prioritised by you within the agreed capacity.",
    },
    {
      title: "Reporting and documentation",
      description:
        "A shared tracker, periodic reviews and runbooks, so knowledge does not sit with one person.",
    },
  ],
  process: [
    {
      title: "Secure access and ownership",
      description:
        "We confirm that code, accounts, domains and credentials are in your name and that we can work with them safely.",
    },
    {
      title: "Run a health check",
      description:
        "We review dependencies, errors, backups, deployment and access, and rank the risks we find.",
    },
    {
      title: "Stabilise",
      description:
        "Urgent weaknesses are fixed, monitoring is added and the release process is made repeatable.",
    },
    {
      title: "Agree the routine",
      description:
        "We set severity definitions, coverage hours, contacts, capacity and review frequency in writing.",
    },
    {
      title: "Support and improve",
      description:
        "We handle requests, keep the platform current and report on what needs a decision from you.",
    },
  ],
  faqs: [
    {
      question: "Can you support an application that another company built?",
      answer:
        "Yes, provided you have the right to the source code and access to the accounts that run it. We begin with a health check to learn how it is built and released. If something essential is missing, such as the current source or credentials, we tell you early and set out the options for recovering it.",
    },
    {
      question: "What is the difference between support and new development?",
      answer:
        "Support restores or preserves what the system is already meant to do. New development adds or changes behaviour. The line can blur, so the agreement should give examples. Small improvements are often handled within reserved capacity, while larger pieces are scoped and approved separately so routine care is not displaced.",
    },
    {
      question: "Do you offer support outside business hours?",
      answer:
        "Coverage is agreed for each engagement. Round-the-clock response requires a staffed rota and costs more than business-hours cover, so it is worth matching to the real harm downtime would cause. Automated monitoring runs continuously in either case, and we agree who is contacted, and how, for each severity level.",
    },
    {
      question: "How often should software be updated?",
      answer:
        "Little and often works best. Routine dependency updates can be applied on a regular cycle, security fixes sooner when exposure is real, and major version upgrades planned as separate work. Leaving updates for long periods makes each one larger, riskier and harder to test, particularly when several depend on each other.",
    },
    {
      question: "What happens if we end the agreement?",
      answer:
        "You keep your code, data, accounts and documentation, which should be in your name throughout. We hand over open items, known risks and runbooks to whoever takes over, and remove our own access. Agreeing these exit steps at the beginning protects both sides and makes a future change straightforward.",
    },
  ],
  ctaHeading: "Put a named owner behind your live system",
} satisfies EntityPageEntry;
