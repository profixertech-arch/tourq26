import type { CaseStudyEntry } from "../types";

export default {
  slug: "telehealth-booking-video-platform",
  title: "A Telehealth Booking and Video Consultation Platform for a Specialist Clinic",
  seoTitle: "Telehealth Booking and Video Platform for a Clinic",
  client: "Confidential · Healthcare",
  industry: "Healthcare · Specialist outpatient clinic",
  industries: ["Healthcare"],
  challenge:
    "Follow-up appointments were booked by phone and held over a generic video tool, so patients got links by text message, clinicians had no context in the call, and missed connections were common.",
  outcome:
    "Patients now book, pay, complete intake and join a consultation from one secure flow, and clinicians see the right record beside the video. Remote follow-ups run as a normal, supported part of the clinic's week.",
  metric: "One flow, end to end",
  metricLabel: "from booking to the video consultation",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Clinician screen showing a video consultation beside the patient's intake form and appointment notes",
  description:
    "How Torq Studio built a telehealth booking and video platform for a specialist clinic, in an illustrative, anonymised composite case study.",
  date: "2026-12-01",
  services: ["Custom software development", "Web application development", "API integration", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a specialist outpatient clinic with a small group of consultants, a team of nurses and a front-desk team. A large share of its patients were on long-running care plans: review appointments every few months, with test results and medication changes in between. Many of those reviews did not need a physical examination, and patients who lived far away or had difficulty travelling asked repeatedly whether they could be seen remotely.</p>
<p>The clinic had started to offer video follow-ups during a period of disruption and had kept them going with whatever was to hand: a phone call to book, a general-purpose video meeting link sent by text, and a spreadsheet to track who was due to be seen. It worked while volumes were low. It stopped working as the practice grew.</p>

<h2>The challenge</h2>
<p>The problems were practical rather than technical, and they compounded each other.</p>
<ul>
  <li><strong>Booking was manual.</strong> Every remote appointment needed a phone call or an email thread, and the front desk then copied the slot into the clinical system by hand.</li>
  <li><strong>The video link lived outside the record.</strong> Clinicians opened a meeting in one window and the patient's record in another, and links were sometimes sent to the wrong number or reused between patients.</li>
  <li><strong>Patients arrived unprepared.</strong> Intake questions, consent and identity checks happened at the start of the call, which ate into consultation time.</li>
  <li><strong>Failures were invisible.</strong> When a patient could not connect, nobody knew whether it was a camera permission, a browser issue or a network drop until the appointment time had already passed.</li>
  <li><strong>Privacy was a worry.</strong> The clinic was uneasy about recording consent, who could join a call, and where meeting data was stored.</li>
</ul>
<p>The clinic did not want to replace its clinical record system, which clinicians knew and trusted. It wanted a layer around it that made remote care routine.</p>

<h2>Our approach</h2>
<p>We spent the first weeks sitting in on clinics, both in-person and remote, and following one patient journey from the first booking request to the follow-up message afterwards. We also met the practice's data protection lead early, because the shape of the privacy controls affects the architecture more than any screen does.</p>

<h3>Build the journey around the patient's phone</h3>
<p>Most patients would join from a phone, often with a modest connection and little patience for installing anything. We designed the patient experience as a web flow that works in a mobile browser with no app download: pick a slot, confirm details, complete intake, run a quick camera and microphone check, then wait in a virtual waiting room until the clinician admits them. We kept every step short and wrote the error messages for someone who is not technical and slightly anxious.</p>

<h3>Use a managed video layer, not a homemade one</h3>
<p>Real-time video is a specialist problem. Rather than build our own media servers, we integrated a managed real-time video provider through its SDK and focused our effort on the things that make a consultation clinical: access control, session lifecycle, and what happens when something goes wrong. Each appointment gets its own short-lived, single-use room, and tokens are issued per participant with an expiry, so a forwarded link is useless to anyone else.</p>

<h3>Keep the clinical record the source of truth</h3>
<p>We integrated with the existing record system for appointments, demographics and clinical notes, treating it as the system of record and holding only the minimum extra data ourselves. Where the record system offered an API we used it; where it offered only exports and file drops we built a careful reconciliation job. Our approach to this kind of work is described in our piece on <a href="/blog/api-integration-best-practices">API integration best practices</a>.</p>

<h3>Design for the bad connection</h3>
<p>We assumed connections would fail and built fallbacks into the product: a pre-call device and bandwidth check, automatic reconnection, a one-tap switch to audio only, and a clear option for the clinician to move to a phone call, with the patient's consented number surfaced inside the session rather than looked up elsewhere.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Online booking</strong> with appointment types, clinician availability, buffers between visits, and rules for who may book remote versus in-person slots.</li>
  <li><strong>Pre-visit intake</strong> covering questionnaires, consent, identity confirmation and document upload, completed before the day so the consultation starts with the clinical conversation.</li>
  <li><strong>Virtual waiting room</strong> where patients see their status and clinicians see who is waiting, who has completed intake and who has had trouble connecting.</li>
  <li><strong>Clinician console</strong> that shows the video, the intake answers and the relevant record summary side by side, with notes written back to the clinical record.</li>
  <li><strong>Reminders and follow-ups</strong> by message, with secure links that do not carry clinical detail in the text itself.</li>
  <li><strong>Payments</strong> for private consultations through a hosted payment provider, so card details never touch our systems.</li>
  <li><strong>Audit and access controls</strong> with role-based permissions, an event log of who opened which record, and retention settings the clinic controls.</li>
</ul>
<p>The shape of the platform draws on our <a href="/solutions/build-telehealth-platform">telehealth platform</a> work, and the front-end is a conventional <a href="/services/saas-development">SaaS-style</a> web application with multi-role access.</p>

<h2>How we delivered</h2>
<p>We shipped in stages that each delivered something the clinic could use the following week.</p>
<ul>
  <li><strong>Stage one: booking and reminders.</strong> Patients could book remote follow-ups online and receive reliable reminders. Video still ran through the old tool while we proved the booking and record integration.</li>
  <li><strong>Stage two: intake.</strong> Questionnaires and consent moved ahead of the appointment, which reduced the admin the clinicians were doing live.</li>
  <li><strong>Stage three: video and the clinician console.</strong> We piloted with two consultants and a handful of willing patients, watched real sessions with permission, and fixed what we saw.</li>
  <li><strong>Stage four: wider rollout and payments.</strong> Remaining clinicians joined, private-pay consultations went live, and the old workflow was switched off.</li>
</ul>
<p>Security and privacy were treated as delivery work, not a final review. We threat-modelled the booking and video flows, kept health data encrypted in transit and at rest, scoped access to the minimum each role needs, and documented data flows so the clinic's data protection lead could assess them against its obligations under the rules that apply to it, such as GDPR or HIPAA depending on where the clinic operates. We are not lawyers and we did not present the build as a compliance certificate; we gave the clinic what it needed to make that judgement. Our approach to hosting, monitoring and release automation follows our <a href="/services/devops">DevOps</a> practice.</p>

<h2>The outcome</h2>
<p>Remote follow-ups became an ordinary part of the clinic's schedule rather than a workaround. Patients reach a consultation from a single link without installing anything, the front desk no longer re-keys bookings, and clinicians open one screen that holds the video, the intake answers and the record context. Failed connections are now visible in the waiting room in time to help the patient or switch to a phone call.</p>
<p>We are deliberately not quoting figures. The signals the clinic pointed to were behavioural: fewer phone calls to arrange a link, consultations that began on the clinical question instead of on administration, and consultants who stopped asking whether the call would work.</p>

<h2>What we would tell a similar clinic</h2>
<ul>
  <li><strong>Do not build the video layer.</strong> Buy it, and invest your effort in access control, session handling and the clinician's workflow around it.</li>
  <li><strong>Move work out of the consultation.</strong> Intake, consent and device checks done beforehand are where the time is saved.</li>
  <li><strong>Plan every failure path.</strong> A patient who cannot connect needs a fast, kind fallback, and staff need to see it happening.</li>
  <li><strong>Respect the record system.</strong> Wrap it; do not try to replace it in the same project.</li>
  <li><strong>Involve your data protection lead from week one.</strong> It shapes the design far more cheaply than it reshapes a finished product.</li>
</ul>
<p>The same ideas apply across scheduling-heavy practices; see our related story on a <a href="/case-studies/multi-clinic-patient-scheduling-platform">multi-clinic scheduling platform</a> and our <a href="/industries/healthcare">healthcare industry page</a> for the constraints we plan around. If you are thinking about remote care for your own practice, <a href="/contact">get in touch</a> and we will talk it through.</p>
`,
} satisfies CaseStudyEntry;
