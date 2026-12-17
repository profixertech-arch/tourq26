import type { BlogEntry } from "../types";

export default {
  slug: "software-project-estimation-why-estimates-slip",
  title: "Software Project Estimation: Why Estimates Slip and How to Fix It",
  seoTitle: "Software Project Estimation: Why Estimates Slip",
  description:
    "Software project estimation fails for predictable reasons. Learn why estimates slip, how ranges and risk registers help, and how to forecast delivery honestly.",
  excerpt:
    "Estimates slip for structural reasons, not because engineers are careless. This article explains the causes and the practices that make software project estimation more honest and more useful.",
  date: "2026-12-04",
  focusKeyword: "software project estimation",
  tags: ["Estimation", "Project Management", "Planning", "Delivery", "Software Strategy"],
  takeaways: [
    "Software project estimation slips mainly because of hidden scope, unresolved unknowns, optimism and work that was never counted, not because developers are slow.",
    "Estimate in ranges with stated assumptions and narrow them as risks are retired; a single early number is a negotiating position, not a forecast.",
    "Count the work outside coding, including testing, integration, review, deployment and stabilisation, or every estimate will be too low.",
    "Once building starts, forecast from measured delivery rather than from the original guess, and make slippage visible early while options remain.",
  ],
  body: `
<p>Almost every software project has a moment when someone says the estimate was wrong. Dates move, budgets stretch, and trust frays. It is common to blame the delivery team for being optimistic, or the client for changing their mind. In practice, estimates slip for structural reasons that are well understood and largely fixable. Software project estimation is hard because you are predicting the cost of solving a problem you have not fully understood, using tools and integrations that may behave unexpectedly, with people whose availability changes.</p>
<p>This article explains why estimates slip, what honest estimation looks like, and what both sides of an engagement can do to make forecasts more reliable. It is aimed at founders, product owners and technical leads who have to plan and defend a budget, and at anyone who has been burned by a number that did not hold.</p>

<h2>Why estimates slip</h2>
<p>The causes below appear again and again across projects of all sizes. Most are present in a typical slip, and they compound each other.</p>

<h3>The scope was not as small as it looked</h3>
<p>A feature described in one line usually hides a dozen decisions. "Users can upload documents" raises questions about file types and size limits, virus scanning, storage, permissions, previews, versioning, deletion and what happens when an upload fails halfway. If these questions are not asked before estimating, they are answered during development, and each answer takes time. The estimate was for the visible feature; the project delivered the whole iceberg. Writing precise requirements, as covered in our guide to <a href="/blog/write-software-requirements-document">writing a software requirements document</a>, is the most direct way to reduce this effect.</p>

<h3>Unknowns were treated as knowns</h3>
<p>Estimates are built on assumptions: the API behaves as documented, the data is clean, the client will respond within a day, the design will not change. When assumptions are not written down, they cannot be checked, and when they fail, no one can say why the plan moved. A third-party integration that turns out to lack a sandbox, or a legacy database with inconsistent records, can consume weeks that were never in the plan.</p>

<h3>Optimism and the planning fallacy</h3>
<p>People estimate the best realistic path through a task, not the average of all the paths it might take. The tendency is well documented in psychology: when forecasting their own work, people underweight delays, interruptions and rework. Engineers are not immune. Add pressure from a sales process, a launch date or an eager stakeholder, and the number that survives is often the one that is easiest to approve.</p>

<h3>Estimates became commitments too early</h3>
<p>An early estimate is a range with a wide spread. Once it is written into a proposal or announced externally, it hardens into a promise. The team then manages to the date rather than to reality, which encourages cutting quality, hiding bad news or crowding in extra people late in the project.</p>

<h3>Work outside coding was left out</h3>
<p>Estimates that count only the time to write features are consistently low. Real delivery includes design, code review, automated and manual testing, defect fixing, environment setup, deployment pipelines, security review, documentation, data migration, user acceptance testing, training and launch support. These activities are not extras; they are the majority of the effort on a mature project. If your estimate does not name them, they have not been priced.</p>

<h3>Dependencies and waiting time</h3>
<p>Work stalls while waiting for decisions, access to systems, content, legal review, vendor responses or sign-off. Waiting does not show up in a story-by-story effort estimate, but it dominates the calendar. A project can need modest effort and still take a long time if each question takes a week to answer.</p>

<h3>Integration and rework surprises</h3>
<p>Components that work alone often misbehave together. Integration problems tend to surface late, when changes are expensive. Rework from misunderstood requirements adds to this, particularly when users first see the product halfway through. The later feedback arrives, the larger the correction.</p>

<h3>Team changes and context switching</h3>
<p>People leave, join, go on leave or get pulled onto other work. Each change costs ramp-up time, and constant context switching reduces throughput for everyone. Adding people to a late project rarely helps in the short term because the existing team must slow down to coordinate and teach.</p>

<h3>Technical debt and an unfamiliar codebase</h3>
<p>Estimates for changes to an existing system are especially fragile. If the code is poorly tested or poorly understood, every change requires investigation before it can be made. Our article on <a href="/blog/technical-debt-measure-and-pay-down">technical debt</a> explains why a system's condition affects the cost of every new feature.</p>

<h2>What an honest estimate looks like</h2>
<p>A reliable estimate is not a more precise number. It is a more transparent one. Four features distinguish it.</p>

<h3>It is a range, with a confidence level</h3>
<p>Software work follows a skewed distribution: a task can take slightly less than expected but may take far more. A single number hides that. A range such as "between these two figures, with most likely here" conveys both the central view and the uncertainty. Wide ranges early in a project are honest. They narrow as unknowns are resolved, and the narrowing is itself a measure of progress.</p>

<h3>It lists assumptions and exclusions</h3>
<p>Every estimate should be accompanied by the conditions it depends on: which integrations are included, what browsers are supported, who provides content, how many review rounds are allowed, what is explicitly out of scope. If an assumption changes, the estimate changes, and both parties can see why.</p>

<h3>It includes all the work</h3>
<p>The estimate should cover design, testing, project management, infrastructure, security, deployment, stabilisation and, where relevant, migration and training. A simple test is to ask the estimator to list what is not included. If the answer is "testing" or "deployment", the number is not a project estimate.</p>

<h3>It carries explicit risk, not a hidden buffer</h3>
<p>A flat percentage added silently at the end is not risk management. A better method is a risk register: each unresolved item, such as an undocumented API, an uncertain compliance requirement or a performance target, is written down with its potential impact and an owner. Contingency is then tied to those items and shrinks as each one is resolved or proven harmless.</p>

<h2>Practical techniques that improve estimates</h2>
<h3>Break the work down until it is estimable</h3>
<p>Large items hide uncertainty. Decompose capabilities into stories small enough that a developer can describe what done looks like in a sentence. If something cannot be broken down because it is not understood, that is a signal to investigate it rather than guess.</p>

<h3>Use relative sizing and reference classes</h3>
<p>Comparing a new item to completed ones is more reliable than guessing hours from scratch. Teams that track what similar work actually took, including integration and testing effort, can estimate new items by analogy. Where history is thin, ask whether comparable work elsewhere took longer than expected, and why.</p>

<h3>Involve the people who will do the work</h3>
<p>Estimates written by a salesperson or a distant manager ignore local knowledge. The engineers who will implement the work, the tester who will verify it and the designer who will shape it should all contribute, because each sees different risks. Group estimation, where people give numbers independently before discussing, surfaces disagreement early; a large gap between two estimates usually means the item is misunderstood.</p>

<h3>Run a spike for the scary parts</h3>
<p>A spike is a short, time-boxed investigation or prototype that answers a specific question: can we connect to this system, does this library handle our data, can this query run fast enough? Spikes convert large unknowns into facts. They cost a little up front and often save weeks. Many teams run them as part of a paid discovery phase; see our <a href="/services/product-discovery">product discovery</a> service for how this works.</p>

<h3>Estimate in phases and re-estimate as you learn</h3>
<p>Instead of one estimate for a full programme, produce a firm estimate for the next phase and a looser one for what follows. Each phase teaches you something that improves the next forecast. This is why combining discovery with phased delivery tends to beat a single big estimate, a point we develop in our comparison of <a href="/blog/fixed-price-vs-time-and-materials-vs-dedicated-team">contract models</a>.</p>

<h3>Separate estimates from targets</h3>
<p>An estimate is a prediction; a target is a desire. If a date is fixed by an event, a funding milestone or a regulatory deadline, say so, and manage scope to meet it rather than adjusting the estimate to match. The honest conversation is: this is our best forecast, this is your target, and here are the scope options that bring them together.</p>

<h2>Forecasting during delivery</h2>
<p>Once building starts, stop relying on the original guess and start using measured data. The goal is to see slippage while there is still time to respond.</p>

<h3>Measure throughput, not hours</h3>
<p>Track how much finished, tested work the team completes per iteration. Over a few iterations this gives a stable rate. Divide the remaining prioritised backlog by that rate to forecast a range of completion dates. Because the forecast uses real delivery, it reflects review, testing and interruptions automatically.</p>

<h3>Watch the shape of the backlog</h3>
<p>Backlogs usually grow as understanding deepens. That is healthy if it is visible and prioritised. A burn-up chart showing both completed work and total scope makes it clear whether a slipping date is caused by slow delivery or by added scope, which are different conversations with different remedies.</p>

<h3>Demonstrate working software every iteration</h3>
<p>Demos expose misunderstanding early and give you evidence rather than status reports. A project that is "ninety percent done" for weeks is usually one that has not integrated or tested its work. Vertical slices, which deliver a thin but complete end-to-end capability, reveal integration issues much sooner than building layer by layer.</p>

<h3>Make bad news cheap</h3>
<p>The most effective cultural change is making it safe to flag slippage early. A team that reports a two-week risk in week three leaves many options: cut scope, add a spike, adjust the date, simplify a feature. The same risk reported in week eleven leaves almost none. Weekly risk reviews, honest status colours and a client who responds constructively to bad news all increase accuracy.</p>

<h2>Levers when a plan is slipping</h2>
<p>When the forecast moves past a date that matters, you have a short list of real options.</p>
<ol>
<li><strong>Cut or defer scope.</strong> Rank remaining items by value and remove the lowest. This is almost always the most effective lever.</li>
<li><strong>Simplify rather than remove.</strong> A manual workaround, a standard component instead of a custom one, or a narrower first version can preserve the capability at lower cost.</li>
<li><strong>Remove blockers.</strong> Faster decisions, earlier access to systems and clearer ownership often recover more time than extra developers.</li>
<li><strong>Move the date.</strong> If value is not tied to a fixed event, adjusting the date is cheaper than compromising quality.</li>
<li><strong>Add capacity carefully.</strong> Extra people help when work is parallelisable and the team has capacity to onboard them. Late in a project, they usually do not.</li>
</ol>
<p>What does not work is asking the team to work longer hours for a sustained period or to skip testing. Both build risk into the product and into the team, and both tend to make the next estimate worse.</p>

<h2>What clients can do to improve accuracy</h2>
<ul>
<li>Share real context, including constraints, politics, deadlines with true causes and known problems with existing systems.</li>
<li>Name one person with authority to decide, and give them time to do it.</li>
<li>Provide access to data, systems and users early; waiting is the silent budget killer.</li>
<li>Resist treating an early range as a contract, and ask what would narrow it.</li>
<li>Pay for discovery. It is the cheapest way to turn assumptions into facts before the large spending begins.</li>
<li>Ask vendors for their assumptions, exclusions and the parts they are least sure about. The quality of those answers reveals more than the number does.</li>
</ul>
<p>Our broader guide to <a href="/blog/how-much-does-custom-software-cost">custom software cost</a> shows how scope, integrations and non-functional needs shape a range, and our <a href="/services/custom-software-development">custom software development</a> engagements begin with exactly this kind of structured estimation.</p>

<h2>A short estimation checklist</h2>
<ul>
<li>Scope is decomposed into items with clear definitions of done.</li>
<li>Assumptions, exclusions and dependencies are written down.</li>
<li>Estimates are ranges, produced by the people who will do the work.</li>
<li>Non-coding activities such as testing, deployment, review and stabilisation are included.</li>
<li>Major unknowns have a spike or investigation planned.</li>
<li>Risks sit in a register with owners, and contingency follows them.</li>
<li>Delivery forecasts use measured throughput, updated every iteration.</li>
<li>Scope changes are tracked against removals so trade-offs are explicit.</li>
</ul>
<p>If you have an estimate you do not quite trust, or a project that is drifting, we are happy to review it with you. <a href="/contact">Contact Torq Studio</a> and we will give you a candid view of what is realistic and which levers are available.</p>
`,
  faqs: [
    {
      question: "Why do software estimates so often run over?",
      answer:
        "Usually because of hidden scope, unverified assumptions, optimism and work that was never counted, such as testing, integration and stabilisation. Waiting for decisions and access also stretches the calendar. These are structural causes, which is why better method, not just harder work, is the fix.",
    },
    {
      question: "Should an estimate be a single number or a range?",
      answer:
        "A range. Software effort is skewed, so tasks can overrun much more than they underrun. A range with stated assumptions communicates real uncertainty and can narrow as unknowns are resolved. A single early number invites treating a forecast as a promise and encourages hiding problems.",
    },
    {
      question: "What is the difference between an estimate and a commitment?",
      answer:
        "An estimate is a prediction based on current knowledge, including its uncertainty. A commitment is a decision to deliver something by a date, usually achieved by managing scope. Confusing them makes teams cut quality to meet an estimate. Keep them separate and use scope as the flexible variable.",
    },
    {
      question: "How can I tell if my team is actually behind?",
      answer:
        "Compare finished, tested work per iteration against the remaining prioritised backlog, and track total scope alongside completed scope. If the date slips because scope grew, you have a prioritisation conversation. If it slips because delivery rate dropped, look for blockers, rework or team changes. Regular demos give the clearest evidence.",
    },
    {
      question: "Does paying for discovery really improve estimates?",
      answer:
        "Yes. Discovery turns assumptions into decisions by clarifying users, workflows, integrations and risks, often with a prototype or spike for the riskiest parts. The estimate that follows rests on evidence, so the range is narrower and the assumptions are explicit. It is the cheapest risk reduction available before development begins.",
    },
  ],
  ctaHeading: "Get an estimate you can plan around",
  ctaBody:
    "Share your scope or your current plan. We will help you identify hidden work, name the assumptions, and produce a ranged forecast that gets more precise as risks are retired.",
} satisfies BlogEntry;
