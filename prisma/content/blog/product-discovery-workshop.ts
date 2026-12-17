import type { BlogEntry } from "../types";

export default {
  slug: "product-discovery-workshop",
  title: "A Product Discovery Workshop: What Happens and What You Get",
  seoTitle: "Product Discovery Workshop: What Happens, What You Get",
  description:
    "What does a product discovery workshop involve? See the agenda, who should attend, the deliverables you receive and how to know whether discovery is worth the time.",
  excerpt:
    "A product discovery workshop turns a rough idea into a validated scope, a prioritised backlog and a realistic plan. Here is what each session covers, who attends and what you take away.",
  date: "2026-12-04",
  focusKeyword: "product discovery workshop",
  tags: ["Product Discovery", "Workshops", "Product Strategy", "Planning", "Requirements"],
  takeaways: [
    "A product discovery workshop is a short, structured set of sessions that converts an idea into agreed users, problems, scope, risks and a prioritised plan before build begins.",
    "The output is a set of concrete artefacts: a problem statement, user journeys, a prioritised backlog, a clickable prototype or wireframes, an architecture outline, a risk register and a ranged estimate.",
    "It works best with a small group that includes a decision-maker, someone who knows the users and someone who knows the technology, and it needs real participation, not observation.",
    "Discovery is worth it when there are material unknowns; it is overkill for a small, well-understood change, and it should always end with a clear go, change or stop decision.",
  ],
  body: `
<p>A product discovery workshop is a focused, time-boxed series of working sessions in which the people who understand the business, the users and the technology decide what should be built, for whom, in what order and with what risks. It happens before development starts, and its purpose is not to produce paper. Its purpose is to replace assumptions with decisions, so that the build phase begins with a shared understanding and a plan based on evidence.</p>
<p>If you have wondered what actually happens in the room, what you pay for and what you leave with, this guide describes the format we use and the reasoning behind each part. Our <a href="/services/product-discovery">product discovery</a> service follows the same shape, adapted to the size and risk of the project.</p>

<h2>Why discovery exists</h2>
<p>Most expensive software problems are decided early, quietly. A misunderstood user need, an integration nobody investigated, a compliance rule found in month five, or two stakeholders who wanted different things. These are cheap to resolve in a conversation and very expensive to resolve in code. Discovery moves those conversations to the start.</p>
<p>It also changes the quality of the estimate. A quote given on a one-page brief is necessarily a wide guess. A quote given after discovery rests on a prioritised backlog, a chosen architecture and a list of retired risks. The reasoning is explained in more detail in our guide to <a href="/blog/how-much-does-custom-software-cost">custom software development cost</a>.</p>

<h3>What discovery is not</h3>
<ul>
<li>It is not a sales presentation or a free proposal wrapped in workshop language.</li>
<li>It is not a long research programme. It should be measured in days or a few weeks, not months.</li>
<li>It is not the build phase in disguise. Prototypes made during discovery exist to test ideas and are usually discarded.</li>
<li>It is not a guarantee that the project goes ahead. A good discovery sometimes concludes that the idea should change shape, start smaller or not proceed.</li>
</ul>

<h2>Who should be in the room</h2>
<p>The quality of discovery depends on the attendees more than on the agenda. A group of four to eight people works well; larger groups slow decisions.</p>
<ul>
<li><strong>A decision-maker.</strong> Someone with the authority to settle priority and scope on the spot. Without them, every disputed point becomes a delay.</li>
<li><strong>A domain expert.</strong> The person who knows how the work is really done today, including the unofficial workarounds.</li>
<li><strong>User voices.</strong> Ideally real users, or the people who talk to them daily, such as support or sales.</li>
<li><strong>A technical representative.</strong> Someone who knows your existing systems, data and constraints.</li>
<li><strong>The delivery team's facilitator, product lead, designer and architect.</strong> They guide the sessions, challenge assumptions and capture decisions.</li>
</ul>
<p>Observers dilute the work. Everyone invited should have a job.</p>

<h2>What happens: a typical agenda</h2>
<p>Formats vary with scope. A focused discovery for a modest product often fits into three to five working days of sessions plus preparation and follow-up. A larger platform may run across a few weeks. The sequence below is the one we find most useful.</p>

<h3>Preparation: before anyone enters the room</h3>
<p>The facilitators read what exists, such as strategy notes, existing system documentation, competitor products and any data about current users. They interview a few stakeholders individually, because people say different things alone than in a group. They send a short pre-read and ask each attendee for their top three questions. This preparation is what makes the live sessions efficient.</p>

<h3>Session 1: goals, users and the problem</h3>
<p>The group states the business goal in one sentence and the measure that would show success. Then it names the users and describes their current journey, including where it hurts. The aim is a problem statement everyone agrees to, written in plain language. A frequent revelation here is that the stakeholders held different pictures of the problem; surfacing that on day one saves months.</p>

<h3>Session 2: scope, value and priorities</h3>
<p>The group brainstorms capabilities and then sorts them. A common method is to rank each by value and by effort, and to divide the set into what must be present at first release, what follows later and what is out of scope. Writing the out-of-scope list is as important as the in-scope one. The result is a first prioritised backlog and a draft of the smallest release that would deliver value, which is the essence of an <a href="/blog/mvp-development-guide-for-startups">MVP</a>.</p>

<h3>Session 3: journeys, design and prototype</h3>
<p>Designers map the main user journeys and sketch the key screens. Then they turn the riskiest flows into a clickable prototype that real users can try within days. Testing a prototype with a handful of users is one of the cheapest forms of learning available, and it frequently changes the design. The depth of design is an explicit choice, discussed in <a href="/services/ui-ux-design">UI and UX design</a>.</p>

<h3>Session 4: technical approach and risks</h3>
<p>Engineers and architects review the existing landscape and propose an approach: major components, data model outline, integrations, hosting, security and compliance considerations. They identify the technical unknowns and, where possible, run quick spikes to resolve them. Examples include checking that a partner's API does what its documentation claims or confirming that a data source is clean enough to use. Decisions about the stack are explained in <a href="/blog/how-to-choose-a-tech-stack-for-a-new-product">how to choose a tech stack</a>, and decisions about system boundaries in <a href="/blog/microservices-vs-monolith-for-growing-products">microservices versus a monolith</a>.</p>

<h3>Session 5: plan, estimate and decide</h3>
<p>The group reviews the backlog against the architecture and sequences the work into phases. The delivery team produces a ranged estimate with assumptions and exclusions, and a recommended team shape. The last conversation is a decision: proceed as planned, proceed with changes, run another targeted experiment or stop. Leaving with a clear decision is the signal that discovery worked.</p>

<h2>What you get: the deliverables</h2>
<p>A good discovery produces artefacts you can use even if you never hire the vendor who ran it. Expect most of the following, in proportion to the project size.</p>
<table>
<thead>
<tr><th>Deliverable</th><th>What it contains</th><th>How you use it</th></tr>
</thead>
<tbody>
<tr><td>Problem and goal statement</td><td>Who the users are, what hurts, what success looks like and how it will be measured</td><td>Aligns stakeholders; guards against scope drift</td></tr>
<tr><td>User journeys and personas</td><td>Key flows as they work today and as they should work</td><td>Guides design and acceptance criteria</td></tr>
<tr><td>Prioritised backlog</td><td>Capabilities ranked by value and effort, with release boundaries</td><td>Drives planning; basis of the requirements document</td></tr>
<tr><td>Prototype or wireframes</td><td>Clickable flows for the riskiest parts, with findings from user testing</td><td>Tests ideas cheaply; helps secure internal buy-in</td></tr>
<tr><td>Architecture outline</td><td>Components, data, integrations, hosting, security and compliance notes</td><td>Informs estimates and technical decisions</td></tr>
<tr><td>Risk register</td><td>Unknowns, their impact, owners and planned mitigations</td><td>Directs early work to the riskiest items</td></tr>
<tr><td>Ranged estimate and roadmap</td><td>Effort and timeline ranges by phase, with assumptions and exclusions</td><td>Supports budgeting and vendor comparison</td></tr>
<tr><td>Recommendation</td><td>Go, change, test further or stop, with reasoning</td><td>Records the decision and the evidence behind it</td></tr>
</tbody>
</table>
<p>Ask to receive the documents in editable form and to own them. The material should be portable, so you can take it to another team without starting over. If you want to turn the backlog into a formal specification, see our guide on how to <a href="/blog/write-software-requirements-document">write a software requirements document</a>.</p>

<h2>How to get the most from the workshop</h2>

<h3>Bring real information</h3>
<p>Customer interviews, support tickets, analytics, spreadsheets people use today, screenshots of the current process and competitor examples all sharpen the sessions. Opinions are useful; evidence is better.</p>

<h3>Protect the time</h3>
<p>Discovery fails when attendees dip in and out. Block calendars, keep devices closed during sessions and make sure the decision-maker is genuinely available.</p>

<h3>Be willing to be challenged</h3>
<p>A good facilitator will question your assumptions, point out contradictions and ask what you will not build. That is the service. If everything you proposed comes back unchanged, you probably did not get discovery.</p>

<h3>Decide what you are willing to stop</h3>
<p>The most valuable outcome is often removing things. Teams commonly find that a large share of their initial wish list is either unnecessary for the first release or better handled by an existing tool. Be ready to take the saving.</p>

<h3>Involve the future maintainers</h3>
<p>If operations, support or finance will run the product, include them. They know constraints and failure modes that do not appear in a product vision.</p>

<h2>Remote or in person, short or long</h2>
<p>Both formats work. In-person sessions are efficient for aligning a group quickly and for hands-on prototyping. Remote sessions work well with a shared whiteboard, a clear agenda and shorter blocks spread over more days; people concentrate better in two-hour blocks than eight-hour marathons. Scale the length to the risk. A tool used by a single department may need a few days. A platform with multiple user types, integrations and regulatory requirements deserves more time, and may be split into discovery for each major area.</p>

<h2>When discovery is worth it, and when it is not</h2>
<h3>It is worth it when</h3>
<ul>
<li>The idea is new and the users or market are uncertain.</li>
<li>The product touches several systems or departments.</li>
<li>Stakeholders disagree about priorities.</li>
<li>Compliance, data migration or complex integrations are involved. See the <a href="/blog/data-migration-checklist">data migration checklist</a> for an example of work that discovery should surface.</li>
<li>Budget and timeline matter and you want a range based on evidence.</li>
<li>You are comparing vendors and want to be able to do so on equal terms.</li>
</ul>

<h3>It may not be needed when</h3>
<ul>
<li>The change is small, well understood and has a clear owner.</li>
<li>You already have thorough requirements and a validated design.</li>
<li>You are extending an existing product with an established team and a mature backlog.</li>
</ul>
<p>Even then, a short risk review is often worth an afternoon. And if you are assessing someone else's code or product, a different kind of review applies; see <a href="/services/technical-due-diligence">technical due diligence</a>.</p>

<h2>What happens after discovery</h2>
<p>Three outcomes are common. In the first, you proceed to build, and the discovery artefacts become the foundation of the project, giving the team a head start and giving you a defensible estimate. In the second, you adjust the scope, for example by starting with a smaller release, and perhaps run a further experiment. In the third, you decide not to proceed, having spent a small fraction of what the full project would have cost to learn it. All three are good results.</p>
<p>When build follows, the transition should be smooth: the same people who ran discovery should brief the delivery team, and the risk register should shape the first iterations. If you are heading toward a first release, our <a href="/services/mvp-development">MVP development</a> service picks up where discovery ends, and our <a href="/services/custom-software-development">custom software development</a> team handles larger systems.</p>

<h2>Questions to ask a vendor before booking discovery</h2>
<ul>
<li>Who will facilitate, and how many similar workshops have they run?</li>
<li>What exactly will we receive, and do we own it?</li>
<li>How much of the time is working sessions rather than reporting?</li>
<li>How do you handle disagreement among stakeholders?</li>
<li>Is the output usable if we choose a different team to build?</li>
<li>What is the price, and is it separate from any later build contract?</li>
</ul>
<p>If you would like to explore whether discovery fits your project, <a href="/contact">contact us</a> with a short description of the idea. We will tell you honestly if you need a full workshop, a lighter risk review or none at all.</p>
`,
  faqs: [
    {
      question: "How long does a product discovery workshop take?",
      answer:
        "A focused discovery for a single product often runs three to five working days of sessions plus preparation and write-up. Larger platforms with several user types, integrations or compliance needs can take a few weeks. The length should match the risk and uncertainty, not a fixed template.",
    },
    {
      question: "Do we need a finished idea before starting discovery?",
      answer:
        "No. Discovery is designed for early ideas. You need a business goal, a rough sense of the users and the willingness to make decisions. The sessions turn a loose idea into a defined problem, a prioritised scope and a plan.",
    },
    {
      question: "Who owns the deliverables from discovery?",
      answer:
        "You should. The problem statement, journeys, prototype, backlog, architecture outline and risk register should be delivered in editable form and be usable by any team. Confirm ownership in writing before you start, so the material stays useful if you choose a different vendor.",
    },
    {
      question: "Is discovery just a way to sell a larger project?",
      answer:
        "It should not be. A genuine discovery can end with a decision to change scope, test further or not proceed. Ask the vendor how they price it, whether it is separate from the build contract and what they would do if the evidence argued against the project.",
    },
    {
      question: "Can discovery run remotely?",
      answer:
        "Yes. Remote discovery works well with a clear agenda, a shared digital whiteboard and shorter sessions spread across more days. Hands-on prototyping and group alignment are sometimes faster in person, but the quality of the outcome depends more on attendee commitment than on location.",
    },
  ],
  ctaHeading: "Turn your idea into a plan you can fund",
  ctaBody:
    "Tell us what you want to build and what you are unsure about. We will recommend the lightest discovery that retires your biggest risks and leaves you with artefacts you own.",
} satisfies BlogEntry;
