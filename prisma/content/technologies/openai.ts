import type { EntityPageEntry } from "../types";

export default {
  slug: "openai",
  name: "OpenAI",
  title: "OpenAI Development Services: API Integration and AI Features",
  h1: "OpenAI development services for features that hold up in production",
  metaTitle: "OpenAI Development Services | Torq Studio",
  metaDescription:
    "OpenAI development services: API integration, structured outputs, tool calling, retrieval, evaluation and cost control, plus advice on when not to use it.",
  focusKeyword: "openai development services",
  secondaryKeywords: [
    "OpenAI API integration",
    "Responses API development",
    "function calling",
    "structured outputs",
    "retrieval augmented generation",
    "OpenAI cost optimisation",
  ],
  targetAudience:
    "Founders, product leads and engineering managers who want to add OpenAI-powered features to a product or internal system without unpredictable quality or bills",
  eyebrow: "TECHNOLOGY · OPENAI",
  subheading:
    "We integrate the OpenAI API into real products: typed outputs, controlled tool use, retrieval over your own data and the evaluation and monitoring that keep behaviour predictable after launch.",
  takeaways: [
    "Calling the API takes an afternoon. Validation, evaluation, cost limits and fallback behaviour are where most of the engineering effort goes.",
    "Use structured outputs and tool calling to turn free text into data your code can check, and never let model output execute anything without your own authorisation rules.",
    "Route work by difficulty: a small model for classification and extraction, a larger or reasoning model only where testing shows it earns its cost and latency.",
    "Keep prompts, model choice and provider calls behind one internal interface so that upgrades and provider changes are a tested change rather than a rewrite.",
  ],
  sections: [
    {
      heading: "What the OpenAI platform gives a product team",
      bodyHtml: `
<p>OpenAI offers hosted models behind an HTTP API, with official SDKs for common languages. You send instructions and input, and you receive text, structured data, images or audio back. There are no weights to host and no GPUs to manage, which is why teams can test an idea quickly.</p>
<p>The same convenience hides the hard part. A model is a probabilistic component. It will sometimes be wrong while sounding certain, and it can change in behaviour when you move between model families. Good OpenAI development treats it as an unreliable but very capable dependency and builds the surrounding system accordingly.</p>

<h3>The building blocks</h3>
<ul>
  <li><strong>Responses API.</strong> The interface OpenAI recommends for new work. It handles multi-turn input, tool use and hosted tools in one request shape. The older Chat Completions interface remains widely used, while the Assistants API has been retired in favour of Responses.</li>
  <li><strong>Structured outputs.</strong> You supply a JSON schema and the response is constrained to match it.</li>
  <li><strong>Function calling.</strong> The model proposes a call to one of your functions with arguments, and your code decides whether to run it.</li>
  <li><strong>Embeddings.</strong> Text turned into vectors for semantic search, clustering and de-duplication.</li>
  <li><strong>Speech and realtime.</strong> Transcription, speech generation and low-latency voice conversations.</li>
  <li><strong>Batch processing.</strong> Asynchronous jobs at a lower price for work that does not need an immediate answer.</li>
</ul>

<h3>Where it fits well</h3>
<p>Extraction from messy documents, drafting that a person reviews, classification and routing, search across internal knowledge, support assistance and natural-language front ends to existing APIs are all strong candidates. If your plan is broader than one feature, our <a href="/services/ai-development">AI development</a> service covers the wider design.</p>
`,
    },
    {
      heading: "When OpenAI is the wrong tool",
      bodyHtml: `
<p>Saying no early saves money. We look for the following before recommending any language model.</p>

<h3>Cases where plain software wins</h3>
<ul>
  <li><strong>Exact rules.</strong> Tax calculations, eligibility checks, pricing and permission logic belong in code that can be unit tested.</li>
  <li><strong>Exact retrieval.</strong> Looking up an order by number is a database query, not a generation task.</li>
  <li><strong>Stable, narrow classification.</strong> With plenty of labelled history, a small conventional model can be cheaper, faster and easier to explain.</li>
  <li><strong>Hard latency budgets.</strong> A network round trip to a hosted model will not fit inside a keystroke handler or a control loop.</li>
</ul>

<h3>Cases where a hosted model is restricted</h3>
<p>Some contracts or regulations forbid sending certain data to an external processor, or require processing in a particular region. Read the current data usage, retention and residency terms for your account type instead of relying on a blog post. OpenAI states that API data is not used to train its models by default, but retention and regional options depend on agreement and configuration. Where those terms are not enough, options include accessing models through your existing cloud provider or running an open-weight model on your own infrastructure, which shifts the operating burden to you.</p>

<h3>Alternatives worth testing</h3>
<p>The honest way to choose between <a href="/technologies/claude">Claude</a>, <a href="/technologies/gemini">Gemini</a>, OpenAI and open-weight models is to run your own task set through each and compare quality, latency and cost. Public leaderboards rarely reflect your documents, your tone or your edge cases. We would keep the provider behind a thin adapter so this comparison can be repeated later.</p>
`,
    },
    {
      heading: "Architecture for an OpenAI integration",
      bodyHtml: `
<p>The API key never goes into a browser or mobile app. Requests pass through your own backend, which authenticates the user, applies limits, assembles context and records what happened.</p>

<h3>Layers we would put in place</h3>
<ol>
  <li><strong>Gateway.</strong> Authentication, per-user and per-tenant rate limits, request size caps and spend budgets.</li>
  <li><strong>Context builder.</strong> Fetches only the records the current user may see and formats them for the prompt.</li>
  <li><strong>Model client.</strong> A single module holding prompts, model selection, timeouts, retries with backoff and streaming.</li>
  <li><strong>Output validator.</strong> Schema checks plus business checks, such as whether a referenced invoice exists.</li>
  <li><strong>Action executor.</strong> Runs approved tool calls with idempotency keys and an audit trail.</li>
</ol>

<h3>Choosing an interaction style</h3>
<table>
  <thead><tr><th>Pattern</th><th>Use it when</th><th>Watch for</th></tr></thead>
  <tbody>
    <tr><td>Single request</td><td>Extraction, summarising, classification</td><td>Inputs longer than you assumed</td></tr>
    <tr><td>Streaming</td><td>A person is waiting and reading</td><td>Partial output shown before checks run</td></tr>
    <tr><td>Queued job</td><td>Long documents or many records</td><td>Retry storms and duplicate work</td></tr>
    <tr><td>Batch API</td><td>Backfills and overnight processing</td><td>Delayed results and partial failures</td></tr>
    <tr><td>Tool loop or agent</td><td>Steps depend on earlier results</td><td>Unbounded iterations and side effects</td></tr>
  </tbody>
</table>

<h3>Conversation state</h3>
<p>The platform can hold conversation state for you, or your database can. Owning it yourself costs some code but gives you deletion, export, tenant isolation and freedom to switch providers. For most business products we would start there. The backend itself can be written in Node.js or Python, both of which have official SDK support.</p>
`,
    },
    {
      heading: "Structured outputs and tool calling done safely",
      bodyHtml: `
<p>Most useful features end in data or an action, not a paragraph. That is where careful design matters.</p>

<h3>Schemas are a contract, not a guarantee of truth</h3>
<p>A schema ensures that a total is a number and a status is one of your allowed values. It cannot ensure the total was read correctly from the scan. Add cross-checks: do line items add up, does the supplier exist, is the date plausible? Give the schema an explicit way to say a value is missing or unclear, otherwise the model is pushed to invent one. Handle refusals and truncated responses as separate outcomes.</p>

<h3>Designing functions the model can use</h3>
<ul>
  <li>Give each function one clear job and describe when it should and should not be called.</li>
  <li>Prefer enumerated values and identifiers over free-text arguments.</li>
  <li>Never accept a tenant or user identifier from the model. Take it from the authenticated session.</li>
  <li>Return compact results, because everything returned is sent back into the context and paid for.</li>
  <li>Require human confirmation for payments, deletions, outbound messages and permission changes.</li>
</ul>

<h3>Prompt injection</h3>
<p>Any text the model reads, including emails, web pages and uploaded files, may contain instructions written by an attacker. No prompt wording reliably prevents this. The defence is structural: limit what tools can do, separate reading untrusted content from performing privileged actions, and check every call against the same authorisation rules as a normal request. Our approach to broader agent design is described on the <a href="/services/ai-agent-development">AI agent development</a> page.</p>

<h3>Hosted tools or your own</h3>
<p>Hosted tools such as web search, file search and code execution remove plumbing. They also give you less control over ranking, chunking, logging and data location. Use them for prototypes and low-sensitivity work, and build your own when those controls matter.</p>
`,
    },
    {
      heading: "Retrieval, fine-tuning and prompt design",
      bodyHtml: `
<p>Teams often ask to train the model on their data. Usually the need is different: the model should read the right passage at the moment of the question.</p>

<h3>Retrieval first</h3>
<p>Retrieval augmented generation indexes your content, finds relevant passages and places them in the prompt. The quality ceiling is set by parsing and search, not by the model. Tables lose structure, scanned pages need text recognition, outdated versions compete with current ones and access rules must be applied before retrieval, not after generation. Combining keyword and vector search helps with product codes and names that embeddings handle poorly. A database you already run, such as PostgreSQL with a vector extension, is often enough at the start.</p>

<h3>Prompt design</h3>
<p>State the role, the task, the inputs, the output shape and what to do when information is missing. Put stable instructions at the start of the request so prompt caching can reuse them. Keep prompts in version control and change them the way you change code, with tests.</p>

<h3>Fine-tuning, with caution</h3>
<p>Fine-tuning can shape style or a narrow classification behaviour. It does not reliably add facts, and it creates a model you must re-evaluate and maintain. Availability of fine-tuning options changes, so confirm the current position in OpenAI's documentation before planning around it. In most projects better retrieval and clearer prompts come first.</p>
`,
    },
    {
      heading: "Evaluation, monitoring, cost and latency",
      bodyHtml: `
<p>Without evaluation, every prompt change is a guess. We would agree what a correct answer looks like before building much.</p>

<h3>An evaluation loop that works</h3>
<ol>
  <li>Collect real inputs, including awkward and hostile ones, with sensitive details removed.</li>
  <li>Write expected results or grading rules with someone who knows the domain.</li>
  <li>Score automatically where possible, such as exact fields or required citations, and review the rest by hand.</li>
  <li>Run the set before every prompt, model or retrieval change.</li>
  <li>Feed production failures back into the set.</li>
</ol>

<h3>Cost and latency levers</h3>
<ul>
  <li>Send less context: trim history, rank retrieved passages and drop boilerplate.</li>
  <li>Use the smallest model that passes your evaluation for each step.</li>
  <li>Set output limits and reasoning effort deliberately where the model supports it.</li>
  <li>Cache answers to repeated, non-personalised questions in your own layer.</li>
  <li>Move non-urgent work to batch processing.</li>
  <li>Alert on spend per feature and per tenant, not only on the monthly invoice.</li>
</ul>

<h3>Failure modes we plan for</h3>
<p>Rate limits, timeouts, provider incidents, model retirement, silently truncated answers, retry loops that multiply cost and logs that capture personal data. Each needs a defined behaviour. A feature should degrade to a manual path or a clear message, not to a spinner that never ends. Practices for doing this are covered in our article on <a href="/blog/how-to-evaluate-an-ai-feature-before-you-ship-it">evaluating an AI feature before you ship it</a>.</p>
`,
    },
    {
      heading: "How an engagement runs",
      bodyHtml: `
<p>We would start with one workflow where the value is clear and mistakes are recoverable. Broad assistants that do everything are hard to test and hard to trust.</p>

<h3>What we need from you</h3>
<ul>
  <li>Realistic example inputs and the decisions people currently make from them.</li>
  <li>Data rules: what may leave your systems, where it may be processed and how long it may be kept.</li>
  <li>Someone who can judge whether an answer is right.</li>
  <li>Access to the APIs or databases the feature must read or update.</li>
</ul>

<h3>What you would receive</h3>
<p>A working integration in your codebase, the evaluation set and scripts, prompt and configuration files under version control, dashboards for usage and errors and a short runbook covering model upgrades and incidents. Your team should be able to change a prompt and know within minutes whether it made things better or worse.</p>

<h3>Scope and cost</h3>
<p>Effort depends on data quality, the number of systems involved, how much review the workflow needs and your compliance position. Running cost depends on volume, context length and model choice, so we would measure it on your own inputs during the first stage rather than estimate from price lists. If you are still deciding whether AI belongs in the product at all, start with a conversation through our <a href="/services/ai-consulting">AI consulting</a> service.</p>
`,
    },
  ],
  featuresHeading: "What our OpenAI work covers",
  features: [
    {
      title: "API integration",
      description:
        "A backend module for the Responses API with streaming, timeouts, retries, rate limiting and key handling kept off client devices.",
    },
    {
      title: "Structured extraction",
      description:
        "Schema-constrained outputs with business validation and a review queue for documents and messages the system cannot read confidently.",
    },
    {
      title: "Tool calling",
      description:
        "Narrow, permission-checked functions that let the model work with your systems, with confirmation steps for anything hard to undo.",
    },
    {
      title: "Retrieval over your content",
      description:
        "Parsing, chunking, hybrid search and access filtering so answers are grounded in current documents the user is allowed to see.",
    },
    {
      title: "Evaluation harness",
      description:
        "A repeatable test set and scoring scripts so prompt and model changes are compared on evidence before release.",
    },
    {
      title: "Cost and usage controls",
      description:
        "Per-feature budgets, token and latency dashboards, caching and model routing to keep spend visible and bounded.",
    },
  ],
  process: [
    {
      title: "Pick the workflow",
      description:
        "We choose one task, define what a good result is and check that data rules allow a hosted model.",
    },
    {
      title: "Prototype against real inputs",
      description:
        "We build a thin version and an evaluation set, then compare models and approaches on quality, speed and cost.",
    },
    {
      title: "Harden the integration",
      description:
        "We add validation, permissions, retries, limits, logging and a fallback path for when the model cannot help.",
    },
    {
      title: "Release gradually",
      description:
        "A small group uses the feature first, their corrections are recorded and failures are added to the evaluation set.",
    },
    {
      title: "Hand over",
      description:
        "We document prompts, dashboards and upgrade steps so your team can maintain the feature confidently.",
    },
  ],
  faqs: [
    {
      question: "Will OpenAI train on our business data?",
      answer:
        "OpenAI says data sent through its API is not used for training by default. Retention periods, regional processing and any special agreements are separate matters that depend on your account and settings, so confirm the current terms with your legal or compliance team before sending sensitive records, and send only what the task needs.",
    },
    {
      question: "Should we use the Responses API or Chat Completions?",
      answer:
        "For new work, the Responses API is the recommended choice because tool use and newer capabilities are designed around it. An existing Chat Completions integration that works does not need an urgent rewrite. We would wrap it behind an internal interface, add evaluation and migrate when there is a concrete benefit.",
    },
    {
      question: "Can you stop the model from making things up?",
      answer:
        "Not completely. Retrieval, clear instructions, permission to say the answer is unknown, citations and validation against your own records all reduce errors. For decisions with real consequences, keep a person in the loop and design the screen so checking the source is quick.",
    },
    {
      question: "How do we avoid being locked in to one provider?",
      answer:
        "Keep provider calls in one module, store conversation history and documents yourself, avoid building core behaviour on features only one vendor offers unless the benefit is worth it, and maintain an evaluation set. Switching then means writing an adapter and rerunning tests, though prompts usually need some adjustment.",
    },
    {
      question: "Do we need an agent framework?",
      answer:
        "Many features need only one or two well-designed requests. A tool loop written in ordinary code is often easier to debug than a framework. Frameworks or OpenAI's Agents SDK become useful when you have several tools, handoffs, approvals or long-running state to manage.",
    },
    {
      question: "What happens when a model is retired?",
      answer:
        "Hosted models are deprecated over time, so plan for it. Keep the model name in configuration, watch the deprecation notices, and run your evaluation set against the replacement before switching. Expect to adjust prompts, output limits and sometimes cost assumptions.",
    },
  ],
  ctaHeading: "Tell us the workflow you want OpenAI to help with",
} satisfies EntityPageEntry;
