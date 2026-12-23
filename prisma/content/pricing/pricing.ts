import type { EntityPageEntry } from "../types";

export default {
  slug: "pricing",
  name: "Pricing",
  title: "Software Development Pricing",
  h1: "Software Development Pricing: Models, Cost Drivers and Quotes",
  metaTitle: "Software Development Pricing in India | Torq Studio",
  metaDescription:
    "How software development pricing works in India: fixed scope, time and materials and dedicated teams, what drives cost, and how your quote is prepared.",
  focusKeyword: "software development pricing india",
  secondaryKeywords: ["software development quote", "app development pricing models", "dedicated team pricing", "custom software budget"],
  targetAudience: "Founders, business owners and operations or IT heads in India budgeting a software project",
  eyebrow: "PRICING",
  subheading:
    "We quote each project from its scope, so there is no rate card here. This page shows how we structure engagements, what moves the price and how to compare quotes.",
  takeaways: [
    "There are three engagement models: fixed scope, time and materials, and a dedicated team.",
    "Scope, roles and screens, integrations, platforms, data migration and quality needs drive cost more than the technology name.",
    "A quote should state assumptions, exclusions, milestones and ownership, not only a total.",
    "Relative effort differs widely by type of software, and our cost guides explain why.",
    "Budget for running and maintaining the software after launch.",
  ],
  sections: [
    {
      heading: "How our pricing works",
      bodyHtml: `
<p>Torq Studio prices work after understanding it. Two projects that sound identical in one sentence, such as "an app for bookings", can differ several times over once you ask who books, how payment and refunds work, how many locations exist and what must connect to it. A published flat price would either overcharge simple work or mislead you about complex work.</p>
<p>What we can tell you in advance is how the quote is built. You get a written scope, the engagement model we recommend and why, the assumptions behind the figure, what is excluded and how changes are handled. Taxes such as GST are shown according to the applicable rules, so compare any two proposals on the same basis, with or without tax.</p>
<h3>What you should expect from any proposal</h3>
<ul>
<li>A list of features or outcomes written in business language.</li>
<li>Named roles and roughly how much of each is involved.</li>
<li>Milestones tied to working software you can try.</li>
<li>Third-party costs you will pay directly, such as hosting, payment gateway charges, messaging fees and app store accounts.</li>
<li>Terms for ownership of code, data and accounts.</li>
</ul>
<p>If a proposal from anyone omits these, ask for them before comparing totals. A lower figure with a thinner scope is not a lower price.</p>`,
    },
    {
      heading: "Engagement models we offer",
      bodyHtml: `
<table>
<thead>
<tr><th>Model</th><th>How you pay</th><th>Fits</th><th>You need to provide</th></tr>
</thead>
<tbody>
<tr><td>Fixed scope</td><td>Agreed amount against milestones</td><td>Clear, bounded deliverables</td><td>Settled requirements and timely acceptance</td></tr>
<tr><td>Time and materials</td><td>Effort spent, billed periodically</td><td>Evolving products and uncertain work</td><td>Regular priorities and budget review</td></tr>
<tr><td>Dedicated team</td><td>Monthly amount for agreed roles</td><td>A continuing roadmap</td><td>A product owner and a steady backlog</td></tr>
</tbody>
</table>
<h3>Fixed scope</h3>
<p>Both sides agree what will be built before building starts. It gives the clearest budget, and changes are estimated and approved separately. It is a poor choice when you expect to learn what you want by seeing early versions.</p>
<h3>Time and materials</h3>
<p>You pay for work actually done, with an estimate and a ceiling you set for each phase. It suits discovery, modernisation of unfamiliar systems and early products. Ask for a written forecast at each review so that spend never surprises you.</p>
<h3>Dedicated team</h3>
<p>A stable group works on your priorities month by month. Knowledge stays with the same people, which lowers the cost of each later change. See the <a href="/services/dedicated-development-team">dedicated development team</a> page for how teams are composed. For a closer comparison of risk and contract terms, read <a href="/blog/fixed-price-vs-time-and-materials-vs-dedicated-team">fixed price vs time and materials vs dedicated team</a>.</p>
<h3>Mixing models</h3>
<p>Many projects begin with a short discovery on a time basis, move to a fixed first release and continue on a monthly arrangement. Each change of model is agreed in writing before it takes effect.</p>`,
    },
    {
      heading: "What drives the cost of a software project",
      bodyHtml: `
<p>Effort is the main input to price. These factors change effort the most.</p>
<h3>Scope and complexity</h3>
<ul>
<li><strong>User roles:</strong> customer, staff, manager and administrator each need their own screens and permissions.</li>
<li><strong>Business rules:</strong> discounts, approvals, cancellations and exceptions take longer than the normal path.</li>
<li><strong>Platforms:</strong> web only, or web plus Android and iOS.</li>
<li><strong>Design:</strong> adapting a component library costs less than a custom visual identity and animation.</li>
</ul>
<h3>Connections and data</h3>
<ul>
<li><strong>Integrations:</strong> payment gateways, accounting, ERP, WhatsApp, maps and devices. Poorly documented systems raise uncertainty.</li>
<li><strong>Data migration:</strong> cleaning and reconciling old records is often underestimated.</li>
<li><strong>Offline use:</strong> syncing data captured without network needs extra design and testing.</li>
</ul>
<h3>Quality, safety and timing</h3>
<ul>
<li><strong>Security and compliance:</strong> handling payments, health or financial data adds design, review and documentation. Personal data brings duties under India's data protection law; see our <a href="/blog/dpdp-compliance-for-apps-and-software">DPDP guide</a>.</li>
<li><strong>Scale and availability:</strong> heavy traffic or near-continuous uptime needs more infrastructure and testing.</li>
<li><strong>Deadline:</strong> a compressed date means more people in parallel, which is less efficient.</li>
</ul>
<h3>How to lower the price honestly</h3>
<p>Release one platform first, use existing services for login, payments and notifications, postpone reports until real data exists, decide quickly, and supply content and test data on time. Cutting testing or documentation only moves the cost to later.</p>`,
    },
    {
      heading: "Relative effort by type of software",
      bodyHtml: `
<p>The same label can describe very different amounts of work. Use this table to judge where your idea sits before asking for a quote.</p>
<table>
<thead>
<tr><th>Type of work</th><th>Smaller effort</th><th>Larger effort</th><th>Guide</th></tr>
</thead>
<tbody>
<tr><td>Mobile app</td><td>One role, few screens</td><td>Several roles, offline use and integrations</td><td><a href="/blog/mobile-app-development-cost-in-india">Mobile app costs</a></td></tr>
<tr><td>Website or online store</td><td>Brochure site or theme store</td><td>Custom commerce or marketplace</td><td><a href="/blog/website-development-cost-in-india">Website costs</a></td></tr>
<tr><td>CRM</td><td>One sales pipeline</td><td>Multi-branch sales and service workflows</td><td><a href="/blog/crm-development-cost-in-india">CRM costs</a></td></tr>
<tr><td>ERP</td><td>A few connected modules</td><td>Manufacturing, several locations and migration</td><td><a href="/blog/erp-development-cost-in-india">ERP costs</a></td></tr>
<tr><td>Chatbot or AI agent</td><td>Scripted replies</td><td>Agent that acts inside business systems</td><td><a href="/blog/ai-chatbot-and-agent-development-cost">Chatbot and agent costs</a></td></tr>
<tr><td>MVP</td><td>One user journey</td><td>Several user types and payments</td><td><a href="/blog/mvp-development-cost-for-startups">MVP costs</a></td></tr>
</tbody>
</table>
<h3>Team time and running costs</h3>
<p>Seniority and the mix of roles shape the cost of each hour of work, as our guide to the <a href="/blog/cost-of-hiring-a-developer-in-india">cost of hiring a developer in India</a> explains. After launch, hosting, messaging, AI usage and maintenance continue, and they grow with usage and the number of integrations.</p>`,
    },
    {
      heading: "How a quote is prepared",
      bodyHtml: `
<h3>What to send</h3>
<ul>
<li>The problem you want solved and who has it.</li>
<li>Who will use the system and roughly how many.</li>
<li>The tools you use today, including spreadsheets.</li>
<li>Must-have items for the first release and items that can wait.</li>
<li>Any fixed date and a budget range, if you have one.</li>
</ul>
<p>A budget range is not a trap. It lets us say what is realistic within it, or tell you early that the idea and the budget do not yet match. A one-page note is enough to begin; our guide to <a href="/blog/rfp-custom-software-how-to-write-one">writing a software RFP</a> helps if you are inviting several firms.</p>
<h3>From conversation to written figure</h3>
<p>We ask questions, restate the scope, identify unknowns and estimate by feature and role. Where unknowns are large, we recommend a short paid <a href="/services/product-discovery">product discovery</a> first. It produces a backlog, key screens, a technical approach and a tighter estimate that you can also take elsewhere.</p>
<h3>Reading the estimate</h3>
<p>Early estimates are ranges because information is incomplete. They narrow as screens and integrations are confirmed. Ask which assumptions would change the number most, and settle those first.</p>`,
    },
    {
      heading: "Costs after launch",
      bodyHtml: `
<p>Launch is where running costs begin. Plan these from the start so that the software does not decay.</p>
<h3>Recurring items</h3>
<ul>
<li>Cloud hosting, database, storage and backups.</li>
<li>Third-party services: email, SMS, WhatsApp messages, maps, AI model usage and payment charges.</li>
<li>App store developer accounts and domain renewals.</li>
<li>Security patches, operating system and library updates.</li>
<li>Bug fixes, monitoring and small improvements.</li>
</ul>
<h3>Choosing a support arrangement</h3>
<p>Options include a monthly block of hours, a defined support plan with response targets, or paying per request. A block suits steady change; per request suits stable systems that rarely move. Whichever you choose, agree what counts as a defect, how urgent issues are raised and who holds credentials. Read more about <a href="/services/maintenance-and-support">maintenance and support</a>.</p>
<h3>Questions before you approve a budget</h3>
<p>What will this cost each month at current usage, and at ten times that usage? Which bills arrive in your name? What happens if you pause support? Clear answers now prevent awkward surprises in the second year.</p>`,
    },
    {
      heading: "Payment, changes and ownership",
      bodyHtml: `
<h3>Milestones and payment</h3>
<p>Payment terms are written into each agreement. For project work, linking payments to demonstrable milestones keeps both sides honest. For monthly arrangements, expect a clear statement of who worked and what was delivered.</p>
<h3>Change requests</h3>
<p>Changes are normal. A sound process records the request, estimates its effect on cost and date, and waits for your approval before work starts. You may also swap an unbuilt item for a new one of similar size.</p>
<h3>When a project pauses or stops</h3>
<p>Priorities change, funding slips and ideas get tested and dropped. Ask in advance what notice either side must give, how partly finished work is billed and what you receive on the day work stops. A tidy pause should leave you with the current code, a note on how to run it, a list of open items and access to every account. Another team, or your own, should be able to continue without starting again.</p>

<h3>Ownership and exit</h3>
<p>Confirm in writing when intellectual property transfers, that repositories and cloud accounts are under your control, which open source or third-party components are used, and what handover you receive if the engagement ends. These terms have a value that does not show in the headline price.</p>
<h3>Comparing two quotes fairly</h3>
<p>Put both scopes side by side, line by line. Check testing, deployment, documentation, warranty period, tax and third-party fees. Ask each firm what they assumed about your integrations. The difference in price is usually a difference in assumptions.</p>`,
    },
  ],
  featuresHeading: "What a written quote from us sets out",
  features: [
    { title: "Scope in plain language", description: "Features and user journeys described so that a non-technical decision maker can check them." },
    { title: "Recommended model", description: "Fixed scope, time and materials or dedicated team, with the reason for the choice." },
    { title: "Assumptions and exclusions", description: "What the figure depends on and what is not part of it, including third-party charges." },
    { title: "Milestones", description: "Stages that end in software you can open and test, with acceptance criteria." },
    { title: "Change handling", description: "How new requests are estimated and approved before any extra work begins." },
    { title: "Ownership and handover", description: "Terms for code, data, accounts, documentation and the period for fixing defects." },
  ],
  process: [
    { title: "Tell us the problem", description: "Share your goal, users, current tools, timing and budget range if you have one." },
    { title: "Clarify and scope", description: "We ask questions, list unknowns and agree what belongs in the first release." },
    { title: "Discovery if needed", description: "For uncertain work, a short paid phase settles screens, integrations and technical risks." },
    { title: "Written proposal", description: "You receive scope, model, assumptions, milestones and terms to review and question." },
    { title: "Agree and begin", description: "After approval we set up repositories, access and a regular review rhythm." },
  ],
  faqs: [
    {
      question: "How much does it cost to build software with Torq Studio?",
      answer:
        "We do not publish a rate card, because cost depends on scope, platforms, integrations and quality needs. Send a short description and we will discuss it and prepare a written quote. The comparison of relative effort above helps you place your project before we talk.",
    },
    {
      question: "Can I get a fixed price?",
      answer:
        "Yes, when the scope is clear enough to define deliverables and acceptance criteria. If major questions are open, we will suggest discovery or a capped time-based phase first, then a fixed figure for the defined release.",
    },
    {
      question: "Do your quotes include GST and third-party charges?",
      answer:
        "Each proposal states how GST applies. Hosting, gateway charges, messaging fees, AI usage and app store accounts are third-party costs, listed separately so you can see what is billed by whom.",
    },
    {
      question: "What if my budget is small?",
      answer:
        "Say so early. We can narrow the first release, suggest an existing product or a no-code option where that is better, or tell you plainly that the goal needs more than the budget allows.",
    },
    {
      question: "What happens if requirements change during the project?",
      answer:
        "Under fixed scope, a change is estimated and approved before work starts. Under time and materials or a dedicated team, you reprioritise the backlog and review the forecast.",
    },
    {
      question: "Do I own the source code?",
      answer:
        "Ownership is set by the written agreement. Ask for it to state that the code and related assets become yours, to identify third-party components and to keep repositories and cloud accounts under your control.",
    },
  ],
  ctaHeading: "Tell us your scope and get a written quote",
} satisfies EntityPageEntry;
