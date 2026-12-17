import type { CaseStudyEntry } from "../types";

export default {
  slug: "ai-support-copilot-for-software-help-desk",
  title: "An AI Support Copilot for a Software Company's Help Desk",
  seoTitle: "AI Support Copilot for a Software Help Desk",
  client: "Confidential · Software",
  industry: "Software · Customer support",
  industries: ["SaaS"],
  challenge:
    "Support agents searched a sprawling knowledge base and old tickets by hand for every question, and answers varied by who picked up the case. New agents took a long time to become useful.",
  outcome:
    "Agents now get a drafted, source-linked reply and related past cases inside the ticket, and they edit and approve before anything is sent. Answers are more consistent, and new starters reach confidence sooner.",
  metric: "Drafts with sources",
  metricLabel: "reviewed by an agent before every reply",
  icon: "/images/icons/ai.svg",
  coverAlt:
    "Help desk ticket view with a suggested reply, linked knowledge base articles and similar past tickets in a side panel",
  description:
    "How Torq Studio built an AI support copilot that drafts source-linked replies for a software help desk, in an illustrative, anonymised composite case study.",
  date: "2026-12-09",
  services: ["AI development", "Custom software development", "API integration", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a software company selling a business application to customers of several sizes. Its support team handled questions through a help desk tool: how to configure a feature, why an integration had stopped, what an error meant, how billing worked. The product changed often, and so did the answers.</p>
<p>The team's knowledge existed in three forms: a public help centre, an internal wiki of troubleshooting notes, and years of resolved tickets. All of it was useful. Almost none of it was easy to find in the middle of a conversation with a customer who was waiting.</p>

<h2>The challenge</h2>
<p>The support leads described a set of problems that built on each other.</p>
<ul>
  <li><strong>Search consumed the time.</strong> Agents spent a good part of each ticket hunting through articles and old cases, often finding three partially conflicting answers.</li>
  <li><strong>Consistency suffered.</strong> Two agents could answer the same question differently, and a customer who wrote in twice sometimes got contradictory advice.</li>
  <li><strong>Onboarding was slow.</strong> New agents learned the product by osmosis and by interrupting colleagues, which pulled the most experienced people away from customers.</li>
  <li><strong>Documentation drifted.</strong> Articles went stale after releases, and the team did not know which were wrong until a customer complained.</li>
  <li><strong>Caution about AI.</strong> The company had tried a generic chatbot demo and rejected it. It invented plausible but wrong instructions, which is worse than no answer in a support setting.</li>
</ul>
<p>The request was specific: help agents answer faster and more consistently, without letting a machine speak to customers unsupervised or invent facts about the product.</p>

<h2>Our approach</h2>
<p>We began with the content and the process, not the model. We reviewed a cross-section of recent tickets with the support leads to understand what a good answer looked like, which questions recurred and which required judgement or access to the customer's account. We also audited the knowledge sources: what was authoritative, what was out of date and what was duplicated.</p>

<h3>An assistant for agents, not a bot for customers</h3>
<p>The first design decision was to place the AI inside the agent's workflow. The copilot drafts; a person reads, edits and sends. That kept accountability with the support team, allowed the company to improve gradually and limited the damage a wrong suggestion could do. Customer-facing automation remained a possible later step for narrow, well-understood question types, and we designed the system so it could reuse the same retrieval layer if the company chose to go there. This follows the reasoning in our guide to <a href="/blog/how-to-build-an-ai-chatbot-for-your-business">building an AI chatbot for your business</a>.</p>

<h3>Ground every answer in the company's own content</h3>
<p>We used retrieval-augmented generation: for each ticket, the system searches the approved knowledge sources, retrieves the most relevant passages and asks the language model to draft a reply using only that material. Every statement in a draft links back to the passage it came from, and the interface shows those sources next to the text. If the retrieved content does not answer the question, the copilot is instructed to say so and suggest which team or article might help, rather than guess.</p>

<h3>Clean the knowledge first</h3>
<p>A model working from contradictory documents produces contradictory drafts. We worked with the team to mark which sources were authoritative, tag articles by product area and version, retire duplicates and fix the worst outdated pages. We split documents into passages along their headings, kept metadata such as last-reviewed date, and prioritised newer, reviewed content in ranking. We treated this as an ongoing editorial process, not a one-time clean-up, and gave the team tools to maintain it.</p>

<h3>Evaluate before you trust</h3>
<p>Instead of judging the copilot by impression, we built an evaluation set from real, resolved tickets with agent-approved answers, and checked drafts against it each time we changed a prompt, a model or the retrieval settings. We looked at whether the right passages were retrieved, whether drafts were faithful to them, and whether the system correctly declined when the knowledge was missing. Support leads reviewed the failures by hand and told us which mattered most. This gave us a way to improve deliberately and to catch regressions.</p>

<h3>Privacy and safety guardrails</h3>
<p>Tickets contain customer information. We minimised what was sent to the model, masked obvious personal data such as email addresses and account numbers where it was not needed to draft the answer, restricted retrieval to content the agent was entitled to see, and kept a log of what was retrieved and suggested for each ticket. We reviewed the model provider's data handling terms with the company so that ticket content was not used for training the provider's models without agreement.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Ticket side panel</strong> inside the existing help desk showing a draft reply, cited sources, and similar resolved tickets.</li>
  <li><strong>Retrieval service</strong> over the help centre, the internal wiki and anonymised resolved tickets, with metadata filters and freshness ranking.</li>
  <li><strong>Draft generation</strong> with a tone guide, product terminology, and a clear "not enough information" behaviour.</li>
  <li><strong>Agent feedback controls</strong> to mark a draft as useful, edited or wrong, with the edit captured as a learning signal for the team.</li>
  <li><strong>Knowledge gap reports</strong> listing questions the system could not answer and articles that agents repeatedly corrected, giving the documentation owners a worklist.</li>
  <li><strong>Evaluation harness</strong> that runs the ticket test set against any change before it reaches agents.</li>
  <li><strong>Admin controls</strong> for source management, prompt versions and rollout by team.</li>
</ul>
<p>This is the pattern behind our <a href="/solutions/build-support-ai-copilot">support AI copilot</a> work, delivered under our <a href="/services/ai-development">AI development</a> service. It connects to the help desk through its API, as described in our <a href="/services/api-development">API development</a> practice.</p>

<h2>How we delivered</h2>
<p>We rolled out the copilot like a new colleague on probation: supervised, measured and given more responsibility as it earned it.</p>
<ul>
  <li><strong>Phase one: offline evaluation.</strong> The retrieval and drafting ran against historical tickets with no agent exposure, so we could find and fix the obvious problems privately.</li>
  <li><strong>Phase two: shadow mode.</strong> Drafts appeared for a small group of experienced agents who compared them against what they would have written, and told us where they were misleading or too confident.</li>
  <li><strong>Phase three: team rollout.</strong> The copilot opened to the wider team with feedback buttons, a short briefing on its limits and a team champion to gather issues.</li>
  <li><strong>Phase four: knowledge loop.</strong> The gap reports began feeding documentation work, and the evaluation set grew as new cases were approved.</li>
</ul>
<p>We were open with agents about what the tool was and was not. It was framed as a research assistant that does the first pass, not an authority, and agents were explicitly told that sending a wrong answer was their responsibility to avoid, and a draft's fault to report. Hosting, monitoring, cost tracking and release automation followed our <a href="/services/devops">DevOps</a> practice, including alerts on retrieval failures and unusual drafting costs.</p>

<h2>The outcome</h2>
<p>Agents begin most tickets with a grounded draft and the relevant sources already in front of them, instead of a blank reply box and a search bar. Answers to common questions are more uniform because they come from the same reviewed material, and new starters can see how an experienced answer is built from the documentation.</p>
<p>The second-order benefit was in the content. Because the system recorded where it failed and where agents corrected it, the documentation team gained an evidence-based list of what to fix next. We are deliberately not quoting numbers. The support leads described faster first replies on routine questions, less time spent interrupting senior colleagues, and no incidents of an invented instruction reaching a customer during rollout.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Start with an agent assistant.</strong> Supervised drafts deliver value with limited risk, and you can automate narrow cases later.</li>
  <li><strong>Make sources visible.</strong> Citations let agents verify in seconds and make wrong answers easy to spot.</li>
  <li><strong>Fix the knowledge base.</strong> AI amplifies the quality of your documentation, good or bad.</li>
  <li><strong>Build an evaluation set.</strong> Without one, you are guessing whether each change is an improvement.</li>
  <li><strong>Let it say "I don't know".</strong> A refusal is a feature in support.</li>
</ul>
<p>Our <a href="/blog/ai-workflow-automation-for-business">guide to AI workflow automation</a> covers where else this approach fits. If your support team is drowning in search, <a href="/contact">get in touch</a> and we will help you design a careful first release.</p>
`,
} satisfies CaseStudyEntry;
