import type { EntityPageEntry } from "../types";

export default {
  slug: "langgraph",
  name: "LangGraph",
  title: "LangGraph Development Services: Stateful AI Workflows",
  h1: "LangGraph development services for workflows that pause and resume",
  metaTitle: "LangGraph Development Services | Torq Studio",
  metaDescription:
    "LangGraph development services for stateful AI workflows with checkpoints, human approval, branching and recovery, built so runs can be traced and tested.",
  focusKeyword: "langgraph development services",
  secondaryKeywords: [
    "LangGraph consulting",
    "stateful AI agents",
    "human in the loop workflow",
    "agent orchestration",
    "LangGraph checkpointing",
    "multi-agent systems",
  ],
  targetAudience:
    "Teams whose AI processes involve several steps, approvals, waiting periods or recovery from failure, beyond what a single agent loop can manage safely",
  eyebrow: "TECHNOLOGY · LANGGRAPH",
  subheading:
    "We design LangGraph workflows where the steps are explicit, state is saved after each one, people can review before anything consequential happens and a failed run continues instead of starting again.",
  takeaways: [
    "LangGraph models a process as nodes and edges over shared state, so control flow is written in code instead of being left to a prompt.",
    "Persisted checkpoints enable resumption, approvals and inspection, but they also mean steps can run again and side effects must be idempotent.",
    "Keep state small and explicit, and plan for graph changes while older runs are still waiting.",
    "Use it when you need branching, waiting or recovery. A plain function or a simple tool loop is better for short, linear tasks.",
  ],
  sections: [
    {
      heading: "The problem LangGraph solves",
      bodyHtml: `
<p>A simple agent loop asks a model what to do, does it and repeats. That works for a short lookup. It struggles when a process must follow defined stages, wait for a manager, survive a server restart or show an auditor exactly how a decision was reached.</p>
<p>LangGraph is an open-source library, for Python and JavaScript or TypeScript, that expresses such processes as a graph. Each node is a function. Edges, including conditional ones, decide what runs next. A shared state object carries information between them. Models appear inside some nodes, while others are ordinary code.</p>

<h3>Core concepts</h3>
<ul>
  <li><strong>State.</strong> A typed structure holding what the run knows, with rules for how updates merge.</li>
  <li><strong>Nodes.</strong> Units of work: retrieve, classify, draft, validate, send.</li>
  <li><strong>Edges.</strong> Fixed or conditional transitions, including loops.</li>
  <li><strong>Checkpointer.</strong> Saves state per thread as the graph progresses.</li>
  <li><strong>Interrupts.</strong> Pause the run and wait for outside input before continuing.</li>
  <li><strong>Subgraphs.</strong> Reusable pieces with their own internal flow.</li>
</ul>

<h3>Relationship to LangChain</h3>
<p>LangGraph can be used on its own with any model SDK. <a href="/technologies/langchain">LangChain</a> agents are built on it, so teams often begin there and drop down to an explicit graph for the parts that need firm control.</p>
`,
    },
    {
      heading: "Deciding whether you need a graph",
      bodyHtml: `
<p>Graphs add concepts your team must learn. The benefit has to be real.</p>

<h3>Good signals</h3>
<ul>
  <li>The process has distinct stages with rules about moving between them.</li>
  <li>A person must approve, correct or add information part way through.</li>
  <li>Runs may take hours or days.</li>
  <li>Repeating completed work after a failure would be costly or harmful.</li>
  <li>Several branches can run in parallel and their results combine.</li>
</ul>

<h3>Poor signals</h3>
<ul>
  <li>The task is one prompt, or two in a row.</li>
  <li>No model is involved and an existing workflow engine or job queue already fits.</li>
  <li>The team wants a multi-agent design because it sounds advanced.</li>
</ul>

<h3>Alternatives</h3>
<table>
  <thead><tr><th>Option</th><th>Strength</th><th>Limit</th></tr></thead>
  <tbody>
    <tr><td>Plain code with a queue</td><td>Familiar and few dependencies</td><td>You build pause and resume yourself</td></tr>
    <tr><td>Durable execution engine such as Temporal</td><td>Strong reliability across any workload</td><td>Extra infrastructure, AI patterns are yours to write</td></tr>
    <tr><td>Cloud state machine service</td><td>Managed and integrated</td><td>Tied to one provider, awkward for tight model loops</td></tr>
    <tr><td>LangGraph</td><td>State, interrupts and streaming suited to agents</td><td>Framework concepts and upgrade care</td></tr>
  </tbody>
</table>
<p>These can be combined. A durable engine may own the long business process and call a small graph for the reasoning step.</p>
`,
    },
    {
      heading: "Designing state and control flow",
      bodyHtml: `
<p>Most graph problems are state problems. A state object that collects every message, document and intermediate result becomes slow to save and impossible to reason about.</p>

<h3>State guidelines</h3>
<ul>
  <li>Store identifiers and decisions, and keep large files in object storage.</li>
  <li>Give each field one owner where possible.</li>
  <li>Define merge behaviour for any field that parallel branches update.</li>
  <li>Keep secrets and access tokens out of state, since it is persisted.</li>
</ul>

<h3>Code routing versus model routing</h3>
<p>If a rule can be written, write it. Routing a claim above an approval limit to a supervisor should be a comparison in code. Use a model to route only where the input is genuinely ambiguous, have it choose from a fixed set of values and give unclear cases their own path to a person.</p>

<h3>Loops need exits</h3>
<p>A draft and critique cycle can continue forever. Count attempts in state, set a recursion limit and define what happens when the limit is reached. Ending with a clear handover to a person is better than an exception.</p>

<h3>One agent or several</h3>
<p>Splitting work between a coordinator and specialists can keep each context focused. It also multiplies model calls and makes errors harder to trace. We would start with one graph and a few nodes, and split only when tests show that instructions or tools are interfering with one another.</p>
`,
    },
    {
      heading: "Persistence, resumption and side effects",
      bodyHtml: `
<p>Checkpointing is the main reason to use LangGraph, and it is where subtle bugs live.</p>

<h3>Production persistence</h3>
<p>The in-memory checkpointer is for development. Production needs a database-backed one, commonly on <a href="/technologies/postgresql">PostgreSQL</a>. Plan retention, encryption, backups and deletion on request, because checkpoints can contain customer data. Ensure a thread identifier cannot be used to read another customer's run.</p>

<h3>Re-execution is normal</h3>
<p>When a run resumes after an interrupt, the node containing the interrupt runs again from its beginning. A payment or email placed before the pause in that same node would happen twice.</p>
<ol>
  <li>Put side effects in their own nodes, after approvals.</li>
  <li>Use idempotency keys derived from the run and the action.</li>
  <li>Record external references in state so a retry can check what already happened.</li>
  <li>Set retry policies per node, retrying transient faults and not validation errors.</li>
</ol>

<h3>Changing a live graph</h3>
<p>A run paused yesterday may resume on code deployed today. Renaming a node or changing the state shape can strand it. Add fields with defaults, keep old nodes until their runs drain or version the graph so each thread finishes on the definition it started with.</p>
`,
    },
    {
      heading: "Human review and user experience",
      bodyHtml: `
<p>Approval steps only protect you if the reviewer can make a real decision.</p>

<h3>A useful review screen shows</h3>
<ul>
  <li>The proposed action in plain language, with the exact values.</li>
  <li>The source material the proposal relied on.</li>
  <li>Options to approve, edit, reject with a reason or send back.</li>
  <li>Who else has acted on this run.</li>
</ul>

<h3>Waiting well</h3>
<p>A paused run holds no server thread, but the business still needs reminders, escalation and expiry. Build a queue of pending items and decide what happens when nobody responds. On resume, recheck that the facts are still true: the price, the stock or the account status may have changed.</p>

<h3>Streaming progress</h3>
<p>Graphs can stream node updates and model tokens, so users see which stage is running. Show meaningful stage names instead of internal node identifiers. A web front end in <a href="/technologies/next-js">Next.js</a> or a similar framework can consume these events through your own API, which also enforces who may view them.</p>

<h3>Authorisation</h3>
<p>The person resuming a run must be checked at that moment. A link to an approval is not proof of permission.</p>
`,
    },
    {
      heading: "Testing, tracing and running in production",
      bodyHtml: `
<p>Explicit structure makes graphs more testable than free-form agents. Use that advantage.</p>

<h3>Testing approach</h3>
<ul>
  <li>Test nodes as ordinary functions with fixed state.</li>
  <li>Test routing with model calls replaced by fixed answers, covering every branch.</li>
  <li>Test interrupt and resume, including rejection and duplicate submission.</li>
  <li>Kill a worker mid-run in a test environment and confirm recovery behaves as expected.</li>
  <li>Evaluate model-dependent nodes separately with labelled cases.</li>
</ul>

<h3>Observability</h3>
<p>Trace each run with its path through the graph, timings, token use and errors. LangSmith offers this, and other tracing tools can be used. Alert on stuck threads, rising loop counts and approval queues that keep growing.</p>

<h3>Deployment</h3>
<p>You can host the library inside your own service on Docker containers with a database and workers, which gives full control and leaves scaling to you. Managed deployment through LangSmith provides runtime features such as task queues and thread management for a fee. Compare data location, cost and operating effort before choosing.</p>

<h3>Model independence</h3>
<p>Nodes can use different providers. A small model may classify while a stronger one, such as a <a href="/technologies/claude">Claude</a> model, handles the difficult drafting step. Keep those choices in configuration.</p>
`,
    },
    {
      heading: "An example design and how we would work",
      bodyHtml: `
<p>Consider a supplier invoice process, as an illustration of method. A node extracts fields from the document. A code node matches them against the purchase order. Matches within tolerance proceed; differences go to a model node that drafts an explanation, then to an interrupt where a buyer decides. A final node posts to the accounting system using an idempotency key.</p>

<h3>Why this shape</h3>
<p>The matching rule is code, so it can be tested and explained. The model only handles reading and wording. The expensive mistake, posting wrongly or twice, is guarded by approval and idempotency.</p>

<h3>Engagement steps</h3>
<ul>
  <li>Map the current process with the people who do it, including exceptions.</li>
  <li>Mark which decisions are rules, which need judgement and which need authority.</li>
  <li>Build the happy path end to end, then add branches from real cases.</li>
  <li>Run beside the manual process before it takes over any action.</li>
</ul>
<p>This kind of work often sits inside a larger <a href="/solutions/build-workflow-automation-platform">workflow automation platform</a> or an internal tool. For the business case, our article on <a href="/blog/ai-workflow-automation-for-business">AI workflow automation</a> is a useful starting point.</p>
`,
    },
  ],
  featuresHeading: "What our LangGraph development covers",
  features: [
    {
      title: "Workflow graph design",
      description:
        "Clear stages, typed state and routing rules that separate deterministic logic from model judgement.",
    },
    {
      title: "Durable persistence",
      description:
        "Database-backed checkpoints with retention, tenant isolation and recovery behaviour that has been tested.",
    },
    {
      title: "Human approval flows",
      description:
        "Interrupts, review queues, escalation and permission checks for actions that matter.",
    },
    {
      title: "Safe side effects",
      description:
        "Idempotent actions, per-node retry policies and records that prevent duplicate payments or messages.",
    },
    {
      title: "Tracing and tests",
      description:
        "Branch coverage with fixed model responses, evaluation of model nodes and traces of every run.",
    },
    {
      title: "Deployment and upgrades",
      description:
        "Self-hosted or managed deployment, with a plan for changing graphs while runs are still open.",
    },
  ],
  process: [
    {
      title: "Map the process",
      description:
        "We document stages, exceptions, approvals and what must never happen, together with your operators.",
    },
    {
      title: "Model state and routes",
      description:
        "We define the state schema, nodes and edges and decide where a model is actually needed.",
    },
    {
      title: "Build with persistence",
      description:
        "We implement the graph against a real database from the start so resume and retry are exercised early.",
    },
    {
      title: "Shadow and verify",
      description:
        "The workflow runs alongside the current process, with differences reviewed before it acts on its own.",
    },
    {
      title: "Operate and evolve",
      description:
        "We monitor queues and failures, version the graph and hand over runbooks to your team.",
    },
  ],
  faqs: [
    {
      question: "Is LangGraph only for multi-agent systems?",
      answer:
        "No. Many useful graphs have a single model step surrounded by ordinary code and an approval. The value is in explicit control flow, saved state and the ability to pause. Multiple agents are one pattern it supports, and often not the first one you should try.",
    },
    {
      question: "Do we need LangChain to use LangGraph?",
      answer:
        "No. LangGraph nodes are functions, so they can call any model SDK or service. LangChain's model and tool interfaces are convenient if you want them, especially when you expect to change providers, but they are not a requirement.",
    },
    {
      question: "What happens if the server restarts during a run?",
      answer:
        "With a durable checkpointer, the run can continue from the last saved step. Something still has to trigger that continuation, and the interrupted step may execute again, so actions with external effects need idempotency. We test this case deliberately instead of assuming it.",
    },
    {
      question: "How long can a workflow wait for approval?",
      answer:
        "The saved state can wait as long as your database retains it. Practically you should set reminders and an expiry, recheck key facts on resume and make sure a deployment in the meantime does not break compatibility with paused runs.",
    },
    {
      question: "Can LangGraph be used with TypeScript?",
      answer:
        "Yes, there is a JavaScript and TypeScript library alongside the Python one. Features and examples are not always identical, so verify the capabilities you depend on. We would choose the language your team already operates unless a specific need points the other way.",
    },
    {
      question: "How do you keep agent behaviour predictable?",
      answer:
        "Put rules in code, restrict model choices to fixed options, give each node only the tools it needs, limit loops and require approval for consequential actions. Then test each branch. Model output will still vary, but the paths it can take are bounded.",
    },
  ],
  ctaHeading: "Walk us through the process you want to make reliable",
} satisfies EntityPageEntry;
