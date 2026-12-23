import type { EntityPageEntry } from "../types";

export default {
  slug: "hire-react-developers",
  name: "Hire React Developers",
  title: "Hire React Developers in India: Vetting, Onboarding and Engagement Guide",
  h1: "Hire React developers who can work inside your codebase, not just beside it",
  metaTitle: "Hire React Developers in India | Torq Studio",
  metaDescription:
    "Hire React developers in India with a clear plan: engagement models, interview questions, vetting tasks, onboarding steps, contract terms and what drives cost.",
  focusKeyword: "hire react developers",
  secondaryKeywords: [
    "hire ReactJS developers in India",
    "dedicated React developer",
    "React developer interview questions",
    "remote React developer hiring",
    "React team augmentation",
  ],
  targetAudience:
    "Founders, CTOs and engineering managers in India who need React capacity and want to judge candidates and contracts properly before committing",
  eyebrow: "SERVICE · HIRE REACT DEVELOPERS",
  subheading:
    "Add React engineers to your team, or take a small front-end team with a lead. This page covers how to choose the model, test the skill, onboard well and protect your code.",
  takeaways: [
    "Decide the model first. One developer inside your team needs your technical lead; a team with its own lead needs a product owner from your side.",
    "Judge React skill on state design, rendering behaviour, testing and accessibility, using work that resembles your product, not trivia.",
    "Interview the person who will write the code, and agree in writing what happens if they are replaced.",
    "The first two weeks should end with a small change in production, or with a clear list of what blocked it.",
    "Repository ownership, access removal and knowledge transfer belong in the contract before work starts.",
  ],
  sections: [
    {
      heading: "Should you hire a React developer, a team or a project?",
      bodyHtml: `
<p>To hire React developers well, start with the gap, not the job title. If you have a technical lead, a backlog and a release process, one or two developers can slot in quickly. If you have a product idea and nobody to direct the work, a single developer will spend much of the time waiting for decisions, and a small team with a lead, or a scoped project, usually serves you better.</p>
<p>This page is about the hiring side: models, vetting, onboarding and terms. If you want to know what React is good at, where it stops and how a build is architected, read our <a href="/technologies/react">React technology page</a> instead.</p>
<h3>Four ways to get the capacity</h3>
<table>
  <thead><tr><th>Model</th><th>Who directs the work</th><th>Suits</th><th>Watch out for</th></tr></thead>
  <tbody>
    <tr><td>Single augmented developer</td><td>Your lead</td><td>A known backlog and a working team</td><td>Slow reviews leave them idle</td></tr>
    <tr><td>Dedicated front-end team</td><td>Shared, with a vendor lead</td><td>A product roadmap of several months or more</td><td>Needs a decision maker on your side</td></tr>
    <tr><td>Scoped project</td><td>Vendor, against agreed scope</td><td>A defined screen set or application</td><td>Changes need a change process</td></tr>
    <tr><td>Freelancer</td><td>You</td><td>Short, contained tasks</td><td>Single point of failure</td></tr>
  </tbody>
</table>
<p>The first two map to <a href="/services/staff-augmentation">staff augmentation</a> and a dedicated team. If you are still weighing a freelancer against a company or a permanent hire, our comparison of <a href="/blog/freelancer-vs-agency-vs-in-house">freelancer, agency and in-house</a> sets out the trade-offs.</p>
<h3>What to write down before you talk to anyone</h3>
<ul>
  <li>The product in three sentences and who uses it.</li>
  <li>Your current stack: React version, framework, language, styling approach, test tools and hosting.</li>
  <li>The next two or three things you need shipped.</li>
  <li>Who reviews pull requests and who answers product questions, with their available hours.</li>
  <li>How long you expect to need the capacity, stated honestly, even if the answer is "not sure".</li>
</ul>
<p>A vendor who asks about these points before proposing people is doing the job properly. One who sends profiles within an hour without asking is matching on keywords.</p>
`,
    },
    {
      heading: "Seniority: what you actually get at each level",
      bodyHtml: `
<p>Years on a résumé say little about React ability, because the library and its recommended patterns have changed a good deal. Judge seniority by the decisions a person can take alone.</p>
<h3>Practical definitions</h3>
<table>
  <thead><tr><th>Level</th><th>Can be trusted to</th><th>Still needs help with</th></tr></thead>
  <tbody>
    <tr><td>Junior</td><td>Build well-specified components, fix contained bugs, write tests with guidance</td><td>State design, performance, anything ambiguous</td></tr>
    <tr><td>Mid-level</td><td>Own a feature end to end, integrate APIs, handle loading and error states, review juniors</td><td>Cross-cutting architecture and migrations</td></tr>
    <tr><td>Senior</td><td>Choose structure and data flow, diagnose slow screens, plan upgrades, push back on unclear requirements</td><td>Your domain knowledge, which only you can give</td></tr>
  </tbody>
</table>
<h3>Matching level to situation</h3>
<p>A new application needs a senior at the start, because early choices about routing, data fetching and component boundaries are expensive to reverse. A stable product with clear conventions can absorb mid-level developers productively. A tangled codebase needs a senior who has patience for incremental repair, which is a different temperament from enjoying a blank page.</p>
<p>Be wary of a team made only of juniors with a lead who appears on one call a week. Ask how many hours the lead spends in your repository and whether they review every change.</p>
`,
    },
    {
      heading: "How to vet a React developer",
      bodyHtml: `
<p>A good assessment looks like your work. Puzzle questions test interview practice. A short, realistic exercise followed by a conversation tests judgement.</p>
<h3>A vetting sequence that respects everyone's time</h3>
<ol>
  <li><strong>Screening conversation (30 minutes).</strong> The candidate describes a front end they worked on, what their part was and one decision they would change.</li>
  <li><strong>Practical exercise (60 to 90 minutes).</strong> A list screen with filtering, a form with validation and an API that sometimes fails. Allow their normal tools and documentation.</li>
  <li><strong>Walkthrough (30 minutes).</strong> They explain the choices, then you change a requirement and watch how the code absorbs it.</li>
  <li><strong>Code reading (20 minutes).</strong> Show a flawed component and ask for a review. This reveals more than writing from scratch.</li>
</ol>
<h3>What strong work looks like</h3>
<ul>
  <li>Loading, empty and error states are handled without being asked.</li>
  <li>Server data is treated differently from local interface state.</li>
  <li>Effects are used sparingly, with cleanup where it matters.</li>
  <li>Forms and controls work with a keyboard and have proper labels.</li>
  <li>TypeScript types describe the data honestly instead of hiding behind <em>any</em>.</li>
  <li>Tests check what a user sees and does, not internal implementation.</li>
</ul>
<h3>Questions worth asking</h3>
<ul>
  <li>A list is slow when typing in a search box. How do you find the cause before changing code?</li>
  <li>When would you keep state in the URL instead of in a component or a store?</li>
  <li>What belongs on the server in a React framework, and what has to run in the browser?</li>
  <li>How would you upgrade an older class-based application without freezing feature work?</li>
  <li>Tell us about an accessibility problem you fixed. How did you find it?</li>
  <li>How do you use AI coding assistants, and how do you check what they produce?</li>
</ul>
<p>The last question matters now. Assistants can produce plausible components quickly, so you want someone who reads the output critically, tests it and can explain it line by line.</p>
<h3>Protect yourself from substitution</h3>
<p>Ask that the person interviewed is the person assigned, named in the statement of work. Keep the camera on during the exercise if you hire remotely, and ask follow-up questions that depend on what was just written.</p>
`,
    },
    {
      heading: "Onboarding: the first two weeks",
      bodyHtml: `
<p>Slow starts are usually caused by missing access and unclear ownership, not weak developers. Prepare before the start date and the new person can contribute early.</p>
<h3>Ready before day one</h3>
<ul>
  <li>Repository, design files, issue tracker and chat access, each on a named account.</li>
  <li>A setup document that a stranger can follow, with test credentials that do not touch real customer records.</li>
  <li>A short architecture note: folders, data flow, naming conventions and known weak spots.</li>
  <li>A first ticket that is small, real and releasable.</li>
</ul>
<h3>A workable plan</h3>
<table>
  <thead><tr><th>Period</th><th>Goal</th><th>Evidence</th></tr></thead>
  <tbody>
    <tr><td>Days 1 to 2</td><td>Run the application locally and read the main flows</td><td>Setup notes corrected</td></tr>
    <tr><td>Days 3 to 5</td><td>Ship a small fix through your normal review and release</td><td>Change live</td></tr>
    <tr><td>Week 2</td><td>Own one contained feature</td><td>Estimate, questions, pull requests</td></tr>
    <tr><td>Weeks 3 to 4</td><td>Review others and suggest one improvement</td><td>Written note with trade-offs</td></tr>
  </tbody>
</table>
<p>Our guide to <a href="/blog/onboard-outsourced-development-team">onboarding an outsourced development team</a> covers communication habits, documentation and review rules in more depth.</p>
<h3>Ways of working to agree early</h3>
<p>Fix the overlap hours, the channel for blockers and the expected response time for reviews. Decide what "done" means: reviewed, tested, accessible, documented where needed and deployed to staging. Small pull requests merged often beat large ones that wait a week.</p>
`,
    },
    {
      heading: "Red flags and how to measure performance",
      bodyHtml: `
<p>You do not need to read React fluently to tell whether an engagement is healthy. Watch behaviour and working software.</p>
<h3>Warning signs</h3>
<ul>
  <li>Status updates say "almost done" for several days with nothing to click.</li>
  <li>Questions never arrive, although your requirements are incomplete.</li>
  <li>Pull requests are very large, or merged without review.</li>
  <li>The same bug returns because no test was added.</li>
  <li>A new library appears for every new problem.</li>
  <li>The person on calls changes without notice.</li>
</ul>
<h3>Fair ways to judge output</h3>
<p>Count neither lines of code nor commits. Look at whether agreed work reaches production, how much comes back for rework, how early risks are raised and whether the codebase is becoming easier or harder to change. Hold a short monthly review with both sides and write down one change to try.</p>
<p>If something is not working, say so early and specifically. A replacement clause helps, but a clear ticket or a faster reviewer often fixes the real problem.</p>
`,
    },
    {
      heading: "Contracts, code ownership and security",
      bodyHtml: `
<p>Terms are dull until the relationship ends, and then they are all that matters. Settle them before the first commit.</p>
<h3>Clauses to check</h3>
<ul>
  <li><strong>Intellectual property.</strong> Assignment of the work to your company, including when it passes and what happens with unpaid invoices.</li>
  <li><strong>Repositories and accounts.</strong> Code lives in your organisation's repository from the start, not in the vendor's.</li>
  <li><strong>Confidentiality.</strong> Obligations on the company and on each individual.</li>
  <li><strong>Notice and replacement.</strong> Notice period on both sides, handover duration and who pays for overlap.</li>
  <li><strong>Open source.</strong> Licences of added packages are compatible with how you distribute the product.</li>
  <li><strong>Exit.</strong> Documentation, access removal and a knowledge transfer session.</li>
</ul>
<p>Use our <a href="/blog/outsourcing-software-security-ip-checklist">outsourcing security and IP checklist</a> as a starting list, and have a lawyer review the final wording.</p>
<h3>Access discipline</h3>
<p>Give the least access the task needs. Front-end developers rarely need production database credentials. Use multi-factor sign-in, keep secrets out of the repository and remember that anything shipped to the browser is public, including keys placed in client code.</p>
`,
    },
    {
      heading: "What it costs to hire React developers",
      bodyHtml: `
<p>The price depends on seniority, commitment length, overlap hours and how much leadership the vendor provides. We do not publish a flat rate on this page because a figure without scope would mislead you.</p>
<h3>What moves the cost</h3>
<table>
  <thead><tr><th>Level</th><th>Relative cost</th><th>Sensible use</th></tr></thead>
  <tbody>
    <tr><td>Entry</td><td>Lowest, but needs regular review</td><td>Well-defined components and fixes under a lead</td></tr>
    <tr><td>Mid</td><td>Moderate</td><td>Features owned end to end</td></tr>
    <tr><td>Senior</td><td>Highest</td><td>Architecture, migrations, performance and mentoring</td></tr>
  </tbody>
</table>
<p>A permanent hire also brings recruitment, equipment, benefits, management time and attrition on top of salary.</p>
<h3>Comparing quotes fairly</h3>
<p>Ask each vendor what the rate includes: technical lead time, code review, testing, replacement cover and holidays. Ask whether billing is per hour or per month, and how unused hours are treated. A lower rate with no review time often costs more in rework. Our article on the <a href="/blog/cost-of-hiring-a-developer-in-india">cost of hiring a developer in India</a> walks through the hidden items.</p>
<p>When you are ready, <a href="/contact">tell us about your codebase and backlog</a> and we will say which model we think fits, including when a permanent hire would be the better choice.</p>
`,
    },
  ],
  featuresHeading: "What to expect from a React hiring engagement",
  features: [
    { title: "Role definition first", description: "The stack, backlog and reviewer are written down before any profile is proposed, so matching is based on the work." },
    { title: "Interview the actual developer", description: "You assess the person who will be assigned, with a practical exercise that resembles your screens and data." },
    { title: "Code in your repository", description: "Work happens in accounts your company controls, with your branch rules and your release process." },
    { title: "Planned first fortnight", description: "Access, setup notes and a small releasable ticket are prepared so the first change ships early." },
    { title: "Visible quality checks", description: "Reviews, tests and accessibility checks are part of the definition of done, not an optional extra." },
    { title: "Clean exit path", description: "Notice, handover, documentation and access removal are agreed at the start of the engagement." },
  ],
  process: [
    { title: "Describe the gap", description: "Share your product, stack, next deliverables and who will direct the developer day to day." },
    { title: "Agree the model", description: "Choose between a single developer, a led team or scoped delivery, with the commitment and notice terms written out." },
    { title: "Interview and test", description: "Meet the proposed developer and run a practical exercise plus a walkthrough of their decisions." },
    { title: "Onboard", description: "Grant access, walk through the architecture and release a small change through your normal process." },
    { title: "Review and adjust", description: "Check delivery, rework and communication at regular intervals, and change scope or capacity as needed." },
  ],
  faqs: [
    { question: "How quickly can a React developer start?", answer: "It depends on who is available at the seniority you need, so ask for a named person and a date rather than a general promise. Your side affects it too: access, setup instructions and a reviewer must be ready, or an early start date produces little useful work." },
    { question: "Can I hire a React developer part time?", answer: "Part-time arrangements can work for maintenance, reviews or architecture guidance. They work poorly for urgent feature delivery, because context switching and limited overlap slow every question. If you choose part time, fix the days and hours, and keep one person on your side who batches questions and reviews promptly." },
    { question: "Should the developer also know Next.js and TypeScript?", answer: "Match the requirement to your codebase. If you use TypeScript and a framework such as Next.js, ask for demonstrated experience with server and client boundaries, routing and data fetching. A strong React developer can learn a framework, but budget time for it rather than assuming it is automatic." },
    { question: "Who owns the code a hired developer writes?", answer: "Whatever the contract says, so make it say your company. Include assignment of intellectual property, delivery into your repository, confidentiality duties for individuals and handover on exit. Have a lawyer check the wording, especially around when ownership passes relative to payment." },
    { question: "Is a remote React developer in India a good idea for an Indian business?", answer: "Yes, when the team works in writing, reviews happen daily and both sides agree overlap hours. Occasional in-person workshops help at the start of a product. Remote hiring goes wrong mostly when requirements live only in one person's head or nobody reviews the work." },
    { question: "What if the developer is not a good fit?", answer: "Raise specific examples early, such as missed edge cases or slow communication, and give a short window to correct them. The contract should state the notice period, how a replacement is proposed and interviewed, and how handover overlap is billed. Agreeing this beforehand avoids an awkward negotiation later." },
  ],
  ctaHeading: "Tell us the React work you need covered",
} satisfies EntityPageEntry;
