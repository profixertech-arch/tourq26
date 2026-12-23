import type { EntityPageEntry } from "../types";

export default {
  slug: "react",
  name: "React",
  title: "React Development Services for Web Applications and Product Interfaces",
  h1: "React development for interfaces that stay fast and maintainable as they grow",
  metaTitle: "React Development Services | Torq Studio",
  metaDescription:
    "React development services for dashboards, portals and SaaS products: component architecture, state, performance, accessibility and safe migration paths.",
  focusKeyword: "react development services",
  secondaryKeywords: [
    "React web application development",
    "React component library",
    "React performance optimisation",
    "React migration",
    "TypeScript React developers",
  ],
  targetAudience:
    "Product owners, founders and engineering leads who need a rich, interactive web interface or want to rescue a React codebase that has become slow to change",
  eyebrow: "TECHNOLOGY · REACT",
  subheading:
    "React is a strong choice for interactive products, and an easy one to misuse. We design the component structure, data flow and build setup so your interface stays quick for users and understandable for the people who maintain it.",
  takeaways: [
    "React suits applications where users interact continuously with data, such as dashboards, editors, portals and SaaS products.",
    "It is a UI library, not a full framework. Routing, data loading, rendering strategy and build tooling are decisions you still have to make.",
    "Most React performance and reliability problems come from state placed in the wrong layer and effects used for work they were not designed for.",
    "Content-led sites with little interaction are usually better served by server rendering or a static approach than by a large client-side application.",
  ],
  sections: [
    {
      heading: "What React is good at, and where it stops",
      bodyHtml: `
<p>React lets you describe an interface as a tree of components, each of which renders from its inputs. When data changes, React works out what must change on screen. That model is valuable when a screen has many moving parts that depend on one another: filters that reshape a table, a form whose fields appear based on earlier answers, a board where items are dragged between columns.</p>
<p>It is equally important to know what React does not provide. It has no opinion on how you route between pages, fetch and cache data, validate input or render on a server. Teams fill those gaps with other libraries or adopt a framework such as <a href="/technologies/next-js">Next.js</a>. The quality of a React project depends heavily on those surrounding choices.</p>

<h3>Good fits</h3>
<ul>
  <li>Internal operations tools and admin panels with dense, interactive screens.</li>
  <li>Customer portals where people manage accounts, orders or documents after signing in.</li>
  <li>SaaS products with shared interface patterns across many features.</li>
  <li>Editors, builders, planners and live boards where the screen reacts to every action.</li>
  <li>Teams that want to share logic and skills with a <a href="/technologies/react-native">React Native</a> mobile app.</li>
</ul>

<h3>Poor fits</h3>
<ul>
  <li>Marketing sites, blogs and documentation that are mostly reading, unless a server-rendering framework does the heavy lifting.</li>
  <li>A few small interactive touches on an existing server-rendered application, where a little plain JavaScript or a light library is enough.</li>
  <li>Pages that must work well on very weak devices and networks, where every kilobyte of script matters.</li>
</ul>
`,
    },
    {
      heading: "Alternatives worth considering before you commit",
      bodyHtml: `
<p>React is popular, which makes hiring and library selection easier. Popularity is not the same as suitability, so it helps to compare it honestly with the other routes.</p>

<table>
  <thead><tr><th>Option</th><th>Strength</th><th>Trade-off</th></tr></thead>
  <tbody>
    <tr><td>React</td><td>Very large ecosystem and hiring pool</td><td>You assemble many choices yourself</td></tr>
    <tr><td>Vue</td><td>Gentle learning curve, cohesive official tools</td><td>Smaller pool of specialists in some markets</td></tr>
    <tr><td>Angular</td><td>Opinionated structure for large teams</td><td>More concepts to learn up front</td></tr>
    <tr><td>Svelte</td><td>Lean output and concise components</td><td>Fewer ready-made enterprise components</td></tr>
    <tr><td>Server templates</td><td>Simple, fast, one codebase</td><td>Rich interaction becomes awkward</td></tr>
  </tbody>
</table>

<h3>Questions that usually settle it</h3>
<ol>
  <li>How much of the screen changes without a page load? A lot favours React; very little favours server rendering.</li>
  <li>What does your team already know well? Familiarity often outweighs small technical differences.</li>
  <li>Do search engines need to read the pages? If so, plan server or static rendering from the beginning.</li>
  <li>Will a mobile app follow? Shared types, validation and API clients are a genuine advantage, though web and mobile screens are still written separately.</li>
  <li>Is there an existing application? Adding React to one complex screen is often wiser than rebuilding everything.</li>
</ol>
<p>If you are weighing the whole stack rather than the front end alone, our article on choosing a tech stack for a new product gives a wider view.</p>
`,
    },
    {
      heading: "State and data flow: the decisions that matter most",
      bodyHtml: `
<p>Much of what makes a React codebase pleasant or painful is where information lives. A common mistake is putting everything into one global store, so that unrelated parts of the interface become coupled. The opposite mistake is passing values through many layers of components that do not use them.</p>

<h3>Different kinds of state deserve different tools</h3>
<ul>
  <li><strong>Local interface state</strong>, such as an open menu or a draft input, stays inside the component that needs it.</li>
  <li><strong>Server data</strong>, such as a list of invoices, belongs in a data-fetching layer that handles caching, retries, loading states and invalidation. Libraries built for this remove a great deal of hand-written code.</li>
  <li><strong>URL state</strong>, such as the active tab, page number and filters, should live in the address bar so links can be shared and the back button behaves.</li>
  <li><strong>Shared client state</strong>, such as a multi-step selection, may justify context or a small store.</li>
  <li><strong>Form state</strong> is best handled by a form library once validation and conditional fields appear.</li>
</ul>

<h3>Effects are for synchronising, not for everything</h3>
<p>Effects exist to keep a component in step with something outside React, such as a subscription or a browser API. Using them to calculate derived values or to react to user clicks creates extra renders, race conditions and bugs that are hard to reproduce. Our preference is to compute values during rendering, handle actions in event handlers and leave data loading to a dedicated layer. When an effect is needed, it gets a clean-up function and a clear reason.</p>

<h3>Typed boundaries</h3>
<p>We would use TypeScript and validate data where it enters the application. Types describe what the code expects, but only runtime checks tell you the server actually sent it. Generating types from an API schema keeps both sides aligned, which is why front-end work pairs well with careful <a href="/services/api-development">API development</a>.</p>
`,
    },
    {
      heading: "Component architecture and design systems",
      bodyHtml: `
<p>A React application grows by composition. Without rules, that growth produces several slightly different buttons, three date pickers and screens that nobody dares to edit.</p>

<h3>Structure we would propose</h3>
<ul>
  <li><strong>Primitives</strong> such as buttons, inputs, dialogs and tables, with accessibility handled once and reused everywhere.</li>
  <li><strong>Feature folders</strong> that keep the components, hooks, types and tests for one business area together.</li>
  <li><strong>Thin pages</strong> that arrange features and pass route parameters, rather than holding logic.</li>
  <li><strong>Custom hooks</strong> for behaviour that is shared, not for hiding every few lines of code.</li>
</ul>

<h3>Build or adopt components</h3>
<p>Writing a complex combobox or data grid from scratch is rarely a good use of budget, because keyboard handling and screen reader support take real effort. We would usually start from unstyled, accessible primitives or an established component library and apply your visual identity on top. A fully custom design system makes sense when several products must share one look and someone will own it over time. Good <a href="/services/ui-ux-design">UI and UX design</a> work defines the tokens, states and empty or error views before developers have to guess them.</p>

<h3>Keep composition flexible</h3>
<p>A component that gains a new boolean option for every special case soon becomes unreadable. Passing children and small slots usually ages better than a long list of switches. We review for this early, because it is cheap to fix when a component has two users and expensive when it has forty.</p>
`,
    },
    {
      heading: "Performance, accessibility and testing",
      bodyHtml: `
<p>React is fast enough for most interfaces. When it feels slow, the cause is usually identifiable and worth measuring before anything is changed.</p>

<h3>Where slowness tends to come from</h3>
<ul>
  <li>A large JavaScript bundle that must download and run before anything works. Route-level code splitting and dependency review help.</li>
  <li>Request waterfalls, where each component waits for its parent's data before asking for its own.</li>
  <li>Frequently changing values placed high in the tree or in broad context, causing wide re-rendering.</li>
  <li>Very long lists rendered in full instead of paginated or virtualised.</li>
  <li>Unstable list keys, which make React reuse the wrong elements and produce odd behaviour in inputs.</li>
</ul>
<p>Memoisation has its place, and newer compiler tooling can automate part of it, but neither repairs poor state placement. We profile first, fix the structural cause, then optimise the remaining hot spots.</p>

<h3>Accessibility</h3>
<p>Components should use real buttons, links and labels, manage focus when dialogs open and close, announce asynchronous results and meet contrast needs. Retrofitting these later is slow, so they belong in the primitives from the start.</p>

<h3>Testing that survives refactoring</h3>
<p>Tests written around what a user sees and does last far longer than tests tied to internal implementation. We would combine unit tests for business rules, component tests for important interactions and a small set of end-to-end tests for journeys that must never break, such as sign-in and checkout. Broader coverage planning is described in our <a href="/services/qa-test-automation">QA and test automation</a> service.</p>
`,
    },
    {
      heading: "Common failure modes in React projects",
      bodyHtml: `
<p>The problems below appear repeatedly in React codebases. Knowing them early is cheaper than meeting them later.</p>

<h3>Architecture problems</h3>
<ul>
  <li><strong>One giant store</strong> holding server data, form input and interface flags together.</li>
  <li><strong>Components that fetch, transform, validate and render</strong> in a single long file.</li>
  <li><strong>Chains of effects</strong> where one state change triggers another, then another.</li>
  <li><strong>Abstractions created too early</strong>, so every new case needs a workaround.</li>
</ul>

<h3>Product and operational problems</h3>
<ul>
  <li>No loading, empty or error states, so a slow or failed request leaves a blank screen.</li>
  <li>No error boundaries, so one broken widget takes down the whole page.</li>
  <li>Access rules enforced only by hiding buttons. The server must check permissions on every request, because anything in the browser can be altered.</li>
  <li>Secrets placed in front-end code or public environment variables, where any visitor can read them.</li>
  <li>Dependencies added freely and never reviewed or updated.</li>
</ul>

<h3>Rescuing an existing application</h3>
<p>A rewrite is rarely the first answer. We would read the code, identify the areas that change most often and improve those first, adding tests around current behaviour before altering it. Older class components can coexist with function components while you migrate gradually. Where the whole platform is dated, <a href="/services/legacy-modernization">legacy modernization</a> planning helps decide what to replace and in what order.</p>
`,
    },
    {
      heading: "How we would run a React engagement",
      bodyHtml: `
<p>We start with the users and the workflows, not the library. A short discovery establishes who uses the interface, which tasks matter most, what devices and networks they use, and which systems supply the data.</p>

<h3>Early technical decisions, written down</h3>
<ol>
  <li>Rendering approach: client-side application, server rendering or a mix.</li>
  <li>Build tool or framework, and where it will be hosted.</li>
  <li>Data-fetching and state conventions.</li>
  <li>Component library and styling method.</li>
  <li>Authentication, permissions and error reporting.</li>
</ol>

<h3>Delivery in usable slices</h3>
<p>We would build one complete workflow first, including its API calls, permissions and error handling. That slice proves the architecture while changes are still cheap, and gives you something real to react to. Further features then follow the same pattern.</p>

<h3>Handover</h3>
<p>You should be able to continue without us. That means readable code, a short architecture note, documented setup steps, automated checks in the pipeline and a walkthrough for your developers. If you need people rather than a fixed outcome, a dedicated development team is another way to work together.</p>

<h3>What affects effort</h3>
<p>The number of distinct screens matters less than their complexity. Permissions with several roles, offline behaviour, real-time updates, complex tables, localisation and integration with poorly documented systems are what usually expand the work. We would surface these during discovery so the estimate reflects them.</p>
`,
    },
  ],
  featuresHeading: "What our React work covers",
  features: [
    {
      title: "Application architecture",
      description:
        "Feature-based structure, clear state ownership and typed API boundaries, so new work fits without disturbing what already works.",
    },
    {
      title: "Component systems",
      description:
        "Reusable, accessible primitives built on your visual identity, with documented states for loading, empty and error conditions.",
    },
    {
      title: "Data and forms",
      description:
        "Caching, pagination, optimistic updates and validation handled by consistent conventions instead of hand-written code on each screen.",
    },
    {
      title: "Performance work",
      description:
        "Profiling, bundle review, code splitting and list virtualisation, aimed at the causes users actually feel.",
    },
    {
      title: "Testing and quality",
      description:
        "Type checking, linting, component tests and a focused set of end-to-end journeys wired into your delivery pipeline.",
    },
    {
      title: "Incremental migration",
      description:
        "Moving older interfaces to React screen by screen, keeping the existing product available while each part is replaced.",
    },
  ],
  process: [
    {
      title: "Understand the workflows",
      description:
        "We map users, tasks, devices and data sources, and agree which journeys the interface must do especially well.",
    },
    {
      title: "Decide the foundations",
      description:
        "We choose rendering, tooling, state conventions and components, and record why each choice was made.",
    },
    {
      title: "Build one full slice",
      description:
        "A complete workflow with real data, permissions and error handling tests the design before it is repeated.",
    },
    {
      title: "Extend feature by feature",
      description:
        "We add screens in reviewable increments with tests, accessibility checks and regular demonstrations.",
    },
    {
      title: "Harden and hand over",
      description:
        "We profile, add error reporting, document the setup and walk your developers through the codebase.",
    },
  ],
  faqs: [
    {
      question: "Should we use React on its own or with a framework?",
      answer:
        "For a signed-in application where search visibility does not matter, React with a modern build tool is often enough. If public pages must be indexed, load quickly on first visit or combine server and client work, a framework is usually worth it. We would choose based on the pages you actually have rather than on fashion.",
    },
    {
      question: "Is React bad for search engine optimisation?",
      answer:
        "Not inherently. The risk is rendering important content only in the browser, which can delay or limit what crawlers see and slows the first view for people too. Server rendering or static generation solves this. Private screens behind a login do not need either for search purposes.",
    },
    {
      question: "Can you take over an existing React codebase?",
      answer:
        "Yes. We would begin by getting it to build and deploy reliably, then review structure, dependencies, state handling and test coverage. You receive a prioritised list of risks and improvements. Changes are made gradually, with tests around current behaviour, so the product keeps working while it improves.",
    },
    {
      question: "Do we need a global state management library?",
      answer:
        "Often not. Once server data is handled by a data-fetching layer and filters live in the URL, the remaining shared state is usually small. A store becomes useful for complex client-side interactions, such as an editor with undo. We add one when a concrete need appears rather than by default.",
    },
    {
      question: "How do you keep a large React application fast?",
      answer:
        "By measuring before changing anything. The usual improvements are splitting code by route, removing heavy or duplicate dependencies, avoiding request waterfalls, moving fast-changing state closer to where it is used and virtualising long lists. Performance checks in the pipeline help stop the gains from eroding.",
    },
    {
      question: "Can React code be reused in a mobile app?",
      answer:
        "Partly. Business rules, types, validation and API clients can often be shared with React Native. The visual components differ, because mobile apps render native views and follow different navigation patterns. Plan for shared logic with separate screens, and you will avoid unrealistic expectations about how much carries over.",
    },
  ],
  ctaHeading: "Tell us about the interface you need to build or fix",
} satisfies EntityPageEntry;
