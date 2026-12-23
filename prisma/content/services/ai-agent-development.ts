import type { EntityPageEntry } from "../types";

export default {
  slug: "ai-agent-development",
  name: "AI Agent Development",
  title: "AI Agent Engineering Services: Assess, Evaluate, Harden and Run Agents",
  h1: "AI agent engineering services, from feasibility check to dependable operation",
  metaTitle: "AI Agent Engineering Services & Consulting | Torq Studio",
  metaDescription:
    "AI agent engineering services: feasibility review, framework and model choice, tool design, evaluation, rescue of stalled prototypes and ongoing agent operations.",
  focusKeyword: "ai agent engineering services",
  secondaryKeywords: [
    "agent evaluation",
    "agent framework selection",
    "AI agent consulting",
    "production readiness for AI agents",
    "Model Context Protocol integration",
    "LLM operations",
  ],
  targetAudience:
    "Engineering and product leaders who want specialist help with agent work: deciding whether to start, choosing an approach, rescuing a prototype or running agents already in use",
  eyebrow: "SERVICE · AI AGENT DEVELOPMENT",
  subheading:
    "This is the specialist service around agent work. We can assess an idea, strengthen a prototype your team built, set up evaluation or run agents after launch, alongside your engineers or for them.",
  takeaways: [
    "Many agent projects stall between a convincing demonstration and dependable use, and closing that gap is engineering work on tools, evaluation and controls.",
    "Evaluation built from your own real cases is the asset that lets you change models or frameworks without guessing.",
    "The least autonomous design that does the job is usually the cheapest to run and the easiest to trust.",
    "If you want a complete new agent scoped and built, see our build solution. This service also covers advice, rescue and operation.",
  ],
  sections: [
    {
      heading: "What this service is, and how it differs from a full build",
      bodyHtml: `
<p>Agent work does not always begin with a blank page. You may have a prototype that impresses in a meeting and fails on Tuesday's real requests. You may have an idea and no way to tell whether a language model can carry it. Or you may have an agent in production that nobody can confidently change. This service is organised around those situations.</p>
<p>If what you want is a new agent designed and delivered for a particular business task, our <a href="/solutions/build-ai-agent">build an AI agent</a> page describes that product, its components and data model. This page is about the engineering help you can engage at any point in an agent's life.</p>

<h3>Typical starting points</h3>
<table>
  <thead><tr><th>Your situation</th><th>What we do</th></tr></thead>
  <tbody>
    <tr><td>An idea, not yet tested</td><td>Feasibility review against real cases</td></tr>
    <tr><td>A promising prototype</td><td>Production readiness work</td></tr>
    <tr><td>An agent that behaves erratically</td><td>Diagnosis, evaluation and redesign</td></tr>
    <tr><td>A working agent with rising cost</td><td>Profiling, routing and simplification</td></tr>
    <tr><td>A team learning the field</td><td>Pairing, reviews and working patterns</td></tr>
  </tbody>
</table>

<h3>When we will advise against an agent</h3>
<p>If the steps are known in advance, ordinary code or a workflow tool is more predictable. If a single model call with good context answers the need, a loop of calls adds delay and new ways to fail. If nobody can describe what a correct outcome looks like, there is nothing to evaluate, and that must be solved first.</p>
`,
    },
    {
      heading: "Feasibility and design review",
      bodyHtml: `
<p>Before writing a framework-heavy system, it is worth testing the hardest part cheaply. We take a set of genuine examples of the task, including the awkward ones, and see how far a model gets with the right information and tools.</p>

<h3>Questions the review answers</h3>
<ul>
  <li>Can the needed information be retrieved reliably, or is it scattered and contradictory?</li>
  <li>Which actions are reversible, and which must be approved by a person?</li>
  <li>How would anyone know the result was right?</li>
  <li>What response time and running cost can the use case bear?</li>
  <li>What data may leave your environment, and under what terms?</li>
</ul>

<h3>Levels of autonomy</h3>
<table>
  <thead><tr><th>Level</th><th>Behaviour</th><th>Suits</th></tr></thead>
  <tbody>
    <tr><td>Assist</td><td>Drafts, a person decides and acts</td><td>High stakes, early stage</td></tr>
    <tr><td>Approve</td><td>Agent acts after confirmation</td><td>Actions with real consequences</td></tr>
    <tr><td>Bounded</td><td>Acts alone within hard limits</td><td>Frequent, recoverable tasks</td></tr>
    <tr><td>Open</td><td>Chooses its own path widely</td><td>Sandboxed research or coding work</td></tr>
  </tbody>
</table>
<p>You receive a written recommendation: proceed, proceed with a narrower scope, or stop. A clear reason to stop is a useful result, and far cheaper than discovering it after a long build. Wider questions of where AI fits in your business are covered by <a href="/services/ai-consulting">AI consulting</a>.</p>
`,
    },
    {
      heading: "Models, frameworks and protocols",
      bodyHtml: `
<p>The tooling in this field changes quickly, so we design to keep choices replaceable. The durable parts of your system are the tools, the data, the evaluation cases and the business rules.</p>

<h3>Choosing models</h3>
<p>We compare candidates such as those from <a href="/technologies/openai">OpenAI</a>, Anthropic's Claude, Google's Gemini and open-weight models on your own cases, looking at quality of tool calling, latency, cost, context handling and data terms. Public leaderboards are a starting hint, not a decision. It is common to use a smaller model for classification or extraction and a stronger one where judgement is needed.</p>

<h3>Framework or plain code</h3>
<p>An agent loop is not much code: call the model, run the requested tool, return the result, repeat until done. Frameworks such as <a href="/technologies/langgraph">LangGraph</a> add explicit state, resumable runs, branching and pauses for approval, which matter for long or multi-step processes. They also add abstractions that can hide the exact prompt being sent. We choose plain code for simple agents and a framework when its features are needed.</p>

<h3>Connecting tools</h3>
<p>The <a href="/technologies/mcp">Model Context Protocol</a> gives a common way to expose tools and data to different AI applications. It is helpful when several clients must share the same integrations. For one agent calling your own API, direct functions may be simpler. Any third-party tool server is untrusted until reviewed, since its descriptions and outputs reach the model.</p>

<h3>One agent or several</h3>
<p>Splitting work between agents can isolate context and allow parallel research. It also multiplies cost and makes failures harder to trace. We start with one and divide only when measurements show a reason.</p>
`,
    },
    {
      heading: "Turning a prototype into a production system",
      bodyHtml: `
<p>A demonstration shows that something can work. Production has to handle the times it does not. Most of the distance between the two is ordinary software discipline applied to an unpredictable component.</p>

<h3>Gaps we usually find</h3>
<ul>
  <li><strong>Tools that are too broad.</strong> A tool that runs any query or calls any address is replaced with narrow functions that validate their inputs.</li>
  <li><strong>Permissions borrowed from an administrator.</strong> The agent should act with the rights of the user it serves, enforced by the systems themselves and not by instructions in a prompt.</li>
  <li><strong>No protection against repeats.</strong> Retries must not send a second email or issue a second refund, so writes need idempotency keys.</li>
  <li><strong>State held in memory.</strong> A restart loses the run. Progress is persisted so work can resume or be handed over.</li>
  <li><strong>No limits.</strong> Steps, time and spend are capped per run, with a graceful handover when a cap is reached.</li>
  <li><strong>Silent failure.</strong> Errors are returned to the model in a form it can act on, and surfaced to people when it cannot.</li>
</ul>

<h3>Prompt injection</h3>
<p>Text from emails, web pages and documents can contain instructions that a model may follow. No prompt wording removes this risk. We limit what the agent can do after reading untrusted content, keep private data away from paths that can send it outward and require approval for consequential actions. The design assumes the model can be misled and limits the damage.</p>
`,
    },
    {
      heading: "Evaluation: how you know it works",
      bodyHtml: `
<p>Without evaluation, every change is a guess. A prompt edit that fixes one complaint can quietly break several other behaviours. We treat evaluation as part of the product.</p>

<h3>Building the case set</h3>
<p>We collect real requests with the expected outcome, deliberately including rare, ambiguous and hostile ones. Failures found in use are added, so the set grows to reflect what actually happens. Your domain experts define what good looks like, because engineers usually cannot.</p>

<h3>What gets measured</h3>
<ul>
  <li>Whether the final outcome was correct.</li>
  <li>Whether the right tools were called with the right arguments.</li>
  <li>Whether the agent stopped or escalated when it should have.</li>
  <li>Steps taken, time elapsed and cost per completed task.</li>
  <li>Variation across repeated runs of the same case.</li>
</ul>

<h3>Scoring methods</h3>
<p>Checks written in code are preferred wherever an answer can be verified, such as a record having the correct status. Model-based grading helps with open text but must itself be checked against human judgement. People review a selection of runs, especially near the boundaries. Our article on <a href="/blog/how-to-evaluate-an-ai-feature-before-you-ship-it">how to evaluate an AI feature before you ship it</a> gives the wider method.</p>
<p>Once the set exists, upgrading a model or rewriting a prompt becomes an ordinary, testable change.</p>
`,
    },
    {
      heading: "Operating agents after launch",
      bodyHtml: `
<p>Agents drift in ways conventional software does not. Providers update and retire models, your documents change and users find new ways to ask. Someone has to watch.</p>

<h3>Day-to-day operation</h3>
<ul>
  <li>Traces of each run showing model calls, tool calls, results and decisions, with sensitive data handled according to your policy.</li>
  <li>Dashboards for completion, escalation, correction by staff, latency and cost.</li>
  <li>Alerts for spikes in tool errors, loops and spend.</li>
  <li>A kill switch and a fallback to the previous human process.</li>
  <li>Planned migration when a model is scheduled for retirement.</li>
</ul>

<h3>Cost control</h3>
<p>Running cost follows the number of model calls and the amount of text in each. We trim unnecessary history, cache stable context where the provider supports it, move simple steps to smaller models and replace model decisions with code once the pattern is clear. The last of these is often the most effective: an agent can reveal a process well enough that part of it no longer needs an agent.</p>

<h3>Feedback loop</h3>
<p>Staff corrections are the most valuable signal you have. We make them easy to record and feed them back into the evaluation set, so improvement rests on evidence rather than anecdotes.</p>
`,
    },
    {
      heading: "Failure patterns we are asked to fix",
      bodyHtml: `
<p>Requests for rescue tend to describe the same symptoms. The causes are usually identifiable from traces.</p>

<h3>Symptoms and likely causes</h3>
<table>
  <thead><tr><th>Symptom</th><th>Often caused by</th></tr></thead>
  <tbody>
    <tr><td>Repeats the same step</td><td>Unclear tool errors, no stop condition</td></tr>
    <tr><td>Chooses the wrong tool</td><td>Overlapping or vaguely described tools</td></tr>
    <tr><td>Invents details</td><td>Missing retrieval, no permission to say unknown</td></tr>
    <tr><td>Gets worse in long sessions</td><td>Context crowded with stale material</td></tr>
    <tr><td>Claims success falsely</td><td>No verification of the action's effect</td></tr>
  </tbody>
</table>

<h3>Organisational causes</h3>
<ol>
  <li>No owner who can say whether an output is acceptable.</li>
  <li>A goal phrased as using AI instead of improving a named task.</li>
  <li>Launching to everyone before trying a small group.</li>
  <li>No plan for what staff do when the agent hands over.</li>
</ol>
<p>Sometimes the fix is technical and small, such as renaming tools and returning better errors. Sometimes it means reducing scope. We show the evidence for either, and keep what already works in your team's code.</p>
`,
    },
    {
      heading: "Working with us",
      bodyHtml: `
<p>You can engage us for a short review, a defined piece of hardening work or ongoing operation. Work can sit entirely with us or alongside your engineers, in your repositories and cloud accounts.</p>

<h3>What we need from you</h3>
<ul>
  <li>Real examples of the task, with sensitive details handled appropriately.</li>
  <li>A person who knows the work and can judge results.</li>
  <li>Access to the systems involved, ideally through a test environment.</li>
  <li>Your rules on data handling, providers and approvals.</li>
</ul>

<h3>What you keep</h3>
<p>Code, prompts, tool definitions, evaluation cases and operational documentation belong in your repositories. We explain decisions as we go, so your team can maintain the system. Where agents are one part of a broader AI programme, we scope the retrieval, models and application work around them as well.</p>
<p>A sensible first conversation covers one task, how it is done today and what a wrong outcome would cost. That is enough for us to suggest whether to start with a review, a prototype or nothing at all.</p>
`,
    },
  ],
  featuresHeading: "What our AI agent engineering covers",
  features: [
    {
      title: "Feasibility review",
      description:
        "The hardest part of the task tested against genuine examples, ending in a clear recommendation including when not to proceed.",
    },
    {
      title: "Architecture and tooling advice",
      description:
        "Model, framework, protocol and autonomy choices explained with their trade-offs and kept replaceable.",
    },
    {
      title: "Prototype hardening",
      description:
        "Narrow tools, real permissions, safe retries, saved state and run limits added to what you have.",
    },
    {
      title: "Evaluation harness",
      description:
        "A case set built from your work, with automated checks and human review that run on every change.",
    },
    {
      title: "Agent operations",
      description:
        "Tracing, dashboards, alerts, cost control, fallbacks and planned model migrations after launch.",
    },
    {
      title: "Team enablement",
      description:
        "Pairing, design reviews and written patterns so your engineers can carry the work forward.",
    },
  ],
  process: [
    {
      title: "Understand the task",
      description:
        "We study how the work is done now, what counts as correct and what a mistake would cost.",
    },
    {
      title: "Measure the starting point",
      description:
        "We assemble real cases and run them against your current approach or a thin prototype.",
    },
    {
      title: "Fix what the evidence shows",
      description:
        "Tools, context, controls and model choice are changed one at a time and measured against the cases.",
    },
    {
      title: "Release under supervision",
      description:
        "A small group uses the agent with approval steps and a fallback, while results are reviewed.",
    },
    {
      title: "Operate or hand over",
      description:
        "We run it with agreed monitoring or transfer it to your team with documentation and the evaluation set.",
    },
  ],
  faqs: [
    {
      question: "How is this different from your build an AI agent solution?",
      answer:
        "The solution page describes delivering a new agent for a specific business task from start to finish. This service is broader and more flexible: feasibility reviews, framework advice, hardening a prototype your team wrote, evaluation and ongoing operation. If you are unsure which applies, describe your situation and we will point you to the right one.",
    },
    {
      question: "Can you work on an agent our developers already built?",
      answer:
        "Yes. We start by reading traces and running real cases to see where it fails, then propose changes in order of effect. We aim to keep working code and your chosen framework where they are sound. Replacing things is only worth it when they block reliability, testing or safe operation.",
    },
    {
      question: "Do we need a framework to build an agent?",
      answer:
        "Not necessarily. A simple agent can be a short loop in ordinary code, which is easy to read and debug. Frameworks help when you need resumable runs, branching, approval pauses or shared patterns across a team. We weigh those benefits against the extra dependency and how much it hides from you.",
    },
    {
      question: "Can prompt injection be prevented completely?",
      answer:
        "Not with current techniques. Filters and careful instructions reduce it but cannot guarantee safety. The dependable defence is limiting capability: narrow tools, permissions enforced by your systems, separation between untrusted content and sensitive actions, and human approval where harm would be serious. We design on the assumption that the model may be misled.",
    },
    {
      question: "What happens when a model we rely on is retired?",
      answer:
        "Providers announce retirement of older models, so it should be expected. With an evaluation set in place, you run the candidate replacement against your cases, adjust prompts or tool descriptions where behaviour differs, and release it in stages. Without that set, migration depends on manual spot checks and much more risk.",
    },
  ],
  ctaHeading: "Bring us your agent idea, prototype or problem",
} satisfies EntityPageEntry;
