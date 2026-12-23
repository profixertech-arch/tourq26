import type { EntityPageEntry } from "../types";

export default {
  slug: "mcp",
  name: "MCP",
  title: "MCP Server Development: Model Context Protocol Integration",
  h1: "MCP server development that connects AI assistants to your systems",
  metaTitle: "MCP Server Development Services | Torq Studio",
  metaDescription:
    "MCP server development to expose your data and actions to AI assistants, with sound tool design, OAuth authorisation, least privilege, testing and deployment.",
  focusKeyword: "mcp server development",
  secondaryKeywords: [
    "Model Context Protocol integration",
    "custom MCP server",
    "MCP authorisation",
    "AI tool integration",
    "remote MCP server",
    "MCP security",
  ],
  targetAudience:
    "Software vendors who want AI assistants to work with their product, and organisations that want staff to reach internal systems through AI tools safely",
  eyebrow: "TECHNOLOGY · MCP",
  subheading:
    "We build Model Context Protocol servers that present your systems to AI applications as a small, well-described and permission-checked set of capabilities, instead of a raw copy of your API.",
  takeaways: [
    "MCP is an open protocol that lets one integration serve many AI applications, but it does not make that integration safe by itself.",
    "Design tools around user tasks. Wrapping every API endpoint usually produces an assistant that chooses badly and wastes context.",
    "Remote servers need real authorisation: validated tokens, scopes, per-user permissions and no passing of client tokens to other services.",
    "The specification is evolving, so confirm which revision your clients and SDKs support before relying on a feature.",
  ],
  sections: [
    {
      heading: "What the Model Context Protocol is",
      bodyHtml: `
<p>The Model Context Protocol, or MCP, is an open standard for connecting AI applications to external tools and data. Anthropic introduced it, and it is now governed as a vendor-neutral project under the Linux Foundation's Agentic AI Foundation. Without it, each assistant needs its own custom connector for each system. With it, you write a server once and any compatible application can use it.</p>

<h3>The roles</h3>
<ul>
  <li><strong>Host.</strong> The AI application the person uses, such as a chat assistant or code editor.</li>
  <li><strong>Client.</strong> The connector inside the host that talks to one server.</li>
  <li><strong>Server.</strong> Your program that offers capabilities.</li>
</ul>

<h3>What a server can offer</h3>
<table>
  <thead><tr><th>Primitive</th><th>Purpose</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Tools</td><td>Actions or queries the model can request</td><td>Search orders, create a ticket</td></tr>
    <tr><td>Resources</td><td>Readable data identified by address</td><td>A policy document or schema</td></tr>
    <tr><td>Prompts</td><td>Reusable templates a user selects</td><td>Weekly account review</td></tr>
  </tbody>
</table>
<p>Messages use JSON-RPC. A server can also ask the user for missing information through a feature called elicitation. Support for each primitive varies between host applications, and tools are the most widely supported.</p>
`,
    },
    {
      heading: "When MCP is worth it, and when it is not",
      bodyHtml: `
<p>A protocol is justified by having more than one thing on at least one side of it.</p>

<h3>Good reasons</h3>
<ul>
  <li>Your customers use different AI tools and ask to reach your product from them.</li>
  <li>Several internal assistants and coding agents need the same systems.</li>
  <li>You want one place to enforce rules and record what AI applications did.</li>
  <li>A platform team wants other teams to publish capabilities in a consistent way.</li>
</ul>

<h3>Weak reasons</h3>
<ul>
  <li>One application calls its own backend. Direct tool definitions with your model provider are simpler.</li>
  <li>You need high-volume system-to-system integration with no model deciding anything. Use a normal API, events or a queue.</li>
  <li>The underlying data is inconsistent or undocumented. A new protocol will not fix that.</li>
</ul>

<h3>Related options</h3>
<p>A well-described REST API with an OpenAPI document is still the foundation, and many assistants can use it directly. Provider-specific function calling in <a href="/technologies/openai">OpenAI</a> or <a href="/technologies/claude">Claude</a> gives tight control for a single product. A command-line tool with good documentation can serve coding agents. MCP sits above your API; it does not replace it. If the API itself is missing, our <a href="/services/api-development">API development</a> service comes first.</p>
`,
    },
    {
      heading: "Designing tools a model can use well",
      bodyHtml: `
<p>The most common mistake is generating one tool per endpoint. The model then faces a long list of similar names, chains several calls to do one job and fills its context with fields nobody needs.</p>

<h3>Design around tasks</h3>
<ul>
  <li>Offer a find-customer tool that accepts a name or email, instead of separate list, filter and fetch calls.</li>
  <li>Return human-readable names alongside identifiers.</li>
  <li>Paginate and summarise large results, with a way to ask for detail.</li>
  <li>Use enumerations and clear argument names with units.</li>
  <li>Write errors that say how to fix the request.</li>
</ul>

<h3>Descriptions are part of the interface</h3>
<p>The model reads them to decide what to call. State what the tool does, when to use it, what it will not do and whether it changes anything. Test descriptions with real questions and revise those that cause wrong choices.</p>

<h3>Separate reading from writing</h3>
<p>Ship read-only tools first. Add writes one at a time, each narrow: add a note to a ticket instead of update ticket with any field. Where possible offer a preview step that returns what would change. Tool annotations can hint that something is destructive, but hosts may treat them as untrusted, so your server must enforce its own rules.</p>

<h3>State between calls</h3>
<p>The specification has moved towards self-contained requests without protocol sessions. If a multi-step operation needs continuity, return an explicit handle, such as a draft identifier, and verify on each use that it belongs to the caller.</p>
`,
    },
    {
      heading: "Transports, deployment and versions",
      bodyHtml: `
<p>MCP defines two standard transports, and the choice shapes the whole operating model.</p>

<h3>Local or remote</h3>
<table>
  <thead><tr><th>Aspect</th><th>stdio (local)</th><th>Streamable HTTP (remote)</th></tr></thead>
  <tbody>
    <tr><td>Runs</td><td>As a process on the user's machine</td><td>As a hosted web service</td></tr>
    <tr><td>Credentials</td><td>Local environment or files</td><td>OAuth-based authorisation</td></tr>
    <tr><td>Updates</td><td>Each user must upgrade</td><td>You deploy centrally</td></tr>
    <tr><td>Best for</td><td>Developer tools and local files</td><td>Products and company-wide access</td></tr>
  </tbody>
</table>
<p>An older HTTP transport based on server-sent events is deprecated and should not be used for new work.</p>

<h3>Hosting a remote server</h3>
<p>Treat it like any production API: TLS, rate limits, timeouts, health checks, structured logs and a deployment pipeline. A stateless design scales behind an ordinary load balancer on containers or serverless platforms. Official SDKs exist for several languages, including TypeScript and Python, so the server can live close to your existing code.</p>

<h3>Living with a changing specification</h3>
<p>Revisions have changed connection handling and deprecated some earlier client features, including roots, sampling and protocol-level logging. Host applications upgrade at different speeds. Use a maintained SDK, avoid depending on deprecated features, test against the clients your users actually run and decide how long you will support older behaviour.</p>
`,
    },
    {
      heading: "Security and authorisation",
      bodyHtml: `
<p>An MCP server hands a language model a route into your systems. Design as though the caller can be tricked, because it can.</p>

<h3>Authorisation for remote servers</h3>
<ul>
  <li>Follow the specification's OAuth-based model and use an established identity provider.</li>
  <li>Validate that each access token is genuine, unexpired and issued for your server.</li>
  <li>Never forward the client's token to a downstream API. Obtain a separate, appropriately scoped credential.</li>
  <li>Check the user's permission on every tool call and every record, not only at connection.</li>
  <li>Grant narrow scopes, with write access requested separately.</li>
</ul>

<h3>Threats specific to this pattern</h3>
<ol>
  <li><strong>Prompt injection.</strong> A ticket or web page returned by one tool instructs the model to use another.</li>
  <li><strong>Data exfiltration.</strong> Private data read from your server is sent out through a different connected tool.</li>
  <li><strong>Malicious third-party servers.</strong> Tool descriptions themselves can carry hidden instructions.</li>
  <li><strong>Local execution risk.</strong> A local server runs with the user's rights, so install only trusted code.</li>
</ol>
<p>Your server cannot control the other tools a host has connected. It can keep its own results minimal, mark untrusted content, refuse bulk exports and require confirmation for sensitive operations. A wider review can follow our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>.</p>
`,
    },
    {
      heading: "Testing, observability and common failures",
      bodyHtml: `
<p>A server can pass every unit test and still be unusable, because the consumer is a model choosing from descriptions.</p>

<h3>Test at three levels</h3>
<ul>
  <li><strong>Protocol.</strong> Use an inspector tool to verify listing, calling and error responses.</li>
  <li><strong>Security.</strong> Attempt cross-user access, invalid tokens, oversized input and injected instructions.</li>
  <li><strong>Behaviour.</strong> Give real models realistic requests and check which tools they choose, with which arguments, and whether the final answer is right.</li>
</ul>

<h3>What to record</h3>
<p>Log the user, client, tool, arguments with sensitive values redacted, outcome and duration. This answers who did what through an assistant and shows which tools are unused or failing.</p>

<h3>Failures we would design against</h3>
<ol>
  <li>A list tool returning thousands of rows and exhausting the context.</li>
  <li>Two tools with overlapping descriptions, so the model picks at random.</li>
  <li>A retried create call producing duplicate records, prevented with idempotency keys.</li>
  <li>Slow operations timing out in the host, which calls for background jobs and a status tool or the tasks extension where supported.</li>
  <li>A shared service account that lets every user see everything.</li>
  <li>Renaming a tool and silently breaking saved workflows.</li>
</ol>
`,
    },
    {
      heading: "How we would build your MCP server",
      bodyHtml: `
<p>We begin with the questions people want to ask and the actions they want taken, not with your endpoint list.</p>

<h3>From questions to capabilities</h3>
<ul>
  <li>Collect real requests from support, sales, operations or customers.</li>
  <li>Group them into a handful of tools and resources.</li>
  <li>Agree which data each role may see and which actions need confirmation.</li>
  <li>Release read-only access to a pilot group, then widen from evidence in the logs.</li>
</ul>

<h3>What you receive</h3>
<p>Server source code in your repository, an authorisation design, automated protocol and permission tests, a behaviour evaluation set, deployment configuration and setup instructions for the host applications you support.</p>

<h3>Effort and fit</h3>
<p>A read-only server over a clean, documented API is a modest job. Effort grows with write operations, fine-grained permissions, legacy systems, multi-tenant requirements and the number of client applications to verify. If you also want your own assistant on top, see <a href="/solutions/build-ai-assistant">building an AI assistant</a> or our <a href="/services/system-integration">system integration</a> service for the connections underneath.</p>
`,
    },
  ],
  featuresHeading: "What our MCP server development covers",
  features: [
    {
      title: "Task-shaped tools",
      description:
        "A small set of clearly described tools and resources designed around what users ask, with compact and readable results.",
    },
    {
      title: "Authorisation",
      description:
        "OAuth-based access for remote servers, audience-checked tokens, scopes and per-record permission enforcement.",
    },
    {
      title: "Local and remote servers",
      description:
        "stdio servers for developer tooling or hosted Streamable HTTP services for products and organisations.",
    },
    {
      title: "Legacy system adapters",
      description:
        "A safe layer over older APIs and databases that hides their quirks and limits what an assistant can change.",
    },
    {
      title: "Behaviour testing",
      description:
        "Protocol checks, security tests and model-driven scenarios that confirm the right tools get chosen.",
    },
    {
      title: "Operations and audit",
      description:
        "Rate limits, redacted logs, monitoring and a versioning policy for tools and specification changes.",
    },
  ],
  process: [
    {
      title: "Collect user tasks",
      description:
        "We gather the questions and actions people need and decide whether MCP is the right route for them.",
    },
    {
      title: "Design tools and permissions",
      description:
        "We define names, schemas, results, roles, scopes and confirmation rules before writing the server.",
    },
    {
      title: "Build and test read-only",
      description:
        "We implement queries first and test them with real models and hostile inputs.",
    },
    {
      title: "Add actions carefully",
      description:
        "Write tools are introduced one by one with idempotency, previews and audit records.",
    },
    {
      title: "Deploy and support",
      description:
        "We release through your pipeline, verify target host applications and watch usage to refine the tools.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between MCP and a REST API?",
      answer:
        "A REST API is designed for developers who read documentation and write code against it. An MCP server describes its capabilities in a standard form that AI applications can discover and call at run time. Most MCP servers sit on top of existing APIs and reshape them into task-level tools.",
    },
    {
      question: "Which AI applications can use our MCP server?",
      answer:
        "Many assistants, coding tools and agent frameworks support MCP, including products from several major model providers. Support differs by transport, authorisation method and primitive. List the applications your users need, and we would test against those specifically.",
    },
    {
      question: "Is MCP secure?",
      answer:
        "The protocol provides an authorisation framework and guidance, but security depends on the implementation and on the host. Validate tokens, enforce permissions for each call, keep tools narrow, require confirmation for risky actions and treat any returned content as a possible source of injected instructions.",
    },
    {
      question: "Can you turn our existing API into an MCP server?",
      answer:
        "Yes. Automatic generators give a quick prototype, but we would then consolidate endpoints into a few task-based tools, trim responses and add proper descriptions and permission checks. That second step is what makes the server useful.",
    },
    {
      question: "Should the server be local or remote?",
      answer:
        "Choose local when it works with files or tools on a developer's machine. Choose remote when many users need access to shared business systems, because you can manage authorisation, updates and logs centrally. Some products offer both, sharing the same core logic.",
    },
    {
      question: "Will changes to the specification break our server?",
      answer:
        "They can require work. Using an official SDK, keeping business logic separate from protocol handling, avoiding deprecated features and testing with target clients keeps upgrades manageable. We would include a short upgrade note in the handover.",
    },
  ],
  ctaHeading: "Tell us which systems your AI tools need to reach",
} satisfies EntityPageEntry;
