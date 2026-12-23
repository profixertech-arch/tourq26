import type { EntityPageEntry } from "../types";

export default {
  slug: "next-js",
  name: "Next.js",
  title: "Next.js Development Services for Fast, Search-Friendly Web Products",
  h1: "Next.js development with rendering and caching decisions made on purpose",
  metaTitle: "Next.js Development Services | Torq Studio",
  metaDescription:
    "Next.js development services for SEO-friendly sites and web apps: rendering strategy, caching, server components, secure server actions and hosting choices.",
  focusKeyword: "next.js development services",
  secondaryKeywords: [
    "Next.js App Router",
    "server-side rendering",
    "static site generation",
    "React server components",
    "Next.js migration",
  ],
  targetAudience:
    "Businesses and product teams that need public pages to rank and load quickly, often alongside a signed-in application built in React",
  eyebrow: "TECHNOLOGY · NEXT.JS",
  subheading:
    "Next.js adds routing, server rendering and server-side code to React. We help you decide what should be static, what must be fresh and what belongs in the browser, so speed does not come at the cost of stale or exposed data.",
  takeaways: [
    "Next.js is most useful when one product needs both indexable public pages and interactive screens.",
    "Rendering and caching are design decisions for each route. Getting them wrong shows users stale content or makes every request slow.",
    "Server actions and route handlers are public endpoints and need authentication, authorisation and input validation.",
    "A private dashboard with no search requirement, or a tiny brochure site, may be simpler with other tools.",
  ],
  sections: [
    {
      heading: "What Next.js adds to React, and when it earns its place",
      bodyHtml: `
<p><a href="/technologies/react">React</a> describes interfaces. Next.js turns those components into a web application with file-based routing, layouts, server rendering, static generation, image and font handling, and a place to run server code. You can serve a public article as pre-built HTML, render a product page on demand and run an interactive account area, all in one project.</p>

<h3>Situations where it fits well</h3>
<ul>
  <li>Marketing and content sites that must be indexed and load quickly, edited through a content system.</li>
  <li>Commerce and marketplace front ends where product pages need search visibility and fresh prices.</li>
  <li>SaaS products with a public site, pricing pages and a signed-in application sharing one design.</li>
  <li>Directories, listings and knowledge bases with many pages generated from data.</li>
</ul>

<h3>Situations where we would suggest something else</h3>
<ul>
  <li>An internal tool behind a login, where a client-side React build is simpler to host and reason about.</li>
  <li>A handful of static pages with almost no interaction, where a lighter static generator is enough.</li>
  <li>A backend with heavy background processing, long-running connections or complex domain logic. A separate service in something such as <a href="/technologies/nestjs">NestJS</a> or Go is usually cleaner.</li>
  <li>A team with no appetite for learning where code runs. Next.js blurs server and client, and that needs understanding.</li>
</ul>
<p>Choosing Next.js also means accepting a framework that evolves quickly. Upgrades deserve planned time, and we would factor that into ownership costs rather than treat it as a surprise.</p>
`,
    },
    {
      heading: "Choosing a rendering strategy route by route",
      bodyHtml: `
<p>The most consequential Next.js decisions concern when HTML is produced. There is no single correct mode. A good application mixes them deliberately.</p>

<table>
  <thead><tr><th>Approach</th><th>Suits</th><th>Main cost</th></tr></thead>
  <tbody>
    <tr><td>Static generation</td><td>Articles, documentation, landing pages</td><td>Content updates need rebuild or revalidation</td></tr>
    <tr><td>Revalidated static</td><td>Catalogues and listings that change sometimes</td><td>Visitors may briefly see older data</td></tr>
    <tr><td>Dynamic server rendering</td><td>Personalised or constantly changing pages</td><td>Server work on every request</td></tr>
    <tr><td>Streaming</td><td>Pages with one slow section</td><td>More care with loading states</td></tr>
    <tr><td>Client rendering</td><td>Highly interactive private screens</td><td>Weak first view without a server shell</td></tr>
  </tbody>
</table>

<h3>Questions we ask for each route</h3>
<ol>
  <li>Is the content the same for every visitor?</li>
  <li>How out of date may it be before someone is harmed or annoyed?</li>
  <li>Does it need to appear in search results?</li>
  <li>Which event should refresh it: a timer, a content edit or a user action?</li>
  <li>What should a visitor see if the data source is slow or unavailable?</li>
</ol>
<p>Writing those answers down prevents two familiar outcomes. The first is a site that is dynamic everywhere and therefore slow and expensive. The second is a site cached so eagerly that editors publish a change and cannot see it. One stray read of cookies or request headers in a shared layout can also turn many pages dynamic without anyone intending it.</p>
`,
    },
    {
      heading: "Server components, client components and where code runs",
      bodyHtml: `
<p>In the App Router, components run on the server unless marked for the client. Server components can query a database or call an internal service directly, and their code is not sent to the browser. Client components handle state, event handlers and browser APIs.</p>

<h3>A practical split</h3>
<ul>
  <li>Keep data loading, layout and static content on the server.</li>
  <li>Push client boundaries down to the small interactive pieces, such as a filter control or an add-to-cart button, instead of marking whole pages.</li>
  <li>Pass only the fields a client component needs. Anything passed across the boundary is visible to the visitor.</li>
  <li>Protect server-only modules so they cannot be imported into browser code by accident.</li>
  <li>Remember that variables with the public prefix are embedded in the client bundle and are not secrets.</li>
</ul>

<h3>Avoiding waterfalls</h3>
<p>Because components can fetch their own data, it is easy to create a chain where each request waits for the previous one. Independent requests should start together, and slow sections can be wrapped in a loading boundary so the rest of the page arrives first.</p>

<h3>App Router or Pages Router</h3>
<p>Many working applications still use the older Pages Router. It remains a reasonable place to stay if the product is stable. Both can live in one project, so migration can proceed one route at a time when there is a real benefit, such as less client-side code or simpler layouts. We would not recommend a wholesale move purely to be current.</p>
`,
    },
    {
      heading: "Caching, data freshness and the bugs they cause",
      bodyHtml: `
<p>Next.js can cache at several levels: rendered pages, data results, and segments held by the client router during navigation. Defaults and APIs have changed between releases, so we check the documentation for the version your project actually runs rather than relying on memory.</p>

<h3>Rules that keep caching safe</h3>
<ul>
  <li>Decide freshness for each data source and write it next to the code that loads it.</li>
  <li>Never place personalised or tenant-specific data in a cache keyed only by the page address.</li>
  <li>Invalidate by tag or path when content changes, and test that the content system actually triggers it.</li>
  <li>Make sure the behaviour is the same when several server instances run, since a local in-memory cache is not shared between them.</li>
  <li>Test caching in a production build. Development mode behaves differently and hides problems.</li>
</ul>

<h3>Symptoms worth recognising</h3>
<p>An editor updates a price and visitors still see the old one. A user signs out and navigating back shows their previous screen. One customer briefly sees another's name. A build fails because a page tried to reach an API that only exists at runtime. Each of these traces back to an unstated assumption about when data is read and who it belongs to.</p>

<p>If your content lives in a separate editorial system, the contract between the two matters as much as the front end. Our <a href="/services/headless-cms-development">headless CMS development</a> service covers content modelling, previews and publish triggers.</p>
`,
    },
    {
      heading: "SEO, performance and accessibility in practice",
      bodyHtml: `
<p>Next.js gives you the tools for a search-friendly site. It does not produce one by default. The framework cannot decide what your pages should say or how they should link to each other.</p>

<h3>Technical foundations</h3>
<ul>
  <li>Unique titles and descriptions generated from each page's own content.</li>
  <li>Canonical addresses, a sitemap and sensible robots rules.</li>
  <li>Correct status codes, so missing items return a real not-found response and moved pages redirect.</li>
  <li>Structured data that matches what is visible on the page.</li>
  <li>One clear main heading and a logical heading order.</li>
</ul>

<h3>Speed where visitors notice it</h3>
<p>Properly sized images, reserved space to stop layout shifting, restrained third-party scripts and limited client JavaScript usually matter more than any clever configuration. Analytics, chat widgets and tag managers can undo careful engineering, so each should justify itself.</p>

<h3>Accessibility</h3>
<p>Client-side navigation needs sensible focus behaviour, forms need labels and clear errors, and interactive controls must work from a keyboard. Server rendering helps the first view but does not make components accessible on its own.</p>
<p>For shops, category filters, pagination and out-of-stock handling need special thought, because careless choices create many near-duplicate addresses. That is a normal part of our <a href="/services/ecommerce-development">ecommerce development</a> planning.</p>
`,
    },
    {
      heading: "Security and hosting choices",
      bodyHtml: `
<p>Server code inside a front-end framework is still server code. Treat each server action and route handler as an endpoint that anyone can call with any input.</p>

<h3>Controls that belong in every project</h3>
<ul>
  <li>Check identity and permission inside the action or data access layer, not only in a layout or a request interception layer.</li>
  <li>Validate all input on the server with a schema, whatever the form already checked.</li>
  <li>Return only the fields the interface needs.</li>
  <li>Rate limit sign-in, contact forms and expensive operations.</li>
  <li>Keep the framework patched, because security fixes arrive through upgrades.</li>
</ul>

<h3>Where to run it</h3>
<p>Next.js can run on platforms built around it, as a Node.js server in a container, or as a static export when no server features are used. Managed platforms reduce operational work and suit many teams. Containers give control over region, networking and cost, and suit organisations that already run their own infrastructure. Self-hosting with several instances needs a plan for shared caching, image processing and consistent builds during a rollout.</p>
<p>A static export is attractive for simplicity, but it gives up dynamic rendering, server actions and some built-in features, so it should be a conscious choice. Pipelines, preview environments and monitoring are covered by our <a href="/services/devops">DevOps service</a>.</p>
`,
    },
    {
      heading: "How we would deliver or rescue a Next.js project",
      bodyHtml: `
<p>For a new build, we would begin with a route inventory: every page type, who sees it, where its data comes from and how fresh it must be. That single table settles most architecture questions before code is written.</p>

<h3>Delivery order</h3>
<ol>
  <li>Agree the route inventory, content model and hosting target.</li>
  <li>Set up the project, design tokens, pipeline and preview deployments.</li>
  <li>Build one static page type and one dynamic flow to test both paths in production conditions.</li>
  <li>Add remaining page types, integrations and editor workflows.</li>
  <li>Before launch, check metadata, redirects, error pages, access rules and behaviour under load.</li>
</ol>

<h3>Migrating from an existing site</h3>
<p>Moving platforms can lose search traffic if addresses change without redirects. We would record existing URLs, map each to its new home, keep important content and metadata, and watch crawl errors after release. Migration can often proceed section by section behind one domain.</p>

<h3>Rescuing a slow or fragile application</h3>
<p>We would look first at what is rendered dynamically and why, how large the client bundle is, where requests queue behind each other and whether caching rules are stated anywhere. Fixes there usually come before any discussion of rewriting. For wider product work beyond the web front end, see our <a href="/services/web-application-development">web application development</a> service.</p>
`,
    },
  ],
  featuresHeading: "What our Next.js work includes",
  features: [
    {
      title: "Rendering strategy",
      description:
        "A route-by-route plan for static, revalidated, dynamic and streamed pages, based on freshness, search needs and cost.",
    },
    {
      title: "Server and client boundaries",
      description:
        "Small interactive islands, server-side data access and careful control over what reaches the visitor's browser.",
    },
    {
      title: "Content integration",
      description:
        "Connections to a content system or database with previews, publish-time refresh and fallbacks when a source is unavailable.",
    },
    {
      title: "Technical SEO",
      description:
        "Metadata, sitemaps, canonical addresses, structured data, redirects and correct status codes built into page templates.",
    },
    {
      title: "Secure server code",
      description:
        "Authorisation and schema validation on server actions and route handlers, with secrets kept strictly on the server.",
    },
    {
      title: "Deployment and upgrades",
      description:
        "Managed, container or static hosting set up with preview environments, monitoring and a plan for framework updates.",
    },
  ],
  process: [
    {
      title: "Inventory the routes",
      description:
        "We list page types, audiences, data sources and freshness needs, and note which pages must rank in search.",
    },
    {
      title: "Set the foundations",
      description:
        "We choose router, hosting, content source and caching rules, then set up pipeline and preview deployments.",
    },
    {
      title: "Prove both paths",
      description:
        "One cached page and one dynamic flow go through a production build to confirm behaviour early.",
    },
    {
      title: "Build out and integrate",
      description:
        "Remaining templates, forms, sign-in and third-party services are added with tests and editor review.",
    },
    {
      title: "Launch and watch",
      description:
        "We verify redirects, metadata and access rules, release, then monitor errors, speed and crawl reports.",
    },
  ],
  faqs: [
    {
      question: "Is Next.js better for SEO than plain React?",
      answer:
        "It makes good technical SEO easier because pages can be delivered as complete HTML with their own metadata. It does not guarantee rankings. Content quality, internal linking, site structure and speed still decide much of the outcome. A badly configured Next.js site can perform worse than a simple static one.",
    },
    {
      question: "Do we need a separate backend with Next.js?",
      answer:
        "It depends on the logic. Forms, straightforward data access and light integrations can live inside Next.js. A separate service is wiser when you have mobile apps sharing the same rules, background jobs, live connections or complex permissions. Keeping business logic in a clear layer makes it possible to split later.",
    },
    {
      question: "Can we host Next.js on our own servers?",
      answer:
        "Yes. It runs as a Node.js application, commonly in a container behind a load balancer. You take on scaling, shared caching across instances, image processing and rollout consistency. Managed platforms handle much of that for you. The right choice depends on your compliance, cost and operational preferences.",
    },
    {
      question: "Why does our site show old content after we update it?",
      answer:
        "Usually a page or data result is cached and nothing tells it to refresh. The fix is to identify which layer holds the old value, set a suitable revalidation period or trigger invalidation when content changes, and test in a production build. Adding dynamic rendering everywhere hides the problem at a cost.",
    },
    {
      question: "Should we migrate to the App Router now?",
      answer:
        "Only if it solves something. New projects generally start there. An established application on the Pages Router can keep running while you move selected routes. Weigh the reduction in client code and improved layouts against the learning curve and the effort of reworking data loading and third-party integrations.",
    },
    {
      question: "Can you move our existing website to Next.js without losing rankings?",
      answer:
        "No one can promise ranking outcomes, but the avoidable risks can be managed. We would preserve or redirect every important address, carry over titles and content, check status codes and sitemaps, and monitor search console reports after launch so problems are found and corrected quickly.",
    },
  ],
  ctaHeading: "Planning a Next.js site or application? Let us look at your routes",
} satisfies EntityPageEntry;
