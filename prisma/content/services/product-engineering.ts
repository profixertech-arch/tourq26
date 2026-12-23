import type { EntityPageEntry } from "../types";

export default {
  slug: "product-engineering",
  name: "Product Engineering",
  title: "Product Engineering Services for Software Companies and Digital Products",
  h1: "Product engineering services for software that has to keep winning users",
  metaTitle: "Product Engineering Services | Torq Studio",
  metaDescription:
    "Product engineering services for software products: discovery, architecture, delivery in small releases, instrumentation and iteration driven by how people use it.",
  focusKeyword: "product engineering services",
  secondaryKeywords: [
    "software product development",
    "product engineering team",
    "product-led delivery",
    "feature flags and experimentation",
    "product analytics instrumentation",
    "scaling a software product",
  ],
  targetAudience:
    "Founders, product leaders and software companies who sell or depend on a digital product and need an engineering partner responsible for outcomes over many releases",
  eyebrow: "SERVICE · PRODUCT ENGINEERING",
  subheading:
    "We work as the engineering side of your product: helping choose what to build, shipping it in small pieces, measuring what happens and keeping the codebase able to change.",
  takeaways: [
    "Product engineering is judged by what users do after a release, not by whether a specification was completed.",
    "It suits products with an ongoing life and market uncertainty. A fixed internal system with known requirements is usually a different kind of project.",
    "Instrumentation, feature flags and frequent releases are what make learning possible.",
    "Architecture should be chosen for how fast you need to change the product today, with a believable path for growth.",
  ],
  sections: [
    {
      heading: "What product engineering means, and when you need it",
      bodyHtml: `
<p>A project has a finish line. A product has customers, competitors and a next release. Product engineering is the discipline of building for the second: engineers who care whether a feature is used, who push back when a cheaper route would answer the same question and who keep tomorrow's changes affordable.</p>

<h3>How it differs from custom software development</h3>
<table>
  <thead><tr><th>Question</th><th>Custom software for your business</th><th>Product engineering</th></tr></thead>
  <tbody>
    <tr><td>Who uses it</td><td>Your staff and partners</td><td>Customers in a market</td></tr>
    <tr><td>Requirements</td><td>Largely knowable up front</td><td>Hypotheses to test</td></tr>
    <tr><td>Success</td><td>The process runs better</td><td>Adoption, retention, revenue</td></tr>
    <tr><td>End point</td><td>Delivery, then upkeep</td><td>Continuous evolution</td></tr>
  </tbody>
</table>
<p>If you need a system to run your own operations, our <a href="/services/custom-software-development">custom software development</a> service is the better fit. The two share engineering practice and differ in how decisions are made.</p>

<h3>Good signs for this service</h3>
<ul>
  <li>You have a product idea or an early release and need to find what people will pay for.</li>
  <li>An established product has slowed down and each change takes longer than the last.</li>
  <li>You are a software company that needs more delivery capacity with product judgement attached.</li>
</ul>

<h3>When it is the wrong choice</h3>
<p>If the scope is fixed, the budget is fixed and nobody will act on user feedback, a defined project is more honest. If an existing tool already does the job, buy it and spend your effort where you are different.</p>
`,
    },
    {
      heading: "Discovery that keeps running",
      bodyHtml: `
<p>The most expensive code is code that solves a problem nobody has. Discovery is not a phase that ends before development. It is a habit that runs beside it.</p>

<h3>Questions we ask of each idea</h3>
<ul>
  <li>Whose problem is this, and how do they cope today?</li>
  <li>What would we expect to see if we are right, and what if we are wrong?</li>
  <li>What is the smallest thing that would tell us?</li>
  <li>What does it cost to keep once it exists?</li>
</ul>

<h3>Cheaper ways to learn than building</h3>
<p>Customer conversations, clickable prototypes, a manual service behind a simple form or a page describing a feature with a waiting list can each answer a question quickly. Engineers add value here by knowing which parts are trivial and which hide real difficulty, so priorities reflect both demand and cost. Our <a href="/services/product-discovery">product discovery</a> service covers a focused version of this work, and <a href="/services/mvp-development">MVP development</a> covers the first release.</p>

<h3>Deciding what not to do</h3>
<p>A backlog that only grows is not a plan. We help keep a short list of current bets, state why each matters and remove items that no longer fit. Declining work is part of looking after a product, because every feature adds tests, documentation, support questions and interface clutter for as long as it remains.</p>
`,
    },
    {
      heading: "Architecture for a product that will change",
      bodyHtml: `
<p>Early products change direction. Architecture should make that cheap. Designing for enormous scale before there are users spends time on a problem you may never have.</p>

<h3>Our defaults</h3>
<ul>
  <li>A well-structured single application with clear internal modules, before any split into services.</li>
  <li>A relational database, such as <a href="/technologies/postgresql">PostgreSQL</a>, unless the data clearly calls for something else.</li>
  <li>Managed infrastructure for databases, queues, storage and authentication where it is not your differentiator.</li>
  <li>Mainstream frameworks that are easy to hire for.</li>
  <li>Boundaries around outside services, so a payment or messaging provider can be replaced.</li>
</ul>

<h3>Decisions that deserve care early</h3>
<p>A few choices are painful to reverse: how customers and their data are separated, how identity and permissions are modelled, how money and time are recorded and which identifiers are exposed publicly. These get proper design even in a first release. Our article on <a href="/blog/microservices-vs-monolith-for-growing-products">microservices versus monolith</a> explains when splitting starts to pay.</p>

<h3>Web and mobile</h3>
<p>A responsive web application is often the fastest route to learning. Native or cross-platform mobile apps follow when device features, offline use or habitual daily engagement call for them. Store review means releases are slower and old versions remain in use, so the API must tolerate them.</p>
`,
    },
    {
      heading: "Delivering in small, reversible releases",
      bodyHtml: `
<p>Large releases bundle many risks and delay feedback. Small ones make faults easier to locate and ideas quicker to test.</p>

<h3>Practices that make this work</h3>
<ul>
  <li><strong>Short-lived branches</strong> merged often, so integration problems stay small.</li>
  <li><strong>Automated tests</strong> concentrated on the journeys where failure costs money or trust.</li>
  <li><strong>Feature flags</strong> that separate deploying code from showing a feature. Old flags are removed, or they become hidden complexity.</li>
  <li><strong>Staged rollout</strong> to internal users, then a small group, then everyone.</li>
  <li><strong>Compatible database changes</strong> so a release can be reversed without losing data.</li>
  <li><strong>Review environments</strong> so product owners see work before it merges.</li>
</ul>

<h3>Rhythm</h3>
<p>We work in short cycles with a visible plan, a working demonstration at the end of each and a frank note on what did not get done. Estimates for near work are firmer than for distant work, and we say which is which. You can change priorities between cycles. Changing them daily inside a cycle has a cost, and we will name it.</p>

<h3>Definition of done</h3>
<p>A feature is finished when it is tested, observable, documented enough to support and measurable against the reason it was built. Merged code alone does not qualify.</p>
`,
    },
    {
      heading: "Instrumentation, feedback and experiments",
      bodyHtml: `
<p>You cannot steer a product you cannot observe. Analytics should be designed with the feature, not added when someone asks an unanswerable question months later.</p>

<h3>What to instrument</h3>
<ol>
  <li>The steps of key journeys, so you can see where people stop.</li>
  <li>Activation: the action that shows a new user received value.</li>
  <li>Return behaviour over time, grouped by when users joined.</li>
  <li>Errors and slow responses as experienced by users.</li>
  <li>Support questions, tagged by feature.</li>
</ol>

<h3>Reading the data with care</h3>
<p>Controlled experiments need enough traffic to separate a real effect from chance. Many products do not have it, and pretending otherwise produces confident wrong answers. With low volume, watching people use the product and talking to them teaches more. Numbers show what happened, and conversations help explain why.</p>

<h3>Privacy</h3>
<p>Collect what you need for a stated purpose. Avoid sending personal details to analytics tools, honour consent choices and set retention periods. It is much easier to start restrained than to remove data that has spread into several systems.</p>
`,
    },
    {
      heading: "Quality, security and technical debt",
      bodyHtml: `
<p>Speed that comes from skipping foundations is borrowed. Some borrowing is sensible while testing an idea, provided it is deliberate and recorded.</p>

<h3>What we do not trade away</h3>
<ul>
  <li>Authorisation checks on the server for every request.</li>
  <li>Secrets kept out of source code.</li>
  <li>Backups with a tested restore.</li>
  <li>Logging that lets a customer problem be traced.</li>
  <li>Accessible markup and keyboard operation in core flows.</li>
</ul>

<h3>Managing debt</h3>
<p>We note shortcuts when we take them, with the condition that would make us return. Part of each cycle goes to the areas that are both fragile and frequently changed, since untidy code that never changes can usually be left alone. This avoids the two extremes of a full rewrite and permanent neglect. See <a href="/blog/technical-debt-measure-and-pay-down">measuring and paying down technical debt</a>.</p>

<h3>Readiness for bigger customers</h3>
<p>Business buyers often ask about single sign-on, audit logs, roles, data location and security practices. Knowing this early helps you avoid a design that makes them very hard to add later, without building all of them before anyone asks.</p>
`,
    },
    {
      heading: "Team shape, ownership and engagement",
      bodyHtml: `
<p>The right team is small and complete enough to take an idea to users without waiting on others.</p>

<h3>Roles we combine as needed</h3>
<ul>
  <li>A lead engineer who owns architecture and technical judgement.</li>
  <li>Web, mobile and backend engineers.</li>
  <li>Product design covering research, interaction and interface.</li>
  <li>Quality and platform support.</li>
</ul>
<p>Product direction stays with you. We can challenge, inform and propose, but someone on your side must decide. Where you lack senior technical leadership, we can discuss how to cover that gap.</p>

<h3>Ways to engage</h3>
<p>A fixed-scope first release, an ongoing team billed by time, or engineers joining your own team. Ongoing product work suits time-based arrangements, because a fixed specification contradicts the purpose of learning as you go. Cost depends on team size, platforms, integrations, compliance needs and the state of any existing code.</p>

<h3>Ownership</h3>
<p>Repositories, cloud accounts, analytics and app store listings should be yours, with intellectual property terms written into the contract. Documentation and a repeatable setup mean another team could take over.</p>
`,
    },
    {
      heading: "Common ways products stall",
      bodyHtml: `
<p>Most stalled products are not blocked by one dramatic mistake. They accumulate small habits.</p>

<h3>Patterns to watch</h3>
<ol>
  <li><strong>Feature accumulation.</strong> New items ship, old unused ones stay and the product becomes harder to learn.</li>
  <li><strong>Building for one loud customer.</strong> Special cases spread through the code and confuse everyone else.</li>
  <li><strong>A rewrite that never lands.</strong> Old and new are maintained together while neither improves.</li>
  <li><strong>Release fear.</strong> Without tests and rollback, changes are batched, which makes them riskier still.</li>
  <li><strong>No measurement.</strong> Priorities follow opinion because there is nothing else.</li>
  <li><strong>Knowledge in one head.</strong> Delivery stops when that person is away.</li>
</ol>

<h3>How we begin with an existing product</h3>
<p>We look at the code, the release process, the data and what users struggle with. Then we propose a short list that includes at least one visible user improvement and one engineering fix that makes future work faster. Early delivery builds trust and tells both sides how the collaboration works before larger commitments are made.</p>
`,
    },
  ],
  featuresHeading: "What our product engineering includes",
  features: [
    {
      title: "Product discovery support",
      description:
        "Hypotheses, prototypes and feasibility input so effort goes to problems users actually have.",
    },
    {
      title: "Product architecture",
      description:
        "Simple, modular designs with care on tenancy, identity and data decisions that are hard to reverse.",
    },
    {
      title: "Web and mobile delivery",
      description:
        "Interfaces, APIs and apps built in short cycles with a working demonstration at the end of each.",
    },
    {
      title: "Release safety",
      description:
        "Automated tests, feature flags, staged rollouts and rollback so shipping often is comfortable.",
    },
    {
      title: "Product instrumentation",
      description:
        "Events, funnels and error tracking designed with each feature and mindful of privacy.",
    },
    {
      title: "Sustained codebase health",
      description:
        "Recorded shortcuts, targeted refactoring, upgrades and documentation that keep change affordable.",
    },
  ],
  process: [
    {
      title: "Frame the goal",
      description:
        "We agree who the product is for, the current bets, constraints and how progress will be judged.",
    },
    {
      title: "Set the foundations",
      description:
        "Repository, pipeline, environments, core data model and analytics are put in place or repaired.",
    },
    {
      title: "Ship a thin slice",
      description:
        "A complete, narrow journey reaches real users early so assumptions meet evidence.",
    },
    {
      title: "Learn and reprioritise",
      description:
        "We review usage, feedback and faults together and adjust what comes next.",
    },
    {
      title: "Scale what works",
      description:
        "Proven areas are hardened and optimised, and weak features are changed or removed.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between product engineering and software development?",
      answer:
        "Software development builds what has been specified. Product engineering shares responsibility for whether it achieves something for users, which means questioning scope, measuring usage and planning for many releases. The technical skills overlap heavily. The difference lies in how decisions are made and what counts as finished.",
    },
    {
      question: "Can you join an existing product team?",
      answer:
        "Yes. We can take a defined area, work inside your squads or handle platform and quality work that your team cannot get to. We follow your conventions and review process, and we raise concerns openly. A short onboarding on the codebase and users comes first, with a small change shipped early.",
    },
    {
      question: "We only have an idea. Where should we start?",
      answer:
        "Start by testing the riskiest assumption, which is usually whether people want it. Conversations and a clickable prototype can do much of that before substantial code. If the signs are encouraging, a narrow first release follows. We will tell you if an existing tool would let you test the idea without building.",
    },
    {
      question: "How do you balance speed and quality?",
      answer:
        "By being selective. Security, data integrity and the ability to trace faults are not optional. Polish, generality and scaling work can wait until usage justifies them. Shortcuts are recorded with the condition for revisiting them, so they remain a choice you made and not a surprise discovered later.",
    },
    {
      question: "Who owns the product and the code?",
      answer:
        "That should be settled in the contract before work begins, and the normal expectation is that the client owns the product and custom code, with third-party and open-source components under their own licences. Keeping repositories and accounts in your name from the start makes ownership practical as well as legal.",
    },
  ],
  ctaHeading: "Talk to us about your product and what it needs next",
} satisfies EntityPageEntry;
