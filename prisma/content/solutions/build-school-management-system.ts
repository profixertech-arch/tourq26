import type { EntityPageEntry } from "../types";

export default {
  slug: "build-school-management-system",
  name: "Build School Management System",
  title: "Build School Management System",
  h1: "School management system development for admissions, fees and parents",
  metaTitle: "School Management System Development | Torq Studio",
  metaDescription:
    "Custom school management system development in India: admissions, attendance, fees, exams, transport and a parent app with child data protection.",
  focusKeyword: "school management system development",
  secondaryKeywords: [
    "custom school erp india",
    "school fee management software",
    "parent communication app for schools",
    "multi-branch school software",
    "school attendance and exam system",
  ],
  targetAudience:
    "School trusts, private school groups, coaching institutes and education startups in India whose admissions, fees or communication processes do not fit a packaged school ERP.",
  eyebrow: "SOLUTION · SCHOOL MANAGEMENT",
  subheading:
    "Schools run on an academic calendar, not a software roadmap. We build systems that fit your fee structure, your assessment pattern and the way parents actually communicate.",
  takeaways: [
    "Many schools are well served by a packaged school ERP; custom work suits trusts with unusual fee rules, several branches or a product to sell to other institutions.",
    "Fees are the module that causes the most trouble, so model concessions, instalments, late charges and refunds precisely.",
    "Children's data needs stricter handling, including parental consent and limits on tracking, under India's data protection framework.",
    "Go live before an academic session or term boundary, never in the middle of exams.",
    "Teachers adopt tools that save them time, so marks and attendance entry must work quickly on a phone.",
  ],
  sections: [
    {
      heading: "Should your school build or buy?",
      bodyHtml: `
<p>School ERP products are plentiful in India, and for a single school with conventional needs they are usually good value. A custom system is a long-term responsibility: someone must maintain it through every new session, board change and fee revision.</p>

<h3>Where custom development fits</h3>
<ul>
  <li>A trust runs schools, colleges and coaching centres that need one view but different rules.</li>
  <li>Fee structures involve sibling discounts, scholarships, staff concessions and sponsor payments that products handle only with workarounds.</li>
  <li>Assessment does not follow the pattern a product assumes, such as competency grading or continuous evaluation with your own weighting.</li>
  <li>You want parents to use one app under your own brand with features specific to your campus.</li>
  <li>You are an education company building software to offer to other schools.</li>
</ul>

<h3>A simple comparison</h3>
<table>
  <thead><tr><th>Factor</th><th>Packaged school ERP</th><th>Custom system</th></tr></thead>
  <tbody>
    <tr><td>Start time</td><td>Quick</td><td>Longer, phased</td></tr>
    <tr><td>Fit to unusual rules</td><td>Limited to configuration</td><td>Designed around them</td></tr>
    <tr><td>Cost shape</td><td>Recurring per student or module</td><td>Build cost plus upkeep</td></tr>
    <tr><td>Data control</td><td>Depends on contract</td><td>Yours, if the agreement says so</td></tr>
  </tbody>
</table>
<p>If you buy, still ask how you export all data and what happens at contract end. If you build, budget for support through the full academic year. Our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy guide</a> sets out the questions.</p>
`,
    },
    {
      heading: "Admissions and the student record",
      bodyHtml: `
<p>The student record is the spine of the system. Every other module reads from it, so errors made at admission spread into fees, reports and certificates.</p>

<h3>Admission workflow</h3>
<ol>
  <li>Enquiry capture from website, walk-in and phone, with follow-up dates.</li>
  <li>Application form and document upload, with parental consent recorded.</li>
  <li>Interaction or assessment scheduling, if your school uses it.</li>
  <li>Seat availability by class and section, with waitlist handling.</li>
  <li>Fee payment and enrolment, which creates the student record without re-typing.</li>
</ol>

<h3>Records that grow over years</h3>
<p>Keep a history rather than overwriting: class promotions, section changes, guardian changes and transfer certificates. Siblings should be linked so one parent login shows every child.</p>

<h3>Government identifiers</h3>
<p>Schools that report to UDISE+ handle identifiers such as the student's PEN, and many are working with <a href="https://apaar.education.gov.in/">APAAR IDs</a>. Store these as optional, access-controlled fields with consent status, and provide exports that reduce double entry into government portals. Check the current requirements of your board and state, since a school system should not assume any direct integration is available to it.</p>
`,
    },
    {
      heading: "Fees: the module to get right first",
      bodyHtml: `
<p>A wrong fee demand damages trust faster than any other error, and accounts teams will abandon a system they cannot reconcile.</p>

<h3>Rules to model</h3>
<ul>
  <li>Fee heads by class, stream and category, with revisions each session.</li>
  <li>Instalment plans with due dates and late charges.</li>
  <li>Concessions with an approver and an expiry.</li>
  <li>Optional services such as transport or meals, billed only while availed.</li>
  <li>Part payments, advances, bounced cheques and refunds.</li>
</ul>

<h3>Collection and reconciliation</h3>
<p>Online payments through UPI, cards and net banking should post to the correct student automatically, with the gateway settlement matched to the bank statement. Handle the awkward cases explicitly: a payment that debits the parent but times out, or a duplicate attempt. Our <a href="/services/upi-payment-gateway-integration">UPI and payment gateway integration</a> page explains the checks we build.</p>

<h3>Reports for management</h3>
<p>Collected versus demanded, outstanding by class, concessions granted and a day book for each counter. Accounts staff should be able to export to their accounting package instead of keeping a parallel sheet.</p>
`,
    },
    {
      heading: "Daily academics: attendance, timetable, exams and transport",
      bodyHtml: `
<p>Teachers have limited patience for data entry, and they are right. Each daily task should take seconds.</p>

<h3>Attendance and timetable</h3>
<p>Mark the whole class present by default and flag exceptions. Allow substitution when a teacher is absent, with clashes visible. Send absence alerts to parents, with a way to submit a reason.</p>

<h3>Exams and report cards</h3>
<ul>
  <li>Configurable assessment schemes, grade bands and weightings per class.</li>
  <li>Marks entry with validation and a lock after review.</li>
  <li>Report card templates that match your board format.</li>
  <li>A record of every change after marks are published.</li>
</ul>

<h3>Transport</h3>
<p>Routes, stops, vehicle allocation and transport fees belong together. Live bus tracking is popular with parents but adds devices, data plans and support work, and location data about children calls for extra care. Make it a deliberate decision.</p>

<h3>Online learning</h3>
<p>Homework and resources can be light additions. If you need courses, assessments and progress tracking, that is a learning platform, described on our <a href="/solutions/build-lms">LMS development</a> page, and it should connect to the same student record.</p>
`,
    },
    {
      heading: "Parent app, communication and children's data",
      bodyHtml: `
<p>Parents want a few things reliably: notices, attendance, fees due, homework and results. An app that does those well is enough.</p>

<h3>Communication design</h3>
<p>Separate urgent alerts from routine notices, let staff target a class or route, and show delivery status. Messaging on WhatsApp or SMS needs consent and, for SMS, registered templates. Avoid unmoderated parent groups inside the app unless someone is assigned to manage them.</p>

<h3>Children's data</h3>
<p>The <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655">government release on the DPDP Rules, 2025</a> describes verifiable parental consent for processing children's data, with exemptions for certain essential purposes including education. The Rules are phased over eighteen months from November 2025. As of December 2026, do not assume an exemption covers everything your app does: analytics, advertising and location features need separate thought. Ask a legal professional to review your consent notices.</p>
<ul>
  <li>No advertising or behavioural profiling of students.</li>
  <li>Photos published only with recorded permission.</li>
  <li>Teachers see only their own classes.</li>
  <li>Accounts closed and data handled properly when a student leaves.</li>
</ul>
<p>Our <a href="/blog/dpdp-compliance-for-apps-and-software">DPDP guide for apps</a> goes further.</p>
`,
    },
    {
      heading: "Test the system with these school situations",
      bodyHtml: `
<p>A demonstration with tidy data proves little. Ask for your own awkward cases, whether you are assessing a product or accepting a custom build.</p>

<h3>Admissions and fees</h3>
<ul>
  <li>A second child joins mid-session and the sibling concession applies from that date only.</li>
  <li>A parent pays three instalments at once and then withdraws the student after one term.</li>
  <li>An online payment is debited but the confirmation never reaches the school.</li>
  <li>A student changes from the bus to private transport in the middle of a month.</li>
  <li>A sponsor pays part of the fee for a group of students with a single transfer.</li>
</ul>

<h3>Academics and access</h3>
<ul>
  <li>A teacher is absent on the morning that marks entry closes.</li>
  <li>An error is found in a report card after parents have already seen it.</li>
  <li>A student moves sections in November; attendance and marks must follow them.</li>
  <li>Separated parents need different levels of access to the same child.</li>
  <li>A staff member leaves and must lose access the same day.</li>
</ul>

<h3>Year rollover</h3>
<p>The annual promotion is the single most demanding operation in a school system. Classes move up, fee structures change, some students repeat, some leave and unpaid balances carry forward. It should be possible to run it in a test copy first, review the results, correct the exceptions and only then apply it to live records. Ask to see this performed, not merely described.</p>

<h3>Staff, security and hosting</h3>
<p>Ask where the data is hosted, who can reach the database, how often it is backed up and when a restore was last tried. Require individual logins for every staff member, a second verification step for accounts and administrator roles, and a log of exports so that a list of student and parent phone numbers cannot leave unnoticed. For a custom system, agree in writing that the school owns its data and can obtain the source code and hosting access as the contract provides.</p>

<h3>Certificates and history</h3>
<p>Transfer, bonafide and fee certificates should be produced from stored records, numbered and logged when issued. Former students and their families may ask for documents years later, so decide what is retained, for how long and who can retrieve it. Write the expected result beside every scenario before testing, and repeat the fee cases after any change to the fee module.</p>
`,
    },
    {
      heading: "Timing, budget and rollout around the academic year",
      bodyHtml: `
<p>A school cannot pause for a software launch. Plan backwards from the start of the session.</p>

<h3>A rollout calendar</h3>
<ol>
  <li>Discovery and design while the current session runs.</li>
  <li>Build admissions and fees ahead of the admission season.</li>
  <li>Migrate students, guardians and fee balances, then verify with class teachers and accounts.</li>
  <li>Train staff in short role-based sessions before term starts.</li>
  <li>Add exams and transport once daily use is stable.</li>
</ol>

<h3>What affects cost</h3>
<p>Number of branches, modules, app platforms, payment and biometric integrations, report formats and migration quality all matter. Parent and teacher apps add design, testing and release work of their own. Read <a href="/blog/mobile-app-development-cost-in-india">mobile app development cost in India</a>; our <a href="/pricing">pricing page</a> describes how to get an estimate for your actual modules.</p>

<h3>Support matters more in peak weeks</h3>
<p>Result day and fee due dates create spikes. Test for them, agree who is on call and freeze changes during those windows.</p>
`,
    },
  ],
  features: [
    { title: "Admissions pipeline", description: "Enquiries, applications, documents, seat availability and enrolment in one flow." },
    { title: "Fee engine", description: "Heads, instalments, concessions, late charges, online payment and reconciliation." },
    { title: "Attendance and timetable", description: "Quick class marking, substitutions and absence alerts for parents." },
    { title: "Exams and report cards", description: "Your assessment scheme, locked marks and board-style report formats." },
    { title: "Parent and staff app", description: "Targeted notices, homework, dues and results with sibling logins." },
    { title: "Roles and consent", description: "Class-level access, consent records and controlled handling of photos and location." },
  ],
  process: [
    { title: "Study the school year", description: "We map admissions, fees, exams and peak dates with the people who run them." },
    { title: "Design by role", description: "Office, accounts, teacher and parent screens are prototyped and reviewed." },
    { title: "Build fees and records", description: "The student record and fee engine are built and reconciled first." },
    { title: "Migrate and train", description: "Data is verified by staff, followed by short practical training." },
    { title: "Launch and support", description: "Go-live at a session or term boundary with cover during peak days." },
  ],
  faqs: [
    { question: "What is a school ERP and how is it different from an LMS?", answer: "A school ERP runs administration: admissions, fees, attendance, staff, transport and reports. A learning management system delivers lessons and assessments and tracks progress. Schools often need both to share the same student and class data." },
    { question: "Can one system handle several branches or boards?", answer: "Yes, if designed for it. Branches share a framework while keeping their own fee heads, calendars, assessment schemes and staff permissions. Trustees get consolidated reports. Retrofitting this later is costly, so state it at the start." },
    { question: "Can parents pay fees online through the system?", answer: "Yes, through a payment gateway with automatic posting to the student account. Gateway charges, settlement timing and refund handling should be agreed early, and accounts staff need a daily reconciliation view." },
    { question: "How do you protect students' information?", answer: "Access limited by role and class, encryption, audit logs, parental consent records, no advertising use and tested backups. Legal obligations should be confirmed by your adviser, because software controls are only one part of compliance." },
    { question: "When should a school switch systems?", answer: "Before a new academic session is the cleanest point, with a term break as a second choice. Keep the old system readable for a while and avoid switching near examinations or a major fee due date." },
    { question: "How long does it take to build a school management system?", answer: "It depends on the modules, number of branches, report formats and the state of your existing data. A sensible plan delivers student records and fees first, ahead of the admission season, and adds academics, transport and apps in later releases. A dated estimate should follow discovery." },
  ],
  ctaHeading: "Planning for the next session? Let's map your fee and admission rules now.",
} satisfies EntityPageEntry;
