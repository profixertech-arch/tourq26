import type { EntityPageEntry } from "../types";

export default {
  slug: "legacy-modernization",
  name: "Legacy Modernization",
  title: "Legacy Modernization: Replace, Refactor or Re-platform Without Stopping the Business",
  h1: "Legacy modernization that reduces risk instead of adding it",
  metaTitle: "Legacy Modernization Services | Torq Studio",
  metaDescription:
    "Legacy modernization services for ageing systems: assessment, incremental migration, refactoring, re-platforming and replacement. See our approach and phases.",
  focusKeyword: "legacy modernization services",
  secondaryKeywords: [
    "legacy system modernization",
    "application modernization",
    "strangler fig pattern",
    "legacy code refactoring",
    "mainframe migration",
    "technical debt reduction",
  ],
  targetAudience:
    "CTOs, IT directors and operations leaders at established businesses running critical software that is slow to change, costly to maintain or dependent on a few people",
  eyebrow: "SERVICE · LEGACY MODERNIZATION",
  subheading:
    "We help you decide what to keep, change or retire in an ageing system, then modernise it in steps that keep the business running. You get a clear route from where you are to software your team can change with confidence.",
  takeaways: [
    "Modernization is a set of options, not a single rewrite. Retain, rehost, refactor, re-platform, rebuild or replace each fit different parts of the same system.",
    "Incremental migration, where new components gradually take over from old ones, carries far less risk than a big-bang cutover and lets you deliver value early.",
    "Start with an assessment of business value, risk and code health. Without it, teams modernise the wrong things first.",
    "Tests, observability and delivery automation come before big changes. They are what make later steps safe.",
  ],
  sections: [
    {
      heading: "What legacy modernization means, and when it is needed",
      bodyHtml: `
<p>A legacy system is not necessarily an old one. It is software that still matters to the business but has become hard to change, hard to run or hard to staff. It might be a desktop application from the 1990s, a monolith that grew for fifteen years, or a three-year-old product built under pressure with no tests.</p>
<p>Modernization is the work of bringing such a system to a state where it supports the business again: easier to change, cheaper to run, safer to operate and easier to integrate with newer tools.</p>

<h3>Common triggers</h3>
<ul>
  <li>Small changes take weeks because nobody is sure what else they will break.</li>
  <li>Only one or two people understand how critical parts work.</li>
  <li>The language, framework or database is out of vendor support, with security patches no longer available.</li>
  <li>Hosting is costly, brittle or tied to hardware near the end of its life.</li>
  <li>Integrations rely on file drops, screen scraping or custom scripts.</li>
  <li>A merger, new product or compliance requirement demands changes the system cannot absorb.</li>
</ul>

<h3>What modernization is not</h3>
<p>It is not automatically a rewrite. Rewrites are tempting and often fail, because they take longer than expected while the business keeps changing and the old system still needs fixes. Our article on <a href="/blog/legacy-system-modernization-strategy">legacy system modernization strategy</a> covers why incremental routes usually win.</p>
`,
    },
    {
      heading: "The options: retain, rehost, refactor, re-platform, rebuild, replace",
      bodyHtml: `
<p>Most legacy estates need a mix of approaches. Choosing per component, instead of for the whole system, is what keeps cost and risk in check.</p>

<table>
  <thead><tr><th>Option</th><th>What it means</th><th>Good fit when</th></tr></thead>
  <tbody>
    <tr><td>Retain</td><td>Leave as is, maybe wrap with an API</td><td>Stable, low-change, low-risk component</td></tr>
    <tr><td>Rehost</td><td>Move to new infrastructure with little change</td><td>Hardware or data centre exit, tight deadline</td></tr>
    <tr><td>Refactor</td><td>Improve the code structure without changing behaviour</td><td>Valuable logic buried in tangled code</td></tr>
    <tr><td>Re-platform</td><td>Move to a newer runtime, database or managed service</td><td>Out-of-support stack, operational pain</td></tr>
    <tr><td>Rebuild</td><td>Write a component again with a modern design</td><td>Logic is poor but the need is clear</td></tr>
    <tr><td>Replace</td><td>Retire it for a commercial or SaaS product</td><td>Commodity function, such as payroll or HR</td></tr>
  </tbody>
</table>

<h3>Applying the options sensibly</h3>
<p>A typical result: wrap the stable core with an API, refactor the parts that change often, rebuild one badly designed module, replace a commodity function with a packaged product and rehost the rest. Treating all of it the same, whether with a total rewrite or total retention, is rarely the best value.</p>

<h3>Build, buy or keep</h3>
<p>Each component raises the question of whether to build, buy or keep. Our <a href="/blog/build-vs-buy-software-decision-framework">build vs buy decision framework</a> helps frame it, and our <a href="/services/custom-software-development">custom software development</a> team handles the rebuild work where it is justified.</p>
`,
    },
    {
      heading: "Assessment: understanding what you actually have",
      bodyHtml: `
<p>Modernization decisions made without evidence are expensive. We begin with an assessment that produces a shared, factual picture of the system and a ranked list of options.</p>

<h3>What we examine</h3>
<ul>
  <li><strong>Business value.</strong> Which capabilities matter most, who relies on them and what a failure costs.</li>
  <li><strong>Architecture and dependencies.</strong> Components, data flows, integrations and hidden couplings.</li>
  <li><strong>Code health.</strong> Structure, duplication, test coverage, dependency age and known vulnerabilities.</li>
  <li><strong>Data.</strong> Schema quality, volume, ownership, retention and what must move.</li>
  <li><strong>Operations.</strong> Deployment, monitoring, backups, recovery and the cost of running it.</li>
  <li><strong>People and knowledge.</strong> Who understands each part and what is documented.</li>
  <li><strong>Constraints.</strong> Regulation, contracts, vendor support, seasonal peaks and freeze periods.</li>
</ul>

<h3>What you receive</h3>
<ol>
  <li>A map of the system and its dependencies, written so non-engineers can follow it.</li>
  <li>A risk register covering security, continuity, knowledge and compliance.</li>
  <li>A ranked set of options per component, with trade-offs stated plainly.</li>
  <li>A phased roadmap with sensible first steps and decision points.</li>
</ol>
<p>If you are evaluating a system you do not yet own, for example in an acquisition, our <a href="/services/technical-due-diligence">technical due diligence</a> service uses the same techniques.</p>
`,
    },
    {
      heading: "Incremental migration: the strangler approach",
      bodyHtml: `
<p>The safest way to replace a large system is to build new functionality around it and route more and more work to the new parts, until the old ones can be switched off. This is often called the strangler fig pattern, after the plant that gradually grows around a tree.</p>

<h3>How it works</h3>
<ol>
  <li><strong>Put a facade in front.</strong> A gateway or routing layer decides whether a request goes to the old or the new implementation.</li>
  <li><strong>Pick a slice.</strong> Choose a capability with clear boundaries and real business value, such as invoicing or customer lookup.</li>
  <li><strong>Build it new.</strong> Implement the slice in the new architecture with tests that capture the old behaviour.</li>
  <li><strong>Run both.</strong> Compare results in parallel, or route a small group of users first.</li>
  <li><strong>Switch and retire.</strong> Move traffic over, watch closely, then remove the old code path.</li>
  <li><strong>Repeat.</strong> Each slice delivers value and reduces what remains.</li>
</ol>

<h3>Why this beats a big-bang cutover</h3>
<ul>
  <li>Value arrives in stages instead of at the end of a long project.</li>
  <li>Each step is small enough to reverse.</li>
  <li>The business never depends on an untested replacement all at once.</li>
  <li>You can stop or change direction as priorities shift.</li>
</ul>

<h3>Where it gets difficult</h3>
<p>Shared databases are the hardest part. Two systems writing to the same tables need careful ownership rules, synchronisation and sometimes a temporary anti-corruption layer that translates between old and new models. We plan data movement from the beginning and use the approaches in our <a href="/services/data-migration">data migration</a> service and <a href="/blog/data-migration-checklist">checklist</a>.</p>
`,
    },
    {
      heading: "Making change safe: tests, delivery and observability",
      bodyHtml: `
<p>Legacy systems are hard to change because change is unsafe. Before any big move, we build the safety net.</p>

<h3>Characterisation tests</h3>
<p>When there are no tests, we write tests that record what the system does today, including its quirks. They do not claim the behaviour is correct. They tell us when it changes, which is exactly what you need during refactoring and migration.</p>

<h3>Delivery automation</h3>
<p>Automated builds, repeatable deployments and rollbacks turn each change into a small, reversible event. Many modernization programmes fail because delivery is too manual to support frequent change. Our <a href="/services/devops">DevOps</a> practice covers pipelines, infrastructure as code and release engineering.</p>

<h3>Observability</h3>
<p>Logging, metrics and tracing show what the old and new parts are doing, and let us compare them during parallel runs. Without it, a migration is guesswork.</p>

<h3>Security and dependency hygiene</h3>
<p>Ageing components often carry known vulnerabilities. We update or isolate what we can, restrict network exposure, and put compensating controls around components that cannot be patched yet. This is covered further in our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>.</p>

<h3>Documentation as you go</h3>
<p>We capture what we learn: business rules discovered in code, undocumented integrations and operational quirks. That knowledge is often the most valuable by-product of the project.</p>
`,
    },
    {
      heading: "Process, timeline and engagement models",
      bodyHtml: `
<p>We combine an up-front assessment with iterative delivery. Timelines depend on system size, number of integrations, data volumes and test coverage, and we agree them after the assessment instead of guessing.</p>

<h3>Typical phases</h3>
<table>
  <thead><tr><th>Phase</th><th>Focus</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Assess</td><td>Value, risk, architecture, data, operations</td><td>Options and roadmap</td></tr>
    <tr><td>Stabilise</td><td>Tests, pipeline, monitoring, critical fixes</td><td>A system safe to change</td></tr>
    <tr><td>Design</td><td>Target architecture, slice plan, data strategy</td><td>Agreed migration plan</td></tr>
    <tr><td>Migrate in slices</td><td>Build, run in parallel, switch, retire</td><td>Capabilities moving to the new platform</td></tr>
    <tr><td>Decommission</td><td>Archive data, switch off old components</td><td>Reduced cost and risk</td></tr>
    <tr><td>Hand over</td><td>Documentation, training, support model</td><td>Team ready to own the result</td></tr>
  </tbody>
</table>

<h3>Engagement models</h3>
<ul>
  <li><strong>Assessment only.</strong> A fixed-scope review with a roadmap you can execute yourselves or with us.</li>
  <li><strong>Project-based modernization</strong> for a clearly bounded component or migration.</li>
  <li><strong>Embedded modernization team</strong> working with your engineers through a <a href="/services/dedicated-development-team">dedicated development team</a>.</li>
  <li><strong>Cloud migration with modernization</strong> combined with our <a href="/services/cloud-consulting">cloud consulting</a> work.</li>
</ul>
<p>Throughout, we aim to transfer knowledge as we go, so your team can keep evolving the system when we are finished.</p>
`,
    },
    {
      heading: "Cost drivers, risks and how to start",
      bodyHtml: `
<p>Modernization costs depend heavily on the starting point, so we avoid numbers without an assessment. These are the factors that matter most.</p>

<h3>What drives cost</h3>
<ul>
  <li><strong>Size and complexity.</strong> Lines of code matter less than the number of business rules and integrations.</li>
  <li><strong>Test coverage and documentation.</strong> Their absence means more discovery and safety-net work.</li>
  <li><strong>Data volume and quality.</strong> Cleaning and moving years of inconsistent data is often a project in itself.</li>
  <li><strong>Technology gap.</strong> Moving from an obsolete platform is harder than from a recent one.</li>
  <li><strong>Downtime tolerance.</strong> Systems that cannot stop require parallel running and careful cutover.</li>
  <li><strong>Regulation.</strong> Audit trails and validation add effort in sectors such as finance and healthcare.</li>
</ul>

<h3>Common risks</h3>
<ol>
  <li><strong>The big rewrite.</strong> Long, expensive and often cancelled before delivering anything.</li>
  <li><strong>Losing hidden business rules.</strong> Behaviour nobody documented gets silently dropped.</li>
  <li><strong>Underestimating data.</strong> The schema is never as clean as the diagram suggests.</li>
  <li><strong>Key-person dependence.</strong> The one expert leaves midway through.</li>
  <li><strong>Modernizing for its own sake.</strong> Choosing fashionable technology without a business reason.</li>
</ol>

<h3>How to start</h3>
<p>Tell us what the system does, what hurts and what must not break. We usually begin with an assessment, with read-only access to code, infrastructure and documentation. You can reach us through the <a href="/contact">contact page</a> to arrange a first conversation.</p>
`,
    },
  ],
  featuresHeading: "What our legacy modernization work covers",
  features: [
    {
      title: "Assessment and roadmap",
      description:
        "A factual review of value, risk, architecture, data and operations, ending in ranked options per component and a phased plan.",
    },
    {
      title: "Incremental migration",
      description:
        "Strangler-style replacement that moves one capability at a time behind a routing layer, with parallel runs and reversible steps.",
    },
    {
      title: "Refactoring and re-platforming",
      description:
        "Restructuring valuable code and moving it to supported runtimes, databases and managed services without changing behaviour.",
    },
    {
      title: "Characterisation testing",
      description:
        "Tests that record current behaviour, so refactoring and migration can proceed with confidence in systems that had no tests.",
    },
    {
      title: "Data migration and integration",
      description:
        "Planned movement of data and replacement of brittle file-based or scripted integrations with documented, monitored interfaces.",
    },
    {
      title: "Security and operations uplift",
      description:
        "Dependency updates, isolation of unpatchable parts, automated delivery, monitoring and recovery tested before cutover.",
    },
  ],
  process: [
    {
      title: "Assess the estate",
      description:
        "We map the system, rank components by value and risk, and set out options with trade-offs and a recommended route.",
    },
    {
      title: "Stabilise and build a safety net",
      description:
        "We add tests, automated delivery and monitoring, and fix urgent risks so later change is safe and reversible.",
    },
    {
      title: "Plan slices and data",
      description:
        "We define the target architecture, pick the first capability to migrate and plan data movement and ownership.",
    },
    {
      title: "Migrate one slice at a time",
      description:
        "We build the new component, run it beside the old one, switch traffic gradually and retire the old path.",
    },
    {
      title: "Decommission and hand over",
      description:
        "We archive data, switch off old components, document what we learned and train your team to own the result.",
    },
  ],
  faqs: [
    {
      question: "Should we rewrite our legacy system from scratch?",
      answer:
        "Rarely. Full rewrites take longer than planned, freeze improvements to the existing system and often lose undocumented business rules. Incremental modernization, where new components replace old ones gradually, delivers value earlier and keeps risk low. A rewrite can make sense for a small system or a badly designed component, which an assessment will show.",
    },
    {
      question: "How do we keep the business running during modernization?",
      answer:
        "We run new and old components side by side, route a small share of work to the new one first and compare the results. Each step is small enough to reverse. Cutovers are planned around your busy periods, and old components stay available until the new ones are proven.",
    },
    {
      question: "How long does legacy modernization take?",
      answer:
        "It depends on the size of the system, the number of integrations, data quality and test coverage. Because we migrate in slices, you receive working improvements along the way instead of waiting for one large delivery. We give a realistic plan after the assessment, with checkpoints where you can adjust priorities.",
    },
    {
      question: "What if nobody understands the old code anymore?",
      answer:
        "That is common. We read the code, run it, interview the people who use it and write characterisation tests to record its actual behaviour. We document the business rules we find, which often becomes one of the most valuable outputs of the project.",
    },
    {
      question: "Can you modernise a system that has no tests or documentation?",
      answer:
        "Yes. We begin by building a safety net: tests around current behaviour, automated builds and monitoring. Then we refactor or migrate in small steps. It takes extra upfront effort, but it is the only reliable way to change software that nobody can fully explain.",
    },
    {
      question: "Do we have to move to the cloud?",
      answer:
        "No. Moving to the cloud is one option, not the goal. Sometimes it helps with cost, resilience or scaling, and sometimes the real problem is the code structure or the delivery process. We assess what you need first and only recommend a platform move when it solves a real problem.",
    },
  ],
  ctaHeading: "Modernise without betting the business: talk to us about your legacy system",
} satisfies EntityPageEntry;
