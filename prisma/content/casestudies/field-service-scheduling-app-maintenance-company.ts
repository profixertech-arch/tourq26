import type { CaseStudyEntry } from "../types";

export default {
  slug: "field-service-scheduling-app-maintenance-company",
  title: "A Field-Service Scheduling and Dispatch App for a Building Maintenance Company",
  seoTitle: "Field-Service Scheduling App for a Maintenance Firm",
  client: "Confidential · Facilities maintenance",
  industry: "Professional services · Building maintenance",
  industries: ["Professional Services"],
  challenge:
    "Dispatchers scheduled technicians from spreadsheets and phone calls, so job status lived in people's heads and urgent callouts disrupted the whole day's plan.",
  outcome:
    "Dispatchers now plan from one live schedule, technicians receive and close jobs on their phones, and customers get clear arrival windows. Rescheduling after an emergency became a routine task instead of a morning of phone calls.",
  metric: "One live schedule",
  metricLabel: "shared by dispatchers and technicians",
  icon: "/images/icons/mobile.svg",
  coverAlt:
    "Dispatcher view of a day schedule with technician lanes next to a phone screen showing a job checklist and arrival window",
  description:
    "How Torq Studio built a scheduling and dispatch app with a technician mobile companion for a maintenance company, in an illustrative, anonymised case study.",
  date: "2026-12-04",
  services: ["Custom software development", "Mobile app development", "API integration", "QA & test automation"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a building maintenance company serving offices, residential blocks and light industrial units. Its technicians covered electrical, plumbing, heating and general repairs, and the work split roughly into planned preventive visits and reactive callouts. A small team of dispatchers sat in the office and kept the day moving. Customers were a mix of long-term contract clients and one-off requests.</p>
<p>The business had grown steadily, and its processes had grown with it, one patch at a time. A shared spreadsheet held the schedule, a messaging group carried instructions, and the accounts team rebuilt job details from paper sheets at the end of the week.</p>

<h2>The challenge</h2>
<p>Nothing was exactly broken, but everything depended on the dispatchers' memory. They knew which technician held which certification, who had a van stocked with a particular part, and which building needed an escort at the gate. None of that was written down in a form the system could use.</p>
<p>The effects showed up in several places:</p>
<ul>
  <li><strong>Urgent callouts</strong> forced manual re-planning. A burst pipe meant rebuilding the day by phone, and customers whose visits moved often learned about it late.</li>
  <li><strong>Double bookings and gaps</strong> appeared because two people could edit the same spreadsheet row, or a visit overran and nobody saw it until the next job was already late.</li>
  <li><strong>Paper job sheets</strong> arrived days after the work, so invoicing waited and disputes could not be answered with evidence such as photos or signatures.</li>
  <li><strong>Customers had no visibility.</strong> They rang the office to ask where the technician was, which added to the dispatchers' load.</li>
</ul>
<p>The brief was to replace the spreadsheet and message group with a proper system, without making technicians' days harder. Previous attempts at a commercial product had stalled because the off-the-shelf tools did not model the contract rules the company relied on.</p>

<h2>Our approach</h2>
<p>We started by shadowing two dispatchers and riding along with a few technicians. The goal was to learn the real rules of scheduling, as distinct from the rules people described in meetings. Three findings shaped the whole design.</p>

<h3>Scheduling is a matching problem with soft rules</h3>
<p>A job needs a skill, a location, a time window and sometimes a part or an access arrangement. A technician has a skill set, a home area, working hours and a van. Some rules were hard, such as a gas-related job needing a qualified engineer. Others were preferences, such as keeping the same technician at a regular client. We modelled hard rules as constraints that block an assignment and soft rules as hints that rank suggestions. The dispatcher always keeps the final say; the system proposes, and explains why.</p>

<h3>Technicians need less, not more</h3>
<p>The mobile experience had to be quicker than paper. We kept the technician app to a short list: today's jobs in order, the address and access notes, a checklist per job type, photos, parts used, a customer signature, and a one-tap status change. Everything else stayed in the office view. We built it to work with poor signal in basements and plant rooms, queuing updates and sending them when a connection returned, much as we describe in our work on <a href="/case-studies/contractor-site-reporting-mobile-app">a contractor site reporting app</a>.</p>

<h3>Customers want a window and a heads-up</h3>
<p>We agreed that the system would offer arrival windows rather than exact times, and send a notice when a technician set off. That removed most of the status calls without promising precision the business could not deliver.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Dispatch board</strong> with technician lanes, drag-and-drop assignment, and clear flags for conflicts, overruns and unassigned urgent jobs.</li>
  <li><strong>Suggestion engine</strong> that ranks technicians for a job by skill, proximity and current load, and shows the reasoning in plain language.</li>
  <li><strong>Recurring work generator</strong> that creates preventive visits from contract terms, so planned maintenance appears on the schedule automatically.</li>
  <li><strong>Technician mobile app</strong> with job lists, checklists, photo capture, parts used, signatures and offline support.</li>
  <li><strong>Customer notifications</strong> for booking confirmation, arrival window, technician en route and completion, with a link to the job summary.</li>
  <li><strong>Back-office integration</strong> that passes completed job data to the accounts system, so invoices draw on the record instead of rekeyed paper.</li>
</ul>
<p>The design follows the patterns we describe for <a href="/solutions/build-field-service-software">field service software</a> and, for the booking side, <a href="/solutions/build-appointment-scheduling-system">appointment scheduling systems</a>.</p>

<h2>How we delivered</h2>
<p>We shipped in stages, and we kept the old spreadsheet alive in read-only form until the team stopped looking at it.</p>
<ul>
  <li><strong>Stage one: the board.</strong> Dispatchers began using the new schedule for one service line while technicians still received jobs by message. This let us fix the planning model before touching the field experience.</li>
  <li><strong>Stage two: the technician app.</strong> A pilot group of technicians used it for a few weeks. Their feedback cut several screens and moved the signature step to the end of the flow.</li>
  <li><strong>Stage three: customers and accounts.</strong> Notifications and the accounts hand-off went live once job data was reliable.</li>
  <li><strong>Stage four: recurring work.</strong> Contract-driven visits were migrated carefully, one client group at a time.</li>
</ul>
<p>Automated tests covered the scheduling rules, since a wrong constraint quietly sends an unqualified technician to a job. We also ran the app on a range of older phones the technicians actually carried, an area where our <a href="/services/qa-test-automation">QA and test automation</a> practice earns its keep. Release notes went out in plain language, and a named dispatcher approved each change before it reached the whole team.</p>

<h2>The outcome</h2>
<p>Dispatchers now plan from a single live view. When an emergency arrives, they drag the affected visits to new slots, and the affected customers receive a revised window automatically. Technicians close jobs at the point of work, with photos and signatures attached, so invoices no longer wait for paper to reach the office.</p>
<p>We are not quoting figures, because this is an illustrative account. The qualitative change was clear: the dispatchers' knowledge moved from memory into the system, which made the business less dependent on any one person and made onboarding a new dispatcher a matter of weeks instead of months.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Write down the unwritten rules first.</strong> Skills, access arrangements and client preferences are the data that makes suggestions useful.</li>
  <li><strong>Keep the dispatcher in control.</strong> Suggestions that can be overridden earn trust; automatic assignment that cannot be questioned does not.</li>
  <li><strong>Design the field app for bad signal.</strong> Offline-first behaviour is a requirement, not a polish item.</li>
  <li><strong>Offer windows, not promises.</strong> Honest arrival windows reduce calls more than false precision.</li>
  <li><strong>Retire the old tool deliberately.</strong> Two sources of truth quietly return unless one is switched off.</li>
</ul>
<p>Maintenance and facilities firms have their own contract and compliance patterns, which we cover on our <a href="/industries/professional-services">professional services</a> page. If you are replacing a spreadsheet-driven schedule, our <a href="/services/mobile-app-development">mobile app development</a> and <a href="/services/custom-software-development">custom software development</a> teams can help. <a href="/contact">Get in touch</a> to talk it through.</p>
`,
} satisfies CaseStudyEntry;
