import type { EntityPageEntry } from "../types";

export default {
  slug: "technical-due-diligence",
  name: "Technical Due Diligence",
  title: "Technical Due Diligence: An Independent Review of Software, Team and Risk",
  h1: "Technical due diligence that tells you what you are really buying or backing",
  metaTitle: "Technical Due Diligence Services | Torq Studio",
  metaDescription:
    "Technical due diligence for investors, acquirers and boards: code, architecture, security, scalability, team and process review with a prioritised risk report.",
  focusKeyword: "technical due diligence services",
  secondaryKeywords: [
    "software due diligence",
    "code audit",
    "architecture review",
    "technology risk assessment",
    "M&A technical assessment",
    "investor technical review",
  ],
  targetAudience:
    "Investors, acquirers, boards and founders who need an independent view of a software product, codebase and engineering organisation before a deal, a funding round or a major commitment",
  eyebrow: "SERVICE · TECHNICAL DUE DILIGENCE",
  subheading:
    "We examine the code, architecture, security, infrastructure, team and delivery process behind a software business and report what is solid, what is risky and what it will cost to fix. You get a clear picture, in plain language, before you commit.",
  takeaways: [
    "Technical due diligence answers one question: can this technology support the plan, and what could go wrong? It is about risk and cost to fix, not about judging style.",
    "A good review looks beyond the code at architecture, security, infrastructure, data, licences, people and process, because deals fail on all of these.",
    "Findings must be prioritised and translated into business terms: severity, likelihood, remediation effort and effect on valuation or plan.",
    "Scope and timing should match the decision. A fast, focused review before a term sheet differs from a deep review before closing.",
  ],
  sections: [
    {
      heading: "What technical due diligence is, and who needs it",
      bodyHtml: `
<p>Technical due diligence is an independent assessment of a company's software, technology operations and engineering capability. It is carried out to support a decision: investing, acquiring, partnering, taking over a product or committing to a platform.</p>
<p>Financial and legal diligence tell you about the numbers and the contracts. Technical diligence tells you whether the product behind them is built on something sound, and what it will take to keep it standing.</p>

<h3>Who commissions it</h3>
<ul>
  <li><strong>Investors</strong> backing a software or technology-enabled business.</li>
  <li><strong>Acquirers</strong> buying a company, a product line or a platform.</li>
  <li><strong>Boards and executives</strong> who want an independent view of their own technology.</li>
  <li><strong>Founders</strong> preparing for a raise or a sale and wanting to find problems before a buyer does.</li>
  <li><strong>Enterprises</strong> choosing a critical vendor or inheriting a system from a partner.</li>
</ul>

<h3>What it is not</h3>
<p>It is not a code-style critique, a penetration test or a guarantee. It is a structured, evidence-based judgement of risk and cost, within the access and time available. Our article on <a href="/blog/technical-due-diligence-codebase">technical due diligence of a codebase</a> goes deeper into the code review itself.</p>

<h3>Independence matters</h3>
<p>We have no stake in the outcome of the deal. Our report serves the party that commissioned it, and we state plainly where our access was limited or evidence was thin.</p>
`,
    },
    {
      heading: "What we review",
      bodyHtml: `
<p>A thorough review covers eight areas. We adjust depth to the decision and the time available.</p>

<h3>Architecture and design</h3>
<p>Overall structure, separation of concerns, coupling, data flows and fit to the business model. We look for designs that will scale with the plan and for choices that will be expensive to change.</p>

<h3>Code quality and maintainability</h3>
<p>Readability, structure, duplication, test coverage, dependency age and the proportion of the code that anyone can safely change. We read representative parts of the code, run analysis tools and trace a few real features end to end.</p>

<h3>Security and privacy</h3>
<p>Authentication, authorisation, secret handling, dependency vulnerabilities, data protection, logging and incident readiness. We check practices against recognised guidance, as described in our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>, and note obligations such as data protection rules that apply to the business.</p>

<h3>Infrastructure and operations</h3>
<p>Hosting, deployment, environments, monitoring, backups, recovery and cloud cost. We look at how releases happen and how the team finds out about problems. See our <a href="/services/devops">DevOps</a> and <a href="/services/cloud-consulting">cloud consulting</a> work for the improvements these findings often lead to.</p>

<h3>Data and intellectual property</h3>
<p>Data model quality, ownership of data, open-source licences and their obligations, third-party components, and whether the company clearly owns the code it claims to own.</p>

<h3>Team and process</h3>
<p>Skills, seniority, key-person dependencies, hiring, delivery practices, planning and how decisions are made. A strong codebase run by a team about to leave is a risk of its own.</p>

<h3>Product and roadmap feasibility</h3>
<p>Whether the technology can deliver the roadmap that the valuation or plan assumes, and what it would cost.</p>

<h3>Vendor and third-party dependencies</h3>
<p>Reliance on platforms, APIs and services, contract terms that affect continuity and the cost of switching.</p>
`,
    },
    {
      heading: "How a review works in practice",
      bodyHtml: `
<p>We combine document review, access to systems and conversations with the people who built and run them. The mix depends on what the target will allow.</p>

<h3>Evidence we ask for</h3>
<ul>
  <li>Read access to source repositories and commit history</li>
  <li>Architecture diagrams, runbooks and any technical documentation</li>
  <li>Access to the cloud environment in a read-only form, or screenshots and exports</li>
  <li>Monitoring, incident and support records</li>
  <li>Dependency and licence lists</li>
  <li>Team structure, roles and recent hiring and attrition</li>
  <li>Product roadmap and recent delivery history</li>
</ul>

<h3>Interviews</h3>
<p>We talk to the CTO, lead engineers, security and operations owners and sometimes product leads. Questions are open and practical: how does a release work, what was the last major incident, what would you fix first with more time. Candid answers are often as informative as the code.</p>

<h3>Analysis and verification</h3>
<ol>
  <li>Run static analysis and dependency scans to find objective issues.</li>
  <li>Trace key features through the system to verify the architecture matches the description.</li>
  <li>Review commit history for activity patterns and knowledge concentration.</li>
  <li>Check the deployment path and attempt to understand recovery from failure.</li>
  <li>Cross-check claims in the pitch or information memorandum against what we see.</li>
</ol>

<h3>Working with confidentiality</h3>
<p>We work under confidentiality agreements and, where needed, in a controlled environment such as a data room or supervised session. We keep to the access boundaries the target sets, and we say where those limited our conclusions.</p>
`,
    },
    {
      heading: "The report: findings you can act on",
      bodyHtml: `
<p>A diligence report is only useful if non-technical decision-makers can read it. We write for the people signing the cheque, with technical detail in appendices.</p>

<h3>What the report contains</h3>
<ul>
  <li><strong>An executive summary</strong> with an overall view, the main risks and the decision implications.</li>
  <li><strong>Findings by area</strong>, each with evidence, severity and likelihood.</li>
  <li><strong>Remediation effort</strong>, expressed as ranges and assumptions, so you can weigh it against price or plan.</li>
  <li><strong>Deal-relevant items</strong>, such as issues to resolve before closing, warranties to seek or conditions to attach.</li>
  <li><strong>Positive findings</strong>, because a fair report also records what is done well.</li>
  <li><strong>Limitations</strong>, listing what we could not see.</li>
</ul>

<h3>How we rate findings</h3>
<table>
  <thead><tr><th>Rating</th><th>Meaning</th><th>Typical response</th></tr></thead>
  <tbody>
    <tr><td>Critical</td><td>Threatens the business case, security or continuity</td><td>Resolve before commitment or reprice</td></tr>
    <tr><td>High</td><td>Significant cost or risk if left unaddressed</td><td>Plan and fund remediation early</td></tr>
    <tr><td>Medium</td><td>Real but manageable weakness</td><td>Include in the roadmap</td></tr>
    <tr><td>Low</td><td>Minor or cosmetic</td><td>Address opportunistically</td></tr>
  </tbody>
</table>

<h3>A walkthrough, not just a document</h3>
<p>We present the findings and answer questions with your deal team and, where appropriate, with the target's leadership. Discussion often clarifies issues that looked worse or better on paper.</p>
`,
    },
    {
      heading: "What comes after the review",
      bodyHtml: `
<p>The report supports a decision, and often a plan to follow it. Depending on the outcome, several next steps are common.</p>

<h3>If you proceed</h3>
<p>A hundred-day or similar technology plan, prioritising the findings that matter most. This may include security fixes, delivery automation, and stabilisation of fragile components. Larger structural issues may lead to a <a href="/services/legacy-modernization">legacy modernization</a> roadmap.</p>

<h3>If you renegotiate</h3>
<p>Findings translate into price adjustments, escrow arrangements, warranties or conditions. We help you express remediation cost in a form your advisers can use.</p>

<h3>If you walk away</h3>
<p>A clear, evidence-based reason to decline is a good outcome. It is far cheaper than discovering the same problem after closing.</p>

<h3>If you are the one being reviewed</h3>
<p>Founders who commission a review of their own product get time to fix problems before a buyer sees them and can present a credible remediation plan. We can also support the process by helping organise documentation and by running a mock review. Our work on <a href="/services/product-discovery">product discovery and technical strategy</a> can feed the roadmap that investors want to see.</p>

<h3>Continuing support</h3>
<p>If you take over a product, we can step in with engineers through our <a href="/services/dedicated-development-team">dedicated development team</a> model, or with <a href="/services/staff-augmentation">staff augmentation</a> to cover gaps left by departing developers.</p>
`,
    },
    {
      heading: "Process, timeline and engagement models",
      bodyHtml: `
<p>Deals move quickly, so we design the review around the timetable. Duration depends on codebase size, number of systems, availability of access and the depth you need, and we agree it at the start.</p>

<h3>Typical phases</h3>
<table>
  <thead><tr><th>Phase</th><th>Focus</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Scoping</td><td>Decision, questions, access, timetable</td><td>Agreed scope and information request</td></tr>
    <tr><td>Document and access review</td><td>Repositories, environments, documentation</td><td>Initial picture and questions</td></tr>
    <tr><td>Interviews</td><td>Technical leaders, operations, product</td><td>Context and candid views</td></tr>
    <tr><td>Analysis</td><td>Code, security, infrastructure, process</td><td>Evidence-backed findings</td></tr>
    <tr><td>Report</td><td>Ratings, remediation ranges, deal implications</td><td>Decision-ready document</td></tr>
    <tr><td>Readout</td><td>Presentation and questions</td><td>Aligned understanding</td></tr>
  </tbody>
</table>

<h3>Engagement options</h3>
<ul>
  <li><strong>Rapid review</strong> for early-stage decisions, focused on the largest risks.</li>
  <li><strong>Full technical due diligence</strong> for acquisitions and larger investments.</li>
  <li><strong>Targeted deep dive</strong> on a single concern, such as security or scalability.</li>
  <li><strong>Vendor assessment</strong> for enterprises relying on a critical supplier.</li>
  <li><strong>Pre-sale readiness review</strong> for founders preparing for scrutiny.</li>
</ul>
`,
    },
    {
      heading: "Cost drivers, risks and how to start",
      bodyHtml: `
<p>We scope each review individually. The following factors determine effort.</p>

<h3>What drives cost</h3>
<ul>
  <li><strong>Size and number of systems.</strong> More repositories, services and environments mean more to examine.</li>
  <li><strong>Depth required.</strong> A screening review differs from a pre-closing deep dive.</li>
  <li><strong>Access.</strong> Open access speeds the work. Restricted access leads to more interviews and more caveats.</li>
  <li><strong>Technology diversity.</strong> Several languages and platforms require broader expertise.</li>
  <li><strong>Regulatory context.</strong> Healthcare or financial products add compliance questions.</li>
  <li><strong>Timeline.</strong> Compressed schedules require more people working in parallel.</li>
</ul>

<h3>Pitfalls in due diligence</h3>
<ol>
  <li><strong>Leaving it too late.</strong> Findings arrive after the price is fixed and leverage is gone.</li>
  <li><strong>Treating it as a code beauty contest.</strong> Messy code that works and is well understood may be acceptable. Clean code that nobody can run may not be.</li>
  <li><strong>Ignoring people.</strong> Dependence on one engineer is a risk as real as any vulnerability.</li>
  <li><strong>Accepting claims at face value.</strong> Marketing statements about AI, scale or security need verification.</li>
  <li><strong>Reading a report as a verdict.</strong> It describes risk, within limits, and supports your judgement.</li>
</ol>

<h3>How to start</h3>
<p>Tell us the decision, the timetable and what you know about the target. We will propose scope, access requirements and timing. Contact us through the <a href="/contact">contact page</a>, and we will respond under confidentiality terms as needed.</p>
`,
    },
  ],
  featuresHeading: "What our technical due diligence covers",
  features: [
    {
      title: "Architecture and code review",
      description:
        "Assessment of structure, maintainability, test coverage and dependency health, with real features traced end to end.",
    },
    {
      title: "Security and privacy assessment",
      description:
        "Review of authentication, access control, secrets, vulnerabilities and data protection practices against recognised guidance.",
    },
    {
      title: "Infrastructure and operations review",
      description:
        "Examination of hosting, deployment, monitoring, backups, recovery and cloud cost, and how problems are detected and handled.",
    },
    {
      title: "IP, licence and dependency check",
      description:
        "Verification of code ownership, open-source licence obligations, third-party components and critical vendor dependence.",
    },
    {
      title: "Team and process evaluation",
      description:
        "Assessment of skills, key-person risk, delivery practices and the capacity of the team to deliver the roadmap.",
    },
    {
      title: "Prioritised risk report",
      description:
        "Findings rated by severity and likelihood, with remediation ranges, deal implications and a clear executive summary.",
    },
  ],
  process: [
    {
      title: "Scope the decision",
      description:
        "We agree what you need to decide, the questions that matter, the access available and the timetable, under confidentiality.",
    },
    {
      title: "Review documents and systems",
      description:
        "We examine repositories, environments, documentation and dependencies, and prepare targeted questions for the team.",
    },
    {
      title: "Interview and verify",
      description:
        "We talk to technical leaders and operators, trace features through the system and check claims against evidence.",
    },
    {
      title: "Analyse and rate risk",
      description:
        "We consolidate findings, rate severity and likelihood, estimate remediation effort and note what we could not see.",
    },
    {
      title: "Report and walk through",
      description:
        "We deliver a plain-language report with a readout, and help you turn it into a decision or a remediation plan.",
    },
  ],
  faqs: [
    {
      question: "What is technical due diligence?",
      answer:
        "It is an independent review of a company's software, infrastructure, security and engineering team, carried out to support a decision such as an investment, acquisition or major partnership. It reports risks, strengths and the likely cost of fixing problems, in terms that non-technical decision-makers can use.",
    },
    {
      question: "How long does a review take?",
      answer:
        "It depends on the size of the codebase, the number of systems, the access we are given and the depth you need. A screening review can be quick, while a full review before closing takes longer. We agree a timetable at scoping and fit it around the deal schedule wherever we can.",
    },
    {
      question: "Do you need access to the source code?",
      answer:
        "Read-only access is ideal, since much of the evidence is in the code, its history and the environment. Where that is not possible, we can work from supervised sessions, documents and interviews, but our conclusions will carry more caveats and we will state them clearly in the report.",
    },
    {
      question: "Is this the same as a security audit or penetration test?",
      answer:
        "No. Due diligence reviews security practices as one part of a wider assessment, but it does not actively attack the system. A penetration test is a separate, targeted exercise. If due diligence reveals security concerns, we can recommend a dedicated test or a deeper review.",
    },
    {
      question: "Can a target company commission a review of itself?",
      answer:
        "Yes, and it is often smart. A pre-sale or pre-funding review lets founders find and fix problems, organise documentation and present a credible plan before an outside party examines the product. It tends to make later diligence smoother and reduces surprises during negotiation.",
    },
    {
      question: "Will you help fix the problems you find?",
      answer:
        "We can, though the review itself remains independent. After the report, we can help plan and carry out remediation through project work, an embedded team or staff augmentation. We keep the assessment and the delivery work separate in scope so the findings stay objective.",
    },
  ],
  ctaHeading: "Know what you are buying or backing: talk to us about technical due diligence",
} satisfies EntityPageEntry;
