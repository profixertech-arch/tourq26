import type { EntityPageEntry } from "../types";

export default {
  slug: "android-app-development",
  name: "Android App Development",
  title: "Android App Development Services: Native Apps with Kotlin and Jetpack Compose",
  h1: "Android app development services built for the full range of Android devices",
  metaTitle: "Android App Development Services | Kotlin | Torq Studio",
  metaDescription:
    "Android app development services using Kotlin and Jetpack Compose: native apps, device compatibility, Google Play release, backend integration and long-term support.",
  focusKeyword: "android app development services",
  secondaryKeywords: [
    "Kotlin developers",
    "Jetpack Compose",
    "Google Play release",
    "native Android apps",
    "Android device compatibility",
    "Android enterprise apps",
  ],
  targetAudience:
    "Founders, product owners and CTOs at startups, growing businesses and enterprises who need a dependable native Android app, often for a broad consumer audience, field staff or dedicated hardware",
  eyebrow: "SERVICE · ANDROID APP DEVELOPMENT",
  subheading:
    "We build native Android apps in Kotlin that run well across a wide spread of phones, tablets and screen sizes, integrate with your systems and release cleanly through Google Play. Compatibility and long-term maintainability are designed in.",
  takeaways: [
    "Android app development services make sense when your audience is broad or in markets where Android dominates, when you target dedicated devices such as scanners and kiosks, or when you need deep system integration.",
    "Android's strength is reach, and its challenge is variety. Plan for many screen sizes, manufacturers and operating system versions from the start, and test on real hardware.",
    "Kotlin with Jetpack Compose is the modern native approach, and it gives a clean, testable codebase and access to new platform features.",
    "Google Play has its own policies on data safety, permissions and target API levels. Compliance is routine work when planned, and an unwelcome surprise when not.",
  ],
  sections: [
    {
      heading: "What Android app development services are, and who they are for",
      bodyHtml: `
<p>Android app development means designing, building and releasing applications for devices running Google's Android operating system. That includes phones and tablets from many manufacturers, foldables, wearables, in-car systems, TVs and the rugged handhelds used in warehouses and retail. A native app is written in Kotlin, Google's preferred language, using Jetpack libraries and, for modern interfaces, Jetpack Compose.</p>
<p>Our Android service covers discovery, design, engineering, testing, Google Play release and ongoing support. It sits alongside our <a href="/services/ios-app-development">iOS app development</a> service and the broader <a href="/services/mobile-app-development">mobile app development</a> offer, so you can plan one platform or both.</p>

<h3>When native Android is a strong choice</h3>
<ul>
  <li>Your customers are spread across many price points and markets where Android has a large share.</li>
  <li>The app targets dedicated hardware, such as barcode scanners, point-of-sale terminals, signage or kiosks, which commonly run Android.</li>
  <li>You need deep system integration: background services, Bluetooth, NFC, widgets, accessibility services or custom launchers.</li>
  <li>Your field or warehouse teams use managed Android devices.</li>
  <li>You want a consistent, long-lived codebase using Google's recommended architecture.</li>
</ul>

<h3>Who we work with</h3>
<p>Startups reach a wide audience quickly with a focused first release. Growing businesses extend a web product to mobile. Enterprises build and manage staff apps on company devices. We also rescue and modernise apps that have fallen behind current Android versions.</p>
`,
    },
    {
      heading: "Capabilities and scope",
      bodyHtml: `
<p>We cover the app, the services behind it and the release machinery around both.</p>

<h3>Product and design</h3>
<p>Flows and interfaces that follow Material Design principles and respect Android conventions such as system navigation and back behaviour. Our <a href="/services/ui-ux-design">UI/UX design</a> team adapts layouts for phones, tablets and foldables.</p>

<h3>Native development</h3>
<p>Kotlin, Jetpack Compose for interfaces, coroutines and flows for asynchronous work, dependency injection and a modular architecture that supports testing and growth.</p>

<h3>Device and system features</h3>
<p>Push notifications, camera, location and geofencing, biometric authentication, Bluetooth and NFC, background work, widgets, deep links, payments through Google Pay and local storage with offline sync.</p>

<h3>Back end and API integration</h3>
<p>Secure, efficient integration with your services. Our <a href="/services/api-development">API development</a> team tailors payloads and error handling to the realities of mobile networks.</p>

<h3>Enterprise and managed devices</h3>
<p>Apps for company-owned fleets, including kiosk mode, device management compatibility, private distribution and integration with identity systems.</p>

<h3>Release and maintenance</h3>
<p>Internal, closed and open testing tracks, Google Play submission, staged rollouts, crash and performance monitoring and updates for each Android release.</p>
`,
    },
    {
      heading: "Technical approach and architecture",
      bodyHtml: `
<p>Android's openness is both its strength and its challenge. Our architecture choices aim to make an app robust across that variety and easy to maintain.</p>

<h3>Principles we follow</h3>
<ul>
  <li><strong>Follow Google's recommended architecture.</strong> A clear split between interface, domain and data layers, with state flowing in one direction.</li>
  <li><strong>Compose for new interfaces.</strong> Declarative UI that is easier to test and adapt, with older view-based screens kept only where needed.</li>
  <li><strong>Design for variety.</strong> Adaptive layouts and no assumptions about screen size, aspect ratio or manufacturer behaviour.</li>
  <li><strong>Respect the system.</strong> Battery optimisation, background limits and permission models are treated as design constraints, not obstacles.</li>
  <li><strong>Offline-tolerant.</strong> Local storage and sync for features that must work with weak or no connection.</li>
  <li><strong>Modular code.</strong> Features split into modules to improve build times and team independence.</li>
</ul>

<h3>Choices that shape the app</h3>
<table>
  <thead><tr><th>Decision</th><th>Simpler option</th><th>When to go further</th></tr></thead>
  <tbody>
    <tr><td>Interface</td><td>Jetpack Compose</td><td>View system for legacy screens or special cases</td></tr>
    <tr><td>Devices</td><td>Phones only</td><td>Tablets, foldables, wearables, TV</td></tr>
    <tr><td>Minimum OS version</td><td>A recent baseline</td><td>Older versions for specific markets or hardware</td></tr>
    <tr><td>Data</td><td>Online with caching</td><td>Offline-first with sync</td></tr>
    <tr><td>Distribution</td><td>Google Play public release</td><td>Private or managed distribution for staff</td></tr>
  </tbody>
</table>
<p>If you are deciding between native and shared code, see our guide to <a href="/blog/react-native-vs-flutter-vs-native">React Native vs Flutter vs native</a> and our <a href="/services/cross-platform-app-development">cross-platform app development</a> page.</p>
`,
    },
    {
      heading: "Device fragmentation, compatibility and performance",
      bodyHtml: `
<p>Unlike a single manufacturer platform, Android spans thousands of device models. Compatibility is a discipline, not an afterthought.</p>

<h3>The dimensions of variety</h3>
<ul>
  <li><strong>Screen sizes and densities.</strong> Small phones, large phones, tablets and foldables with changing window sizes.</li>
  <li><strong>OS versions.</strong> Users run a spread of Android releases, each with different permission and background rules.</li>
  <li><strong>Manufacturer behaviour.</strong> Some vendors apply aggressive battery management that stops background work.</li>
  <li><strong>Hardware capability.</strong> Memory, processor speed, camera quality and sensors differ widely.</li>
  <li><strong>Connectivity.</strong> Many users face slow or intermittent networks.</li>
</ul>

<h3>How we manage it</h3>
<ol>
  <li>Agree a minimum supported OS version from your audience data and the cost of supporting older releases.</li>
  <li>Use adaptive layouts and test on a representative device matrix, including low-end hardware.</li>
  <li>Use platform APIs for background work so the system schedules tasks sensibly.</li>
  <li>Profile start-up time, memory, battery drain and rendering, and fix hot spots on weaker devices.</li>
  <li>Monitor crashes and slow screens by device model and OS version after release.</li>
</ol>

<h3>App size and data use</h3>
<p>Smaller downloads and frugal data use matter in many markets. We use modern packaging, trim unused resources and compress images and network payloads. These improve install rates as well as performance.</p>

<h3>Testing in practice</h3>
<p>Automated tests run on emulators for speed, and critical journeys are checked on physical devices. Our <a href="/services/qa-test-automation">QA and test automation</a> team can add structured device-lab coverage, and our <a href="/blog/software-testing-strategy">software testing strategy</a> article outlines the approach.</p>
`,
    },
    {
      heading: "Google Play policy, privacy and security",
      bodyHtml: `
<p>Google Play sets rules that every published app must follow, and it updates them regularly. Compliance is much easier when designed in.</p>

<h3>Areas that need care</h3>
<ol>
  <li><strong>Data safety disclosures.</strong> You declare what data the app and its libraries collect and why, and the declaration must be accurate.</li>
  <li><strong>Permissions.</strong> Request only what you need, at the moment you need it, and explain it. Sensitive permissions such as background location or broad file access face extra scrutiny.</li>
  <li><strong>Target API level.</strong> Apps must be updated to target recent Android versions within the timelines Google sets.</li>
  <li><strong>Payments.</strong> Digital goods and subscriptions generally need to use Google Play's billing system, while physical goods and services are handled differently.</li>
  <li><strong>Account deletion.</strong> Apps with account creation have requirements around letting people delete their accounts and data.</li>
  <li><strong>New developer testing requirements.</strong> Google applies additional testing steps for some new developer accounts, so plan time before launch.</li>
</ol>
<p>Policies change, so we check the current Play requirements at submission. Many of the same traps appear on Apple's platform, as described in our guide to <a href="/blog/app-store-rejection-reasons">app store rejection reasons</a>.</p>

<h3>Security measures</h3>
<ul>
  <li>Secrets and tokens kept in the Android Keystore, never in source code or plain preferences</li>
  <li>Encrypted network traffic and careful handling of certificates</li>
  <li>Biometric prompts using system components</li>
  <li>Code shrinking and obfuscation to raise the bar against casual tampering</li>
  <li>Dependency review and updates for third-party libraries</li>
</ul>
<p>For sensitive data, our <a href="/services/cybersecurity-consulting">cybersecurity consulting</a> team can review the app independently.</p>
`,
    },
    {
      heading: "Process, timeline and engagement models",
      bodyHtml: `
<p>We deliver in short cycles with regular builds in an internal testing track, so you see and use the real app early. Timelines depend on scope, integrations and the device matrix, and we agree them after discovery.</p>

<h3>Typical phases</h3>
<table>
  <thead><tr><th>Phase</th><th>Focus</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Discovery</td><td>Users, devices, features, constraints</td><td>Prioritised scope and device targets</td></tr>
    <tr><td>Design</td><td>Flows, adaptive layouts, prototypes</td><td>Tested, build-ready design</td></tr>
    <tr><td>Build</td><td>Iterative development, internal builds</td><td>Working app on real devices</td></tr>
    <tr><td>Hardening</td><td>Device testing, performance, security</td><td>Release candidate</td></tr>
    <tr><td>Launch</td><td>Play listing, closed testing, staged rollout</td><td>App live</td></tr>
    <tr><td>Evolve</td><td>OS updates, monitoring, features</td><td>Improving product</td></tr>
  </tbody>
</table>
<p>For a new product idea, our <a href="/services/mvp-development">MVP development</a> approach focuses the first release on what proves the concept.</p>

<h3>Engagement models</h3>
<ul>
  <li><strong>Fixed-scope project.</strong> A defined release with agreed deliverables.</li>
  <li><strong>Iterative delivery.</strong> A team working in sprints against a prioritised backlog.</li>
  <li><strong>Dedicated Android developers.</strong> Engineers embedded in your team through our <a href="/services/dedicated-development-team">dedicated development team</a> model.</li>
  <li><strong>Audit and rescue.</strong> Review, stabilisation and upgrade of an existing app.</li>
</ul>
`,
    },
    {
      heading: "Cost drivers and common failure modes",
      bodyHtml: `
<p>Android cost depends on scope and on how many devices and versions you must support. We scope after learning about your users and the product, instead of quoting blind.</p>

<h3>What drives cost</h3>
<ul>
  <li><strong>Feature scope.</strong> Real-time features, payments, maps and offline sync raise effort considerably.</li>
  <li><strong>Device and OS coverage.</strong> Supporting older versions, tablets or specialised hardware adds engineering and testing.</li>
  <li><strong>Back end work.</strong> New services, admin tools and integrations are often a major share of the budget.</li>
  <li><strong>Hardware integration.</strong> Scanners, printers and payment terminals bring vendor SDKs and testing on the real equipment.</li>
  <li><strong>Enterprise needs.</strong> Private distribution, device management and identity integration add design and setup.</li>
  <li><strong>Ongoing maintenance.</strong> Annual Android releases, policy changes and bug fixes continue after launch.</li>
</ul>

<h3>Common failure modes</h3>
<ol>
  <li><strong>Testing only on one phone.</strong> Layout and performance problems appear on devices the team never touched.</li>
  <li><strong>Ignoring battery and background limits.</strong> Features that work in the office but fail in a user's pocket.</li>
  <li><strong>Over-requesting permissions.</strong> Users refuse and reviewers object.</li>
  <li><strong>Late policy checks.</strong> A launch delayed by a data safety or billing issue.</li>
  <li><strong>Neglecting low-end devices.</strong> The app feels slow to a large part of the real audience.</li>
  <li><strong>No monitoring.</strong> Crashes affecting one manufacturer go unseen for weeks.</li>
  <li><strong>Treating it as a port of the iOS app.</strong> Users notice when conventions are ignored.</li>
</ol>
<p>The budgeting lessons in our <a href="/blog/how-much-does-custom-software-cost">custom software cost guide</a> apply directly to apps.</p>
`,
    },
    {
      heading: "How to start working with us",
      bodyHtml: `
<p>Start by telling us who will use the app and on which devices. A retail team on shared handhelds has very different needs from a consumer audience on personal phones. We will ask what the app must do in the first minute and what problems exist today.</p>

<h3>What you receive from the first stage</h3>
<ol>
  <li>A recommended platform approach: native Android, cross-platform or a progressive web app, with reasons.</li>
  <li>A prioritised scope for a focused first release and a target device and OS baseline.</li>
  <li>A plan covering design, build, Google Play release and early support.</li>
</ol>

<h3>What helps us move quickly</h3>
<ul>
  <li>A Google Play developer account in your organisation's name, or help to set one up</li>
  <li>Information about target devices, especially any specialised hardware</li>
  <li>Access to existing back end services and documentation</li>
  <li>Brand guidelines and a decision maker for scope and design</li>
</ul>
<p>If the app supports a business process, our <a href="/solutions/build-workflow-automation-platform">workflow automation platform</a> solution may give useful context. To start, use our <a href="/contact">contact page</a>.</p>
`,
    },
  ],
  featuresHeading: "What our Android app development services cover",
  features: [
    {
      title: "Native Kotlin development",
      description:
        "Apps built with Kotlin and Jetpack Compose on Google's recommended architecture, for maintainability and access to new Android features.",
    },
    {
      title: "Device compatibility",
      description:
        "Adaptive layouts and testing across screen sizes, OS versions and manufacturers, including lower-end hardware.",
    },
    {
      title: "Hardware and system integration",
      description:
        "Scanners, Bluetooth, NFC, camera, location, biometrics and background work integrated within Android's power and permission rules.",
    },
    {
      title: "Back end and API connection",
      description:
        "Efficient, secure integration with your services, with offline caching and sync where the product needs it.",
    },
    {
      title: "Google Play release management",
      description:
        "Test tracks, data safety disclosures, policy checks and staged rollouts that reduce launch surprises.",
    },
    {
      title: "Maintenance and enterprise support",
      description:
        "Updates for each Android release, crash monitoring and private distribution or device-management support for staff apps.",
    },
  ],
  process: [
    {
      title: "Define users, devices and scope",
      description:
        "We agree who the app serves, which devices and OS versions it must support and what the first release contains.",
    },
    {
      title: "Design for the range of screens",
      description:
        "We design adaptive flows and layouts following Material guidance, and test a prototype before development begins.",
    },
    {
      title: "Build and test on real devices",
      description:
        "We develop in short cycles, distributing builds through internal tracks and testing across a representative device matrix.",
    },
    {
      title: "Harden and meet Play requirements",
      description:
        "We profile performance and battery use, review security and complete data safety, permission and billing requirements.",
    },
    {
      title: "Launch and maintain",
      description:
        "We roll out in stages, monitor crashes by device and version, and keep the app current with each Android release.",
    },
  ],
  faqs: [
    {
      question: "Why is Android development considered harder to test than iOS?",
      answer:
        "Android runs on thousands of device models from many manufacturers, with different screen sizes, hardware, OS versions and vendor customisations such as aggressive battery management. That variety means more combinations to cover. We manage it with a defined device matrix, adaptive layouts, automated testing and production monitoring broken down by device and version.",
    },
    {
      question: "Which Android versions should the app support?",
      answer:
        "It depends on your audience. Supporting more versions widens reach but adds engineering and testing effort and limits the use of newer platform features. We set a baseline from your analytics or target market data, weigh the cost of older versions and revisit the choice as your user base changes.",
    },
    {
      question: "Should we build Android first or iOS first?",
      answer:
        "Look at where your audience is. Android often leads for broad consumer reach and many international markets, as well as for staff using managed devices, while iPhone can lead in some professional segments. Many teams launch on one platform to validate the idea, then expand. We help you decide from your users, budget and timeline.",
    },
    {
      question: "Can you build apps for dedicated devices like scanners or kiosks?",
      answer:
        "Yes. Many such devices run Android. We integrate vendor SDKs for scanning, printing and payment hardware, design for kiosk or managed-device modes and test on the actual equipment. Specialised hardware needs early access to devices and documentation, so we request those during discovery and plan the schedule around them.",
    },
    {
      question: "How do you handle Google Play policies and updates?",
      answer:
        "We build compliance into the plan: accurate data safety disclosures, minimal permissions with clear explanations, current target API levels, correct billing for digital goods and account deletion where required. Policies change, so we check them at submission and keep the app updated with each new Android release.",
    },
    {
      question: "Can you take over an app built by another team?",
      answer:
        "Yes. We begin with a review of the code, architecture, dependencies, crash data and policy compliance, then recommend a path: stabilise and improve, modernise in stages, or in rare cases rebuild. Staged modernisation, for example moving screens to Jetpack Compose, usually costs less and carries less risk than a rewrite.",
    },
  ],
  ctaHeading: "Reach Android users with confidence: talk to us about Android app development",
} satisfies EntityPageEntry;
