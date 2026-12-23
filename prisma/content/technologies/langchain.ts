import type { EntityPageEntry } from "../types";

export default {
  slug: "langchain",
  name: "LangChain",
  title: "LangChain Development Services: RAG and Agent Applications",
  h1: "LangChain development services without the unnecessary layers",
  metaTitle: "LangChain Development Services | Torq Studio",
  metaDescription:
    "LangChain development services for retrieval and agent apps in Python or TypeScript, plus refactoring of brittle chains and honest advice on when to skip it.",
  focusKeyword: "langchain development services",
  secondaryKeywords: [
    "LangChain consulting",
    "RAG application development",
    "LangChain agents and middleware",
    "LangSmith tracing",
    "LangChain migration",
    "LLM application framework",
  ],
  targetAudience:
    "Engineering leads starting an LLM application, or maintaining a LangChain prototype that has become hard to debug, upgrade or trust",
  eyebrow: "TECHNOLOGY · LANGCHAIN",
  subheading:
    "We build LangChain applications in Python or TypeScript where the framework saves real work, rescue prototypes that have grown tangled and say so plainly when a direct API call would serve you better.",
  takeaways: [
    "LangChain is most valuable for its integrations, its model-agnostic interfaces and a ready agent loop that you can extend with middleware.",
    "For one prompt and one model, the provider's own SDK is usually clearer than a framework.",
    "Trace every run and keep a test set. Without them, a layered application is very difficult to diagnose.",
    "Pin versions, isolate framework code behind your own functions and treat upgrades as planned work.",
  ],
  sections: [
    {
      heading: "What LangChain is and what changed",
      bodyHtml: `
<p>LangChain is an open-source framework for building applications around language models, available for Python and JavaScript or TypeScript. It gives common interfaces for chat models, messages, tools, embeddings, vector stores and document loaders, with separate integration packages for the many providers.</p>
<p>The framework has been reorganised over time. The current design centres on an agent that calls a model and tools in a loop, with middleware hooks around each step, and it runs on <a href="/technologies/langgraph">LangGraph</a> underneath. Many older tutorials show chain classes and memory helpers that have since moved to a legacy package or been replaced. That gap between search results and current practice is a frequent source of confusion.</p>

<h3>The parts you will meet</h3>
<ul>
  <li><strong>Core abstractions</strong> for models, messages, prompts and runnables that compose.</li>
  <li><strong>Agents and middleware</strong> for tool use, summarising history, approvals, retries and limits.</li>
  <li><strong>Integration packages</strong> for model providers, databases and file formats.</li>
  <li><strong>Text splitters and retrievers</strong> for retrieval augmented generation.</li>
  <li><strong>LangSmith</strong>, a separate commercial product for tracing and evaluation, which is optional.</li>
</ul>

<h3>What it is not</h3>
<p>It is not a model, a hosting platform or a quality guarantee. The answers are only as good as your data, prompts and testing.</p>
`,
    },
    {
      heading: "Should you use LangChain at all?",
      bodyHtml: `
<p>This is the first question we would answer, because removing a framework later costs more than not adding it.</p>

<h3>Reasons to use it</h3>
<ul>
  <li>You expect to compare or switch model providers and want one interface.</li>
  <li>You need loaders and vector store connectors that already exist.</li>
  <li>You want a tool-using agent with approvals, summarisation and retries without writing the loop.</li>
  <li>Your team intends to move into LangGraph for more complex control flow.</li>
</ul>

<h3>Reasons to skip it</h3>
<ul>
  <li>The feature is a single request with a schema. The provider SDK for <a href="/technologies/openai">OpenAI</a>, Claude or Gemini is shorter and easier to read.</li>
  <li>You depend on the newest provider-specific parameters, which a shared abstraction may expose late or awkwardly.</li>
  <li>Your team values a small dependency tree and predictable upgrades above convenience.</li>
  <li>The flow is deterministic and already expressed well as ordinary functions.</li>
</ul>

<h3>Other options</h3>
<p>Alternatives include provider agent SDKs, retrieval-focused libraries such as LlamaIndex, typed libraries such as Pydantic AI, the Vercel AI SDK for TypeScript interfaces and plain code. The right one depends on whether your hard problem is retrieval, control flow, types or user interface. We would prototype the risky part in the simplest form before adopting anything.</p>
`,
    },
    {
      heading: "Architecture that keeps the framework contained",
      bodyHtml: `
<p>The maintainable LangChain applications we would aim for treat it as a library used in one area, not as the shape of the whole system.</p>

<h3>Boundaries</h3>
<ol>
  <li>Your web or job layer calls your own functions, such as answer question or classify ticket, with typed inputs and outputs.</li>
  <li>Inside those functions, LangChain composes the model, retriever and tools.</li>
  <li>Business rules, permissions and persistence stay in your domain code and database.</li>
  <li>Tools are thin wrappers over existing services that already enforce authorisation.</li>
</ol>

<h3>Why this pays off</h3>
<p>Upgrades affect one folder. Tests can replace the whole AI layer with a stub. If a part of the framework stops serving you, you can replace it without touching controllers or the data model.</p>

<h3>Serving the application</h3>
<p>Python teams commonly expose these functions through FastAPI, with long ingestion jobs on a task queue. TypeScript teams can keep everything in one NestJS or Next.js codebase. Either way, stream responses where a person is waiting, set timeouts on every external call and make ingestion idempotent so a retried job does not duplicate documents.</p>

<h3>State and memory</h3>
<p>Conversation history needs a deliberate design: where it is stored, how it is trimmed, who can read it and how it is deleted. A checkpointer backed by a real database is suitable for production; an in-memory one is only for experiments.</p>
`,
    },
    {
      heading: "Building retrieval that answers correctly",
      bodyHtml: `
<p>Retrieval is where LangChain is most often used and most often disappoints. The default loader, splitter and similarity search can be assembled quickly, and then the answers are mediocre. The fix is rarely a different framework.</p>

<h3>Ingestion</h3>
<ul>
  <li>Parse each format properly and keep headings, tables and page numbers.</li>
  <li>Split along document structure, not only by character count.</li>
  <li>Store metadata for source, date, version, owner and access group.</li>
  <li>Handle updates and deletions, so withdrawn content disappears from answers.</li>
</ul>

<h3>Query time</h3>
<ul>
  <li>Filter by permission and metadata before ranking.</li>
  <li>Combine keyword and vector search for names, codes and exact phrases.</li>
  <li>Rerank candidates when the first pass is noisy.</li>
  <li>Rewrite follow-up questions so they make sense without the chat history.</li>
  <li>Instruct the model to cite sources and to say when nothing relevant was found.</li>
</ul>

<h3>Test retrieval separately</h3>
<p>For a set of real questions, record which passages should be found. Measure that before judging the generated prose. If the right passage is never retrieved, no prompt will save the answer. Our explainer on <a href="/blog/rag-explained-for-business-leaders">retrieval augmented generation</a> gives the non-technical view for stakeholders.</p>

<h3>Choosing a store</h3>
<p>Start with what your team already operates. PostgreSQL with pgvector covers many cases and keeps data and permissions together. A dedicated vector service is justified by scale, filtering needs or operational preference.</p>
`,
    },
    {
      heading: "Agents, tools and middleware",
      bodyHtml: `
<p>An agent lets the model decide which tool to call next. That flexibility helps with open questions and hurts with processes that must happen the same way every time.</p>

<h3>Writing good tools</h3>
<p>The function name, description and argument schema are the model's only documentation. Keep them precise. Return short, relevant results and readable error messages. Do not expose a general database query or shell tool to a user-facing agent.</p>

<h3>Middleware worth using</h3>
<ul>
  <li><strong>Human approval</strong> before tools that write, send or spend.</li>
  <li><strong>Call limits</strong> to stop loops.</li>
  <li><strong>History summarisation</strong> for long conversations.</li>
  <li><strong>Retry and fallback</strong> for provider errors.</li>
  <li><strong>Redaction</strong> of personal data before it leaves your boundary.</li>
</ul>

<h3>When the agent loop is not enough</h3>
<p>If you need branching that you define, parallel steps, pauses that last days or recovery after a crash, move that workflow into LangGraph. Forcing such logic into prompts makes behaviour unpredictable. Our <a href="/services/ai-agent-development">AI agent development</a> page explains how we decide between a workflow and an agent.</p>

<h3>Prompt injection</h3>
<p>Retrieved documents and tool output can contain hostile instructions. The framework does not remove that risk. Limit tool powers, check authorisation in code and keep a record of what was read before each action.</p>
`,
    },
    {
      heading: "Rescuing and upgrading an existing codebase",
      bodyHtml: `
<p>Many enquiries about LangChain start with a prototype that worked in a demonstration and now cannot be changed safely.</p>

<h3>Symptoms we would look for</h3>
<ul>
  <li>Unpinned packages and imports from deprecated paths.</li>
  <li>Prompts scattered through the code, some hidden in library defaults.</li>
  <li>No record of what was actually sent to the model.</li>
  <li>Chains nested so deeply that an error message does not point to a cause.</li>
  <li>Token use that nobody can attribute to a feature.</li>
  <li>Documents indexed once with no refresh process.</li>
</ul>

<h3>A safe order of work</h3>
<ol>
  <li>Add tracing so you can see real requests and responses.</li>
  <li>Capture current behaviour in a test set, including known failures.</li>
  <li>Pin dependencies and fix security warnings.</li>
  <li>Wrap the AI layer behind your own functions.</li>
  <li>Upgrade or replace one path at a time, comparing results.</li>
</ol>
<p>Sometimes the outcome is less LangChain. Replacing three layers with a direct SDK call is a legitimate result. A rewrite of everything at once is rarely wise, for reasons discussed in our <a href="/blog/legacy-system-modernization-strategy">modernization strategy</a> article, which applies to young code too.</p>
`,
    },
    {
      heading: "Testing, observability, cost and engagement",
      bodyHtml: `
<p>Layered abstractions make visibility essential. You want to see each model call, its full prompt, the retrieved passages, tool calls, timing and token counts.</p>

<h3>Tooling choices</h3>
<p>LangSmith integrates closely. Open-source and OpenTelemetry-based tracing tools are alternatives, especially where traces must stay on your infrastructure. Whatever you choose, decide what personal data appears in traces and how long it is retained.</p>

<h3>Layers of testing</h3>
<ul>
  <li>Unit tests for tools and parsing with no model involved.</li>
  <li>Integration tests with a fake model to check wiring.</li>
  <li>Evaluation runs against real models for answer quality, on a schedule and before releases.</li>
</ul>

<h3>Cost and latency</h3>
<p>Watch for hidden calls: question rewriting, summarisation, reranking and agent iterations each add time and tokens. Use a smaller model for these support steps where testing allows, and cache embeddings for unchanged content.</p>

<h3>How we would engage</h3>
<p>A short review of your goal or code comes first, followed by a prototype of the riskiest part, then production work in small releases. You receive the code, test sets and notes on upgrading. Where the wider product also needs building, we can cover it through <a href="/services/custom-software-development">custom software development</a>.</p>
`,
    },
  ],
  featuresHeading: "What our LangChain work includes",
  features: [
    {
      title: "Retrieval applications",
      description:
        "Ingestion, structure-aware splitting, permission filtering, hybrid search and cited answers over your own content.",
    },
    {
      title: "Tool-using agents",
      description:
        "Agents built on the current LangChain interfaces with well-scoped tools, call limits and approval steps.",
    },
    {
      title: "Prototype rescue",
      description:
        "Tracing, tests, dependency pinning and refactoring so a fragile demonstration becomes a system your team can change.",
    },
    {
      title: "Version upgrades",
      description:
        "Migration away from deprecated chains and imports in small, compared steps rather than a single rewrite.",
    },
    {
      title: "Provider flexibility",
      description:
        "Model selection by configuration, with evaluation runs that show what changes when you switch.",
    },
    {
      title: "Observability and testing",
      description:
        "Traces, cost attribution and layered tests that show why an answer happened and whether a change improved it.",
    },
  ],
  process: [
    {
      title: "Review the goal or codebase",
      description:
        "We identify the hard part and decide whether LangChain, another tool or plain code should handle it.",
    },
    {
      title: "Set up tracing and tests",
      description:
        "We record real runs and assemble questions with expected passages and answers before changing behaviour.",
    },
    {
      title: "Build or refactor",
      description:
        "We work in small slices behind clear interfaces, comparing quality, speed and cost at each step.",
    },
    {
      title: "Productionise",
      description:
        "We add persistence, permissions, limits, monitoring and deployment through your normal pipeline.",
    },
    {
      title: "Document and transfer",
      description:
        "We explain the design and upgrade routine so your engineers can extend it without us.",
    },
  ],
  faqs: [
    {
      question: "Is LangChain ready for production?",
      answer:
        "It can be used in production when versions are pinned, the framework sits behind your own interfaces, state is stored durably and you have tracing and tests. Problems usually come from deploying a tutorial arrangement unchanged, with in-memory storage, default prompts and no limits.",
    },
    {
      question: "What is the difference between LangChain and LangGraph?",
      answer:
        "LangChain provides model and tool abstractions, integrations and a ready-made agent. LangGraph is the lower-level runtime for defining your own steps, branches and persisted state. LangChain agents run on LangGraph, so you can start simple and move to an explicit graph when the workflow requires it.",
    },
    {
      question: "Should we use Python or TypeScript?",
      answer:
        "Use the language your team maintains. The Python ecosystem has more integrations and data tooling. TypeScript fits well when the product is already a web application in that language. Check that the specific loaders and stores you need exist in your chosen version before deciding.",
    },
    {
      question: "Do we have to use LangSmith?",
      answer:
        "No. It is optional. It is convenient for tracing and evaluation, but other tracing tools work, and some organisations need traces to stay on their own infrastructure. What matters is that you can inspect every run and compare quality between releases.",
    },
    {
      question: "Why are our RAG answers poor?",
      answer:
        "The usual causes are bad parsing, chunks that separate a heading from its content, missing metadata, outdated documents and vector search failing on exact terms. Check which passages were retrieved for failing questions first. That tells you whether to fix search or generation.",
    },
    {
      question: "Can you remove LangChain from our project?",
      answer:
        "Yes, where it adds more complexity than value. We would first capture current behaviour in tests, then replace components one at a time with provider SDK calls or small functions, confirming that results and cost stay acceptable after each change.",
    },
  ],
  ctaHeading: "Have a LangChain idea or a tangled prototype? Let us look",
} satisfies EntityPageEntry;
