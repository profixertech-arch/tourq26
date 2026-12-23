import type { EntityPageEntry } from "../types";

export default {
  slug: "claude",
  name: "Claude",
  title: "Claude Development Services: Anthropic API Integration",
  h1: "Claude development services for document-heavy and agentic work",
  metaTitle: "Claude Development Services | Anthropic API | Torq Studio",
  metaDescription:
    "Claude development services using the Anthropic API: long-document analysis, tool use, agents, prompt caching, evaluation and safe deployment in your product.",
  focusKeyword: "claude development services",
  secondaryKeywords: [
    "Anthropic API integration",
    "Claude tool use",
    "Claude agent development",
    "document analysis with AI",
    "prompt caching",
    "Claude on Amazon Bedrock",
  ],
  targetAudience:
    "Teams that need AI to read long documents, work through multi-step tasks or assist specialists, and want predictable behaviour and clear controls",
  eyebrow: "TECHNOLOGY · CLAUDE",
  subheading:
    "We build with Anthropic's Claude models: reading contracts and policies, reviewing code, running tool-using agents and drafting work that people check, with the guardrails and tests a business system needs.",
  takeaways: [
    "Claude is a strong candidate for long documents, careful instruction following and multi-step tool use, but your own evaluation should decide, not a reputation.",
    "Order matters for cost: keep tools, instructions and reference material stable at the start of each request so prompt caching can reuse them.",
    "An agent is only as safe as its tools. Narrow permissions, approval steps and iteration limits matter more than clever prompting.",
    "Claude can be used directly from Anthropic or through major cloud platforms, and feature availability differs between them, so check before you design.",
  ],
  sections: [
    {
      heading: "What Claude is good at, in practical terms",
      bodyHtml: `
<p>Claude is a family of models from Anthropic, offered in tiers that trade capability against speed and price. You reach them through the Messages API, with official SDKs for several languages. A request carries a system prompt, a list of messages and optionally a set of tools.</p>
<p>The model itself holds no memory between requests. Whatever it should know, you send, or you let it fetch through a tool. Much of the engineering is deciding what goes into that window and what stays out.</p>

<h3>Tasks where we would consider it first</h3>
<ul>
  <li><strong>Long-document review.</strong> Contracts, policies, tender packs and technical manuals, where the answer depends on clauses far apart from each other.</li>
  <li><strong>Grounded answers with citations.</strong> The API can return references to the passages it relied on, which makes human checking much faster.</li>
  <li><strong>Code understanding and change.</strong> Explaining unfamiliar modules, proposing edits and reviewing diffs.</li>
  <li><strong>Multi-step tool use.</strong> Investigating a support case, reconciling records or preparing a report from several systems.</li>
  <li><strong>Images and PDFs.</strong> Reading pages that mix text, tables and figures.</li>
</ul>

<h3>The tier decision</h3>
<p>A smaller model can classify, route and extract at low cost. A mid-tier model covers most interactive features. The most capable tier is for difficult reasoning and long autonomous tasks. We would pick per step, using measurements, and keep the model identifier in configuration so it can change without a code release.</p>
`,
    },
    {
      heading: "Where Claude is not the answer",
      bodyHtml: `
<p>A good design names the limits before building around them.</p>

<h3>Poor fits</h3>
<ul>
  <li>Arithmetic over large ledgers, deterministic validation and anything that must give identical output every time. Use code, and let the model call it if needed.</li>
  <li>High-volume, simple classification where a small conventional model or a rule would be cheaper.</li>
  <li>Offline or air-gapped environments, since Claude is a hosted model with no downloadable weights.</li>
  <li>Creating embeddings for search. Anthropic does not offer its own embedding model, so retrieval systems pair Claude with an embedding provider or an open model.</li>
</ul>

<h3>Alternatives to weigh</h3>
<p><a href="/technologies/openai">OpenAI</a> may suit you better if you need a broad set of speech and image generation features from one vendor. <a href="/technologies/gemini">Gemini</a> is attractive for teams deep in Google Cloud or working with audio and video input. Open-weight models make sense when data cannot leave your infrastructure and you can operate GPUs. None of these is a permanent choice if your application keeps the provider behind its own interface.</p>

<h3>Questions to settle first</h3>
<ol>
  <li>What happens to the business when an answer is wrong, and who notices?</li>
  <li>May this data be processed by the provider, and in which region?</li>
  <li>How fast must a response be for the user to tolerate it?</li>
  <li>Who will maintain the prompts and tests after launch?</li>
</ol>
`,
    },
    {
      heading: "Context design and prompt caching",
      bodyHtml: `
<p>Large context windows tempt teams to paste in everything. That raises cost and latency and can bury the passage that matters.</p>

<h3>Deciding what to send</h3>
<ul>
  <li>If the reference material is small and stable, include all of it. This avoids a retrieval pipeline and its failure modes.</li>
  <li>If it is large or changes often, retrieve the relevant sections and include enough surrounding text to preserve meaning.</li>
  <li>For long documents, place the material before the question and ask the model to quote supporting passages before concluding.</li>
  <li>Label each document with its title, date and status so that a superseded policy is not treated as current.</li>
</ul>

<h3>How caching changes the architecture</h3>
<p>Prompt caching reuses a previously processed prefix. It is a prefix match, so a changed timestamp or reordered tool list near the start defeats it. Put tool definitions and system instructions first, keep them byte-for-byte stable, then add conversation turns at the end. Check the usage figures returned by the API to confirm cache reads are actually happening, because a silent miss only shows up on the invoice.</p>

<h3>Long conversations and long tasks</h3>
<p>Agents accumulate tool results. Options include returning shorter results from tools, clearing old ones, summarising earlier turns and saving notes to storage the agent can re-read. Each loses something, so test which loss your task can bear.</p>

<h3>Writing instructions</h3>
<p>Explain the purpose and the audience as well as the rule. A model told why a constraint exists applies it more sensibly than one given a list of capitalised commands. Describe what to do when the input does not cover the question.</p>
`,
    },
    {
      heading: "Tool use and agent architecture",
      bodyHtml: `
<p>With tool use, Claude proposes a call with structured arguments, your code executes it and the result goes back into the conversation. The model can repeat this until it has enough to answer.</p>

<h3>Choosing how much to build</h3>
<table>
  <thead><tr><th>Approach</th><th>You manage</th><th>Suits</th></tr></thead>
  <tbody>
    <tr><td>Single request</td><td>Prompt and validation</td><td>Summaries, extraction, drafting</td></tr>
    <tr><td>Code-driven workflow</td><td>Fixed steps with model calls</td><td>Known processes that must be repeatable</td></tr>
    <tr><td>Your own tool loop</td><td>Loop, limits, history, hosting</td><td>Product assistants needing fine control</td></tr>
    <tr><td>Agent SDK or hosted agents</td><td>Tools and policy</td><td>File and code tasks, long-running work</td></tr>
  </tbody>
</table>
<p>Pick the simplest row that does the job. A fixed workflow is easier to test than an agent, and most business processes are more fixed than they first appear.</p>

<h3>Tool design rules</h3>
<ul>
  <li>Describe each tool as you would to a new colleague, including when not to use it.</li>
  <li>Return clear errors so the model can correct its arguments instead of guessing.</li>
  <li>Enforce permissions in the tool, using the signed-in user's identity.</li>
  <li>Cap iterations, tokens and wall-clock time for every run.</li>
  <li>Require approval for irreversible actions and show the reviewer exactly what will happen.</li>
</ul>

<h3>Connecting to existing systems</h3>
<p>The <a href="/technologies/mcp">Model Context Protocol</a>, which Anthropic introduced and which is now an open standard, lets you expose a system once and use it from several AI applications. For a single product calling its own backend, ordinary tool definitions are simpler. Our <a href="/services/ai-agent-development">AI agent development</a> work covers both.</p>
`,
    },
    {
      heading: "Deployment routes, data handling and safety",
      bodyHtml: `
<p>Claude is available from Anthropic directly and through major cloud platforms, including Amazon Web Services, Google Cloud and Microsoft's Foundry. The choice is often made by procurement and data rules instead of by engineering.</p>

<h3>What differs between routes</h3>
<ul>
  <li><strong>Authentication and billing.</strong> A cloud route uses your existing identity and access controls and invoice.</li>
  <li><strong>Feature availability.</strong> New API features do not always appear everywhere at once, and some are exclusive to the direct API.</li>
  <li><strong>Region and retention.</strong> Terms differ, and certain models carry their own data retention requirements.</li>
  <li><strong>Limits.</strong> Quotas and rate limits are managed separately on each platform.</li>
</ul>
<p>Check the current platform documentation for the features you depend on before you commit. If you already run on <a href="/technologies/aws">AWS</a>, using the model through your cloud account can simplify review, provided the features you need are there.</p>

<h3>Refusals, errors and untrusted input</h3>
<p>Your code should read why a response stopped. It may have finished, hit the output limit, asked for a tool or declined the request. Treat each differently. Uploaded files and web content can carry instructions intended to redirect the model, so keep privileged tools away from steps that read untrusted material, and log every action with the input that led to it.</p>

<h3>Records and personal data</h3>
<p>Decide what you store from prompts and responses, who can read it and when it is deleted. Debug logs are a common place for confidential text to end up unnoticed.</p>
`,
    },
    {
      heading: "Evaluation, cost control and common failure modes",
      bodyHtml: `
<p>Model behaviour is tested with examples, not proven by reading the prompt. We would build the test set alongside the feature.</p>

<h3>What we measure</h3>
<ul>
  <li>Correctness of extracted fields or decisions against expert labels.</li>
  <li>Whether cited passages actually support the statement.</li>
  <li>For agents, whether the right tools were called in an acceptable order and nothing forbidden was attempted.</li>
  <li>Tokens, cache reads and time per completed task, not per request.</li>
</ul>

<h3>Controlling spend</h3>
<p>Thinking depth can be adjusted with an effort setting on current models, which is a direct trade between quality, latency and cost. Batch processing suits overnight work at a lower price. Per-user budgets stop one runaway session from consuming the month.</p>

<h3>Failures we design against</h3>
<ol>
  <li>An answer assembled from an outdated document that was never removed from the index.</li>
  <li>A tool result so large that later instructions are crowded out.</li>
  <li>An agent retrying a failing call until a limit stops it.</li>
  <li>Parameters that worked on one model being rejected after an upgrade.</li>
  <li>Reviewers approving everything because the approval screen gives no context.</li>
</ol>

<h3>Upgrading models</h3>
<p>Treat a new model as a dependency upgrade. Read the migration notes, rerun the test set, compare cost and remove prompt workarounds that were written for older behaviour. Newer models often need less forceful instruction.</p>
`,
    },
    {
      heading: "Working with us on a Claude project",
      bodyHtml: `
<p>We would begin with one workflow and a small group of users who know the subject well enough to judge the output.</p>

<h3>Early deliverables</h3>
<ul>
  <li>A written task definition with examples of good and unacceptable answers.</li>
  <li>A prototype running on your real documents, with sensitive details handled according to your rules.</li>
  <li>A comparison of model tiers on quality, latency and cost.</li>
  <li>A recommendation on workflow, tool loop or hosted agent, with reasons.</li>
</ul>

<h3>Then production</h3>
<p>Production work adds authentication, document ingestion, permissions, a review interface, monitoring and a runbook. The model call is a small part of this. A web interface in React with a backend in Python or TypeScript is a common shape, and we would follow your existing stack where you have one.</p>

<h3>Cost factors</h3>
<p>Document volume and messiness, number of integrations, level of human review and compliance requirements drive build effort. Running cost follows request volume, context size and model tier. We measure both on your material before you commit to scale. For related reading, see <a href="/blog/ai-governance-for-small-teams">AI governance for small teams</a>.</p>
`,
    },
  ],
  featuresHeading: "What our Claude development covers",
  features: [
    {
      title: "Document analysis",
      description:
        "Review and question-answering over long contracts, policies and manuals, with cited passages that a reviewer can open and check.",
    },
    {
      title: "Tool-using assistants",
      description:
        "Assistants that look up and update your systems through narrow tools that enforce the signed-in user's permissions.",
    },
    {
      title: "Agent workflows",
      description:
        "Multi-step automation with iteration limits, approval gates and a full record of every action taken.",
    },
    {
      title: "Caching and cost design",
      description:
        "Request layout that makes prompt caching effective, model tiering and batch processing for work that can wait.",
    },
    {
      title: "Cloud platform deployment",
      description:
        "Integration directly with Anthropic or through your cloud provider, chosen around data rules and the features you need.",
    },
    {
      title: "Testing and upgrades",
      description:
        "Task-specific evaluation sets and a repeatable routine for moving to newer models without surprises.",
    },
  ],
  process: [
    {
      title: "Define the judgement",
      description:
        "We write down what the model must decide or produce and what a subject expert would accept.",
    },
    {
      title: "Test on real material",
      description:
        "We run your documents and cases through candidate models and prompt designs, and record the failures.",
    },
    {
      title: "Build tools and review screens",
      description:
        "We add integrations, permissions, approval steps and an interface that makes checking the output easy.",
    },
    {
      title: "Pilot with experts",
      description:
        "A small group uses it on live work, their corrections feed the test set and limits are tuned.",
    },
    {
      title: "Operate and improve",
      description:
        "We monitor quality, spend and errors, and help your team handle model upgrades and new use cases.",
    },
  ],
  faqs: [
    {
      question: "Is Claude better than other models for documents?",
      answer:
        "It is a strong option for long and detailed material, but results depend on your document types and questions. Scan quality, tables and domain vocabulary can matter more than the choice of vendor. We recommend testing two or more providers on the same labelled examples before deciding.",
    },
    {
      question: "Do we need a vector database to use Claude?",
      answer:
        "Not always. If the reference material fits comfortably in a request and changes rarely, sending it with prompt caching is simpler. Retrieval becomes necessary when the collection is large, updated often or restricted differently for different users, and then an embedding model from another source is part of the design.",
    },
    {
      question: "Can Claude take actions in our systems?",
      answer:
        "Yes, through tools your application defines and executes. The model only proposes the call. Your code decides whether the user is allowed, whether approval is needed and whether to run it, so the same controls that protect your normal API protect the assistant.",
    },
    {
      question: "Should we use Claude directly or through our cloud provider?",
      answer:
        "Use the cloud route if procurement, identity management or region requirements favour it and it supports the features you need. Use the direct API if you want new capabilities as soon as they ship. Compare the current feature and data terms for each before choosing.",
    },
    {
      question: "How do you keep confidential information safe?",
      answer:
        "We send only what the task requires, filter documents by the user's permissions before they reach the model, restrict what is logged and set deletion rules. Provider terms on retention and training should be reviewed by your own team for the specific account and platform.",
    },
    {
      question: "What is the difference between the API and the Agent SDK?",
      answer:
        "The API gives you model responses and tool requests, and your code runs the loop. The Agent SDK packages a ready-made loop with file, shell and search tools that you host yourself. The second suits coding and file tasks, while product features often want the tighter control of the API.",
    },
  ],
  ctaHeading: "Bring us the documents or tasks you want Claude to handle",
} satisfies EntityPageEntry;
