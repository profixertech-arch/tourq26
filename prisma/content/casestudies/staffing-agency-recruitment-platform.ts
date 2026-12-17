import type { CaseStudyEntry } from "../types";

export default {
  slug: "staffing-agency-recruitment-platform",
  title: "A Recruitment Platform for a Multi-Sector Staffing Agency",
  seoTitle: "Recruitment Platform for a Staffing Agency",
  client: "Confidential · Staffing and recruitment",
  industry: "Staffing & Recruitment · Multi-sector agency",
  industries: ["Staffing & Recruitment"],
  challenge:
    "Candidate records lived in spreadsheets, inboxes and a dated database, so recruiters re-screened people the agency already knew and lost track of who had been submitted to which client.",
  outcome:
    "Recruiters work from one candidate database with searchable profiles, tracked pipelines and client submissions, and candidates can apply and update their details themselves. The agency redeploys the people it already knows instead of starting each search from nothing.",
  metric: "One candidate database",
  metricLabel: "with pipelines and client submissions tracked",
  icon: "/images/icons/team.svg",
  coverAlt:
    "Recruiter screen showing a candidate shortlist, pipeline stages for a client vacancy and the history of submissions",
  description:
    "How Torq Studio built a recruitment platform with candidate search, pipelines and client submissions for a staffing agency, in an illustrative case study.",
  date: "2026-12-07",
  services: ["Custom software development", "Web application development", "AI development", "System integration"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a staffing agency placing people in permanent and temporary roles across several sectors, such as office administration, light industrial work and technical roles. It had a few dozen recruiters organised into small teams by sector, a business development function managing client relationships, and an operations team handling timesheets and payroll for temporary workers.</p>
<p>The agency's most valuable asset was its network of candidates, and its most common failure was not being able to find them. Years of placements had produced thousands of people the agency had met, assessed and sometimes placed, but that knowledge sat in the heads of individual recruiters and in a patchwork of files.</p>

<h2>The challenge</h2>
<p>The agency's tools had accumulated rather than been designed.</p>
<ul>
  <li><strong>Fragmented records.</strong> Candidates were stored in a legacy database, in recruiters' inboxes and in spreadsheets kept for particular clients. The same person often existed several times with slightly different details.</li>
  <li><strong>Searching was keyword luck.</strong> Finding a suitable forklift operator or bookkeeper meant remembering who might know one, because the database could not search the content of CVs or filter by availability.</li>
  <li><strong>Pipelines were invisible.</strong> Who had been contacted, interviewed or submitted to a client was recorded inconsistently, which led to double-contacting candidates and sending the same person to a client twice.</li>
  <li><strong>Candidate experience was poor.</strong> Applicants filled in long forms, then repeated their details to each recruiter, and rarely heard back.</li>
  <li><strong>Data protection was an uncomfortable topic.</strong> The agency could not easily show what it held about a person, why it held it, or delete it when asked.</li>
</ul>
<p>The agency wanted to be quicker and more personal at the same time, which only works if the data underneath is trustworthy.</p>

<h2>Our approach</h2>
<p>We shadowed recruiters from several sector teams through a working week. They did not describe their problem as software; they described it as time, spent hunting for the right people and chasing status. We traced one vacancy from the client's phone call to a placement and noted every place where someone retyped, searched an inbox or asked a colleague.</p>

<h3>Deduplicate before you migrate</h3>
<p>The hardest work was not building screens but turning several messy sources into one reliable set of candidate records. We wrote matching rules on email, phone number and name variants, and produced a review queue for uncertain matches rather than merging them automatically, because merging two different people is much harder to undo than leaving a duplicate. Recruiters resolved the queue as part of the rollout, and a conflict-handling rule kept the most recently verified detail on each field.</p>

<h3>Search that matches how recruiters think</h3>
<p>We combined structured fields, such as location, availability, right-to-work status, licences and pay expectations, with full-text search across CVs and notes. We added a ranking layer that used semantic similarity so that a search for a particular skill would surface close matches described in different words. We used it as an aid to the recruiter's judgement, not a substitute: every result showed why it matched, results never auto-rejected anybody, and recruiters could always filter on explicit criteria. We were careful about fairness: the ranking did not use protected characteristics, and the agency can inspect and adjust the factors it does use. Our thinking on this follows our <a href="/services/ai-development">AI development</a> practice of keeping people responsible for the decision.</p>

<h3>A pipeline per vacancy</h3>
<p>Each vacancy got a pipeline of stages, from sourced through screened, interviewed and submitted to placed, with the history of every movement recorded. This made the submissions to each client a matter of record and prevented the same candidate being sent twice. Because sectors differ, stages were configurable per team.</p>

<h3>Candidate self-service</h3>
<p>We built a short, mobile-friendly application flow where candidates upload a CV, confirm contact details and state their availability, and the system parses the CV to pre-fill what it can, for the candidate to correct. Returning candidates log in to update availability and see the status of applications, which removed a large share of "any news?" messages and kept the data fresh.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Candidate database</strong> with deduplicated profiles, CV storage, notes, tags, availability and a full activity history.</li>
  <li><strong>Search</strong> combining filters, full-text and similarity matching, with saved searches and talent pools per sector.</li>
  <li><strong>Vacancy and pipeline management</strong> with configurable stages, shortlists and tracked client submissions.</li>
  <li><strong>Candidate portal</strong> for applying, updating details, uploading documents and tracking progress.</li>
  <li><strong>Client view</strong> that lets hiring managers review submitted candidates and give feedback on a shortlist, in place of emailed attachments.</li>
  <li><strong>Communication tools</strong> for templated emails and messages with a logged history on the candidate's record.</li>
  <li><strong>Data protection controls</strong> with consent records, retention timers, and the ability to export or erase a person's data on request.</li>
  <li><strong>Integrations</strong> with job boards for posting and receiving applications, and with the payroll system for placed temporary workers.</li>
</ul>
<p>The platform draws on the structure of our <a href="/solutions/build-applicant-tracking-system">applicant tracking system</a> work, and the board and payroll connections were handled as <a href="/services/system-integration">system integration</a>. The sector context is on our <a href="/industries/staffing-recruitment">staffing and recruitment industry page</a>.</p>

<h2>How we delivered</h2>
<p>An agency cannot pause placing people while it changes its tools, so we staged the rollout by team.</p>
<ul>
  <li><strong>Phase one: data.</strong> We cleaned, deduplicated and loaded the existing candidates, then ran read-only search for one team to check that recruiters could find people they already knew existed.</li>
  <li><strong>Phase two: pipelines for a pilot sector.</strong> One sector team moved their live vacancies into the platform and gave us daily feedback during the first fortnight.</li>
  <li><strong>Phase three: candidate portal and job boards.</strong> Applications began to flow directly into the database, removing the manual import step.</li>
  <li><strong>Phase four: remaining teams and client views.</strong> The other sectors joined in turn, and clients were invited to review shortlists in the platform.</li>
</ul>
<p>We chose one team to lead because a team that likes the tool persuades the others better than we can. We kept the old database read-only for a defined period as a safety net, and we archived it once recruiters stopped opening it. Hosting, monitoring and releases followed our <a href="/services/devops">DevOps</a> practice, and we kept access logs for candidate records because agencies hold a lot of personal data about people who are not their customers.</p>

<h2>The outcome</h2>
<p>Recruiters now start a search from the agency's own network and find people they would otherwise have forgotten. Each person has one record with a visible history, each vacancy has a pipeline that shows its true state, and clients see submitted candidates in one place. Candidates apply once, keep their details current and can see where they stand.</p>
<p>We are deliberately not quoting numbers. The team described the change as being able to redeploy known people quickly and to answer a client's question about a candidate without hunting through an inbox. From a risk standpoint, the agency can now show what it holds about a person, why, and remove it on request.</p>

<h2>What we would tell a similar agency</h2>
<ul>
  <li><strong>Treat deduplication as the main task.</strong> A beautiful interface on duplicate records makes search worse, not better.</li>
  <li><strong>Use matching as an aid.</strong> Show why a candidate matched and keep people in charge of decisions.</li>
  <li><strong>Record submissions.</strong> Knowing who was sent to which client prevents embarrassing repeats.</li>
  <li><strong>Make candidates part of the data.</strong> Self-service keeps records fresher than any recruiter reminder.</li>
  <li><strong>Plan for data rights from the start.</strong> Consent, retention and erasure are far easier to design in than to add later.</li>
</ul>
<p>If your best candidates are hard to find in your own systems, <a href="/contact">talk to us</a> about a platform that fits how your recruiters work.</p>
`,
} satisfies CaseStudyEntry;
