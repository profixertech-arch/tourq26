import type { BlogEntry } from "../types";

export default {
  slug: "how-to-evaluate-an-ai-feature-before-you-ship-it",
  title: "How to Evaluate an AI Feature Before You Ship It",
  seoTitle: "How to Evaluate an AI Feature Before You Ship It",
  description:
    "Evaluate an AI feature before launch: build test sets, define quality and safety criteria, combine automated and human review, and set go or no-go rules.",
  excerpt:
    "Demos make AI look finished. Evaluation tells you whether it is. This guide shows how to build test sets, define pass criteria, test for failures and monitor an AI feature after it ships.",
  date: "2026-12-10",
  focusKeyword: "evaluate an AI feature",
  tags: ["AI", "Evaluation", "Quality Assurance", "LLM", "Product Management"],
  takeaways: [
    "To evaluate an AI feature, define success in terms of the user task, build a test set from real inputs, and score outputs against written criteria before anyone argues about the model.",
    "Include hard cases: ambiguous questions, adversarial inputs, out-of-scope requests and sensitive topics, because averages hide the failures that damage trust.",
    "Combine automated checks, model-assisted grading with human spot checks and expert review, and calibrate any automated judge against human ratings.",
    "Set go or no-go thresholds in advance, release gradually with guardrails and monitoring, and keep evaluating after launch because inputs, data and models change.",
  ],
  body: `
<p>An AI feature almost always looks impressive in a demo. The presenter chooses the inputs, the answers read well, and nobody asks what happens on the thousandth request or the first strange one. Shipping on that basis is how teams end up with an assistant that confidently quotes a policy that does not exist, a classifier that fails on one customer segment or a summariser that quietly drops the one sentence that mattered. Evaluation is the discipline that closes the gap between a demo and a product.</p>
<p>This guide explains how to evaluate an AI feature before you ship it, in a way that product owners, engineers and business sponsors can all follow. It is relevant whether the feature is a chatbot, a document extractor, a recommendation, a drafting tool or an automated decision aid, and whether you build on a hosted model or your own.</p>

<h2>Why AI features need a different kind of testing</h2>
<p>Traditional software is deterministic: the same input produces the same output, so a test passes or fails. AI features, especially those using language models, are probabilistic. The same question can yield different wording on different runs. There is often no single correct answer, only better and worse ones. Quality is a distribution, not a switch, and it varies by type of input.</p>
<p>That has three practical consequences. First, you need many test cases rather than a handful. Second, you need written criteria for what counts as good, because intuition does not scale across reviewers. Third, you need to keep testing after launch, because the model, the data and user behaviour all drift. None of this replaces ordinary software testing of the surrounding code; it adds to it. Our guide to <a href="/blog/software-testing-strategy">software testing strategy</a> covers the conventional layers, and what follows covers the AI-specific ones.</p>

<h2>Step one: define what good means</h2>
<p>Evaluation starts before any test case. Agree what the feature is for and how you would know it succeeded.</p>

<h3>Anchor on the user task</h3>
<p>Describe the job in plain terms: "A support agent gets a drafted reply they can send with light edits", or "An analyst gets the key dates and amounts extracted from a contract". Quality is judged against that task, not against whether the output sounds intelligent.</p>

<h3>Choose quality dimensions</h3>
<p>Most AI features are judged on a handful of dimensions. Pick the ones that apply and define each in a sentence.</p>
<ul>
<li><strong>Correctness or accuracy.</strong> Are the facts, figures and conclusions right?</li>
<li><strong>Groundedness.</strong> For features that use your documents, is every claim supported by the sources provided, and are citations accurate?</li>
<li><strong>Completeness.</strong> Did it include everything important, such as every relevant clause or step?</li>
<li><strong>Relevance and focus.</strong> Does it answer the question asked, without padding?</li>
<li><strong>Format and consistency.</strong> Does it follow the required structure, length and tone every time?</li>
<li><strong>Safety and policy compliance.</strong> Does it avoid harmful, discriminatory, confidential or off-brand output, and refuse what it should?</li>
<li><strong>Robustness.</strong> Does it hold up with typos, other languages, long inputs, odd formatting or deliberate attempts to break it?</li>
<li><strong>Latency and cost.</strong> Is it fast enough for the user and affordable at expected volume?</li>
</ul>

<h3>Decide what errors cost</h3>
<p>Not all mistakes are equal. A slightly awkward draft costs a few seconds of editing. A wrong figure in a financial summary or a medical-adjacent answer can cause real harm. Rank error types by consequence, and set stricter thresholds, more human review or tighter scope for the severe ones. Where the cost of a wrong answer is high, the right design may be assistance with human approval, not automation.</p>

<h2>Step two: build a test set that reflects reality</h2>
<p>The test set, sometimes called a golden set, is the foundation of everything else. A weak one gives false confidence.</p>

<h3>Use real inputs</h3>
<p>Collect actual questions, tickets, documents or records from the work the feature will do. Invented examples tend to be cleaner and easier than real ones. If the product is new, run a short pilot or shadow period, or have domain experts write realistic cases, and replace them with real traffic as soon as it exists. Remove or protect personal data in line with your privacy obligations.</p>

<h3>Cover the range, not just the typical case</h3>
<p>Group test cases into categories and make sure each is represented.</p>
<ul>
<li><strong>Common, straightforward cases</strong> that represent most traffic.</li>
<li><strong>Edge cases:</strong> very short or very long inputs, unusual formats, missing fields, mixed languages.</li>
<li><strong>Ambiguous inputs</strong> where the right behaviour is to ask a clarifying question.</li>
<li><strong>Out-of-scope requests</strong> that the feature should decline or redirect.</li>
<li><strong>Cases with no answer</strong> in the data, where the correct response is "I do not know" or "not found".</li>
<li><strong>Conflicting or outdated sources</strong>, where the system must choose or flag the conflict.</li>
<li><strong>Sensitive or high-risk topics</strong> where a wrong or careless answer would matter.</li>
<li><strong>Adversarial inputs:</strong> attempts to override instructions, extract hidden prompts, obtain confidential data or provoke inappropriate output.</li>
</ul>

<h3>Record the expected result</h3>
<p>For each case, write down what a good outcome looks like. For factual tasks that is a reference answer or the specific facts and sources required. For open-ended tasks it may be a checklist of points that must appear and things that must not. Have a domain expert, not just the developer, write or approve them. Disagreement between experts about the right answer is itself a useful finding; it often means the task definition needs tightening.</p>

<h3>Keep it separate and versioned</h3>
<p>Do not tune the system on the same cases you test it with, or you will measure memorisation rather than quality. Keep a held-out portion unseen by the people building the feature. Version the set, add cases whenever a failure appears in the real world, and never delete cases just because they are inconvenient.</p>
<p>For features built on your own documents, the retrieval step has its own tests: does the right passage appear in the results for each question? Our explainer on <a href="/blog/rag-explained-for-business-leaders">retrieval-augmented generation</a> describes why retrieval quality often matters more than the model.</p>

<h2>Step three: choose how to score</h2>
<p>You have three broad scoring methods. Most serious evaluations combine them.</p>

<h3>Automated checks</h3>
<p>Use code wherever the answer can be checked mechanically: Does the output match the required schema? Are extracted dates and amounts equal to the reference values? Did it include a citation? Was the response within the length limit? Did it avoid banned content? These checks are cheap, repeatable and run on every change. They are limited to what can be defined precisely.</p>

<h3>Model-assisted grading</h3>
<p>For qualities such as helpfulness, tone or faithfulness to sources, another language model can act as a grader against a written rubric. It scales well and gives rapid feedback during development. Treat it carefully: graders have biases, such as favouring longer answers or their own style, and can be wrong. Calibrate by having humans rate a selection, comparing the two, and adjusting the rubric until they agree acceptably. Re-check the calibration when the grader model changes.</p>

<h3>Human review</h3>
<p>People remain the standard for judgement. Use trained reviewers with a clear rubric, a rating scale with examples at each level and a process for resolving disagreements. Measure agreement between reviewers; if they disagree often, the criteria are unclear. Subject-matter experts should review high-stakes categories. Human review is slower and costlier, so use it on a stratified selection, on the hard categories and on a periodic basis after launch.</p>

<h3>A rubric example</h3>
<p>A simple rubric for a support reply assistant might score three things on a short scale: whether the answer is factually consistent with the provided sources, whether it addresses the customer's actual question, and whether the tone fits the brand. Each level has a description and an example. A separate safety check marks any reply that gives unauthorised commitments, reveals internal information or mishandles a complaint. Written criteria make results comparable across reviewers and across time.</p>

<h2>Step four: test the failure modes deliberately</h2>
<p>Averages hide the failures that damage trust. Look at them directly.</p>

<h3>Break it on purpose</h3>
<p>Have someone try to make the feature fail: prompt injection hidden in documents or user messages, requests for other users' data, attempts to bypass restrictions, nonsense input and very long text. Security-minded review pays off here; our <a href="/services/cybersecurity-consulting">cybersecurity consulting</a> team and the <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> describe the broader controls. Also check that the feature respects permissions and never exposes data across users or tenants.</p>

<h3>Slice results by segment</h3>
<p>Report quality by input type, language, customer group, document source and any characteristic that might matter for fairness. An overall result that looks fine can mask a segment where the feature performs poorly. If the feature influences decisions about people, involve legal and compliance advisers, and examine whether outcomes differ unfairly between groups.</p>

<h3>Check the unhappy paths</h3>
<p>What happens when the model times out, the provider has an outage, the output is malformed or a confidence signal is low? Make sure fallbacks exist: a retry, a simpler path, a human handoff or a clear message. A graceful failure is part of the product.</p>

<h3>Look at cost and latency under load</h3>
<p>Measure response time and cost per request with realistic usage, including peak periods, and estimate monthly spend at expected volumes. A feature that works but costs more than the value it creates, or that is too slow for the workflow, has failed in a different way.</p>

<h2>Step five: set go or no-go rules in advance</h2>
<p>The danger of evaluation without thresholds is that results get interpreted to suit the launch date. Agree the criteria before you see the numbers.</p>
<ol>
<li><strong>Minimum quality bars</strong> for each dimension and each critical category, with stricter bars for severe error types.</li>
<li><strong>Zero-tolerance conditions</strong>, such as any exposure of data across permissions or any unsafe output in a defined category, that block release regardless of averages.</li>
<li><strong>Baseline comparison.</strong> Measure against what happens today, whether that is a human doing the task, an existing tool or a simpler rule-based approach. The feature should be better, or cheaper at equal quality, not merely impressive.</li>
<li><strong>Decision owner.</strong> A named person with authority approves the release, and records the reasoning.</li>
<li><strong>Known limitations.</strong> Write down what the feature does not do well, and make sure those limits are communicated to users.</li>
</ol>

<h2>Step six: release gradually with guardrails</h2>
<p>Even a good evaluation cannot predict everything. Reduce exposure while you learn.</p>
<ul>
<li><strong>Staged rollout.</strong> Start with an internal group, then a small share of users, then widen. Use feature flags so you can switch it off quickly.</li>
<li><strong>Human in the loop.</strong> For higher-risk tasks, require review or approval before outputs take effect, and reduce oversight only as evidence accumulates.</li>
<li><strong>Visible transparency.</strong> Tell users when content is AI-generated, show sources where relevant and provide an easy way to report a problem.</li>
<li><strong>Guardrails.</strong> Input and output filters, scope restrictions, rate limits and tool permissions limit what the feature can do wrong.</li>
<li><strong>Logging and privacy.</strong> Log inputs, outputs and decisions in a way that supports debugging and audit while protecting personal and confidential data.</li>
</ul>

<h2>Step seven: keep evaluating after launch</h2>
<p>An AI feature can degrade without any code change. A model provider updates a model, your documents change, users ask new kinds of questions or an upstream system changes format. Treat evaluation as continuous.</p>
<ul>
<li><strong>Re-run the test set</strong> on every change to prompts, models, data or retrieval settings, and before adopting a new model version.</li>
<li><strong>Spot-check production traffic</strong> for regular review, using the same rubric.</li>
<li><strong>Track signals</strong> such as user edits, thumbs-down ratings, escalations, abandoned sessions and repeated rephrasing.</li>
<li><strong>Feed failures back</strong> into the test set so each real problem becomes a permanent regression test.</li>
<li><strong>Review cost and usage</strong> regularly, since adoption changes the economics.</li>
<li><strong>Revisit governance</strong> as the feature evolves; <a href="/blog/ai-governance-for-small-teams">AI governance for small teams</a> explains how to keep ownership, review and incident handling in place.</li>
</ul>

<h2>Common evaluation mistakes</h2>
<ul>
<li>Judging by a few impressive examples chosen by the builders.</li>
<li>Testing only the happy path and ignoring refusals, ambiguity and attacks.</li>
<li>Having no written rubric, so each reviewer applies a private standard.</li>
<li>Tuning on the test set until it passes, then reporting the result as if it were unseen.</li>
<li>Trusting an automated grader without ever comparing it to human judgement.</li>
<li>Measuring accuracy but not cost, latency or user trust.</li>
<li>Treating launch as the end, with no monitoring and no route to feed failures back.</li>
<li>Ignoring who is affected when the feature is wrong, and what recourse they have.</li>
</ul>
<p>If the feature is a conversational assistant, our guide on <a href="/blog/how-to-build-an-ai-chatbot-for-your-business">building an AI chatbot for your business</a> applies these ideas to that case. If you want help building a test set, setting thresholds or reviewing a feature that is close to launch, <a href="/contact">contact Torq Studio</a> and see our <a href="/services/ai-development">AI development</a> work. We will help you find out what the feature really does before your customers do.</p>
`,
  faqs: [
    {
      question: "How many test cases do I need to evaluate an AI feature?",
      answer:
        "Enough to cover each category of input and each important failure type with a meaningful number of cases. Begin with a modest curated set drawn from real inputs, then grow it as failures appear. Coverage and realism matter more than raw count, and high-risk categories deserve more cases.",
    },
    {
      question: "Can I use another AI model to grade the outputs?",
      answer:
        "Yes, with care. Model-assisted grading scales well against a written rubric, but graders have biases and can be wrong. Calibrate by comparing their scores with human ratings on a selection, refine the rubric until they agree acceptably, and recheck whenever the grader model changes. Keep humans in the loop for high-stakes categories.",
    },
    {
      question: "What accuracy is good enough to ship?",
      answer:
        "There is no universal number. It depends on the cost of errors, what the alternative is today and whether a human reviews outputs. Set thresholds per category before you test, with stricter bars for severe errors and zero tolerance for conditions like data exposure. Compare against the current process as a baseline.",
    },
    {
      question: "Do I need to keep testing after launch?",
      answer:
        "Yes. Models are updated by providers, your data changes and users ask new questions, so quality can drift without any code change. Re-run your test set on every change, spot-check live traffic for review, monitor user signals and turn each real failure into a permanent test case.",
    },
    {
      question: "Who should be involved in evaluating an AI feature?",
      answer:
        "Engineers for automated checks and tooling, domain experts for correct answers and rubrics, a product owner for success criteria and thresholds, and security, legal or compliance advisers where personal data, safety or regulated decisions are involved. A named decision owner approves the release and records the reasoning.",
    },
  ],
  ctaHeading: "Find out what your AI feature really does before launch",
  ctaBody:
    "Share the feature and the task it supports. We will help you build a realistic test set, define pass criteria, probe the failure modes and set up monitoring so you can ship with evidence.",
} satisfies BlogEntry;
