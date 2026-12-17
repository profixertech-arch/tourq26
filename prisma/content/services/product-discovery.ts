import type { EntityPageEntry } from "../types";

export default {
  slug: "product-discovery",
  name: "Product Discovery & Technical Strategy",
  title: "Product Discovery and Technical Strategy: Decide What to Build Before You Build It",
  h1: "Product discovery and technical strategy that turn an idea into a buildable plan",
  metaTitle: "Product Discovery & Technical Strategy | Torq Studio",
  metaDescription:
    "Product discovery and technical strategy: workshops, user research, scoping, architecture and roadmaps that reduce risk before you commit to a build.",
  focusKeyword: "product discovery services",
  secondaryKeywords: [
    "product discovery workshop",
    "technical strategy",
    "product roadmap",
    "technical architecture planning",
    "scope definition",
    "feasibility study",
  ],
  targetAudience:
    "Founders, product owners and CTOs at startups, growing businesses and enterprises who have an idea or a problem and need clarity on scope, risk, cost and approach before committing to development",
  eyebrow: "SERVICE · PRODUCT DISCOVERY",
  subheading:
    "We run a focused discovery phase that tests the idea, defines what to build first, and sets out the architecture and plan. You finish with a decision you can defend and a scope your team or ours can deliver.",
  takeaways: [
    "Discovery is the cheapest place to find out that an idea is wrong, too big or misunderstood. A few weeks of structured work can prevent months of building the wrong thing.",
    "The output is not a document for its own sake. It is a prioritised scope, tested assumptions, a technical approach and a plan with honest uncertainty.",
    "Good discovery involves users, the business and engineering together. Decisions made by only one of them tend to fail in predictable ways.",
    "Technical strategy belongs in discovery, because architecture, integrations and data decisions shape both cost and what is feasible.",
  ],
  sections: [
    {
      heading: "What product discovery is, and why it comes first",
      bodyHtml: `
<p>Product discovery is the structured work of finding out what is worth building before building it. It tests whether a real problem exists, whether your proposed solution addresses it, whether people will use it and whether you can deliver it within the constraints you have.</p>
<p>Technical strategy runs alongside. It answers the engineering questions that shape the plan: which architecture, which integrations, what has to be custom, what can be bought, and where the risks sit.</p>

<h3>Why teams skip it, and why that costs them</h3>
<p>Discovery can feel like delay when the team is eager to start. But the most expensive mistakes in software are made early and discovered late: a missing stakeholder, an integration that does not work as assumed, a feature nobody needed, an architecture that cannot scale to the real use case. Fixing these after development begins is far costlier than learning them in discovery.</p>

<h3>Signs you would benefit</h3>
<ul>
  <li>You have an idea but cannot yet describe the first release in specific terms.</li>
  <li>Stakeholders disagree about priorities or what success looks like.</li>
  <li>You have received quotes that differ wildly because the scope is vague.</li>
  <li>The product depends on integrations, data or regulations you have not fully explored.</li>
  <li>You need an investor-ready or board-ready plan.</li>
  <li>An existing product has stalled and you need to decide what to do next.</li>
</ul>
<p>Our guide to the <a href="/blog/product-discovery-workshop">product discovery workshop</a> shows what a single session looks like in practice.</p>
`,
    },
    {
      heading: "What happens in discovery",
      bodyHtml: `
<p>Every engagement is shaped by the product, but the activities fall into five areas. We choose which to emphasise based on what is most uncertain.</p>

<h3>Understand the business and the problem</h3>
<p>We interview stakeholders, review existing systems and documents, and define success in terms the business cares about. We write the problem statement, the audience and the constraints, and we check that everyone reads them the same way.</p>

<h3>Understand the users</h3>
<p>We speak to real or representative users where possible, observe current workflows and map the journeys the product will support. The goal is to find the moments of effort, risk or confusion that the software should remove, not to collect opinions about features.</p>

<h3>Define and prioritise scope</h3>
<p>We turn needs into a backlog of capabilities, group them into releases and decide what belongs in the first one. Prioritisation weighs value, risk, effort and dependencies. Our <a href="/blog/mvp-development-guide-for-startups">MVP development guide</a> explains how to cut scope to the smallest release that tests the idea.</p>

<h3>Test the riskiest assumptions</h3>
<p>Every plan rests on assumptions: that users will adopt it, that data is available, that an integration behaves as documented, that a technique is accurate enough. We list them, rank them by risk and test the most dangerous ones cheaply, with interviews, clickable prototypes or small technical spikes.</p>

<h3>Shape the technical approach</h3>
<p>We propose architecture, technology choices, integrations and a delivery plan, with the reasoning written down so you can challenge it.</p>
`,
    },
    {
      heading: "Workshops, research and prototyping",
      bodyHtml: `
<p>Discovery uses a small set of well-understood methods. The skill is in picking the right ones and running them with the right people.</p>

<h3>Workshops</h3>
<ul>
  <li><strong>Goal and success alignment.</strong> Agreeing what the product must achieve and how you will know.</li>
  <li><strong>Journey and service mapping.</strong> Walking through how work happens today and where it breaks.</li>
  <li><strong>Story mapping.</strong> Arranging capabilities along a user journey so releases can be cut sensibly.</li>
  <li><strong>Risk and assumption sessions.</strong> Surfacing what could make the plan fail.</li>
  <li><strong>Prioritisation.</strong> Deciding together, using agreed criteria and not the loudest voice.</li>
</ul>

<h3>Research</h3>
<p>Interviews, observation of real work, review of support tickets and analytics, and analysis of competing or substitute products. We look for evidence of the problem and for how people solve it today.</p>

<h3>Prototyping</h3>
<p>Clickable prototypes let users react to something concrete before code exists. We use them to test understanding, flow and wording. When the question is technical, such as whether a model, integration or device behaves as hoped, we build a small throwaway spike and keep it clearly separate from production code. Where design depth is needed, our <a href="/services/ui-ux-design">UI/UX design</a> team continues the work.</p>

<h3>Involving the right people</h3>
<p>We ask for a decision-maker, someone who knows the users and someone who understands the existing systems. Absent any of these, discovery tends to produce a plan that is rejected or quietly ignored.</p>
`,
    },
    {
      heading: "Technical strategy: architecture, integrations and build-or-buy",
      bodyHtml: `
<p>Technical strategy is about making the decisions that are hardest to reverse, and making them with evidence.</p>

<h3>Architecture and technology</h3>
<p>We recommend an architecture that fits the product's real needs: expected users, data volumes, availability, security, regulation and the skills of the team that will maintain it. We prefer proven, widely supported technology unless there is a clear reason not to. Our guide on <a href="/blog/how-to-choose-a-tech-stack-for-a-new-product">choosing a tech stack</a> describes the criteria.</p>

<h3>Integrations and data</h3>
<p>We identify the systems your product must connect to, check their interfaces and constraints early and note any that threaten the plan. We also define the data model at a high level, who owns which data, and what must be migrated. Heavy integration scope may lead to our <a href="/services/system-integration">system integration</a> work.</p>

<h3>Build, buy or compose</h3>
<p>Not everything should be custom. We separate what differentiates you from what is commodity, and we recommend buying or adopting for the latter. The reasoning follows our <a href="/blog/build-vs-buy-software-decision-framework">build vs buy decision framework</a>.</p>

<h3>Non-functional requirements</h3>
<p>Security, performance, accessibility, observability and compliance are specified up front, because retrofitting them is expensive. For regulated products we flag the obligations to verify with your legal or compliance advisers.</p>

<h3>Risks and constraints</h3>
<p>We keep a register of technical and delivery risks with owners and mitigations, so uncertainty is visible and managed instead of hidden in estimates.</p>
`,
    },
    {
      heading: "Deliverables you can use",
      bodyHtml: `
<p>Discovery ends with material that supports decisions and can be handed to any capable team. We tailor the set to the product, and a typical package includes the following.</p>

<table>
  <thead><tr><th>Deliverable</th><th>What it contains</th><th>Who uses it</th></tr></thead>
  <tbody>
    <tr><td>Problem and goals brief</td><td>Problem, audience, success measures, constraints</td><td>Whole team, investors</td></tr>
    <tr><td>User journeys and insights</td><td>Research findings, journey maps, personas where useful</td><td>Product and design</td></tr>
    <tr><td>Prioritised scope</td><td>Capabilities grouped into releases with reasoning</td><td>Product owner, engineering</td></tr>
    <tr><td>Prototype</td><td>Clickable flows for key journeys</td><td>Users, stakeholders</td></tr>
    <tr><td>Technical architecture</td><td>Diagrams, technology choices, integrations, data model outline</td><td>Engineering, security</td></tr>
    <tr><td>Risk and assumptions register</td><td>What could go wrong, how it was tested, what remains</td><td>Leadership</td></tr>
    <tr><td>Delivery plan and estimate</td><td>Phases, team shape, ranges and confidence</td><td>Finance, leadership</td></tr>
  </tbody>
</table>

<h3>Honest estimates</h3>
<p>We give ranges with stated assumptions, not a single falsely precise figure. A range that narrows as uncertainty is resolved is more useful than a number that moves unpredictably later.</p>

<h3>Ownership and portability</h3>
<p>The deliverables are yours. You can use them to start development with us, to brief another vendor or to build in-house. We would rather earn the build work by being useful in discovery than by holding the plan hostage.</p>
`,
    },
    {
      heading: "Process, timeline and engagement models",
      bodyHtml: `
<p>Discovery is deliberately short and time-boxed. Length depends on how large and uncertain the product is, and we agree it at the start instead of letting it drift.</p>

<h3>Typical phases</h3>
<table>
  <thead><tr><th>Phase</th><th>Focus</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Kick-off</td><td>Goals, stakeholders, access, existing material</td><td>Shared understanding and plan</td></tr>
    <tr><td>Research</td><td>Interviews, observation, system review</td><td>Evidence about problems and users</td></tr>
    <tr><td>Workshops</td><td>Journeys, scope, priorities, risks</td><td>Aligned decisions</td></tr>
    <tr><td>Prototype and spikes</td><td>Test riskiest assumptions</td><td>Validated or revised direction</td></tr>
    <tr><td>Strategy and planning</td><td>Architecture, estimate, roadmap</td><td>Decision-ready package</td></tr>
    <tr><td>Readout</td><td>Presentation and Q&amp;A</td><td>Go, adjust or stop decision</td></tr>
  </tbody>
</table>

<h3>Engagement models</h3>
<ul>
  <li><strong>Stand-alone discovery</strong> with a fixed scope and duration, delivering the package above.</li>
  <li><strong>Discovery into build</strong> where findings flow straight into an <a href="/services/mvp-development">MVP development</a> or <a href="/services/custom-software-development">custom software development</a> engagement.</li>
  <li><strong>Technical strategy retainer</strong> for leaders who want an experienced second opinion on architecture and vendor choices.</li>
  <li><strong>Rescue discovery</strong> for a product that has stalled, to decide whether to continue, change direction or stop.</li>
</ul>
`,
    },
    {
      heading: "Cost drivers, risks and how to start",
      bodyHtml: `
<p>Discovery is a small fraction of a build, and its cost depends mainly on how much has to be learned.</p>

<h3>What drives cost</h3>
<ul>
  <li><strong>Product size and novelty.</strong> A new category of product needs more research than an extension of a known one.</li>
  <li><strong>Number of user groups.</strong> Each distinct audience adds interviews and journeys.</li>
  <li><strong>Stakeholder count.</strong> More voices mean more alignment work.</li>
  <li><strong>Technical uncertainty.</strong> Unproven integrations or algorithms need spikes.</li>
  <li><strong>Existing systems.</strong> Reviewing legacy code and data takes time.</li>
  <li><strong>Prototype fidelity.</strong> A rough flow is quick. A polished interactive prototype is not.</li>
</ul>

<h3>Common failure modes</h3>
<ol>
  <li><strong>Discovery theatre.</strong> Workshops that produce posters and no decisions.</li>
  <li><strong>Solution-first thinking.</strong> The team has already decided what to build and treats research as confirmation.</li>
  <li><strong>No decision-maker present.</strong> Outputs are reopened and ignored.</li>
  <li><strong>Endless discovery.</strong> No end date, no commitment to act.</li>
  <li><strong>Ignoring the technical side.</strong> A beautiful plan that cannot be built within the constraints.</li>
</ol>

<h3>How to start</h3>
<p>Tell us about the idea, the people it serves and what is uncertain. We will propose a time-boxed plan and the people we would like in the room. Reach us through the <a href="/contact">contact page</a>.</p>
`,
    },
  ],
  featuresHeading: "What our product discovery covers",
  features: [
    {
      title: "Stakeholder and goal alignment",
      description:
        "Workshops and interviews that turn competing opinions into agreed goals, success measures and constraints for the product.",
    },
    {
      title: "User research and journeys",
      description:
        "Interviews, observation and journey mapping that reveal where users struggle, so features address real problems.",
    },
    {
      title: "Scope and release planning",
      description:
        "Prioritised backlogs and story maps that define a focused first release and a sensible order for what follows.",
    },
    {
      title: "Prototypes and technical spikes",
      description:
        "Clickable prototypes and small throwaway experiments that test the riskiest user and technical assumptions cheaply.",
    },
    {
      title: "Technical architecture and strategy",
      description:
        "Reasoned recommendations on architecture, technology, integrations, data and build-or-buy, with risks and constraints made visible.",
    },
    {
      title: "Roadmap and honest estimates",
      description:
        "Phased delivery plans with ranges, assumptions and team shape, in a form any capable team can pick up and execute.",
    },
  ],
  process: [
    {
      title: "Align on goals and constraints",
      description:
        "We agree what success means, who decides, what is fixed and what is open, and gather existing material and access.",
    },
    {
      title: "Research users and systems",
      description:
        "We interview users and stakeholders, observe real work and review existing systems, data and competing solutions.",
    },
    {
      title: "Workshop scope and priorities",
      description:
        "We map journeys, define capabilities, cut a first release and rank what matters using shared criteria.",
    },
    {
      title: "Test the riskiest assumptions",
      description:
        "We build prototypes and technical spikes aimed at the assumptions that would break the plan if wrong.",
    },
    {
      title: "Deliver the plan and readout",
      description:
        "We present architecture, scope, risks and estimates, and help you decide whether to proceed, adjust or stop.",
    },
  ],
  faqs: [
    {
      question: "How long does product discovery take?",
      answer:
        "It is time-boxed and depends on how large and uncertain the product is. A narrow, well-understood product needs less time than a new platform with several user groups and integrations. We agree duration and deliverables at the start, so discovery ends with a decision and does not drift into open-ended analysis.",
    },
    {
      question: "Do we have to build with you after discovery?",
      answer:
        "No. The deliverables are yours and written to be picked up by any capable team, in-house or external. Many clients continue with us because the plan already reflects how we work, but we do not make the discovery output dependent on that choice.",
    },
    {
      question: "What if discovery shows the idea should not be built?",
      answer:
        "That is a valid and valuable result. Learning that a problem is too small, a market is too crowded or the technology is not yet reliable costs far less in discovery than after a build. We will say so plainly and, where possible, suggest a smaller or different direction worth testing.",
    },
    {
      question: "Is discovery the same as a design sprint?",
      answer:
        "A design sprint is one structured method for testing an idea quickly with a prototype. Discovery is broader. It can include a sprint, but also stakeholder alignment, user research, technical feasibility, architecture, scoping and planning. We select methods based on what you most need to learn.",
    },
    {
      question: "Who needs to be involved from our side?",
      answer:
        "Ideally a decision-maker, someone who understands the users and someone who knows your existing systems. They do not need to be full time, but they should be available for workshops and quick questions. Missing any of the three tends to produce a plan that is later challenged or set aside.",
    },
    {
      question: "Can you help with an existing product that has stalled?",
      answer:
        "Yes. A focused discovery on an existing product reviews usage, code, architecture and team constraints, then recommends whether to continue, restructure or stop. It often leads into a modernisation plan, and our work on legacy systems and technical due diligence uses the same methods.",
    },
  ],
  ctaHeading: "Know what to build before you build it: talk to us about discovery",
} satisfies EntityPageEntry;
