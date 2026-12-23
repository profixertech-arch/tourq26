import type { EntityPageEntry } from "../types";

export default {
  slug: "build-lms",
  name: "Build LMS",
  title: "Custom LMS Development: Courses, Assessments and Learner Progress",
  h1: "Custom LMS development for training that does not fit off-the-shelf tools",
  metaTitle: "Custom LMS Development | Build an LMS | Torq Studio",
  metaDescription:
    "Custom LMS development: courses, assessments, progress tracking, SCORM and xAPI support, video delivery and integrations, with clear advice on when to buy instead.",
  focusKeyword: "custom lms development",
  secondaryKeywords: [
    "learning management system development",
    "build an LMS",
    "SCORM compliant LMS",
    "corporate training platform",
    "online course platform development",
    "LMS integration",
  ],
  targetAudience:
    "Training providers, education businesses and companies with staff, partner or customer training whose needs are not met by existing learning platforms",
  eyebrow: "SOLUTION · BUILD LMS",
  subheading:
    "We design and build learning management systems around how your people actually learn and how you need to prove it: courses, assessments, progress, certificates and the integrations behind them.",
  takeaways: [
    "Buy or configure an existing LMS unless your learning model, commercial model or integration needs genuinely do not fit one.",
    "Decide early which content standards you need, because SCORM, xAPI and LTI shape the data model and the player.",
    "Completion records can be evidence, so they need clear rules, history and protection from silent edits.",
    "Video hosting and delivery are best bought from a specialist service rather than built.",
  ],
  sections: [
    {
      heading: "Build, buy or extend",
      bodyHtml: `
<p>Learning platforms are a mature category. Hosted products and open-source systems such as Moodle and Open edX already handle courses, enrolments and quizzes. Building from nothing to reproduce them is rarely a good use of money.</p>

<h3>A comparison</h3>
<table>
  <thead><tr><th>Route</th><th>Best when</th><th>Main limitation</th></tr></thead>
  <tbody>
    <tr><td>Hosted LMS</td><td>Standard courses and reporting</td><td>Per-user pricing, limited flexibility</td></tr>
    <tr><td>Open source, customised</td><td>Broad features with some special needs</td><td>You maintain it and its plugins</td></tr>
    <tr><td>Custom build</td><td>Unusual learning or business model</td><td>Higher initial cost and ownership</td></tr>
    <tr><td>Extension around an LMS</td><td>One missing capability</td><td>Bound by the platform's interfaces</td></tr>
  </tbody>
</table>

<h3>Reasons that justify building</h3>
<ul>
  <li>Learning is woven into your own product, such as onboarding inside an application.</li>
  <li>Progress depends on practical evidence, mentor sign-off, attendance or work on a site, not only on screens viewed.</li>
  <li>You sell training with pricing, cohorts, licences or reseller arrangements that packaged tools cannot express.</li>
  <li>Licence costs for a large or occasional audience outweigh the cost of ownership over your planning period.</li>
</ul>
<p>Our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a> helps test these honestly. If a configured product meets most of your needs and the gap is tolerable, take it.</p>
`,
    },
    {
      heading: "Core modules of a learning management system",
      bodyHtml: `
<p>An LMS has more moving parts than a course website. We define which ones your first release needs and which can wait.</p>

<h3>Catalogue and authoring</h3>
<p>Courses are organised into modules and lessons, with text, video, documents, packaged content and live sessions. Authors need drafts, preview, ordering and versioning. A change to a published course must not quietly alter what earlier learners were recorded as completing.</p>

<h3>Enrolment and access</h3>
<p>People enrol themselves, buy a place, are assigned by a manager or are added automatically by role. Cohorts add start dates, deadlines and release schedules. Prerequisites control the order of study.</p>

<h3>Assessment</h3>
<p>Question banks, randomised selection, attempt limits, time limits, pass marks and feedback cover automated testing. Assignments need submission, rubrics, grading queues and resubmission. Correct answers must stay on the server, since anything sent to the browser can be read.</p>

<h3>Progress, certificates and reporting</h3>
<p>Each learner needs to know what is next. Managers need to know who is behind. Certificates carry an identifier that can be verified, and recurring training needs expiry dates and reminders.</p>

<h3>Communication</h3>
<p>Notifications, announcements and discussion keep learners moving. We add discussion only where someone will moderate and answer it, because an empty forum discourages more than none at all.</p>
`,
    },
    {
      heading: "Content standards: SCORM, xAPI, cmi5 and LTI",
      bodyHtml: `
<p>Standards let content and tools move between systems. Which ones you need depends on where your content comes from and who buys your courses.</p>

<h3>What each one does</h3>
<table>
  <thead><tr><th>Standard</th><th>Role</th><th>Consider it when</th></tr></thead>
  <tbody>
    <tr><td>SCORM</td><td>Packaged courses reporting completion and score</td><td>You use common authoring tools or sell to enterprises</td></tr>
    <tr><td>xAPI</td><td>Records varied learning activity in a record store</td><td>Learning happens outside the browser course</td></tr>
    <tr><td>cmi5</td><td>Launch and tracking rules on top of xAPI</td><td>You want packaged courses with xAPI data</td></tr>
    <tr><td>LTI</td><td>Connects external tools to a learning platform</td><td>You plug into schools' or universities' systems</td></tr>
  </tbody>
</table>

<h3>Practical cautions</h3>
<p>SCORM support involves more than unzipping files. The player must provide the runtime interface the content expects, handle resume data and cope with packages that interpret the standard loosely. Content served from a different origin than the player can break communication. A proven library or commercial engine is often cheaper than writing a player, and we test with packages from your real authoring tools.</p>
<p>Do not add a standard because it appears on a feature list. If all content is authored in your platform and stays there, a simple internal model is clearer and easier to report on. Export can be planned for if a future move matters to you.</p>
`,
    },
    {
      heading: "Architecture and data model",
      bodyHtml: `
<p>The data model decides what you can report and how safely courses can change. We spend time here before drawing screens.</p>

<h3>Key entities</h3>
<ul>
  <li>Organisation, user, role and group.</li>
  <li>Course, course version, module, lesson and asset.</li>
  <li>Enrolment, cohort and assignment rule.</li>
  <li>Attempt, response, grade and feedback.</li>
  <li>Progress event, completion record and certificate.</li>
</ul>

<h3>Design choices</h3>
<p>We record progress as events and derive summaries from them, so a disputed completion can be explained. Enrolments point at a specific course version. Completion rules are stored as data, not scattered through code. A relational database such as <a href="/technologies/postgresql">PostgreSQL</a> suits these relationships, with background workers for certificates, imports, notifications and heavy reports.</p>

<h3>Multiple organisations</h3>
<p>If you serve several client companies, tenant separation, branding, delegated administration and shared versus private courses must be designed from the start. Adding them later touches nearly every query. A web front end built with <a href="/technologies/next-js">Next.js</a> or a similar framework serves learners and administrators, with an API that a mobile app can reuse.</p>

<h3>Peak load</h3>
<p>Training traffic bunches around deadlines and exam times. Autosaving answers, safe retries on submission and testing at realistic peak volume matter more than raw average capacity.</p>
`,
    },
    {
      heading: "Video, mobile, offline and accessibility",
      bodyHtml: `
<p>Learners judge a platform by how it behaves on their own device and connection.</p>

<h3>Video delivery</h3>
<p>Use a video platform for encoding, adaptive streaming and global delivery. It handles varying bandwidth far better than serving files yourself. Signed, short-lived playback links restrict casual sharing. Stronger content protection is available through digital rights management at extra cost and complexity, and no method stops someone filming a screen.</p>
<p>Watched percentage is a weak measure of learning. Where it matters, combine it with a short check of understanding.</p>

<h3>Mobile and offline</h3>
<p>A responsive web application covers most needs. A mobile app is worth it for field staff with unreliable connections or for push reminders. Offline study means downloading content, recording progress on the device and synchronising later, with rules for conflicts. It is a significant feature, so confirm it is needed. See our <a href="/services/mobile-app-development">mobile app development</a> service.</p>

<h3>Accessibility</h3>
<ul>
  <li>Captions and transcripts for audio and video.</li>
  <li>Full keyboard operation, including quiz and drag interactions.</li>
  <li>Screen reader support and adequate contrast.</li>
  <li>Extra time and alternative formats for assessments.</li>
  <li>Support for the languages and scripts your learners use.</li>
</ul>
<p>Accessibility also covers authored content, so authoring tools should prompt for text alternatives.</p>
`,
    },
    {
      heading: "Integrations and reporting",
      bodyHtml: `
<p>Learning data rarely lives alone. The integrations often decide whether the system is used.</p>

<h3>Common connections</h3>
<ul>
  <li><strong>Single sign-on</strong> through your identity provider, so people need no new password.</li>
  <li><strong>HR system sync</strong> for starters, leavers, roles and managers, which drives automatic assignment.</li>
  <li><strong>Payments and invoicing</strong> for paid courses and seat packs, using a hosted payment page to keep card data off your servers.</li>
  <li><strong>Video meetings and calendars</strong> for live sessions and attendance.</li>
  <li><strong>CRM</strong> to connect customer training with accounts.</li>
  <li><strong>Data export</strong> to your reporting warehouse.</li>
</ul>

<h3>Reports people use</h3>
<p>Start from decisions. A compliance lead needs overdue and expiring training. An instructor needs ungraded work and questions many learners get wrong. A business owner needs enrolments, completion and revenue. A few accurate views beat a large report builder nobody opens.</p>

<h3>Where AI can help</h3>
<p>Language models can draft quiz questions for an author to review, summarise lessons or answer learner questions from course material with references. Drafts need human review, and grading that affects a person's outcome should keep a person accountable. Tell learners when they are talking to a machine.</p>
`,
    },
    {
      heading: "Security, privacy and trust in records",
      bodyHtml: `
<p>An LMS holds personal details, performance results and sometimes payment history. In some sectors a completion record is shown to auditors.</p>

<h3>Controls we build in</h3>
<ol>
  <li>Server-side permission checks for learners, instructors, managers and administrators.</li>
  <li>Audit history for grade changes, manual completions and certificate revocation.</li>
  <li>Encryption in transit and at rest, with limited access to production data.</li>
  <li>Safe handling of uploaded files and packaged content, which can contain active script and should be isolated from the main application.</li>
  <li>Retention and deletion rules that respect both privacy law and record-keeping duties.</li>
</ol>

<h3>Assessment integrity</h3>
<p>Randomised questions, limited attempts and application-style tasks raise the effort needed to cheat. Remote proctoring exists, but it is intrusive, imperfect and raises consent and accessibility questions. Match the measure to what the result is used for.</p>

<h3>Children and education data</h3>
<p>If learners include children, consent, data minimisation and communication features need particular care under the laws that apply where they live. Take legal advice for your markets. Sector context is discussed on our <a href="/industries/education">education software</a> page.</p>
`,
    },
    {
      heading: "Delivery plan, cost drivers and failure modes",
      bodyHtml: `
<p>We recommend releasing to a real group early: one course, one assessment type and one report. Their behaviour will change priorities that looked certain on paper.</p>

<h3>What drives cost</h3>
<ul>
  <li>Standards support, especially packaged content and LTI.</li>
  <li>Multiple organisations, branding and delegated administration.</li>
  <li>Native mobile apps and offline use.</li>
  <li>Assessment complexity and manual grading workflows.</li>
  <li>Number of integrations and quality of existing data.</li>
  <li>Migration of learners, content and history from an old system.</li>
</ul>

<h3>Common failure modes</h3>
<ol>
  <li>Building features while no one is assigned to produce course content.</li>
  <li>Migrating history without agreeing what old completions mean in the new system.</li>
  <li>Editing live courses in place and invalidating records.</li>
  <li>An admin experience so slow that staff return to spreadsheets.</li>
  <li>Testing with a few users and failing when a whole company logs in before a deadline.</li>
</ol>

<h3>Running it afterwards</h3>
<p>Browsers, authoring tools and integrations keep changing, so plan for updates and user support. Our <a href="/services/maintenance-and-support">maintenance and support</a> service can cover this, or we hand over to your team with documentation. Code and learner data remain yours.</p>
`,
    },
  ],
  featuresHeading: "What a custom LMS from us includes",
  features: [
    {
      title: "Course authoring and versions",
      description:
        "Modules, lessons and media with drafts, preview and version history that protects past completion records.",
    },
    {
      title: "Enrolment and cohorts",
      description:
        "Self-enrolment, purchase, manager assignment and role rules with deadlines and prerequisites.",
    },
    {
      title: "Assessments and grading",
      description:
        "Question banks, timed attempts, assignments, rubrics and grading queues with server-side answer checking.",
    },
    {
      title: "Progress and certificates",
      description:
        "Clear next steps for learners, overdue views for managers and verifiable certificates with renewal reminders.",
    },
    {
      title: "Standards and integrations",
      description:
        "SCORM, xAPI or LTI where needed, plus single sign-on, HR sync, payments and video services.",
    },
    {
      title: "Accessible, mobile-ready design",
      description:
        "Responsive screens, keyboard and screen reader support, captions and offline study where justified.",
    },
  ],
  process: [
    {
      title: "Map learning and evidence",
      description:
        "We learn who studies, what proves completion, where content comes from and whether buying would suffice.",
    },
    {
      title: "Design model and journeys",
      description:
        "Course versioning, roles, completion rules and key screens are agreed and tried as prototypes.",
    },
    {
      title: "Build a usable slice",
      description:
        "One course runs end to end with enrolment, assessment and a report, used by a small group.",
    },
    {
      title: "Extend and integrate",
      description:
        "We add standards, identity, HR, payments and reporting, and migrate content and history.",
    },
    {
      title: "Load test and launch",
      description:
        "Peak scenarios are rehearsed, administrators are trained and rollout proceeds group by group.",
    },
  ],
  faqs: [
    {
      question: "Should we build an LMS or buy one?",
      answer:
        "Buy if your courses, enrolment and reporting are fairly standard, which is true for many organisations. Build when learning is part of your own product, completion depends on unusual evidence or your commercial model does not fit packaged tools. We are glad to help you configure or extend an existing platform when that is the better answer.",
    },
    {
      question: "Do we need SCORM support?",
      answer:
        "You need it if you have packaged courses from authoring tools, buy third-party content or sell courses to organisations that will load them into their own platform. If you write all content inside your own system and it stays there, you can skip it at first. Confirm this early because it affects the design.",
    },
    {
      question: "Can you migrate from our current learning platform?",
      answer:
        "Usually, depending on what it lets you export. Users and course files are often straightforward. Attempt history, certificates and custom fields take more care. We map the data, agree how old completions should appear, run a trial migration and reconcile the results before switching, keeping the old system readable for a period.",
    },
    {
      question: "How do you handle video without it becoming expensive?",
      answer:
        "We use a specialist video service and pay attention to how much is stored and streamed. Sensible encoding choices, removal of unused files and avoiding autoplay help control usage. Costs grow with viewing hours, so we estimate from your expected audience and show the assumption, rather than treating delivery as free.",
    },
    {
      question: "Can the LMS support several client organisations?",
      answer:
        "Yes, with separate users, administrators, branding and reporting for each, and courses that can be shared or private. It needs to be designed in from the beginning, because it affects permissions and nearly every query. If you only expect a single organisation, we avoid the added complexity.",
    },
  ],
  ctaHeading: "Tell us how your learners study and what you need to prove",
} satisfies EntityPageEntry;
