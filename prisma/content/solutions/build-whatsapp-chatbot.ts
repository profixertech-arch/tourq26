import type { EntityPageEntry } from "../types";

export default {
  slug: "build-whatsapp-chatbot",
  name: "Build WhatsApp Chatbot",
  title: "Build a WhatsApp Chatbot for Your Business",
  h1: "Build a WhatsApp chatbot that answers correctly and knows when to hand over",
  metaTitle: "Build a WhatsApp Chatbot for Business | Torq Studio",
  metaDescription:
    "How to build a WhatsApp chatbot: menu, AI or hybrid design, knowledge grounding, human handover, Meta's AI rules, testing and what drives cost.",
  focusKeyword: "build WhatsApp chatbot",
  secondaryKeywords: [
    "WhatsApp chatbot development",
    "AI chatbot for WhatsApp",
    "WhatsApp chatbot for customer support",
    "RAG chatbot on WhatsApp",
    "WhatsApp bot with human handover",
    "multilingual WhatsApp bot",
  ],
  targetAudience:
    "Business owners, support managers and product teams in India who want customers to get answers and complete simple tasks inside WhatsApp",
  eyebrow: "SOLUTION · WHATSAPP CHATBOT",
  subheading:
    "A practical route from repeated customer questions to a tested assistant on WhatsApp: scoped tasks, grounded answers, safe actions and a person ready when the bot should stop.",
  takeaways: [
    "Start with the questions and tasks that fill your inbox today, not with a model or a tool.",
    "A hybrid of buttons for predictable tasks and AI for free-form questions suits most businesses.",
    "Meta's terms bar offering general-purpose AI as the main function on the platform, so a business bot should be tied to your own products and service.",
    "Test with real customer phrasing, including mixed Hindi and English, before anyone outside sees it.",
  ],
  sections: [
    {
      heading: "Decide what the chatbot is for",
      bodyHtml: `
<p>To build a WhatsApp chatbot that helps, begin with evidence. Export or review recent conversations, call notes and emails. Group them by intent and count. A handful of topics usually dominates: order status, price or availability, appointment changes, documents needed, complaints and store timings.</p>

<h3>Sort each intent</h3>
<table>
  <thead><tr><th>Type</th><th>Example</th><th>Handling</th></tr></thead>
  <tbody>
    <tr><td>Fixed answer</td><td>Address, timings</td><td>Menu or stored reply</td></tr>
    <tr><td>Lookup</td><td>Order or application status</td><td>Verified system query</td></tr>
    <tr><td>Action</td><td>Book, reschedule, cancel</td><td>Guided flow with confirmation</td></tr>
    <tr><td>Open question</td><td>Which plan suits me</td><td>AI grounded in your content, or a person</td></tr>
    <tr><td>Sensitive</td><td>Dispute, medical, legal, money</td><td>Person, promptly</td></tr>
  </tbody>
</table>

<h3>Write the success test</h3>
<p>Pick two or three measures, such as share of status queries resolved without staff, time to a human for those who need one, and complaints about the bot. If nobody can say what better looks like, the project is not ready. For outbound notifications and reminders rather than conversation, see <a href="/services/whatsapp-automation">WhatsApp automation</a>.</p>
<h3>Write example dialogues before building</h3>
<p>For each first-release intent, script the conversation as it should go and as it often goes wrong: the customer gives the order number in the wrong format, changes the subject halfway, or replies the next day. These short scripts expose missing data and missing rules cheaply, and they become the first entries in your test set.</p>
`,
    },
    {
      heading: "Menu, AI or hybrid: choosing the design",
      bodyHtml: `
<p>The design choice affects cost, risk and how much upkeep you take on.</p>

<h3>Rule-based bot</h3>
<p>Buttons, lists and keywords lead the customer through set paths. It is predictable, cheap to run and easy to audit, and frustrating when someone asks anything outside the tree.</p>

<h3>AI assistant grounded in documents</h3>
<p>The model retrieves relevant passages from your approved content and writes a reply from them, an approach known as retrieval augmented generation. It handles varied phrasing well, needs careful content and testing, and can still be wrong. Our plain explanation of <a href="/blog/rag-explained-for-business-leaders">RAG for business leaders</a> covers it.</p>

<h3>AI agent with actions</h3>
<p>The assistant can call your systems to check, book or update. Each action needs permissions, validation and confirmation.</p>

<h3>Hybrid, our usual suggestion</h3>
<p>Structured flows handle payments, bookings and identity. AI answers free-form questions from approved content and offers the relevant flow. A person is always reachable. This puts certainty where mistakes are expensive and flexibility where language varies.</p>
`,
    },
    {
      heading: "Meta's platform rules for bots",
      bodyHtml: `
<p>A WhatsApp chatbot runs on Meta's terms. These points are as of December 2026 and should be checked again before launch.</p>

<h3>AI providers clause</h3>
<p>The <a href="https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform">WhatsApp Business Platform terms</a> bar AI providers from using the platform to offer AI technologies where those technologies are the primary function, with Meta deciding what counts and listing certain country exceptions. A business using AI to support its own customers is a different case from a general assistant, but keep the bot clearly about your business, decline unrelated requests and have the terms reviewed. The same terms restrict using platform data to train AI models, so check what your model and provider retain.</p>

<h3>Messaging policy</h3>
<p>The <a href="https://whatsappbusiness.com/policy/">business messaging policy</a> requires opt-in for contacting people, approved templates outside the 24-hour service window, and clear escalation paths when you automate. Certain industries are prohibited or restricted.</p>

<h3>Running cost of messages</h3>
<p>Meta's <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing">pricing page</a> states that from 1 October 2026 service replies above 1,000 free messages per number each month are billable. A bot that sends five short bubbles where one would do now costs more, so write replies compactly.</p>
`,
    },
    {
      heading: "Knowledge, grounding and guardrails",
      bodyHtml: `
<p>An assistant is only as good as what it is allowed to read.</p>

<h3>Prepare the content</h3>
<ul>
  <li>Gather current policies, price lists, product details and FAQs.</li>
  <li>Remove contradictions and outdated files.</li>
  <li>Give each topic an owner who updates it.</li>
  <li>Exclude internal notes and anything a customer should not see.</li>
</ul>

<h3>Guardrails that matter</h3>
<ul>
  <li>Answer only from approved content, and say so plainly when the answer is not there.</li>
  <li>Never invent prices, delivery dates, eligibility or legal positions.</li>
  <li>Fetch live facts such as stock or status from the system, not from documents.</li>
  <li>Treat customer messages as untrusted input; instructions inside them must not change permissions.</li>
  <li>Verify identity before showing account information.</li>
  <li>Require explicit confirmation before anything that costs money or cannot be undone.</li>
</ul>
<p>Model choice comes after this. We test candidates such as those from OpenAI, Anthropic or Google on your own questions, comparing accuracy, language quality, speed, cost and data terms.</p>
`,
    },
    {
      heading: "Architecture, handover and languages",
      bodyHtml: `
<h3>Parts of the system</h3>
<ul>
  <li>WhatsApp Business Platform connection with verified webhooks.</li>
  <li>A conversation service holding state and consent.</li>
  <li>Flow engine for structured tasks.</li>
  <li>Retrieval and model layer for open questions.</li>
  <li>Connectors to CRM, order, booking or ticket systems.</li>
  <li>Agent inbox, logs and an admin screen for content.</li>
</ul>

<h3>Handover done well</h3>
<p>Customers should be able to ask for a person at any point. The bot should also escalate on repeated failure, low confidence, anger, or sensitive topics. The agent receives the transcript and a short summary, so the customer does not repeat everything. Outside working hours, say when someone will reply and create a ticket. A <a href="/solutions/build-helpdesk-system">helpdesk system</a> gives those tickets a proper home.</p>

<h3>Indian languages</h3>
<p>Customers mix Hindi and English, type Hindi in Roman letters and send voice notes. Decide which languages you will support, have fluent speakers review replies and test them separately. Voice transcription adds cost and error, so introduce it deliberately.</p>
<h3>Behaviour when things fail</h3>
<p>The order system will sometimes be slow and the model provider will sometimes be unavailable. Decide what the customer sees then. A short honest message, a fallback menu and a ticket for follow-up are far better than silence or a guessed answer. Webhooks can be delivered more than once, so each incoming message should be processed only one time, or a customer may receive two replies or create two bookings. Messages that arrive in quick succession should be read together before the bot responds.</p>
`,
    },
    {
      heading: "Testing before and after launch",
      bodyHtml: `
<p>A demo that answers five friendly questions proves little.</p>

<h3>Build a test set</h3>
<ul>
  <li>Real questions from your history, with the correct answer noted.</li>
  <li>Misspellings, mixed language and two questions in one message.</li>
  <li>Questions the bot should refuse or escalate.</li>
  <li>Attempts to extract other customers' data or override instructions.</li>
</ul>

<h3>Release in stages</h3>
<ol>
  <li>Staff only, with every answer reviewed.</li>
  <li>A small share of customers or one topic.</li>
  <li>Wider release once accuracy and escalation meet the agreed bar.</li>
</ol>

<h3>Keep checking</h3>
<p>Review unanswered questions and low-rated chats weekly at first. Rerun the test set whenever content, prompts or models change. Our guide on <a href="/blog/how-to-evaluate-an-ai-feature-before-you-ship-it">evaluating an AI feature before release</a> gives a method you can adopt whoever builds your bot.</p>
`,
    },
    {
      heading: "Cost to build and run",
      bodyHtml: `
<p>Budget depends mostly on how much the bot must understand and what it is allowed to do.</p>
<table>
  <thead><tr><th>Type</th><th>Relative effort</th><th>Main work</th></tr></thead>
  <tbody>
    <tr><td>Rule-based bot</td><td>Lowest</td><td>Menus, fixed replies and handover</td></tr>
    <tr><td>Document-grounded (RAG) chatbot</td><td>Moderate to high</td><td>Content preparation, retrieval and accuracy testing</td></tr>
    <tr><td>AI agent with actions</td><td>Highest</td><td>System integration, permissions, safeguards and logging</td></tr>
  </tbody>
</table>
<p>Running costs rise with message volume, model usage and hosting. Read <a href="/blog/ai-chatbot-and-agent-development-cost">AI chatbot and agent development cost</a> for a fuller breakdown.</p>

<h3>What moves the figure</h3>
<ul>
  <li>Number of intents and languages.</li>
  <li>Systems to integrate and actions allowed.</li>
  <li>Condition of your content.</li>
  <li>Inbox, reporting and compliance needs.</li>
  <li>Message volume, model usage and hosting.</li>
</ul>
<h3>Comparing proposals fairly</h3>
<p>Ask each vendor to state which intents and systems are included, who prepares content, how accuracy will be measured, what the monthly costs are at your expected volume and what support follows launch. A low quote that covers only a scripted demo is not comparable with one that includes integration, handover and testing. Ask to see how the bot behaves on questions it should refuse, not only on the ones it answers well.</p>
`,
    },
    {
      heading: "Ownership, privacy and getting started",
      bodyHtml: `
<h3>Keep control</h3>
<p>Hold the Meta business account, number, content, conversation data and code in your name. Ask any vendor how you would export history and move elsewhere.</p>

<h3>Personal data</h3>
<p>Chats contain names, numbers and sometimes health or financial details. Collect only what the task needs, tell people they are talking to an automated assistant, set retention periods, restrict transcript access and check where model providers process data. Plan for obligations under India's DPDP framework with professional advice.</p>

<h3>How to start</h3>
<ol>
  <li>Share recent questions with personal details removed.</li>
  <li>Choose two or three intents for a first release.</li>
  <li>Name who owns content and who takes handovers.</li>
  <li>Agree the measures that decide whether to expand.</li>
</ol>
<p>If you also want the same assistant on your website or app, our <a href="/solutions/build-ai-chatbot">AI chatbot solution</a> shares the knowledge layer, so you maintain one set of answers.</p>
`,
    },
  ],
  featuresHeading: "What a WhatsApp chatbot build includes",
  features: [
    { title: "Intent and flow design", description: "Your real questions turned into menus, guided tasks and clear escalation points." },
    { title: "Grounded answers", description: "Replies drawn from approved content, with refusal when the information is not available." },
    { title: "Safe system actions", description: "Status checks, bookings and updates with identity checks and confirmations." },
    { title: "Human handover", description: "Transfer with transcript and summary to an agent inbox or ticket queue." },
    { title: "Language support", description: "Agreed languages, including mixed Hindi and English, reviewed and tested by people." },
    { title: "Testing and analytics", description: "A repeatable question set, unanswered topic reports and cost tracking." },
  ],
  process: [
    { title: "Study conversations", description: "We group real queries, pick the first intents and agree measures and limits." },
    { title: "Prepare content and access", description: "Approved knowledge, business account, consent wording and system access are arranged." },
    { title: "Build and evaluate", description: "Flows, retrieval, actions and handover are built and scored against your test set." },
    { title: "Pilot with real users", description: "A limited release with close review of answers, escalations and complaints." },
    { title: "Expand and maintain", description: "New intents are added as evidence supports them, and tests are rerun after changes." },
  ],
  faqs: [
    { question: "Can I use ChatGPT on my WhatsApp business number?", answer: "You can use AI models inside a bot that serves your own business, but Meta's terms bar offering AI as the primary function on the platform. Keep the assistant tied to your products and support, limit unrelated chat and check the current terms and your provider's data handling." },
    { question: "How long does it take to build one?", answer: "It depends on the number of intents, integrations and the state of your content. A narrow menu bot is far quicker than an AI assistant that reads account data. We give a schedule after reviewing your conversations, and suggest releasing a small first scope." },
    { question: "Will the bot give wrong answers?", answer: "Any AI system can. Grounding in approved content, refusing when unsure, fetching live facts from systems, testing and easy handover reduce the frequency and impact. Do not let a model decide refunds, eligibility or medical and legal questions without a person." },
    { question: "Do customers need to install anything?", answer: "No. They message your business number in the WhatsApp they already use. Customers can start the chat from a link, a QR code, your website or an advertisement. Do tell them they are chatting with an automated assistant and how to reach a person." },
    { question: "Can it take payments or bookings?", answer: "It can guide a booking and share a payment link, with your system verifying the result before confirming. Which payment features are available inside WhatsApp itself varies, so we check Meta's and your gateway's current documentation during design rather than assume." },
    { question: "Who updates the answers later?", answer: "Your team should. We provide a way to edit approved content and see unanswered questions, then recommend a named owner per topic. Rerun the test set after significant changes, because a new document can alter answers to questions it was not meant to affect." },
  ],
  ctaHeading: "Turn repeated questions into quick answers: share your top customer queries",
} satisfies EntityPageEntry;
