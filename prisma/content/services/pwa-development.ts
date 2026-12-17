import type { EntityPageEntry } from "../types";

export default {
  slug: "pwa-development",
  name: "Progressive Web App Development",
  title: "Progressive Web App Development: Installable, Offline-Ready Web Apps",
  h1: "Progressive web app development for fast, installable apps that run from a browser",
  metaTitle: "Progressive Web App (PWA) Development | Torq Studio",
  metaDescription:
    "Progressive web app development: installable, offline-capable web apps with push notifications, fast loading and one codebase for every device. See our approach.",
  focusKeyword: "progressive web app development",
  secondaryKeywords: [
    "PWA development services",
    "offline-first web app",
    "service workers",
    "installable web app",
    "web push notifications",
    "web app vs native app",
  ],
  targetAudience:
    "Founders, product owners and CTOs at startups, growing businesses and enterprises who want app-like reach and speed without two native builds and app store dependence",
  eyebrow: "SERVICE · PWA DEVELOPMENT",
  subheading:
    "We build web applications that load fast, work with weak connectivity, can be installed on a phone or desktop and send notifications, all from one codebase and one link. It is often the quickest route to reach every device.",
  takeaways: [
    "Progressive web app development fits when you want one codebase for every device, instant access through a link, and you do not depend on features that only native apps can reach.",
    "A PWA is a well-built website plus a manifest, a service worker and a focus on speed and resilience. It is not a different technology stack.",
    "Browser support is good but uneven. Capabilities such as push notifications, background work and hardware access vary by browser and operating system, so check them against your must-haves.",
    "A PWA can be the first step. Many teams start with one, learn what users do, and add native wrappers or apps only where the evidence supports it.",
  ],
  sections: [
    {
      heading: "What progressive web app development is, and who it is for",
      bodyHtml: `
<p>A progressive web app, or PWA, is a web application built with modern browser capabilities so that it behaves much like an installed app. It loads quickly, keeps working when the connection is weak or lost, can be added to a phone's home screen or a computer's app launcher, and in many cases can send notifications. Users reach it by opening a link, with no store visit required.</p>
<p>The technical ingredients are simple to name: a secure connection, a web app manifest that describes the app, a service worker that manages caching and offline behaviour, and a responsive interface. The craft lies in designing the experience around them. Our <a href="/blog/native-vs-cross-platform-vs-pwa">native vs cross-platform vs PWA</a> guide explains where this approach sits among the alternatives.</p>

<h3>When a PWA is a strong choice</h3>
<ul>
  <li>You need to reach users on every device quickly, with a single team and a single codebase.</li>
  <li>Your audience arrives from search, links or messages and will not install an app from a store.</li>
  <li>Your features are mostly content, forms, dashboards, catalogues, bookings or account management.</li>
  <li>Users work in places with unreliable connectivity, and the app must tolerate that.</li>
  <li>You want to avoid store review cycles, store fees on some transactions and dependence on store policy changes.</li>
  <li>You want to test demand before funding native apps.</li>
</ul>

<h3>Who we work with</h3>
<p>Startups use a PWA as the fastest first release. Growing businesses wrap an existing web product in an installable, offline-capable experience. Enterprises deploy PWAs to staff devices without store distribution. When a PWA is not enough, our <a href="/services/cross-platform-app-development">cross-platform</a> and native mobile services pick up where it ends.</p>
`,
    },
    {
      heading: "Capabilities and scope",
      bodyHtml: `
<p>PWA work combines web engineering, performance work and thoughtful product design.</p>

<h3>Installable experience</h3>
<p>A web app manifest with names, icons, theme and display mode, plus the install prompts and guidance that suit each browser. The app launches in its own window and appears alongside other apps.</p>

<h3>Offline and poor-connection behaviour</h3>
<p>Service workers cache the application shell and chosen data, serve it when the network fails and synchronise changes when it returns. We decide per feature what should work offline, what should be read-only and what must wait for a connection.</p>

<h3>Performance engineering</h3>
<p>Fast first load, efficient rendering and quick interaction, measured against the Core Web Vitals that browsers and search engines use. A PWA that is slow gains nothing from being installable.</p>

<h3>Notifications and background features</h3>
<p>Web push notifications where the browser supports them, with respectful permission prompts. Background sync and periodic updates where available.</p>

<h3>Device and browser features</h3>
<p>Camera, geolocation, file access, clipboard, sharing, payments through the browser's payment interfaces and, where available, Bluetooth and other hardware access.</p>

<h3>Back end and integration</h3>
<p>Secure APIs and data synchronisation, built by our <a href="/services/api-development">API development</a> team or connected to your existing services.</p>
`,
    },
    {
      heading: "Technical approach and architecture",
      bodyHtml: `
<p>A PWA is built with ordinary web technologies, so existing web skills and tooling apply. The difference is a deliberate focus on resilience and speed.</p>

<h3>Principles we follow</h3>
<ul>
  <li><strong>Progressive enhancement.</strong> The core experience works everywhere, and extra capabilities are added when the browser supports them.</li>
  <li><strong>App shell plus data.</strong> The interface shell is cached for instant loading, with data fetched and refreshed separately.</li>
  <li><strong>Deliberate caching.</strong> Each resource type has a chosen strategy, such as cache first for static assets and network first for fresh data, so users never see surprising staleness.</li>
  <li><strong>Secure by default.</strong> Service workers require HTTPS, and we treat cached data on shared devices carefully.</li>
  <li><strong>Responsive and accessible.</strong> The same app adapts from small phones to large monitors and works with assistive technology.</li>
  <li><strong>Measured performance.</strong> Budgets for load time and interaction responsiveness are set and checked in the pipeline.</li>
</ul>

<h3>Choices that shape the PWA</h3>
<table>
  <thead><tr><th>Decision</th><th>Simpler option</th><th>When to go further</th></tr></thead>
  <tbody>
    <tr><td>Offline scope</td><td>Cached shell and read-only data</td><td>Full offline editing with sync and conflict handling</td></tr>
    <tr><td>Rendering</td><td>Single-page app</td><td>Server-rendered pages for faster first load and search visibility</td></tr>
    <tr><td>Notifications</td><td>None initially</td><td>Web push with targeting and preferences</td></tr>
    <tr><td>Distribution</td><td>Link and browser install</td><td>Also package for app stores where it adds value</td></tr>
    <tr><td>Storage</td><td>Browser local storage and caches</td><td>Structured on-device database</td></tr>
  </tbody>
</table>
<p>Our <a href="/services/custom-software-development">custom software development</a> team builds the web application itself, and the <a href="/services/ui-ux-design">UI/UX design</a> team adapts the experience for installed use.</p>
`,
    },
    {
      heading: "PWA limits: what native apps can still do better",
      bodyHtml: `
<p>PWAs have come a long way, but they are not a universal replacement for native apps. An honest comparison saves a costly wrong turn.</p>

<h3>Where PWAs are strong</h3>
<ul>
  <li>Instant access through a link, with no download or store account</li>
  <li>One codebase and one release process for every device</li>
  <li>Updates that reach all users as soon as they are deployed</li>
  <li>Good discoverability, since the content is on the open web</li>
  <li>Lower build and maintenance effort for many business apps</li>
</ul>

<h3>Where native or cross-platform may be better</h3>
<ul>
  <li><strong>Deep hardware access.</strong> Some sensors, background services and system integrations remain unavailable or limited in browsers.</li>
  <li><strong>Platform differences.</strong> Features such as push notifications, install prompts and background execution behave differently across browsers and operating systems. Support on iPhone in particular has historically trailed other platforms, and it changes over time, so we verify the current position before committing.</li>
  <li><strong>Store presence.</strong> If your users expect to find you in an app store, a PWA alone may not serve them, although packaging options exist.</li>
  <li><strong>Demanding graphics.</strong> Games and intensive real-time rendering are better served natively.</li>
  <li><strong>Newest platform features.</strong> Widgets, system-level integrations and new APIs usually arrive natively first.</li>
</ul>

<h3>How we decide with you</h3>
<p>We list your must-have capabilities and check each against current browser support on your target devices. If the list fits within the web platform, a PWA is a sound and economical choice. If it does not, we explain what native or <a href="/services/mobile-app-development">mobile app development</a> would add. Many teams launch as a PWA, learn from real usage and invest in native later.</p>
`,
    },
    {
      heading: "Performance, security and search visibility",
      bodyHtml: `
<p>A PWA is a website first, so web fundamentals decide whether it succeeds.</p>

<h3>Performance practices</h3>
<ol>
  <li>Ship less code: split bundles by route and load features on demand.</li>
  <li>Optimise images and fonts, and serve them in efficient modern formats.</li>
  <li>Cache static assets aggressively and version them for safe updates.</li>
  <li>Render useful content early, using server rendering or pre-rendering where it helps.</li>
  <li>Test on mid-range phones and throttled networks, not just a fast laptop.</li>
  <li>Track real-user performance after launch and watch for regressions.</li>
</ol>

<h3>Security</h3>
<ul>
  <li>HTTPS throughout, with strict content security policies where practical</li>
  <li>Careful handling of tokens and sensitive data, remembering that browser storage is accessible to scripts on the page</li>
  <li>Control over what the service worker caches, so personal data is not retained on shared devices</li>
  <li>Safe update behaviour, so a faulty release can be replaced promptly</li>
  <li>Dependency review and regular updates</li>
</ul>
<p>The same checks appear in our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>.</p>

<h3>Search visibility</h3>
<p>Unlike a store-only app, a PWA can be found through search. We structure pages, titles, metadata and rendering so crawlers see real content, a common stumbling block for client-rendered apps. If search visibility matters, we plan for it from the beginning, not after launch.</p>
`,
    },
    {
      heading: "Process, timeline and engagement models",
      bodyHtml: `
<p>We build PWAs in short, visible increments, deploying to a staging link that you can open on your own phone from the first weeks. Timelines depend on feature scope, offline requirements and integrations, and we agree them after discovery.</p>

<h3>Typical phases</h3>
<table>
  <thead><tr><th>Phase</th><th>Focus</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Discovery</td><td>Users, devices, features, capability check</td><td>Scope and fit assessment</td></tr>
    <tr><td>Design</td><td>Flows, responsive layouts, offline states</td><td>Tested, build-ready design</td></tr>
    <tr><td>Build</td><td>Web app, service worker, APIs</td><td>Working installable app</td></tr>
    <tr><td>Hardening</td><td>Cross-browser, performance, security testing</td><td>Release candidate</td></tr>
    <tr><td>Launch</td><td>Deployment, monitoring, install guidance</td><td>Live PWA</td></tr>
    <tr><td>Evolve</td><td>Usage review, new features, native options</td><td>Improving product</td></tr>
  </tbody>
</table>
<p>A PWA works well as the first release in an <a href="/services/mvp-development">MVP development</a> programme.</p>

<h3>Engagement models</h3>
<ul>
  <li><strong>Fixed-scope project.</strong> A defined first release.</li>
  <li><strong>Conversion project.</strong> Turning an existing web application into an installable, offline-ready PWA.</li>
  <li><strong>Dedicated web team.</strong> Engineers embedded in your organisation through our <a href="/services/dedicated-development-team">dedicated development team</a> model.</li>
  <li><strong>Performance and capability audit.</strong> A review of an existing site's readiness, with a prioritised list of improvements.</li>
</ul>
`,
    },
    {
      heading: "Cost drivers and common failure modes",
      bodyHtml: `
<p>PWAs are often more economical than two native builds, but cost still depends on scope. We scope after discovery and avoid blind quotes.</p>

<h3>What drives cost</h3>
<ul>
  <li><strong>Feature scope.</strong> Rich interaction, real-time updates and complex workflows drive effort as in any application.</li>
  <li><strong>Offline ambition.</strong> Read-only caching is simple. Offline editing with synchronisation and conflict resolution is a substantial piece of design and testing.</li>
  <li><strong>Browser and device coverage.</strong> Each supported browser and operating system adds testing.</li>
  <li><strong>Back end work.</strong> APIs, authentication and administration tools often form a large share of the budget.</li>
  <li><strong>Performance targets.</strong> Strict budgets require optimisation and measurement.</li>
  <li><strong>Search and rendering needs.</strong> Server rendering adds infrastructure and complexity.</li>
</ul>

<h3>Common failure modes</h3>
<ol>
  <li><strong>Assuming it behaves identically everywhere.</strong> Browser differences surface after launch.</li>
  <li><strong>Caching mistakes.</strong> Users stuck on an old version, or shown outdated data without warning.</li>
  <li><strong>Ignoring offline design.</strong> A blank screen with no explanation when the network drops.</li>
  <li><strong>Slow first load.</strong> A heavy bundle makes the app feel worse than a plain website.</li>
  <li><strong>Over-requesting notifications.</strong> Asking for permission on first visit and being refused permanently.</li>
  <li><strong>Choosing a PWA for features it cannot deliver.</strong> Discovering late that a key capability is missing on target devices.</li>
  <li><strong>No install guidance.</strong> Users never learn that the app can be installed.</li>
</ol>
<p>For wider guidance on budgeting, see our <a href="/blog/how-much-does-custom-software-cost">custom software cost guide</a>.</p>
`,
    },
    {
      heading: "How to start working with us",
      bodyHtml: `
<p>Share what the app needs to do, who will use it and on which devices. If you have an existing website or web application, we can assess how close it is to a PWA already, which is often closer than people expect.</p>

<h3>What you receive from the first stage</h3>
<ol>
  <li>A capability check: your must-have features against current support in the browsers and devices that matter to you.</li>
  <li>A recommendation: PWA, native, cross-platform or a staged combination, with the reasoning.</li>
  <li>A phased plan and a first release scope that you can launch and learn from.</li>
</ol>

<h3>What helps us move quickly</h3>
<ul>
  <li>Your existing website or web app, if there is one</li>
  <li>A list of target devices and browsers, with any enterprise restrictions</li>
  <li>Access to current back end services and documentation</li>
  <li>A decision maker for scope and design</li>
</ul>
<p>PWAs also suit self-service areas, and our <a href="/solutions/build-customer-portal">customer portal solution</a> shows a typical application. To start a conversation, <a href="/contact">contact us</a>.</p>
`,
    },
  ],
  featuresHeading: "What our PWA development covers",
  features: [
    {
      title: "Installable web apps",
      description:
        "Manifest, icons and install guidance so users can add your app to their home screen or desktop and launch it in its own window.",
    },
    {
      title: "Offline and resilient behaviour",
      description:
        "Service workers and caching strategies that keep the app useful on weak connections and synchronise changes when the network returns.",
    },
    {
      title: "Performance engineering",
      description:
        "Fast loading and responsive interaction measured against Core Web Vitals, with budgets enforced in the delivery pipeline.",
    },
    {
      title: "Web push and device features",
      description:
        "Notifications, camera, location, sharing and payments where browsers support them, with permission prompts that respect the user.",
    },
    {
      title: "Search-friendly architecture",
      description:
        "Rendering and metadata choices that let search engines see real content, so the app can be discovered and not just installed.",
    },
    {
      title: "Fit assessment and native roadmap",
      description:
        "An honest check of your must-haves against browser support, and a staged path to native apps if the evidence later justifies them.",
    },
  ],
  process: [
    {
      title: "Check fit and scope",
      description:
        "We map your must-have features against current browser and device support and confirm whether a PWA is the right approach.",
    },
    {
      title: "Design for resilience",
      description:
        "We design responsive layouts, install prompts and clear offline, loading and error states, then test a prototype.",
    },
    {
      title: "Build the web app and service worker",
      description:
        "We develop in short increments, with a staging link you can open on real devices from the early weeks.",
    },
    {
      title: "Test across browsers and networks",
      description:
        "We verify behaviour in target browsers, on slow connections and offline, and review performance and security.",
    },
    {
      title: "Launch and learn",
      description:
        "We deploy, monitor real-user performance and installs, and use the data to plan improvements or native follow-ups.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between a PWA and a normal website?",
      answer:
        "A PWA is a website built to a higher standard of speed and resilience, plus a manifest and service worker. That lets it be installed, run in its own window, work offline or on poor connections and, in supporting browsers, send notifications. Visually it can look like any web app. The difference is how it behaves on a user's device.",
    },
    {
      question: "Can a PWA replace a native mobile app?",
      answer:
        "For many business and content apps, yes. It reaches all devices from one codebase and avoids store dependence. It is less suitable for apps that need deep hardware access, advanced background behaviour, demanding graphics or the newest platform features. We check your must-have features against browser support and recommend honestly.",
    },
    {
      question: "Do PWAs work on iPhone and Android?",
      answer:
        "Yes, in the sense that PWAs run in modern browsers on both. Support for specific capabilities, such as push notifications, install behaviour and background tasks, differs by browser and operating system and changes with updates, with iPhone historically more limited. We verify current support for the features you need before recommending the approach.",
    },
    {
      question: "Can we convert our existing website into a PWA?",
      answer:
        "Often, yes, and it can be a modest piece of work. We audit performance, responsiveness and structure, add a manifest and a service worker with sensible caching, and design offline and install experiences. Sites with heavy client-side code or slow pages may need performance work first, which the audit identifies.",
    },
    {
      question: "Will a PWA be found in search engines and app stores?",
      answer:
        "Because it is a website, search engines can index it when it is built with crawlable, server-rendered or pre-rendered content and good metadata. App stores are a separate matter. Some stores accept packaged PWAs, with their own requirements. If store presence matters to your audience, we plan for it explicitly.",
    },
    {
      question: "Is a PWA a good first step before building native apps?",
      answer:
        "Frequently. It lets you reach every device quickly, gather real usage data and validate the idea before paying for separate iOS and Android builds. If users then need capabilities the web cannot provide, much of the back end, design and product learning carries straight over to a native or cross-platform build.",
    },
  ],
  ctaHeading: "Reach every device with one build: talk to us about progressive web app development",
} satisfies EntityPageEntry;
