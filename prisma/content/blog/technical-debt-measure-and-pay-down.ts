import type { BlogEntry } from "../types";

export default {
  slug: "technical-debt-measure-and-pay-down",
  title: "Technical Debt: How to Measure It and When to Pay It Down",
  seoTitle: "Technical Debt: How to Measure and Pay It Down",
  description:
    "Technical debt slows every change you make. Learn practical ways to measure it, rank it by cost, and decide when paying it down beats shipping another feature.",
  excerpt:
    "Technical debt is not bad code, it is a cost that shows up in every future change. This guide explains how to measure it with signals you already have and how to decide what to repay and when.",
  date: "2026-12-01",
  focusKeyword: "technical debt",
  tags: ["Technical Debt", "Code Quality", "Engineering Management", "Software Strategy", "Refactoring"],
  takeaways: [
    "Technical debt is the extra effort every future change costs because of past shortcuts or decayed design; measure it by its effect on delivery, not by how ugly the code looks.",
    "The most reliable signals are lead time for changes, defect rates in specific areas, onboarding time and how often work in one module breaks another.",
    "Pay down debt when it sits on a path you change often, when it blocks a planned feature, or when it creates security or reliability risk; leave stable, rarely touched code alone.",
    "Fund repayment as a steady allocation of capacity plus targeted projects tied to a business outcome, rather than a one-off 'refactoring sprint' that never gets approved.",
  ],
  body: `
<p>Technical debt is the accumulated cost of design and implementation decisions that made sense at the time but now make every change slower, riskier or more expensive than it should be. The word "debt" is useful because it carries the right logic: you borrowed speed earlier, and you now pay interest on every change until you repay the principal. It is not a synonym for messy code, and it is not a moral failing of the people who wrote it. Most debt is taken on deliberately, often correctly, to hit a launch date or test an idea.</p>
<p>The hard questions are practical ones. How much debt do we have? Is it hurting us, or is it just unfashionable? And when does it make sense to stop building features to fix it? This article gives a working answer to each, using signals most teams already have.</p>

<h2>What technical debt actually is (and what it is not)</h2>
<p>Before measuring anything, agree on what you are measuring. Teams that skip this step end up arguing about taste.</p>

<h3>The four kinds of debt</h3>
<p>It helps to separate debt by how it arose, because the remedy differs.</p>
<ul>
<li><strong>Deliberate and prudent.</strong> "We will hard-code this rule to ship on Friday and generalise it next month." This is a loan taken with eyes open. It is healthy if it is recorded and repaid.</li>
<li><strong>Deliberate and reckless.</strong> "We do not have time for tests or design." This is borrowing with no plan to repay. It compounds quickly.</li>
<li><strong>Inadvertent and prudent.</strong> "Now that we have built it, we see a better structure." You only learn this by doing the work. It is a normal cost of learning the domain.</li>
<li><strong>Inadvertent and reckless.</strong> The team lacked the experience to know the design was poor. This is the hardest to see from inside the team, and often the reason an outside review is valuable.</li>
</ul>

<h3>Debt is not the same as defects, missing features or old technology</h3>
<p>A bug is a failure to meet a requirement. A missing feature is unbuilt scope. Old technology is simply age. Debt is specifically the drag on change. A twelve-year-old framework that still gets security patches and is well understood by your team may carry very little debt. A two-year-old service with no tests, three duplicated copies of the pricing logic and one engineer who understands it may carry a great deal.</p>
<p>Debt also lives outside code. Out-of-date documentation, manual deployment steps, flaky test suites, unowned infrastructure and undocumented data models are all debt in the sense that matters: they make the next change slower and more error-prone.</p>

<h2>How to measure technical debt without inventing numbers</h2>
<p>There is no single trustworthy "debt score". Static analysis tools give useful hints, but a tool cannot know which messy module your business depends on and which is a dead corner. The better approach is to combine delivery signals, code signals and team signals, and to look for agreement between them.</p>

<h3>Delivery signals: what the debt costs you</h3>
<p>These are the most persuasive because they speak the language of the business.</p>
<ul>
<li><strong>Lead time for changes.</strong> How long does a small, well-understood change take from starting work to running in production? If the answer keeps growing while the team stays the same, interest is rising.</li>
<li><strong>Change failure rate.</strong> How often does a release cause an incident or need a rollback? High rates in particular areas point to fragile design or weak tests there.</li>
<li><strong>Time to restore service.</strong> If recovery depends on one person's memory, that is operational debt.</li>
<li><strong>Estimate variance by area.</strong> If work in one module is consistently two or three times slower than similar work elsewhere, that module is expensive to change. Teams usually know this instinctively; capture it with data.</li>
<li><strong>Rework and reopened tickets.</strong> A high rate of fixes to recently shipped work indicates unclear design or inadequate test coverage.</li>
</ul>

<h3>Code signals: where the debt lives</h3>
<p>Use code analysis to locate debt, not to judge it. Some signals worth gathering:</p>
<ul>
<li><strong>Churn plus complexity.</strong> Files that change frequently and are also complex are the highest-interest debt. Version-control history will show you which files change most; combine that with a complexity measure and the overlap is your shortlist. Complex code that nobody touches is a low priority.</li>
<li><strong>Duplication.</strong> Copy-pasted business rules guarantee inconsistent behaviour over time.</li>
<li><strong>Test coverage in context.</strong> A raw coverage percentage is easy to game. Ask instead: are the critical paths, such as pricing, permissions and payments, protected by tests that would actually catch a regression?</li>
<li><strong>Dependency age.</strong> Outdated libraries, especially ones with known security issues or end-of-support dates, are a form of debt with a deadline attached.</li>
<li><strong>Coupling.</strong> If a change in one module routinely forces changes in three others, boundaries are wrong. Look at co-change patterns in your history.</li>
</ul>

<h3>Team signals: the human cost</h3>
<p>Ask the people closest to the work. A short, regular survey works well, and the answers are surprisingly consistent.</p>
<ul>
<li>Which parts of the system do you avoid touching, and why?</li>
<li>Where does a change most often surprise you?</li>
<li>How long did it take you to make your first meaningful contribution after joining?</li>
<li>Which tasks do you repeat by hand that should be automated?</li>
</ul>
<p>Onboarding time is a particularly honest metric. If new engineers need months before they can safely change the core, the system is carrying a heavy knowledge debt. If you are bringing in outside engineers, the same applies; our guide to <a href="/blog/onboard-outsourced-development-team">onboarding an outsourced development team</a> shows how quickly structure and documentation pay back.</p>

<h3>Combining signals into a debt register</h3>
<p>Keep a simple register, a shared list rather than a tool project. For each item, record:</p>
<ol>
<li>What it is, in one plain sentence.</li>
<li>Where it lives (module, service, process).</li>
<li>The observable cost: slower changes, recurring incidents, security exposure, onboarding friction.</li>
<li>How often that area changes, which is the interest rate.</li>
<li>A rough size for the fix: days, weeks or months. A band, not a precise estimate.</li>
<li>The risk of leaving it, and any deadline such as an end-of-support date.</li>
</ol>
<p>Ten well-described items beat two hundred auto-generated warnings. The register's purpose is to make a decision possible.</p>

<h2>Ranking debt: interest, principal and risk</h2>
<p>With a register in hand, you need a way to decide what matters. The financial metaphor gives a clean framework.</p>

<h3>Interest: how often you pay</h3>
<p>Interest is the recurring cost. A clumsy module that changes weekly charges interest weekly. The same module touched once a year charges almost nothing. This is why churn is the single most useful input: prioritise debt on the paths you walk every day.</p>

<h3>Principal: what repayment costs</h3>
<p>Principal is the one-off effort to fix the problem properly. Some debt has a small principal and high interest, such as an unreliable deployment script or a missing test around the checkout flow. These are the obvious first payments. Other debt has a huge principal, such as replacing a core data model, and needs a staged plan.</p>

<h3>Risk: debt with a cliff</h3>
<p>Some debt does not charge steady interest; it carries a sudden penalty. An unsupported runtime that stops receiving security fixes, a certificate or licence that expires, a single point of failure with no backup, or a payment integration using a deprecated protocol. Risk-type debt should be ranked on likelihood and impact, not on how often you touch it. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> covers the security-flavoured items that belong in your register.</p>

<h3>A simple prioritisation table</h3>
<table>
<thead>
<tr><th>Profile</th><th>Typical example</th><th>Default action</th></tr>
</thead>
<tbody>
<tr><td>High interest, small principal</td><td>Flaky tests in the main pipeline; manual release steps</td><td>Fix now, inside normal sprints</td></tr>
<tr><td>High interest, large principal</td><td>Tangled core domain logic changed every week</td><td>Plan a staged refactor tied to upcoming features</td></tr>
<tr><td>Low interest, small principal</td><td>Dead code, unused settings</td><td>Fix opportunistically when passing through</td></tr>
<tr><td>Low interest, large principal</td><td>Ugly but stable legacy module nobody changes</td><td>Leave it; document it; wrap it if needed</td></tr>
<tr><td>Cliff risk</td><td>Runtime reaching end of support; no backups</td><td>Schedule against the deadline, regardless of interest</td></tr>
</tbody>
</table>

<h2>When to pay technical debt down</h2>
<p>Paying down debt is an investment decision, and like any investment it should have a trigger and an expected return. These are the situations where repayment usually wins.</p>

<h3>1. Before you build on top of it</h3>
<p>If a planned feature will land in an area full of debt, repay the part that is in the way first, or as the first step of the feature. This is the cheapest moment to refactor, because you already need to understand the code and you can prove value immediately. It is the principle behind "make the change easy, then make the easy change".</p>

<h3>2. When it is slowing the team measurably</h3>
<p>If your lead time has grown, your estimates for one area keep blowing out, or two engineers cannot work in the same module without collisions, you are paying interest in a form you can see on a chart. Use those measurements to justify the work.</p>

<h3>3. When it threatens reliability or security</h3>
<p>Recurring incidents from the same component, no restore path for data, or dependencies with known exploitable vulnerabilities justify action regardless of feature plans. These are risks, not preferences.</p>

<h3>4. Before a major change in scale or ownership</h3>
<p>A funding round, an acquisition, a move to a new market, or a hand-over to a different team all raise the cost of hidden debt. A structured review, such as <a href="/blog/technical-due-diligence-codebase">technical due diligence on a codebase</a>, helps you see the debt before someone else prices it for you.</p>

<h3>5. When the cost of staying exceeds the cost of moving</h3>
<p>Occasionally the debt is so pervasive that incremental repayment cannot keep up. That is the point to consider structured modernisation rather than endless patching. Our <a href="/blog/legacy-system-modernization-strategy">legacy modernisation strategy</a> article describes how to choose between wrapping, refactoring, replatforming and replacing.</p>

<h2>When not to pay it down</h2>
<p>Good engineering judgement includes knowing when to leave things alone.</p>
<ul>
<li><strong>The code is stable and rarely changed.</strong> Ugly but working code with a low change rate is cheap debt. Rewriting it introduces new defects for no business gain.</li>
<li><strong>The product may not survive.</strong> If you are testing an idea, speed to learning matters more than structure. Take the loan, record it, and be honest that a rewrite may follow if the idea works. This is the logic behind a lean <a href="/blog/mvp-development-guide-for-startups">MVP</a>.</li>
<li><strong>The system is about to be retired.</strong> Do not polish what is being replaced.</li>
<li><strong>The motivation is aesthetic.</strong> A preference for a newer framework or a different style is not debt unless it creates measurable drag.</li>
</ul>
<p>The big rewrite deserves particular scepticism. Teams routinely underestimate how much hidden behaviour lives in the old system, and a rewrite pauses feature delivery for a long time with no guarantee of a better result. Incremental replacement, where you carve off one capability at a time behind a stable interface, is almost always safer.</p>

<h2>How to fund and run repayment</h2>
<p>Many teams agree in principle that debt matters and then never repay any, because repayment competes with visible features and loses every planning meeting. Structure matters more than good intentions.</p>

<h3>A standing allocation</h3>
<p>Reserve a fixed share of team capacity for debt and operational improvements, and protect it the way you would protect security work. Teams settle on different shares depending on how much debt they carry; the important point is that it is regular and predictable rather than a negotiation each cycle. A team with heavy inherited debt will need a larger allocation for a period, then can reduce it.</p>

<h3>Targeted projects tied to outcomes</h3>
<p>Larger items need a named business reason. "Reduce checkout change lead time so we can ship pricing experiments weekly" is fundable. "Clean up the checkout module" is not. State the outcome, the measure that will show it, and the scope boundary so the project cannot grow into an open-ended rewrite.</p>

<h3>Prevent new debt from accumulating</h3>
<p>Repaying while borrowing freely achieves nothing. A few habits keep the balance from growing:</p>
<ul>
<li>Code review that checks design, not only correctness.</li>
<li>A definition of done that includes tests, documentation and a note in the register when a shortcut is taken on purpose.</li>
<li>Automated checks in the pipeline for formatting, dependency vulnerabilities and test failures, so humans spend their attention on design.</li>
<li>Architecture decision records, short notes capturing why a choice was made, so future engineers do not mistake a deliberate trade-off for a mistake.</li>
<li>A testing approach that protects the riskiest behaviour; see <a href="/blog/software-testing-strategy">software testing strategy</a> for how to decide what to automate.</li>
</ul>

<h3>Communicating with non-technical stakeholders</h3>
<p>Do not ask for permission to "refactor". Describe cost and risk in business terms: "Every pricing change currently takes three weeks because the rules are duplicated in five places; consolidating them will cut that to days and remove a class of billing errors." Use your delivery signals to show the trend, and offer options with trade-offs rather than a single demand.</p>

<h2>A practical first month</h2>
<p>If you have never managed debt deliberately, here is a way to start without a large programme.</p>
<ol>
<li><strong>Week one:</strong> gather delivery metrics you already have, such as deployment frequency and incident history, and ask the team the four questions above.</li>
<li><strong>Week two:</strong> run a churn-plus-complexity analysis on the repository and list the top ten files or modules.</li>
<li><strong>Week three:</strong> build the register with the interest, principal and risk fields, and rank it using the table above.</li>
<li><strong>Week four:</strong> choose two small, high-interest items to fix inside the next cycle, and one larger item to plan against an upcoming feature. Agree the standing allocation.</li>
</ol>
<p>After a quarter, compare lead time and change failure rate in the areas you improved. That evidence is what turns debt management from an argument into a habit.</p>

<h2>Getting an outside view</h2>
<p>Teams are often too close to their own code to rank its debt objectively, and inadvertent debt is invisible to the people who created it. An independent assessment gives you a prioritised register, a view of risks you have not noticed and a plan the business can fund. At Torq Studio we run this kind of review as part of <a href="/services/custom-software-development">custom software development</a> engagements and as a standalone <a href="/services/technical-due-diligence">technical due diligence</a> exercise. If your delivery is slowing and you are not sure why, <a href="/contact">get in touch</a> and we will help you find out where the interest is going.</p>
`,
  faqs: [
    {
      question: "Is all technical debt bad?",
      answer:
        "No. Deliberate, recorded debt taken to reach a launch or test an idea is a legitimate trade. It becomes a problem when it is untracked, never repaid, or taken on carelessly in areas that change often. The question to ask is whether the interest you are paying is worth the speed you gained.",
    },
    {
      question: "Can you put a single number on technical debt?",
      answer:
        "Not honestly. Tool-generated scores can show where complexity and duplication sit, but they cannot know which areas matter to the business. A better picture comes from combining delivery signals such as lead time and failure rate with code signals such as churn and coupling, and with what the team reports.",
    },
    {
      question: "How much time should a team spend on technical debt?",
      answer:
        "There is no universal figure. Teams with little inherited debt need a small, steady allocation. Teams carrying a lot need a larger share for a defined period. What matters is that the allocation is regular and protected, and that it is aimed at areas with measurable cost.",
    },
    {
      question: "Should we rewrite the whole system?",
      answer:
        "Rarely. A full rewrite pauses feature work, tends to miss hidden behaviour in the old system and often recreates the same problems. Replacing one capability at a time behind a stable interface is usually safer and lets you stop early if the business priorities change.",
    },
    {
      question: "How do I convince leadership to fund debt repayment?",
      answer:
        "Tie each item to an outcome the business already cares about, such as faster releases, fewer incidents or lower risk before a funding round or acquisition. Show the trend in your delivery measures, give options with costs, and avoid presenting it as a request to tidy code.",
    },
  ],
  ctaHeading: "Find out where your delivery time is going",
  ctaBody:
    "Our engineers review codebases, delivery history and team practice, then give you a ranked register of debt with a plan the business can fund. Tell us what is slowing you down.",
} satisfies BlogEntry;
