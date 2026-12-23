import type { EntityPageEntry } from "../types";

export default {
  slug: "whatsapp-automation",
  name: "WhatsApp Automation",
  title: "WhatsApp Automation Services on the WhatsApp Business Platform",
  h1: "WhatsApp automation that customers welcome and your team can trust",
  metaTitle: "WhatsApp Automation Services in India | Torq Studio",
  metaDescription:
    "WhatsApp automation services for Indian businesses: order updates, reminders, lead capture and support on the official platform, with policy and cost rules.",
  focusKeyword: "WhatsApp automation services",
  secondaryKeywords: [
    "WhatsApp Business API integration",
    "WhatsApp order notifications",
    "WhatsApp CRM integration",
    "WhatsApp reminder automation",
    "WhatsApp message templates",
    "WhatsApp opt-in",
  ],
  targetAudience:
    "Sales, support and operations leaders in India who send updates by hand or lose enquiries in personal phones",
  eyebrow: "SERVICE · WHATSAPP AUTOMATION",
  subheading:
    "We connect the official WhatsApp Business Platform to your CRM, store and operations, so confirmations, reminders and follow-ups go out on time, with consent and a person within reach.",
  takeaways: [
    "Use the official WhatsApp Business Platform. Unofficial bulk senders put your number and reputation at risk.",
    "You need opt-in, and outside the 24-hour customer service window you may send only approved templates.",
    "Meta charges per delivered message by category and country, and from 1 October 2026 service messages beyond a monthly free allowance are billable.",
    "Automate events first, such as order and appointment updates, before promotional campaigns.",
  ],
  sections: [
    {
      heading: "What WhatsApp automation can do for a business",
      bodyHtml: `
<p>WhatsApp automation connects business events to messages and replies to actions. An order ships and the customer is told. A patient's appointment is tomorrow and a reminder asks them to confirm. An enquiry arrives from an advertisement and lands in the CRM with an owner, not in one salesperson's phone.</p>

<h3>Use cases that usually pay off</h3>
<table>
  <thead><tr><th>Area</th><th>Trigger</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Commerce</td><td>Order, dispatch, delivery, return</td><td>Fewer "where is it" calls</td></tr>
    <tr><td>Appointments</td><td>Booking and upcoming slot</td><td>Confirm or reschedule in chat</td></tr>
    <tr><td>Finance</td><td>Invoice raised or due</td><td>Clear reminder with payment link</td></tr>
    <tr><td>Sales</td><td>New enquiry</td><td>Acknowledged, qualified and assigned</td></tr>
    <tr><td>Service</td><td>Ticket update or technician visit</td><td>Status without phone calls</td></tr>
  </tbody>
</table>
<p>This service is about workflows and integration. If you want a conversational assistant that answers questions, read about <a href="/solutions/build-whatsapp-chatbot">building a WhatsApp chatbot</a>.</p>
<h3>Where it is the wrong channel</h3>
<p>Long documents, detailed negotiations and anything highly confidential are usually better handled by email, a secure portal or a phone call. Some customers never opt in, so keep an SMS or email fallback for messages they must receive. And if an underlying process is broken, for example dispatch dates that are rarely accurate, automated messages will only deliver the wrong information faster. Fix the data first.</p>
`,
    },
    {
      heading: "App, Business Platform and unofficial tools",
      bodyHtml: `
<p>There are three routes people describe as WhatsApp marketing or automation, and they are not equivalent.</p>

<h3>WhatsApp Business app</h3>
<p>A free mobile app with a catalogue, quick replies and labels. It suits a small team handling modest volume by hand. It is not designed to be driven by your software.</p>

<h3>WhatsApp Business Platform</h3>
<p>Meta's official API for businesses. It supports multiple agents through your own inbox or a provider's, templates, webhooks and integration with business systems. You can access it through Meta's Cloud API directly or through a solution provider. Providers differ in inbox features, support and their own fees, so compare what you actually need.</p>

<h3>Unofficial bulk tools</h3>
<p>Browser plugins and grey software that drive a normal account can get numbers restricted and expose your contact list to unknown parties. We do not build on them.</p>

<h3>What you own</h3>
<p>The Meta business account, WhatsApp number and templates should belong to your business, with developers added as users. Changing providers is then a technical task, not a negotiation.</p>
`,
    },
    {
      heading: "Policy rules that shape the design",
      bodyHtml: `
<p>The rules below come from the <a href="https://whatsappbusiness.com/policy/">WhatsApp Business messaging policy</a> as of December 2026. Read the current version before launch, since Meta updates it.</p>

<h3>Opt-in</h3>
<p>You may contact people only if they have given you their number or username and opted in to receive messages. We record when, where and for which kind of message consent was given, and make opting out easy and effective everywhere.</p>

<h3>The 24-hour window and templates</h3>
<p>When a customer messages you, a 24-hour service window opens in which you can reply freely. Outside it, and to start a conversation, you use approved message templates. Templates must be used for their stated purpose and can be reviewed, paused or rejected.</p>

<h3>Human escalation</h3>
<p>Automation is allowed, but it must offer a clear and direct path to a person, such as handover in chat, a phone number, email or a support form.</p>

<h3>Restricted categories</h3>
<p>Some goods and services are prohibited, and others, such as alcohol or over-the-counter medicines, are limited to certain countries and audiences. Check your sector before building anything.</p>

<h3>Indian data protection</h3>
<p>Phone numbers and chat content are personal data. Plan notice, consent, retention and deletion under India's DPDP framework, with professional advice for sensitive sectors.</p>
`,
    },
    {
      heading: "Understanding message costs",
      bodyHtml: `
<p>Meta's <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing">pricing documentation</a> says businesses are charged per delivered message, by category and the recipient's country code, and that messages from users to businesses are free.</p>

<h3>As of December 2026</h3>
<ul>
  <li>Template categories are marketing, utility and authentication.</li>
  <li>From 1 October 2026, service messages above 1,000 free per business number each month are charged, and utility templates sent inside an open window are also charged.</li>
  <li>A payment method must be on file or service messages beyond the free tier are not delivered.</li>
  <li>Conversations started from a click-to-WhatsApp advertisement have a free entry point window with its own conditions.</li>
</ul>
<p>Look up current rates on Meta's rate card, and add your provider's fees. We do not quote Meta's rates, because they change.</p>

<h3>Keeping spend sensible</h3>
<p>Count messages per journey before building. Combine updates where one message will do, avoid chatty confirmation loops, send promotions only to people likely to want them and monitor spend by template. A monthly report of volume by category prevents surprises.</p>
`,
    },
    {
      heading: "Architecture and integration",
      bodyHtml: `
<p>Reliable messaging is an integration problem more than a chat problem.</p>

<h3>Components</h3>
<ul>
  <li>An event source: your store, CRM, ERP or booking system.</li>
  <li>A message service that checks consent, picks a template and fills variables.</li>
  <li>A queue with retry so a temporary failure does not lose a message.</li>
  <li>A webhook receiver for delivery, read and reply events, verified and idempotent.</li>
  <li>A shared inbox where staff take over with the history in view.</li>
  <li>Logs and reports that show what was sent, why and what happened.</li>
</ul>

<h3>Guardrails</h3>
<ul>
  <li>Never send the same event twice; key each message to its source record.</li>
  <li>Respect quiet hours for non-urgent messages.</li>
  <li>Cap frequency per contact across all workflows.</li>
  <li>Put a kill switch on campaigns.</li>
  <li>Mask sensitive values, and do not send passwords or full account numbers in chat.</li>
</ul>
<p>Connecting to CRM records is covered in <a href="/services/crm-development">CRM development</a>, and custom connectors in <a href="/services/api-development">API development</a>.</p>
`,
    },
    {
      heading: "Writing templates and journeys that work",
      bodyHtml: `
<p>A good message is short, specific and obviously relevant to something the customer did.</p>

<h3>Template habits</h3>
<ul>
  <li>Say who you are and why you are writing.</li>
  <li>Include the order number, date or amount that identifies the matter.</li>
  <li>Offer one clear action, with buttons where helpful.</li>
  <li>Keep utility messages free of promotional content, or they may be classed as marketing.</li>
  <li>Prepare Hindi or regional language versions if customers prefer them, reviewed by a fluent speaker.</li>
</ul>

<h3>An appointment journey, step by step</h3>
<ol>
  <li>Customer books and agrees to WhatsApp updates.</li>
  <li>Confirmation with date, time and address is sent.</li>
  <li>A reminder offers confirm or reschedule buttons.</li>
  <li>Reschedule opens available slots or hands over to staff.</li>
  <li>After the visit, one follow-up asks for feedback.</li>
</ol>
<p>Watch block and opt-out rates alongside replies. Rising blocks mean the messages are not wanted, whatever the delivery report says.</p>
`,
    },
    {
      heading: "Cost of building and how we phase it",
      bodyHtml: `
<p>Effort depends on the number of workflows, the systems to connect, whether a shared inbox is needed and the state of your data. We quote after scoping.</p>

<h3>Market reference</h3>
<p>A simple scripted bot takes the least effort. A workflow integration that reads and writes several business systems, with handover to staff and error handling, takes considerably more. See <a href="/blog/ai-chatbot-and-agent-development-cost">AI chatbot and agent development cost</a> for what drives a chatbot budget.</p>

<h3>Suggested phases</h3>
<ol>
  <li><strong>Foundation.</strong> Business account, number, opt-in capture and two or three utility templates.</li>
  <li><strong>Operations.</strong> Order, appointment or ticket events from your system, with delivery reporting.</li>
  <li><strong>Conversation.</strong> Shared inbox, routing and simple self-service.</li>
  <li><strong>Growth.</strong> Consented campaigns with segmentation and spend limits.</li>
</ol>
<p>Each phase should prove useful on its own before the next begins.</p>
`,
    },
    {
      heading: "Measuring results and running it",
      bodyHtml: `
<p>Choose the measure before launch, or success becomes a matter of opinion.</p>

<h3>Useful measures</h3>
<ul>
  <li>Delivery and read rates by template.</li>
  <li>Inbound status calls before and after.</li>
  <li>Appointment confirmations and no-shows.</li>
  <li>Time to first response on enquiries.</li>
  <li>Opt-outs, blocks and complaints.</li>
  <li>Message cost per completed action.</li>
</ul>

<h3>Ongoing care</h3>
<p>Someone should own templates, review rejected or paused ones, check the quality rating shown in the business account, test integrations after changes to your systems and read Meta's policy and pricing updates. We offer <a href="/services/maintenance-and-support">maintenance and support</a>, or we train your team to run it. For automation beyond messaging, see <a href="/services/ai-automation">AI automation</a>.</p>
<h3>When something goes wrong</h3>
<p>Plan for failure before it happens. A source system may send a burst of duplicate events, a template may be paused, a token may expire or a payment method on the business account may lapse. Set alerts for failed sends and unusual volume, give someone the authority to pause a workflow immediately and keep a short runbook describing how to restart it without sending old messages again. A reminder that arrives after the appointment is worse than none, so queued messages should carry an expiry time and be dropped once they are no longer useful.</p>
`,
    },
  ],
  featuresHeading: "What our WhatsApp automation includes",
  features: [
    { title: "Platform setup", description: "Help with the business account, number, verification steps and template submission in your name." },
    { title: "Event notifications", description: "Order, appointment, payment and ticket updates triggered from your own systems." },
    { title: "Consent management", description: "Recorded opt-ins and opt-outs honoured across every workflow and campaign." },
    { title: "Shared inbox and handover", description: "Routing to the right person with history, so replies do not sit in personal phones." },
    { title: "CRM and store integration", description: "Enquiries and replies written back to customer records with owners and next actions." },
    { title: "Reporting and spend control", description: "Delivery, response and message volume by category with frequency caps and alerts." },
  ],
  process: [
    { title: "Pick the journeys", description: "We choose the few events where a timely message removes real work or confusion." },
    { title: "Prepare account and consent", description: "Business account, number, opt-in points and templates are set up and submitted." },
    { title: "Integrate and test", description: "Events, webhooks, retries and handover are tested with a small internal group." },
    { title: "Release gradually", description: "A limited audience goes first while we watch failures, replies and blocks." },
    { title: "Measure and extend", description: "We compare against the baseline and add the next journey only when the first works." },
  ],
  faqs: [
    { question: "Is WhatsApp automation allowed?", answer: "Yes, on the official Business Platform within Meta's policy. You need opt-in, approved templates to start conversations or write outside the 24-hour window, and a clear way to reach a human. Prohibited and restricted categories apply, so check your sector first." },
    { question: "Can I send messages to my old contact list?", answer: "Only to people who have opted in to receive your WhatsApp messages. Holding a number from a past invoice is not enough on its own. Collect consent through checkout, forms or a customer initiated chat, record it and offer an easy way out." },
    { question: "What does sending messages cost?", answer: "Meta charges per delivered message by category and country, with a monthly free allowance of service messages per number, and your solution provider may add fees. Check Meta's current rate card and the provider's pricing, then estimate from your expected volume per journey." },
    { question: "Can we keep our existing phone number?", answer: "Often a number can be used on the Business Platform, but it may need to be moved from the consumer or business app, with effects on chat history and use of the app. Check Meta's current migration guidance before touching a number customers already know." },
    { question: "Can WhatsApp connect to our CRM or Tally data?", answer: "Yes, through a service that sits between them. It reads events and permitted data from your systems and writes outcomes back. Accounting data such as balances should be shared only with verified contacts, and only the fields the message truly needs." },
    { question: "Why was our template rejected?", answer: "Common reasons include unclear variables, promotional wording in a utility template, policy restricted content or poor formatting. Meta's review result guides the fix. Write each template for one purpose, include realistic context and resubmit instead of trying to slip content past review." },
  ],
  ctaHeading: "Stop sending updates by hand: list your most repeated message for us",
} satisfies EntityPageEntry;
