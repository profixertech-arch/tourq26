import type { EntityPageEntry } from "../types";

export default {
  slug: "ui-ux-design",
  name: "UI/UX Design",
  title: "UI/UX Design Services: Research, Prototyping and Design Systems",
  h1: "UI/UX design services that make software easy to use and easy to build",
  metaTitle: "UI/UX Design Services | Product Design | Torq Studio",
  metaDescription:
    "UI/UX design services covering user research, flows, prototypes, usability testing and design systems for web and mobile products. See our process and cost drivers.",
  focusKeyword: "ui ux design services",
  secondaryKeywords: [
    "product design",
    "user experience design",
    "design system",
    "usability testing",
    "interactive prototype",
    "mobile app design",
  ],
  targetAudience:
    "Founders, product owners and CTOs at startups, growing businesses and enterprises who need a product that people can learn quickly, and a design that engineers can build without guesswork",
  eyebrow: "SERVICE · UI/UX DESIGN",
  subheading:
    "We design the flows, screens and components of web and mobile products, test them with real users and hand over a design system your developers can build from. Good design removes support tickets before they exist.",
  takeaways: [
    "UI/UX design services are worth the money when users struggle to finish key tasks, when a product has grown inconsistent, or when you are about to commit a development budget to an untested idea.",
    "Design the task flow before the screen. Most usability problems come from a wrong sequence or a missing step, not from colours or button shapes.",
    "Test with a handful of real users on a clickable prototype before any code is written. It is the cheapest point at which to find a bad assumption.",
    "A design system is a delivery tool, not a decoration. It makes the product consistent, speeds up development and keeps later changes affordable.",
  ],
  sections: [
    {
      heading: "What UI/UX design services are, and who they are for",
      bodyHtml: `
<p>UX design is about how a product works for the person using it: what they are trying to do, the steps it takes and where they get stuck. UI design is how that product looks and responds: layout, typography, colour, spacing, states and motion. The two are inseparable in practice, because an attractive screen on top of a confusing flow still fails.</p>
<p>Our design service covers both. We research the people and the problem, design the flows, build interactive prototypes, test them, and produce the visual design and component library your engineers need. We work on web applications, mobile apps, internal tools and customer portals.</p>

<h3>Signs you would benefit</h3>
<ul>
  <li>Support receives the same how-do-I question again and again.</li>
  <li>People start a key task, such as onboarding or checkout, and abandon it.</li>
  <li>Screens look different from one section of the product to the next.</li>
  <li>Developers regularly ask designers or product owners what a screen should do.</li>
  <li>A rebuild is planned and nobody has agreed what it should feel like.</li>
  <li>Your internal tool works but staff avoid it and keep a spreadsheet instead.</li>
</ul>

<h3>Who we work with</h3>
<p>Startups use design to test an idea cheaply before paying for engineering, often as the first step of <a href="/services/mvp-development">MVP development</a>. Growing businesses use it to fix a product that has accumulated years of features. Enterprises use it to unify several tools into one consistent experience.</p>
`,
    },
    {
      heading: "Capabilities and scope",
      bodyHtml: `
<p>Design work is easiest to buy when it is broken into clear deliverables. You may need the whole sequence or a single stage.</p>

<h3>User research</h3>
<p>Interviews, observation of people using the current tools, review of support tickets and analytics, and a clear statement of who the users are and what they need. Research is scaled to the decision it supports. A small interview round is often enough to change a roadmap.</p>

<h3>Information architecture and flows</h3>
<p>We map what the product contains, how it is organised and how someone moves through it to finish a task. This is where navigation, naming and the order of steps are decided.</p>

<h3>Wireframes and interactive prototypes</h3>
<p>Low-detail wireframes settle structure quickly. Clickable prototypes let stakeholders and users try the product before it exists. Changing a prototype takes an afternoon. Changing built software takes a sprint.</p>

<h3>Visual and interaction design</h3>
<p>Brand-aware layouts, typography, colour, iconography, empty and error states, loading behaviour and responsive variants for desktop, tablet and phone.</p>

<h3>Design systems</h3>
<p>Reusable components with documented rules, so every new screen is assembled from tested parts rather than drawn from scratch.</p>

<h3>Usability testing and accessibility review</h3>
<p>Moderated sessions on prototypes or the live product, plus a review against accessibility guidelines so the product works for people using keyboards, screen readers or magnification.</p>
`,
    },
    {
      heading: "Our design approach and the principles behind it",
      bodyHtml: `
<p>Our designers work with product owners and engineers throughout, not as a separate step that ends with a file transfer. Decisions are easier to defend and cheaper to build when the people who will build them have seen them early.</p>

<h3>Principles we follow</h3>
<ul>
  <li><strong>Start with the job to be done.</strong> Every screen exists to help someone complete something. If we cannot name the task, we question the screen.</li>
  <li><strong>Design the unhappy paths.</strong> Errors, empty lists, slow connections, expired sessions and permission limits get the same attention as the ideal case.</li>
  <li><strong>Reduce choices at each step.</strong> Progressive disclosure keeps common tasks simple while advanced options stay reachable.</li>
  <li><strong>Use familiar patterns.</strong> People spend most of their time in other products. We follow conventions unless there is a strong reason to depart from them.</li>
  <li><strong>Design with real content.</strong> Realistic names, long text and messy data expose layout problems that placeholder text hides.</li>
  <li><strong>Make it buildable.</strong> We design in the same units and component logic that developers use, and we discuss technical limits before the design is final.</li>
</ul>

<h3>Choices that shape the work</h3>
<table>
  <thead><tr><th>Decision</th><th>Lighter option</th><th>When to go further</th></tr></thead>
  <tbody>
    <tr><td>Research</td><td>Short interview round</td><td>Large, varied user groups</td></tr>
    <tr><td>Fidelity</td><td>Low-detail wireframes</td><td>High-fidelity prototype for stakeholder sign-off</td></tr>
    <tr><td>Components</td><td>Shared style guide</td><td>Full documented design system</td></tr>
    <tr><td>Testing</td><td>Five-person usability round</td><td>Repeated rounds across releases</td></tr>
  </tbody>
</table>
<p>Our <a href="/services/custom-software-development">custom software development</a> teams build from these designs, which keeps the gap between intent and result small.</p>
`,
    },
    {
      heading: "Web, mobile and responsive design considerations",
      bodyHtml: `
<p>The same product behaves differently on a wide monitor, a tablet and a phone held in one hand. Good design plans for each context instead of shrinking one layout.</p>

<h3>Web applications</h3>
<p>Dense data tables, filters, bulk actions and keyboard shortcuts matter for tools used all day. Public-facing sites need clear hierarchy and fast comprehension for first-time visitors. We design for both extremes and recognise that an admin tool and a marketing page need different treatment.</p>

<h3>Mobile apps</h3>
<p>Mobile design respects thumb reach, interrupted attention, intermittent connectivity and the platform conventions people already know. Apple and Google publish interface guidelines, and following them reduces the learning curve and the risk of store review problems. Our <a href="/services/mobile-app-development">mobile app development</a> service builds directly from these designs, and the <a href="/blog/native-vs-cross-platform-vs-pwa">native vs cross-platform vs PWA</a> guide helps you decide which approach your design should target.</p>

<h3>Responsive behaviour</h3>
<ul>
  <li>Define breakpoints from the content, not from device names.</li>
  <li>Decide what collapses, what moves and what is hidden at smaller sizes, and document it.</li>
  <li>Check touch targets, text size and contrast on real devices.</li>
  <li>Design for slow networks: skeleton screens, retry behaviour and honest loading states.</li>
</ul>

<h3>Internationalisation</h3>
<p>If you serve several languages, layouts must cope with longer text, different date and number formats and, where relevant, right-to-left scripts. It is far cheaper to design for this at the start.</p>
`,
    },
    {
      heading: "Prototyping, testing and accessibility",
      bodyHtml: `
<p>The point of a prototype is to find out what is wrong while changes are cheap. Testing turns opinions into evidence.</p>

<h3>How we test</h3>
<ol>
  <li>Agree the three to five tasks that matter most, such as signing up, finding a record or completing a purchase.</li>
  <li>Recruit people who resemble your real users, ideally from your own customer or staff lists.</li>
  <li>Ask them to complete the tasks on the prototype while thinking aloud, without coaching.</li>
  <li>Note where they hesitate, misread or fail, and group the findings by severity.</li>
  <li>Fix the problems that block tasks first, then retest the changed flows.</li>
</ol>
<p>Small rounds repeated through a project find more than one large round at the end.</p>

<h3>Accessibility from the start</h3>
<p>Accessibility is a quality of the design, not an audit bolted on afterwards. We design for sufficient colour contrast, visible focus states, logical reading order, labelled controls, text that scales and interactions that do not depend on a mouse. We use the Web Content Accessibility Guidelines as the working reference. Public-sector and some commercial buyers require conformance, and your legal team should confirm what applies to you.</p>

<h3>Measuring after launch</h3>
<p>Design continues once the product is live. We help you set up task completion tracking, feedback prompts and session review so that changes are judged by how people behave, not by who argues loudest in a meeting.</p>
`,
    },
    {
      heading: "Design systems and developer handover",
      bodyHtml: `
<p>A design system is a shared library of components, patterns and rules. It lets designers and developers talk about the same button, form field and table, and it stops each new feature from inventing its own version.</p>

<h3>What a useful design system contains</h3>
<ul>
  <li><strong>Foundations:</strong> colour roles, type scale, spacing, elevation, grid and motion principles.</li>
  <li><strong>Components:</strong> inputs, buttons, tables, dialogs, navigation, notifications, each with states and usage notes.</li>
  <li><strong>Patterns:</strong> forms, onboarding, search and filter, empty states, error handling.</li>
  <li><strong>Content guidance:</strong> tone, labelling and the wording of errors and confirmations.</li>
  <li><strong>Accessibility notes:</strong> keyboard behaviour and screen reader expectations per component.</li>
</ul>

<h3>Right-sized for your team</h3>
<p>A startup with one product needs a compact, well-named set of components, not a bureaucracy. An enterprise with several products needs governance: who can add a component, how changes are versioned and how teams are told. We size the system to match.</p>

<h3>Handover that engineers can use</h3>
<p>We deliver organised design files, annotated specifications, exported assets and a short walkthrough with your developers. Where we are also building the product, the component library is implemented in code alongside the design, so the two stay in step. Reliable component reuse is also what keeps later changes affordable, a point we expand on in our <a href="/blog/how-much-does-custom-software-cost">guide to custom software cost</a>.</p>
`,
    },
    {
      heading: "Process, timeline and engagement models",
      bodyHtml: `
<p>We work in short, visible stages so you can react early. Timelines depend on the number of flows, the amount of research needed and how quickly feedback arrives. We agree them after a scoping conversation instead of quoting a number blind.</p>

<h3>Typical phases</h3>
<table>
  <thead><tr><th>Phase</th><th>Focus</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Discovery</td><td>Goals, users, constraints, current product</td><td>Shared brief and priorities</td></tr>
    <tr><td>Structure</td><td>Flows, navigation, wireframes</td><td>Agreed product structure</td></tr>
    <tr><td>Prototype</td><td>Clickable key journeys</td><td>Something to test and demonstrate</td></tr>
    <tr><td>Validate</td><td>Usability sessions, revisions</td><td>Evidence-backed decisions</td></tr>
    <tr><td>Visual design</td><td>Screens, components, states</td><td>Build-ready design</td></tr>
    <tr><td>Handover</td><td>Specifications, system, support</td><td>Developers ready to build</td></tr>
  </tbody>
</table>
<p>If the scope of the product itself is uncertain, a <a href="/services/product-discovery">product discovery</a> engagement comes first and design builds on its findings.</p>

<h3>Engagement models</h3>
<ul>
  <li><strong>Fixed-scope design project.</strong> A defined set of flows or screens with a clear deliverable list.</li>
  <li><strong>Design sprint or audit.</strong> A short, focused engagement to test one idea or review an existing product.</li>
  <li><strong>Embedded designer.</strong> A designer working inside your product team week to week, available through our <a href="/services/dedicated-development-team">dedicated development team</a> model.</li>
  <li><strong>Design and build.</strong> One team carries the work from first sketch to released software.</li>
</ul>
`,
    },
    {
      heading: "Cost drivers and common failure modes",
      bodyHtml: `
<p>Design cost depends on scope and uncertainty far more than on screen count. We do not publish fixed prices, because the right answer comes from understanding your product.</p>

<h3>What drives cost</h3>
<ul>
  <li><strong>Number and complexity of flows.</strong> A dense admin tool takes more design than a simple marketing site.</li>
  <li><strong>Research depth.</strong> New markets and unfamiliar users need more investigation than a well-understood audience.</li>
  <li><strong>Platforms.</strong> Web, iOS and Android each have conventions that add work when supported properly.</li>
  <li><strong>Design system scope.</strong> A full documented system is a larger investment than a short style guide.</li>
  <li><strong>Stakeholder count.</strong> More decision makers means more review cycles. A single clear owner speeds everything.</li>
  <li><strong>Existing brand assets.</strong> A defined brand reduces visual exploration. Brand creation adds to it.</li>
</ul>

<h3>Common failure modes</h3>
<ol>
  <li><strong>Designing screens before agreeing the problem.</strong> Beautiful answers to the wrong question.</li>
  <li><strong>Skipping testing.</strong> The team discovers usability problems after launch, when each fix is a development task.</li>
  <li><strong>Design by committee.</strong> Many opinions and no owner produces a compromise nobody likes.</li>
  <li><strong>Pixel-perfect mockups that ignore constraints.</strong> The design cannot be built within budget, and the result is a poor copy of it.</li>
  <li><strong>No system.</strong> Each new feature adds another variation until the product looks stitched together.</li>
  <li><strong>Ignoring edge cases.</strong> Errors, empty states and long content are where users actually get stuck.</li>
</ol>
<p>The same discipline of confirming assumptions early is described in our <a href="/blog/mvp-development-guide-for-startups">MVP development guide</a>.</p>
`,
    },
    {
      heading: "How to start working with us",
      bodyHtml: `
<p>The best first step is a conversation about the product, the people who use it and what is not working. Bring whatever exists: a rough brief, screenshots, analytics, support complaints or a competitor you admire. Rough material is fine.</p>

<h3>What you receive from a scoping call</h3>
<ol>
  <li>A plain-language view of the design problem and what is most worth solving first.</li>
  <li>A recommended scope, with phases and the deliverables for each.</li>
  <li>An engagement model and team shape that suits your budget and calendar.</li>
</ol>

<h3>What helps us move quickly</h3>
<ul>
  <li>Access to the current product or prototype, if one exists</li>
  <li>A named decision maker who can approve direction</li>
  <li>Introductions to a few real users or staff for research</li>
  <li>Brand guidelines, logos and any technical constraints</li>
</ul>
<p>If the design is for a transactional product, our <a href="/solutions/build-customer-portal">customer portal solution</a> shows how research-led design applies to account areas, and you can start the conversation through our <a href="/contact">contact page</a>.</p>
`,
    },
  ],
  featuresHeading: "What our UI/UX design services cover",
  features: [
    {
      title: "User research",
      description:
        "Interviews, observation and data review that identify who your users are and what they are trying to achieve, scaled to the decision at hand.",
    },
    {
      title: "Flows and information architecture",
      description:
        "Clear navigation, naming and task sequences, so people reach their goal in the fewest sensible steps.",
    },
    {
      title: "Interactive prototypes",
      description:
        "Clickable prototypes of the key journeys that stakeholders can judge and users can test before any development starts.",
    },
    {
      title: "Visual and interaction design",
      description:
        "Responsive layouts, typography, colour and state design for web and mobile, including errors, empty views and loading.",
    },
    {
      title: "Design systems",
      description:
        "Documented component libraries and rules that keep the product consistent and speed up every later feature.",
    },
    {
      title: "Usability and accessibility testing",
      description:
        "Moderated sessions and accessibility reviews that turn opinion into evidence and make the product usable for more people.",
    },
  ],
  process: [
    {
      title: "Understand users and goals",
      description:
        "We interview stakeholders and users, review the current product and data, and agree the problem and success criteria.",
    },
    {
      title: "Structure the experience",
      description:
        "We map flows and navigation and sketch wireframes, settling structure before spending time on appearance.",
    },
    {
      title: "Prototype and test",
      description:
        "We build clickable prototypes of the key journeys and test them with real users, revising until the main tasks work.",
    },
    {
      title: "Design the interface and system",
      description:
        "We produce visual designs, all key states and a component library tuned to how your engineers will build it.",
    },
    {
      title: "Hand over and support delivery",
      description:
        "We walk developers through the designs, answer questions during the build and review the result against the intent.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between UI and UX design?",
      answer:
        "UX design concerns how a product works for the person using it: the tasks, the steps and the structure. UI design concerns how it looks and responds: layout, typography, colour, spacing and component states. Both matter. A polished interface on a confusing flow still frustrates people, and a sound flow in a rough interface feels untrustworthy.",
    },
    {
      question: "Do we need design if we already have a developer?",
      answer:
        "Often yes, because developers and designers solve different problems. A developer can build almost anything but is usually not trained to research users or test flows. Even a short design phase, covering key journeys and a basic component set, tends to prevent expensive rework later in development.",
    },
    {
      question: "Can you redesign an existing product without rebuilding it?",
      answer:
        "Yes. We often start with an audit, fix the highest-friction flows and introduce a design system in stages. Developers apply the new components gradually, so the product improves release by release without a stop-the-world rewrite. A full rebuild is only recommended when the underlying technology blocks the improvements.",
    },
    {
      question: "How do you test designs before they are built?",
      answer:
        "We build clickable prototypes of the main journeys and ask real or representative users to complete specific tasks while thinking aloud. We record where they hesitate or fail, prioritise the findings and revise. A few small rounds are more useful than one large test, and they cost far less than fixing built software.",
    },
    {
      question: "Will the design work for both web and mobile?",
      answer:
        "We design for each platform deliberately instead of shrinking one layout. Shared foundations such as colour, type and components keep the brand consistent, while navigation and interaction follow each platform's conventions. We confirm the target platforms and approach, including native or cross-platform delivery, before the visual design begins.",
    },
    {
      question: "Do you design to accessibility standards?",
      answer:
        "We design with accessibility in mind from the start, working to the Web Content Accessibility Guidelines as the reference: contrast, focus visibility, reading order, labelling, scalable text and keyboard operation. We can also audit an existing product. Whether a specific legal requirement applies to you is a question for your legal advisers.",
    },
  ],
  ctaHeading: "Design a product people understand quickly: talk to us about your UI/UX needs",
} satisfies EntityPageEntry;
