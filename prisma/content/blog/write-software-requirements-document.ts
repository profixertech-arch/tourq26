import type { BlogEntry } from "../types";

export default {
  slug: "write-software-requirements-document",
  title: "How to Write a Software Requirements Document Developers Can Build From",
  seoTitle: "How to Write a Software Requirements Document",
  description:
    "Learn how to write a software requirements document with clear scope, user stories and acceptance criteria that developers can estimate and build from.",
  excerpt:
    "A good software requirements document removes guesswork before code is written. This guide covers the sections to include, how to write testable requirements, and the mistakes that cause rework.",
  date: "2026-12-02",
  focusKeyword: "software requirements document",
  tags: ["Requirements", "Project Management", "Custom Software", "Planning", "Software Strategy"],
  takeaways: [
    "A software requirements document is useful only if a developer can estimate it and a tester can verify it, so every requirement needs a clear outcome and an acceptance check.",
    "Start with the problem, users and constraints before listing features; features written without context get built literally and miss the point.",
    "Separate what the system must do from how well it must do it: non-functional needs such as security, performance and audit trails shape architecture and cost.",
    "Treat the document as living: version it, record open questions and decisions, and review it with the people who will build and test the product.",
  ],
  body: `
<p>A software requirements document is a written agreement about what a system must do, for whom, under which constraints, and how everyone will know it works. Its job is not to impress anyone. Its job is to let a developer estimate the work, a designer make sensible choices, and a tester decide whether something is finished, all without having to guess what you meant in a meeting three weeks ago.</p>
<p>Most requirement documents fail in one of two ways. Either they are a loose wish list that every reader interprets differently, or they are a hundred-page specification nobody maintains. The useful version sits between those extremes: specific where ambiguity is expensive, short where it is not. This guide walks through how to write one that a development team can build from, including a structure you can copy and the traps that cause the most rework.</p>

<h2>What a requirements document is for</h2>
<p>Before deciding what to put in the document, be clear about the decisions it supports. A requirements document has four readers, and each needs something different.</p>
<ul>
<li><strong>Developers</strong> need enough detail to estimate effort, spot technical risk and design the data model without inventing business rules.</li>
<li><strong>Designers</strong> need to know who the users are, what tasks they perform and which constraints apply, so they can design flows rather than decorate screens.</li>
<li><strong>Testers</strong> need statements precise enough to turn into test cases with a pass or fail result.</li>
<li><strong>Decision-makers</strong> need to see scope, priorities and open risks so they can approve a budget and a timeline with open eyes.</li>
</ul>
<p>If a section does not help one of those readers make a decision, it probably does not belong. A document written to look thorough, rather than to be used, becomes shelfware by the second sprint.</p>

<h3>Requirements are not the same as a solution design</h3>
<p>A requirement states a need; a design describes one way to meet it. "Managers must be able to approve a leave request without logging in to the desktop app" is a requirement. "Add an approve button to the email" is a design choice that may or may not be the best answer. Stating the need and leaving the solution open gives your delivery team room to propose something simpler or cheaper. Where you do have a firm solution constraint, such as "must use our existing identity provider", write it down as a constraint, and say why.</p>

<h2>The structure of a document developers can use</h2>
<p>You do not need a heavyweight template. You need a consistent set of sections that answer the questions a delivery team will ask anyway. The order below works for most business applications, internal tools and customer-facing products.</p>

<h3>1. Purpose and background</h3>
<p>Write a short paragraph on the problem being solved and why now. Include what happens today, who is affected and what a good outcome looks like. Keep it factual. "Staff re-enter order data from emails into three systems, which causes delays and mismatched records" is more useful than "improve efficiency".</p>

<h3>2. Goals and success measures</h3>
<p>List the two to four outcomes that justify the project and how you will recognise them. Prefer observable results over vanity. "Support staff can resolve a refund without opening a second tool" is checkable. If you can measure a baseline today, note how, but do not invent targets you cannot defend. Goals are also your tie-breaker later: when two requirements conflict, the one that serves the goals wins.</p>

<h3>3. Users and roles</h3>
<p>Describe each distinct type of user, what they are trying to achieve and what they must not be able to do. A role is defined by permissions and tasks, not by job title. Note rough volumes where they affect design, such as "a few administrators and several hundred occasional external users", because that changes performance, support and onboarding decisions.</p>

<h3>4. Scope and out-of-scope</h3>
<p>State what is included in the first release and, just as importantly, what is explicitly excluded. An out-of-scope list prevents the quiet assumption that something obvious is included. Typical entries are data migration from old systems, native mobile apps, multi-language support, offline use or reporting beyond a defined set. Anything postponed rather than rejected can go into a separate "later" list.</p>

<h3>5. Functional requirements</h3>
<p>This is the core: what the system does. Group requirements by capability, such as account management, ordering, approvals or reporting, and number them so they can be referenced in conversations, estimates and tests. The next section covers how to word them.</p>

<h3>6. Non-functional requirements</h3>
<p>How well the system must behave: security, performance, availability, accessibility, compliance, data retention, browser or device support and audit logging. These rarely appear as screens, but they drive architecture and effort. They deserve their own section so they are not forgotten.</p>

<h3>7. Integrations and data</h3>
<p>List every system the product must talk to, the direction of data flow, who owns each system and what documentation or sandbox access exists. Add any data you need migrated and your honest view of its quality. If an integration is critical, flag it as a risk and consider prototyping it early. Our notes on <a href="/blog/api-integration-best-practices">API integration best practices</a> cover the questions to ask about every external system.</p>

<h3>8. Assumptions, constraints and dependencies</h3>
<p>Assumptions are things you believe to be true but have not verified. Constraints are fixed limits such as budget, deadline, regulatory regime or mandated technology. Dependencies are things outside the team's control, like a vendor delivering an API or a legal review. Writing them down turns hidden risks into visible ones.</p>

<h3>9. Open questions and decisions log</h3>
<p>Every real project has unresolved points. Record each with an owner and a date it must be settled by. When it is resolved, move it to a decisions log with the answer and the reason. This section is the difference between a living document and a stale one.</p>

<h2>How to write requirements that can be built and tested</h2>
<p>The quality of each individual requirement matters more than the length of the document. A requirement is good when two people read it and picture the same behaviour.</p>

<h3>Use user stories, then add acceptance criteria</h3>
<p>The familiar format is "As a role, I want to do something, so that I get an outcome." It keeps the user and the purpose attached to the feature. A story on its own is still ambiguous, so pair each one with acceptance criteria: specific conditions that must be true for the story to count as done. For example, for a story about resetting a password, criteria might state that a reset link expires after a stated period, can be used only once, and that the same message is shown whether or not the email address exists. Those details prevent both bugs and security gaps.</p>

<h3>Describe behaviour, including the unhappy paths</h3>
<p>Most requirement gaps live in the edges. For every capability, ask what happens when the input is invalid, the user lacks permission, the network fails, two people edit the same record, or a required third-party service is unavailable. You do not need to specify every case in prose. A short list of edge cases per feature is enough to start the conversation with the team, and it is far cheaper than discovering them in testing.</p>

<h3>Avoid vague words</h3>
<p>Some words feel like requirements but cannot be tested. Replace them with something observable.</p>
<table>
<thead>
<tr><th>Vague phrase</th><th>Problem</th><th>Testable alternative</th></tr>
</thead>
<tbody>
<tr><td>The system should be fast</td><td>Fast for whom, doing what?</td><td>Search results appear within an agreed time for a normal-sized dataset on a typical office connection</td></tr>
<tr><td>User-friendly interface</td><td>Subjective</td><td>A new staff member can complete the core task unaided after a short walkthrough, confirmed in a usability session</td></tr>
<tr><td>Secure</td><td>No definition of done</td><td>Role-based access, encrypted data in transit and at rest, and an audit log of changes to sensitive records</td></tr>
<tr><td>Supports many users</td><td>Unbounded</td><td>Handles the expected concurrent users plus an agreed growth margin without degraded response</td></tr>
<tr><td>Flexible reporting</td><td>Open-ended scope</td><td>A defined list of reports with filters and export formats, plus a note on whether ad hoc querying is in scope</td></tr>
</tbody>
</table>

<h3>One requirement, one idea</h3>
<p>Compound statements hide partial failures. "The system sends an email and an SMS and updates the CRM" is three requirements; if one fails, the statement is neither true nor false. Splitting them lets the team estimate, build and test each independently and lets you prioritise them separately.</p>

<h3>Use the same word for the same thing</h3>
<p>If one section says "client", another "customer" and a third "account", developers will wonder whether they are three entities or one. Add a short glossary and keep to it. Domain vocabulary is also the foundation of a clean data model, so this small step pays back during design.</p>

<h2>Visuals, examples and data</h2>
<p>Words alone struggle to describe flows, states and layouts. Supplement them with the lightest artefact that removes ambiguity.</p>
<ul>
<li><strong>Process diagrams</strong> show how work moves between roles, with decision points and exceptions. A simple swimlane diagram often reveals missing steps nobody mentioned.</li>
<li><strong>State lists</strong> are valuable for anything with a lifecycle, such as an order, ticket or application. List each state, the allowed transitions and who can trigger them.</li>
<li><strong>Wireframes</strong> clarify layout and content priority. They do not need visual polish; their job is to confirm what information is on each screen and what actions are available.</li>
<li><strong>Worked examples</strong> with realistic data settle rules faster than abstract descriptions. "A customer with two overdue invoices tries to place an order; here is what they see" is hard to misread.</li>
<li><strong>Data samples</strong> or exports from your current systems reveal inconsistencies, missing fields and odd formats before they reach migration. Remove personal data before sharing them.</li>
</ul>
<p>If you are still working out the shape of the product, a structured <a href="/blog/product-discovery-workshop">product discovery workshop</a> is a quicker route to these artefacts than writing alone, and our <a href="/services/product-discovery">product discovery</a> service produces them together with a prioritised backlog.</p>

<h2>Prioritise before you hand it over</h2>
<p>A document where everything is mandatory gives the team nothing to trade when reality intrudes. Rank requirements so that cuts, if needed, happen by choice rather than by accident.</p>

<h3>A simple prioritisation scheme</h3>
<p>The MoSCoW method is enough for most projects. Must-haves are required for the release to be useful or lawful. Should-haves add significant value but the release can ship without them. Could-haves are welcome if time allows. Won't-haves are recorded as out of scope for this release. The discipline is in keeping the must-have list honest. If more than about half the items are must-haves, the labels have stopped carrying information.</p>

<h3>Prioritise by value and by risk</h3>
<p>Two other factors deserve a place in the ordering. First, build the risky pieces early: the integration nobody has tried, the unclear compliance rule, the performance-sensitive search. Learning that something is hard in week two is a gift; learning it in month five is a crisis. Second, order by dependency. A requirement that unlocks several others should come earlier than one that stands alone, even if its direct value is smaller.</p>

<h2>Common mistakes and how to avoid them</h2>
<h3>Writing the solution instead of the need</h3>
<p>Specifying screens and buttons before the workflow is understood locks in assumptions. Describe the task and the outcome first, then let design explore options.</p>
<h3>Skipping the people who do the work</h3>
<p>Requirements gathered only from managers describe how work is supposed to happen. The people who do it daily know the workarounds, exceptions and spreadsheets that hold the process together. Observe or interview them, and include a few in review.</p>
<h3>Treating the document as final at sign-off</h3>
<p>Requirements change as people see working software. That is normal. What matters is that changes are recorded, their impact on scope, cost and time is visible, and someone with authority approves them. A lightweight change log protects both sides and keeps conversations about scope grounded in facts.</p>
<h3>Ignoring non-functional needs until late</h3>
<p>Retrofitting security, accessibility or audit trails is far more expensive than designing for them. If you handle personal or regulated data, say so in the document, and name the relevant obligations. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> is a useful prompt list for this section.</p>
<h3>Writing for completeness instead of clarity</h3>
<p>A requirement nobody reads protects no one. Prefer a shorter, precise document that the team has actually discussed over a long one that was only signed. Walk through it together in a review session and rewrite anything people interpret differently.</p>

<h2>Reviewing and maintaining the document</h2>
<p>Run a review with at least one developer, one designer or UX lead, one tester and one business owner. Ask each person to read for a different purpose: can I estimate this, can I design this, can I test this, does this match the goal. The questions they raise are the real value of the exercise. Resolve what you can, and log the rest as open questions with owners.</p>
<p>After kickoff, keep the document in a single shared place with version history, not scattered across email attachments. Link each requirement to the tickets that implement it so you can see what is done and what changed. When scope shifts, update the document first and the backlog second, so the two never disagree.</p>
<p>If you are comparing delivery partners, a clear document also improves the quality of the quotes you receive; vendors can price against evidence rather than guesses. See <a href="/blog/how-much-does-custom-software-cost">how much custom software costs</a> for how estimates are built from this kind of input.</p>

<h2>A starter checklist</h2>
<ul>
<li>The problem, current process and desired outcome fit on one page.</li>
<li>Goals are observable, and each requirement can be traced to at least one goal.</li>
<li>Every user role is named, with tasks and permission boundaries.</li>
<li>In-scope and out-of-scope lists are both written down.</li>
<li>Each functional requirement has an identifier and acceptance criteria.</li>
<li>Edge cases and error behaviour are listed for key features.</li>
<li>Non-functional needs cover security, performance, availability, accessibility and data retention.</li>
<li>Integrations list the owner, direction of data and available documentation for each system.</li>
<li>Assumptions, constraints, dependencies and open questions are visible, each with an owner.</li>
<li>Priorities are assigned, and the must-have list is short enough to be credible.</li>
</ul>
<p>If you would like a second pair of eyes on a draft, or help turning rough notes into something a team can estimate, the engineers and analysts at Torq Studio do this regularly as part of our <a href="/services/custom-software-development">custom software development</a> work. <a href="/contact">Get in touch</a> and share what you have, even if it is only a few pages of notes.</p>
`,
  faqs: [
    {
      question: "How long should a software requirements document be?",
      answer:
        "As long as it needs to be for the team to estimate, design and test without guessing, and no longer. For a small internal tool that may be a few pages. For a multi-role platform it may be considerably more, split across linked sections. Length is not a quality signal; clarity and testability are.",
    },
    {
      question: "What is the difference between functional and non-functional requirements?",
      answer:
        "Functional requirements describe what the system does, such as creating an order or sending an approval request. Non-functional requirements describe how well it must do it, covering security, performance, availability, accessibility, compliance and similar qualities. Both shape cost, but non-functional needs are often forgotten until they are expensive to add.",
    },
    {
      question: "Who should write the requirements: the client or the development team?",
      answer:
        "Ideally both. The client owns the business knowledge and priorities; the delivery team contributes questions, technical constraints and a view of what is testable. A business analyst or product owner often facilitates. Documents written by only one side tend to be either too vague to build from or too technical to validate.",
    },
    {
      question: "Do agile teams still need a requirements document?",
      answer:
        "Yes, though it is usually lighter and more iterative. Agile teams still need agreed goals, scope boundaries, user roles, non-functional needs and a prioritised backlog. They detail individual stories just in time, but the overall document gives stakeholders a shared reference and helps with budgeting.",
    },
    {
      question: "What should I do when requirements change during development?",
      answer:
        "Record the change, assess its effect on scope, cost and schedule, and get approval from the person accountable for the product. Update the document before the backlog. Changes are healthy when they come from real feedback; trouble starts when they happen invisibly and no one revisits priorities or budget.",
    },
  ],
  ctaHeading: "Turn rough notes into a plan your team can build",
  ctaBody:
    "Share what you have, whether that is a brief, a spreadsheet or a few pages of notes. We will help you shape it into clear requirements, a prioritised scope and a realistic estimate.",
} satisfies BlogEntry;
