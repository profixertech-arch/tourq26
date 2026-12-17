import type { BlogEntry } from "../types";

export default {
  slug: "technical-due-diligence-codebase",
  title: "How to Run a Technical Due Diligence Before Buying or Inheriting a Codebase",
  seoTitle: "Technical Due Diligence for a Codebase: A Guide",
  description:
    "A practical guide to technical due diligence on a codebase: what to review, which red flags matter, how to score risk and what to do with the findings.",
  excerpt:
    "Before you acquire, invest in or inherit a software product, you need to know what you are really getting. This guide covers the areas to examine, the questions to ask and how to turn findings into decisions.",
  date: "2026-12-05",
  focusKeyword: "technical due diligence",
  tags: ["Due Diligence", "Code Review", "Architecture", "Risk", "Software Strategy"],
  takeaways: [
    "Technical due diligence answers three questions: does the software do what is claimed, how risky is it to keep running and changing, and what will it cost to bring it to the standard you need.",
    "Review code quality, architecture, security, infrastructure, data, dependencies, licences, documentation and the people and process behind the product, not code alone.",
    "Score findings by impact and likelihood, separate deal-breakers from fixable debt, and attach a rough remediation effort to each so the results can influence price and terms.",
    "Plan access and confidentiality early, ask for evidence rather than assurances, and treat missing documentation or one irreplaceable engineer as findings in their own right.",
  ],
  body: `
<p>Technical due diligence is a structured investigation of a software product before you commit to it. You might be acquiring a company, investing in one, taking over a system from a previous agency, or inheriting an application when a key engineer leaves. In each case you are about to take on obligations, and the code, infrastructure and team behind a product are among the least visible assets on any balance sheet. A short, disciplined review can reveal whether you are buying a solid asset or a liability with a good demo.</p>
<p>This guide describes how to run one: what to prepare, which areas to examine, how to judge what you find and how to turn the results into decisions about price, terms and the first months of ownership. It is written for founders, investors, operators and technical leads who are not necessarily engineers, though a qualified technical reviewer should do the hands-on work. We offer this as a service ourselves; see <a href="/services/technical-due-diligence">technical due diligence</a> for how we run engagements.</p>

<h2>What technical due diligence is, and what it is not</h2>
<p>A technical review is not a code beauty contest. Every real codebase has awkward parts, and finding them is not the goal. The goal is to answer decision-relevant questions.</p>
<ol>
<li><strong>Does it do what is claimed?</strong> Features, performance, user numbers and integrations described in a pitch or sales document should be traceable to working software.</li>
<li><strong>How risky is it to own?</strong> Security weaknesses, fragile infrastructure, licence problems, dependence on one person and unmaintained components all create risk after the deal closes.</li>
<li><strong>What will it cost to get where you need to be?</strong> Every system has remediation work. The question is whether it is a manageable list or a rebuild.</li>
</ol>
<p>It is also not an audit of compliance, though it often touches on it, nor a guarantee that no problems exist. It is a time-boxed assessment based on the evidence available, and its conclusions should be stated with that in mind.</p>

<h2>Before you start: scope, access and ground rules</h2>
<p>Good reviews are won or lost in preparation.</p>

<h3>Define the decision it supports</h3>
<p>Be clear about why you are reviewing. A buyer deciding whether to proceed needs a different report from a new owner planning the first six months. An investor may care mostly about scalability and team strength; an acquirer integrating the product into another may care most about architecture and data. Write down the two or three questions the review must answer.</p>

<h3>Agree access and confidentiality</h3>
<p>You will need read access to the source code repositories, the commit history, the issue tracker, cloud and hosting consoles, monitoring and deployment pipelines, and ideally a walkthrough with a senior engineer. Seller and buyer should sign a confidentiality agreement before access is granted. Sellers often prefer a supervised session or a read-only environment, which is acceptable as long as the reviewer can run analysis tools and browse the history. Never request production credentials with write permissions.</p>

<h3>Set a timebox and a deliverable</h3>
<p>A focused review commonly takes days to a few weeks, depending on size. Agree on the output in advance: typically a written report with an executive summary, findings with severity ratings, a remediation estimate and a recommendation. A short call to present the results beats a long document that nobody finishes.</p>

<h3>Ask for the documents that exist</h3>
<p>Request architecture diagrams, runbooks, onboarding notes, a list of third-party services and licences, the infrastructure account list, incident history, test reports and the roadmap. The absence of these is informative. Their quality is more informative still.</p>

<h2>The areas to examine</h2>
<p>Look across the whole system. Problems often hide in the seams between areas.</p>

<h3>Code quality and maintainability</h3>
<p>Read a representative cross-section rather than the whole codebase. Assess whether the structure is understandable, whether naming and conventions are consistent, whether business logic is separated from presentation and data access, and how much duplicated or dead code exists. Static analysis tools give a baseline, but a human reading the critical paths tells you far more. Consider how long a new engineer would take to make a safe change. Our guide to <a href="/blog/technical-debt-measure-and-pay-down">measuring and paying down technical debt</a> describes the signals worth tracking.</p>

<h3>Architecture and scalability</h3>
<p>Understand how the pieces fit: the main components, the data flow, the points of failure and the way the system would grow. Look for decisions that were sensible at small scale but will bind later, such as a single database serving every purpose, synchronous calls between services that should be independent, or business logic scattered across the stack. Do not assume that more complicated is better. A well-structured monolith is a healthier asset than a tangled set of services; see <a href="/blog/microservices-vs-monolith-for-growing-products">microservices versus monolith</a> for how to judge that.</p>

<h3>Security</h3>
<p>Check authentication and authorisation, how secrets are stored, how user input is validated, how dependencies are patched, whether data is encrypted in transit and at rest, and what logging and alerting exist. Look at how access is managed for people: who has production access, and is there a record of it? A review is not a penetration test, but it can recommend one. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> lists the controls a growing product should have in place, and our <a href="/services/cybersecurity-consulting">cybersecurity consulting</a> team can carry out deeper testing where the risk warrants it.</p>

<h3>Infrastructure and operations</h3>
<p>Assess hosting, environments, deployment process, backups, disaster recovery, monitoring and cost. Ask when a backup was last restored successfully, not whether backups exist. Check whether infrastructure is defined as code or assembled by hand, and whether the production environment can be recreated from scratch. Manual, undocumented deployments carried out by one person are a continuity risk regardless of code quality. For a closer look at modern delivery practices, see our <a href="/services/devops">DevOps</a> work.</p>

<h3>Data</h3>
<p>Examine the data model, data quality, migration history and how personal or regulated information is handled. Ask where data lives, who can access it, how long it is retained and how it can be deleted on request. A messy schema can be tolerable; unclear data ownership or personal data stored without a lawful basis is a serious finding. If you will need to move data into a new system, read our <a href="/blog/data-migration-checklist">data migration checklist</a> early.</p>

<h3>Testing and quality assurance</h3>
<p>Look at automated test coverage, but more importantly at whether the tests protect critical behaviour. A large suite of brittle tests that are routinely skipped tells a different story from a small, reliable suite that gates every release. Check how releases are validated, how defects are tracked and how often production incidents occur. Read our notes on <a href="/blog/software-testing-strategy">software testing strategy</a> for what a healthy approach looks like.</p>

<h3>Dependencies and licences</h3>
<p>Software depends on libraries, frameworks and services. List them, check their versions and note any that are unmaintained or approaching end of support. Review open source licences: some impose obligations on distribution that may conflict with your plans. Confirm that the seller actually owns the code, that contractors assigned their rights in writing, and that any commissioned work has a clear chain of title. Have a lawyer confirm legal conclusions; a technical reviewer can surface the facts.</p>

<h3>Third-party services and vendor lock-in</h3>
<p>Identify every external service the product relies on, such as payments, email, maps, authentication, analytics and artificial intelligence providers. Check the contracts and costs, and consider how hard each would be to replace. A critical dependency on a single vendor with no fallback is a risk that should be priced.</p>

<h3>Team, knowledge and process</h3>
<p>Software is also the people who understand it. Talk to the engineers. How many can deploy to production? Who knows the billing logic? What happens if the most senior person leaves? Review the commit history for contribution patterns, the pace of change and the presence of code review. Look at how work is planned and how decisions are recorded. A product that works only because one person holds the context in their head has a concentration risk that no scan can reveal.</p>

<h3>Product and delivery evidence</h3>
<p>Compare claims against reality. If the pitch states a number of active users, integrations or features, ask for logs, dashboards or demonstrations that corroborate it. Check the roadmap against the current architecture: a planned feature that the system structurally cannot support should alter your assessment.</p>

<h2>Red flags worth taking seriously</h2>
<table>
<thead>
<tr><th>Finding</th><th>Why it matters</th><th>Typical response</th></tr>
</thead>
<tbody>
<tr><td>No version control history, or code kept only on one machine</td><td>Continuity and ownership risk</td><td>Treat as a precondition to close</td></tr>
<tr><td>Secrets or credentials committed in the repository</td><td>Active security exposure</td><td>Rotate immediately; assess how long they were exposed</td></tr>
<tr><td>Unclear ownership of code or missing contractor assignments</td><td>Legal risk to the asset itself</td><td>Resolve before completion; involve counsel</td></tr>
<tr><td>Critical dependencies on unsupported versions</td><td>Security and upgrade cost</td><td>Cost the upgrade; adjust price</td></tr>
<tr><td>Single person can deploy or hold all knowledge</td><td>Key-person risk</td><td>Require handover and documentation as terms</td></tr>
<tr><td>No tested backups or recovery process</td><td>Data loss risk</td><td>Fix and test before relying on the system</td></tr>
<tr><td>Features described in the pitch that do not exist or do not work</td><td>Credibility of the seller</td><td>Re-examine all claims; renegotiate</td></tr>
<tr><td>Personal data handled without clear basis or controls</td><td>Regulatory exposure</td><td>Specialist advice; remediation plan</td></tr>
</tbody>
</table>
<p>One red flag is usually manageable. A cluster, particularly of ownership, security and knowledge issues, suggests a deeper problem with how the product has been run.</p>

<h2>Turning findings into a verdict</h2>
<h3>Classify by severity and likelihood</h3>
<p>For each finding, record what the issue is, the evidence, the potential impact and how likely that impact is. Use a simple scale, such as critical, high, medium and low, with clear definitions. Critical means it should block or reshape the deal; high means it needs a funded fix within a short time of ownership; medium and low are items for a normal backlog.</p>

<h3>Attach a remediation estimate</h3>
<p>Each material finding should carry a rough range of effort to fix, with assumptions. This is what lets you compare findings to the price. A product that needs a modest, well-understood clean-up is a different proposition from one needing a rewrite. If the honest answer is that the system cannot be saved economically, say so; sometimes the right outcome is to treat the purchase as buying customers and a brand, not code. When that is the case, our guide to <a href="/blog/legacy-system-modernization-strategy">legacy system modernization</a> sets out the options between patching and replacing, and our <a href="/services/legacy-modernization">legacy modernization</a> service can scope the work.</p>

<h3>Distinguish debt from defects</h3>
<p>Some findings reflect deliberate trade-offs made to ship quickly, which is normal and affordable if recorded. Others reflect carelessness or concealment. The difference matters to your trust in the seller and in how you plan. Technical debt that the team knows about, tracks and has a plan for is much less worrying than debt nobody has admitted.</p>

<h3>Give a clear recommendation</h3>
<p>The report should state a position: proceed, proceed with conditions, renegotiate, or walk away. Conditions might include specific fixes before completion, escrow arrangements, warranties from the seller about ownership and security, a transition period with named engineers, or a price adjustment that reflects remediation. Write the reasoning down so that non-technical decision-makers can follow it.</p>

<h2>How to run the process well</h2>
<ul>
<li><strong>Use an independent reviewer.</strong> Someone with no stake in the outcome, ideally with experience in similar products and stack, is more likely to tell you what you need to hear.</li>
<li><strong>Ask for evidence.</strong> Demonstrations, logs, dashboards and the repository itself beat assurances.</li>
<li><strong>Interview, do not interrogate.</strong> Engineers asked in a respectful way will often tell you where the weak points are. Ask what they would fix first with a free week.</li>
<li><strong>Check the unglamorous parts.</strong> Backups, access control, onboarding docs and release process predict the future more than a clever algorithm does.</li>
<li><strong>State limitations.</strong> Make clear what was not reviewed and what assumptions the conclusions rest on.</li>
<li><strong>Plan the first ninety days.</strong> The best output of a review is a prioritised plan for what you will do after the deal: secure access, rotate credentials, document the system, stabilise operations, then improve.</li>
</ul>

<h2>If you are inheriting rather than buying</h2>
<p>When a previous agency, employee or partner hands you a system, there is no price to negotiate, but the same checks apply, and the first priority is control. Confirm that you own and can access every repository, cloud account, domain, certificate, third-party service and credential, and move them into your own organisation. Ask for a recorded walkthrough of how the system is built, deployed and operated. Identify the riskiest areas, such as payments, authentication and data stores, and put monitoring around them. Only then plan improvements. Our <a href="/blog/onboard-outsourced-development-team">guide to onboarding an outsourced team</a> covers the access and process steps that help here.</p>

<h2>Next steps</h2>
<p>A technical review is most valuable when it happens before the point of no return. If you are weighing an acquisition, an investment or a handover and want an independent assessment, <a href="/contact">contact Torq Studio</a>. We will agree the questions that matter, review the code and the operation behind it, and give you a plain-language report with a recommendation and a costed list of fixes.</p>
`,
  faqs: [
    {
      question: "How long does technical due diligence take?",
      answer:
        "It depends on the size and complexity of the product and on how quickly access and people are available. A focused review of a modest system can take days; a larger platform with several services may take a few weeks. Agree the timebox, the questions and the report format before you begin.",
    },
    {
      question: "Do I need access to the full source code?",
      answer:
        "For a meaningful review, yes, or at least read access in a supervised session including the commit history. Without it you are relying on the seller's description. Agree confidentiality terms first, request read-only access, and avoid taking production credentials with write permissions.",
    },
    {
      question: "What are the biggest red flags in a codebase review?",
      answer:
        "Unclear ownership of the code, credentials stored in the repository, no tested backups, critical dependencies on unsupported versions, one person who holds all the knowledge, and claims in the pitch that the software cannot demonstrate. A cluster of these suggests deeper problems in how the product has been run.",
    },
    {
      question: "Can a non-technical buyer run technical due diligence?",
      answer:
        "A non-technical buyer should commission it, not perform it. Hire an independent engineer or specialist firm with relevant experience, brief them on the decision you face, and ask for a report written for decision-makers, with severity ratings, remediation estimates and a clear recommendation.",
    },
    {
      question: "What happens if the review finds serious problems?",
      answer:
        "You have options: renegotiate the price to reflect remediation, require fixes or warranties before completion, plan a staged remediation after the deal, or walk away. Having a costed list of findings lets you decide which. Sometimes the value is in customers and contracts rather than the code, and you plan a rebuild.",
    },
    {
      question: "Is a security penetration test part of technical due diligence?",
      answer:
        "Not usually. A review inspects security controls and practices, and can recommend a penetration test where risk is high. A full test takes more time and needs separate authorisation from the system owner. Treat it as a follow-up for products handling sensitive data or payments.",
    },
  ],
  ctaHeading: "Know what you are buying before you commit",
  ctaBody:
    "Tell us about the product you are acquiring, investing in or inheriting. We will review the code, infrastructure and team, and give you a clear verdict with a costed list of what needs fixing.",
} satisfies BlogEntry;
