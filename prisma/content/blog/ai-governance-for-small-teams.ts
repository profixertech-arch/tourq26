import type { BlogEntry } from "../types";

export default {
  slug: "ai-governance-for-small-teams",
  title: "AI Governance for Small Teams: Policies You Can Actually Enforce",
  seoTitle: "AI Governance for Small Teams: Enforceable Policies",
  description:
    "AI governance for small teams made practical: a lightweight policy covering data rules, approved tools, human review and incident handling that you can enforce.",
  excerpt:
    "You do not need a compliance department to govern AI use. This guide sets out a lightweight, enforceable approach covering data rules, approved tools, human review, vendor checks and incident handling.",
  date: "2026-12-11",
  focusKeyword: "AI governance for small teams",
  tags: ["AI", "Governance", "Security", "Compliance", "Risk Management"],
  takeaways: [
    "AI governance for small teams works when it is short, specific and tied to real controls, such as approved tools, data classification and review rules, not a long policy nobody reads.",
    "Start by finding out what AI tools people already use, then decide what data may never enter them, which tools are approved and which uses need human review.",
    "Assign a named owner, keep a simple register of AI use cases and vendors, and review it on a schedule so the policy follows the tools rather than lagging behind.",
    "Enforce with defaults and technical controls where possible, train people with concrete examples, and have a plain incident process so mistakes are reported rather than hidden.",
  ],
  body: `
<p>AI tools arrived in most small organisations without a decision. Someone pasted a customer email into a chatbot to draft a reply, someone else connected a meeting recorder to their calendar, a developer started using a code assistant, and marketing began generating copy and images. All of this can be useful. It can also leak confidential data, produce confidently wrong output that reaches a customer, or create obligations nobody noticed. The response from many small teams is either to ignore the issue or to copy a long corporate policy that nobody follows.</p>
<p>Neither works. This article describes AI governance for small teams in a form that fits a company of ten or two hundred people: short, specific, tied to controls you can enforce and proportionate to the risk. It is practical guidance rather than legal advice, and you should confirm legal obligations that apply to your sector and regions with a qualified adviser.</p>

<h2>What governance means at small scale</h2>
<p>Governance sounds heavy, but the underlying questions are simple. Who may use which AI tools, for what, with which data? Who checks the output? Who is accountable if something goes wrong? How do we find out? A small team can answer these with a few pages and a handful of habits.</p>
<p>The aim is not to block AI use. Teams that ban tools outright tend to push usage into personal accounts where you have no visibility at all. The aim is to make the safe path the easy path: approved tools that work well, clear rules about data and sensible review where the stakes are high.</p>

<h3>Why policies fail</h3>
<ul>
<li><strong>Too long and generic.</strong> A policy that reads like a legal document is unread and unenforceable.</li>
<li><strong>No owner.</strong> If nobody is accountable, nothing is updated and nothing is checked.</li>
<li><strong>No alternative offered.</strong> Banning a tool without providing a safe substitute sends people to workarounds.</li>
<li><strong>Rules without controls.</strong> "Do not paste confidential data" is an instruction, not a control. Controls are settings, permissions and defaults that make the wrong action harder.</li>
<li><strong>Written once.</strong> AI tools change monthly. A policy that is not reviewed quickly describes a world that no longer exists.</li>
</ul>

<h2>Step one: find out what is actually in use</h2>
<p>You cannot govern what you cannot see. Start with a short, non-punitive inventory.</p>
<ol>
<li><strong>Ask people.</strong> A brief survey or a team conversation: which AI tools do you use, for what and with what kind of information? Promise that the purpose is to support use safely, not to discipline.</li>
<li><strong>Check the systems.</strong> Review browser extensions, connected apps in your identity provider and email or calendar integrations. Look at company card statements and expense claims for subscriptions.</li>
<li><strong>List embedded AI.</strong> Many existing products, such as your CRM, helpdesk, design and office tools, now include AI features that may be switched on by default. Note them and check their settings.</li>
<li><strong>Record it.</strong> Create a simple register with the tool, owner, purpose, data involved, account type and decision status.</li>
</ol>
<p>This register is the backbone of everything that follows. It is also where you will notice the surprises, such as an assistant that retains conversations by default or a recording tool with access to every meeting.</p>

<h2>Step two: classify your data and set hard limits</h2>
<p>The most important policy decision is which information may go into which tools. Keep the categories few enough to remember.</p>

<h3>A three-level scheme</h3>
<table>
<thead>
<tr><th>Level</th><th>Examples</th><th>Rule for AI tools</th></tr>
</thead>
<tbody>
<tr><td>Public</td><td>Published website text, marketing material, public documentation</td><td>Any approved tool</td></tr>
<tr><td>Internal</td><td>Internal plans, non-sensitive process documents, anonymised data</td><td>Approved business-grade tools only, with data-use terms checked</td></tr>
<tr><td>Restricted</td><td>Personal data, customer records, credentials, source code of core products, contracts, financial or health information, anything covered by a confidentiality duty</td><td>Only specifically approved tools with a contract and settings that meet your obligations; otherwise never</td></tr>
</tbody>
</table>
<p>Then add a short list of absolute prohibitions that apply everywhere, such as passwords, access keys and private keys, and any data you are legally or contractually forbidden to share with third-party processors. Concrete examples help: "Do not paste a customer's name, email or order history into a tool that is not on the approved list."</p>

<h3>Know where the data goes</h3>
<p>For each tool in use, find out from its terms and settings whether your inputs are stored, for how long, who can see them, whether they are used to train models and in which regions they are processed. Consumer accounts and business plans often differ. Choose business-grade plans with clear data-use terms for anything beyond public information, and ensure your arrangements meet privacy laws that apply to you, for example data protection regulations governing personal data. Where a vendor acts as a processor of personal data, you will typically need a data processing agreement; check this with your adviser.</p>

<h2>Step three: approve tools through a light process</h2>
<p>A small team can run vendor checks in an hour per tool. Make it a short checklist, owned by one person, with a clear yes, no or conditional outcome.</p>
<ul>
<li>What does the tool do, and who will use it for what?</li>
<li>What data will it touch, and at what classification level?</li>
<li>Does the vendor use your data for training, and can you opt out or disable it?</li>
<li>Where is data stored and processed, and for how long?</li>
<li>Does it support single sign-on, role-based access and audit logs?</li>
<li>What security assurances does the vendor provide, such as independent audits or certifications? Verify rather than assume.</li>
<li>What happens to your data if you leave, and can you export and delete it?</li>
<li>Who is liable for what under the contract, and is there a data processing agreement where personal data is involved?</li>
</ul>
<p>Publish the approved list in a place people will see it, with notes on permitted data levels and approved purposes. Publish the process for requesting a new tool as well, and answer quickly. If approval takes weeks, people will not wait. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> is a useful companion for judging a vendor's security posture.</p>

<h2>Step four: decide where a human must check the output</h2>
<p>AI output can be fluent and wrong. The question is where the cost of an error is high enough to require review. Tier your use cases.</p>

<h3>Low risk: individual productivity</h3>
<p>Drafting internal notes, brainstorming, summarising public material, reformatting text. The user is responsible for what they use. A general rule that people must read and own anything they send or publish is usually enough.</p>

<h3>Medium risk: external or customer-facing content</h3>
<p>Marketing copy, support replies, proposals, documentation. Require a named human to review and approve before it goes out, check facts and claims, verify that no confidential material is included and confirm that the content does not infringe others' rights. Consider whether and how to disclose AI assistance to customers where your sector or customers expect it.</p>

<h3>High risk: decisions affecting people or money</h3>
<p>Hiring, performance, credit, pricing, medical or legal-adjacent advice, anything that significantly affects an individual, and any automated action with financial or legal effect. Require documented human decision-making, a record of the reasoning, a route for individuals to challenge outcomes and a review with legal and compliance advisers before use. Some of these uses are regulated in some places, so take advice early. In many cases the right design is AI that assists a person who decides, not AI that decides.</p>

<h3>Software and code</h3>
<p>If developers use code assistants, apply the same standards as any contributed code: review, testing and security scanning. Do not paste proprietary code into unapproved tools, check the licence implications of generated code, and be wary of suggestions that add unfamiliar dependencies. For features you ship to customers, test them properly before release; see <a href="/blog/how-to-evaluate-an-ai-feature-before-you-ship-it">how to evaluate an AI feature before you ship it</a>.</p>

<h2>Step five: assign ownership and keep records</h2>
<p>Governance needs a person, not a committee. In a small team that is often the CTO, head of operations or a senior engineer with part of their time allocated to it.</p>

<h3>What the owner does</h3>
<ul>
<li>Maintains the policy, the approved tools list and the AI register.</li>
<li>Runs the tool approval checklist and records decisions.</li>
<li>Answers questions from staff and collects feedback.</li>
<li>Reviews incidents and updates rules accordingly.</li>
<li>Reports to leadership on a regular schedule, such as quarterly, covering new use cases, incidents and changes in tools or regulation.</li>
</ul>

<h3>What to record for each AI use case</h3>
<p>For anything beyond personal productivity, keep a short entry: the purpose, the tool and model, the data involved, the risk tier, the human reviewer, how it was tested, who owns it and the date of the last review. This is not paperwork for its own sake. It is what lets you answer a customer's security questionnaire, a regulator's question or an internal incident review without scrambling.</p>

<h2>Step six: build controls that do the enforcing</h2>
<p>People forget policies; systems do not. Wherever you can, turn the rule into a setting.</p>
<ul>
<li><strong>Single sign-on and managed accounts</strong> for approved tools, so access can be granted and removed centrally and personal accounts are not used for work data.</li>
<li><strong>Admin settings</strong> that disable training on your data, limit retention and restrict sharing and plugins.</li>
<li><strong>Data loss prevention and browser controls</strong>, where available, to warn about or block restricted data going to unapproved destinations.</li>
<li><strong>Least-privilege integrations.</strong> Connect AI tools to calendars, email, drives and code repositories with the narrowest permissions needed, and review connected apps regularly.</li>
<li><strong>Logging and audit trails</strong> for AI features you build, subject to privacy rules on what you may record.</li>
<li><strong>Secrets management</strong> so keys and credentials never appear in prompts or shared repositories.</li>
<li><strong>Allow-lists</strong> for tools that agents or automations may call, with human approval for actions that change data or spend money.</li>
</ul>
<p>When you build AI features for customers, access control must be part of the design from the start, not added after launch. Our <a href="/blog/rag-explained-for-business-leaders">explainer on retrieval-augmented generation</a> describes why permissions have to be enforced before content reaches the model.</p>

<h2>Step seven: train people with examples, not slogans</h2>
<p>A thirty-minute session with real examples is worth more than a policy PDF. Cover which tools are approved and where to find the list, the three data levels with examples from your own business, what review is required for external content, how to spot common failures such as invented citations and figures, and what to do if something goes wrong. Invite questions and revise the policy with the answers. Repeat briefly for new joiners and when the rules change.</p>

<h2>Step eight: plan for incidents</h2>
<p>Mistakes will happen: someone pastes the wrong thing, a tool is breached, an AI-drafted message goes out with an error or an automation does something unexpected. What matters is that people report quickly and that you respond calmly.</p>
<ol>
<li><strong>Make reporting easy and blame-free.</strong> A single channel or email address, and a clear statement that prompt reporting is rewarded.</li>
<li><strong>Contain.</strong> Revoke tokens, disable the integration, request deletion from the vendor and stop the affected workflow.</li>
<li><strong>Assess.</strong> What data was involved, whose is it, who might be affected and do legal notification duties apply? Involve legal or privacy advice quickly if personal data is concerned.</li>
<li><strong>Communicate.</strong> Tell affected customers or partners where required and appropriate, with facts and next steps.</li>
<li><strong>Learn.</strong> Record the cause and update the policy, settings or training so the same mistake becomes harder.</li>
</ol>

<h2>Step nine: review on a schedule</h2>
<p>Put a recurring review in the calendar, quarterly for most small teams. Check the register against what people actually use, revisit the approved list, read vendor term changes, review incidents and near misses, and scan for new regulation or customer requirements relevant to you. Keep an eye on emerging obligations that may apply to your products or uses of AI in the places you operate, and confirm with an adviser rather than relying on a general summary.</p>

<h2>A one-page policy outline</h2>
<ul>
<li><strong>Purpose and scope.</strong> Who and what the policy covers, in two sentences.</li>
<li><strong>Approved tools.</strong> Where the list lives and how to request a new tool.</li>
<li><strong>Data rules.</strong> The three levels, with examples and absolute prohibitions.</li>
<li><strong>Review rules.</strong> Which uses need a human check and who signs off.</li>
<li><strong>Accountability.</strong> You remain responsible for anything you send or publish, however it was drafted.</li>
<li><strong>Customer and third-party commitments.</strong> Follow contract and confidentiality terms; ask before using client data in any AI tool.</li>
<li><strong>Reporting.</strong> How to raise a concern or incident.</li>
<li><strong>Owner and review date.</strong> Named person and next review.</li>
</ul>
<p>If you are building AI into your product or workflows, governance should be designed in alongside the engineering. Our <a href="/services/ai-automation">AI automation</a> and <a href="/services/ai-development">AI development</a> teams include these controls in how we build, and our article on <a href="/blog/ai-workflow-automation-for-business">AI workflow automation for business</a> shows where human approval fits in automated processes. To talk through a policy, a tool review or a governed AI project, <a href="/contact">contact Torq Studio</a>.</p>
`,
  faqs: [
    {
      question: "Do small companies really need an AI policy?",
      answer:
        "Yes, because staff are almost certainly using AI tools already, often with business data and personal accounts. A short policy with an approved tool list, data rules and review requirements reduces leakage and quality risks, helps answer customer security questions and gives people clarity about what they may do.",
    },
    {
      question: "What is the most important rule to start with?",
      answer:
        "Define what data must never go into AI tools, and provide approved tools for the data that may. Personal data, credentials, confidential client material and core source code are the usual restricted categories. A clear data rule with concrete examples prevents the most damaging mistakes.",
    },
    {
      question: "Should we ban public AI tools?",
      answer:
        "A blanket ban usually backfires by pushing use onto personal accounts where you have no visibility. Better to approve business-grade tools with suitable data terms, restrict what may be entered into others and explain the reasons. Use technical controls such as managed accounts and admin settings to back the rules.",
    },
    {
      question: "How do we enforce an AI policy without a compliance team?",
      answer:
        "Assign one accountable owner, keep a simple register, and rely on technical controls such as single sign-on, admin settings, least-privilege integrations and allow-lists. Train with real examples, make reporting blame-free and review the policy quarterly. Enforcement works best when the safe route is also the easiest.",
    },
    {
      question: "Are there laws we should be aware of?",
      answer:
        "Data protection rules such as GDPR affect how personal data may be shared with AI vendors, and some regions and sectors have AI-specific or industry rules, especially for decisions about people. Requirements vary by place and use, so confirm what applies to you with a qualified legal adviser rather than relying on general guidance.",
    },
  ],
  ctaHeading: "Put practical AI guardrails in place",
  ctaBody:
    "Tell us how your team uses AI today and what you plan to build. We will help you draft a short policy, choose controls you can enforce and design AI features with governance built in.",
} satisfies BlogEntry;
