import type { CaseStudyEntry } from "../types";

export default {
  slug: "student-information-system-school-group",
  title: "A Single Student Information System for a Multi-Campus School Group",
  seoTitle: "Student Information System for a School Group",
  client: "Confidential · Education",
  industry: "Education · Multi-campus school group",
  industries: ["Education"],
  challenge:
    "Each campus kept its own records in separate tools, so group leaders could not compare attendance or progress and families repeated the same details at every enrolment.",
  outcome:
    "Campuses now work from one student record with role-based access, shared attendance and reporting, and an enrolment flow that asks families once. Group leaders see the same picture as the campus offices.",
  metric: "One student record",
  metricLabel: "across every campus in the group",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Student profile screen showing attendance, class enrolment and guardian contacts beside a group-level reporting view",
  description:
    "How Torq Studio built a student information system for a multi-campus school group, with shared records and role-based access, in an illustrative case study.",
  date: "2026-12-05",
  services: ["Custom software development", "Data migration", "API integration", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a group of private schools that had grown by adding campuses over many years. Some campuses were primary, some secondary, and a few covered the full age range. Each had been run with a degree of independence, and each had chosen its own tools for admissions, attendance, timetabling and reporting. Teachers, administrators and the group's central office all depended on those tools every day.</p>
<p>The group's leadership wanted to treat the schools as one organisation for planning and safeguarding purposes, while still allowing each campus to run its own timetable and traditions. That is a common tension, and it is where most student information projects either succeed or stall.</p>

<h2>The challenge</h2>
<p>Records for the same family often existed in several places. A guardian with two children at different campuses gave their details twice, sometimes with small differences that caused trouble later. Attendance was recorded in different ways, so a group-wide view meant someone assembling spreadsheets by hand each term.</p>
<p>The specific problems the team described were:</p>
<ul>
  <li><strong>Duplicate and inconsistent records</strong>, including mismatched guardian contacts and medical notes that did not follow a child who moved campus.</li>
  <li><strong>No group-level reporting.</strong> Leaders could not compare attendance patterns or intervention activity without manual data collection.</li>
  <li><strong>Uneven access control.</strong> Some tools gave every staff member far more access than their role needed, which made the group uneasy about privacy obligations.</li>
  <li><strong>Heavy admin at enrolment.</strong> Families filled in long paper or PDF forms, and office staff retyped them.</li>
</ul>
<p>Because the data concerned children, the group treated privacy and access as a first-order requirement, not an add-on. We agreed with them at the start that the design would assume the strictest reasonable handling of personal data, with the group's own data protection lead approving the access model.</p>

<h2>Our approach</h2>
<p>We spent the first weeks with registrars, heads of year, a few teachers and the group's central team. Our aim was to find where campuses genuinely differed and where they only appeared to differ because of old tools.</p>

<h3>A shared core with campus-level configuration</h3>
<p>Most differences turned out to be configuration: term dates, period lengths, grading scales and report formats. We designed one core data model for students, guardians, staff, classes and enrolments, and made the differing rules configurable per campus. Where a campus had a rule that no other shared, such as a particular pastoral structure, we handled it as an extension rather than bending the core.</p>

<h3>Roles before screens</h3>
<p>We defined access around roles and relationships, not individual accounts. A class teacher sees the students they teach; a head of year sees their year group; a campus registrar sees their campus; the central team sees aggregates by default and identified records only for named purposes. Every view of sensitive information, such as medical or safeguarding notes, writes to an audit log. We kept the rules in one place so they could be reviewed and tested, a pattern we apply across our <a href="/industries/education">education</a> work.</p>

<h3>One family, one set of details</h3>
<p>We modelled guardians as people linked to students, rather than as fields on each student. That let one guardian have several children across campuses, with one place to update a phone number. Where records conflicted during migration, we flagged them for a registrar to resolve rather than guessing.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Student and family records</strong> with guardian links, emergency contacts, documents and a change history.</li>
  <li><strong>Attendance and registers</strong> that work on a tablet or phone in the classroom and roll up to campus and group views.</li>
  <li><strong>Timetabling support</strong> for classes, rooms and teachers, with each campus keeping its own structure.</li>
  <li><strong>Online enrolment</strong> that asks a family once, pre-fills for siblings, and routes the application to the right campus for review.</li>
  <li><strong>Reporting</strong> for term reports, attendance summaries and intervention tracking, including a group dashboard for leaders.</li>
  <li><strong>Role-based access and audit</strong> with single sign-in and a review screen for the data protection lead.</li>
</ul>
<p>The reporting layer uses the same ideas as our <a href="/solutions/build-bi-dashboards">BI dashboards</a> work, and the integration points to the finance and learning platforms follow our approach to <a href="/services/custom-software-development">custom software development</a>. Our earlier <a href="/case-studies/training-provider-learning-portal">learning portal case study</a> covers the related problem of learner-facing content.</p>

<h2>How we delivered</h2>
<p>Migrating student records is where trust is won or lost, so we treated it as its own workstream with its own plan, run by our <a href="/services/data-migration">data migration</a> team.</p>
<ul>
  <li><strong>Phase one: model and migrate one campus.</strong> We loaded a campus's data into a test environment, matched duplicates, and had the registrar review every flagged conflict before any teacher touched the system.</li>
  <li><strong>Phase two: pilot over a term break.</strong> One campus went live between terms, which gave staff a calm window to learn the registers before real attendance depended on them.</li>
  <li><strong>Phase three: roll out by campus.</strong> Each campus followed in turn, with its own training and a named champion among the teachers.</li>
  <li><strong>Phase four: enrolment and group reporting.</strong> Once records were trustworthy, we opened online enrolment and the leadership dashboard.</li>
</ul>
<p>Old systems stayed available read-only for a defined period after each campus moved, and we kept a reconciliation report that compared headcounts and class lists between old and new. Backups, environment separation and monitoring were set up on the cloud platform from the first release.</p>

<h2>The outcome</h2>
<p>Each campus now works from one student record with the right people seeing the right information. Families give their details once, and siblings across campuses are linked. Group leaders can look at attendance and intervention activity without asking campuses to prepare a spreadsheet, and the data protection lead can answer who has accessed a sensitive record.</p>
<p>We are not quoting numbers, because this is an illustrative account. The change that staff mentioned most was ordinary: the morning register stopped being a task and became a thirty-second routine.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Separate real differences from legacy ones.</strong> Most campus variation is configuration, and a shared core saves years of maintenance.</li>
  <li><strong>Design access before features.</strong> Retrofitting privacy into a system holding children's data is far harder than starting with it.</li>
  <li><strong>Model people, not rows.</strong> A guardian is a person with several children, not a field repeated on each record.</li>
  <li><strong>Migrate with registrars in the room.</strong> They resolve conflicts faster and better than any matching rule.</li>
  <li><strong>Launch between terms.</strong> A quiet window makes the first week of live registers survivable.</li>
</ul>
<p>If your group is consolidating tools across sites, <a href="/contact">get in touch</a> and we can talk about what a shared record would look like for you.</p>
`,
} satisfies CaseStudyEntry;
