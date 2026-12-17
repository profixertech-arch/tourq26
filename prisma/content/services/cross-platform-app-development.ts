import type { EntityPageEntry } from "../types";

export default {
  slug: "cross-platform-app-development",
  name: "Cross-Platform App Development",
  title: "Cross-Platform App Development: React Native and Flutter for iOS and Android",
  h1: "Cross-platform app development with React Native and Flutter, one team for iOS and Android",
  metaTitle: "Cross-Platform App Development | React Native, Flutter",
  metaDescription:
    "Cross-platform app development with React Native and Flutter: one shared codebase for iOS and Android, native modules, testing, store release and ongoing support.",
  focusKeyword: "cross-platform app development",
  secondaryKeywords: [
    "React Native development",
    "Flutter development",
    "shared codebase mobile app",
    "iOS and Android app",
    "hybrid mobile app",
    "native modules",
  ],
  targetAudience:
    "Founders, product owners and CTOs at startups, growing businesses and enterprises who need an app on both iOS and Android with one team and a shared codebase, without giving up quality",
  eyebrow: "SERVICE · CROSS-PLATFORM APP DEVELOPMENT",
  subheading:
    "We build iOS and Android apps from a single shared codebase using React Native or Flutter, dropping to native code where the platform demands it. You get both stores covered with one team, one backlog and one release rhythm.",
  takeaways: [
    "Cross-platform app development fits when you need iOS and Android, your features are mostly standard business and consumer functionality, and you want one team and one backlog.",
    "React Native and Flutter are both mature. React Native suits teams with JavaScript and React skills, and Flutter suits teams that want tight control over a custom interface from a single rendering engine.",
    "Cross-platform is not a way to avoid platform thinking. Navigation, permissions, notifications and store rules still differ, and good teams respect that.",
    "Choose native instead when the product depends on demanding graphics, advanced hardware access or the newest platform features from the day they appear.",
  ],
  sections: [
    {
      heading: "What cross-platform app development is, and who it is for",
      bodyHtml: `
<p>Cross-platform development means building one application, largely from a shared codebase, that runs on both iOS and Android. Instead of two separate teams writing two separate apps, one team writes most of the logic and interface once, and adds small amounts of platform-specific code where needed.</p>
<p>The two leading frameworks are React Native, which uses JavaScript or TypeScript and React concepts and renders real native interface components, and Flutter, which uses the Dart language and draws its own interface with a dedicated rendering engine. Both produce installable apps for the App Store and Google Play. Our <a href="/blog/react-native-vs-flutter-vs-native">React Native vs Flutter vs native</a> article compares them in more depth.</p>

<h3>Signs cross-platform is a good fit</h3>
<ul>
  <li>You need both iOS and Android and cannot justify two full teams.</li>
  <li>Your app is mostly forms, lists, content, maps, payments and standard device features.</li>
  <li>You want features and fixes to reach both platforms at the same time.</li>
  <li>Your web team already works in JavaScript or TypeScript and can share skills and some logic.</li>
  <li>You are testing an idea and want to reach both audiences with one first release.</li>
</ul>

<h3>Who we work with</h3>
<p>Startups launch to both stores from the start. Growing businesses add a consistent mobile experience to an existing web product. Enterprises build internal and customer apps with one standardised stack. Where you have strong reasons to go fully native, we will say so, and our <a href="/services/ios-app-development">iOS</a> and <a href="/services/android-app-development">Android</a> services cover that path.</p>
`,
    },
    {
      heading: "React Native or Flutter: how we help you choose",
      bodyHtml: `
<p>Both frameworks are production-ready and widely used. The right choice depends on your team, your product and your long-term plans rather than on a fashionable ranking.</p>

<h3>Comparing the two</h3>
<table>
  <thead><tr><th>Factor</th><th>React Native</th><th>Flutter</th></tr></thead>
  <tbody>
    <tr><td>Language</td><td>JavaScript or TypeScript</td><td>Dart</td></tr>
    <tr><td>Interface approach</td><td>Renders native platform components</td><td>Draws its own interface, identical across platforms</td></tr>
    <tr><td>Team skills</td><td>Fits web and React teams</td><td>Needs Dart, easy to learn for most developers</td></tr>
    <tr><td>Custom, branded UI</td><td>Good, with some platform differences</td><td>Very strong, pixel-level control</td></tr>
    <tr><td>Web code sharing</td><td>Natural overlap with React web apps</td><td>Possible, but a separate codebase approach</td></tr>
    <tr><td>Ecosystem</td><td>Large JavaScript package ecosystem</td><td>Large, curated package ecosystem</td></tr>
  </tbody>
</table>

<h3>Questions that usually decide it</h3>
<ol>
  <li>What skills does your current team have, and who will maintain the app in three years?</li>
  <li>Does the product need a highly custom, animated interface, or a familiar native look?</li>
  <li>Will you share logic or developers with an existing React web application?</li>
  <li>Which third-party SDKs must you integrate, and how well does each framework support them?</li>
  <li>How important is it that the app behaves like a platform-native app rather than looking identical on both?</li>
</ol>
<p>We give a written recommendation with reasons. We do not push one framework, and we have no reason to, because both are tools we use. If neither fits, a <a href="/blog/native-vs-cross-platform-vs-pwa">native, cross-platform or PWA</a> comparison may point elsewhere.</p>
`,
    },
    {
      heading: "Capabilities and scope",
      bodyHtml: `
<p>We cover the full path from idea to store release and beyond.</p>

<h3>Product and design</h3>
<p>Our <a href="/services/ui-ux-design">UI/UX design</a> team designs flows that respect both iOS and Android conventions while sharing a consistent brand. Shared components speed up development, and deliberate platform variants avoid the uncanny feel of an app that ignores the system.</p>

<h3>Shared codebase development</h3>
<p>Application logic, state management, networking, storage and most screens written once, with automated tests that run for both platforms.</p>

<h3>Native modules and device features</h3>
<p>Camera, location, biometrics, push notifications, Bluetooth, payments, deep links and background tasks, using well-maintained plugins where they exist and custom native code in Swift, Kotlin or Objective-C and Java where they do not.</p>

<h3>Back end and API integration</h3>
<p>Connections to your services, with offline caching and sync. Our <a href="/services/api-development">API development</a> team can build or adapt the back end for mobile use.</p>

<h3>Build, release and distribution</h3>
<p>Automated builds and signing, beta distribution, store submission for both platforms and over-the-air updates for JavaScript-level fixes where policy and framework allow.</p>

<h3>Migration and consolidation</h3>
<p>Moving two separate native apps to one shared codebase, or introducing a cross-platform module into an existing native app gradually.</p>
`,
    },
    {
      heading: "Technical approach and architecture",
      bodyHtml: `
<p>The promise of a shared codebase only holds if it is organised so that sharing helps rather than hurts.</p>

<h3>Principles we follow</h3>
<ul>
  <li><strong>Share logic widely, interface selectively.</strong> Business rules, data access and state are almost entirely shared. Navigation and some controls follow each platform's conventions.</li>
  <li><strong>Keep native escape hatches.</strong> We structure the app so native modules can be added cleanly when a feature needs them.</li>
  <li><strong>Choose dependencies carefully.</strong> Every plugin is a maintenance commitment. We favour well-supported libraries and review them as framework versions move.</li>
  <li><strong>Type safety.</strong> TypeScript in React Native, and Dart's strong typing in Flutter, catch many errors before they reach users.</li>
  <li><strong>Clear architecture.</strong> A layered structure with testable business logic separated from presentation.</li>
  <li><strong>Test on both platforms.</strong> A shared codebase does not mean identical behaviour, so we run both on real devices.</li>
</ul>

<h3>What stays platform-specific</h3>
<ul>
  <li>Permission prompts and their timing</li>
  <li>Push notification setup, channels and delivery behaviour</li>
  <li>Back-gesture and navigation conventions</li>
  <li>Store listings, privacy declarations and review rules</li>
  <li>Some features introduced by a new operating system release, which may need native work before framework support catches up</li>
</ul>
<p>Our general guidance on estimating and scoping appears in the <a href="/blog/how-much-does-custom-software-cost">custom software cost guide</a>, and the broader <a href="/services/mobile-app-development">mobile app development</a> page explains how this approach fits among the options.</p>
`,
    },
    {
      heading: "Performance, quality and the limits of cross-platform",
      bodyHtml: `
<p>Modern cross-platform apps perform well for most business and consumer use. Quality does depend on how the app is built and on choosing the approach for the right kind of product.</p>

<h3>How we keep apps fast</h3>
<ol>
  <li>Keep heavy computation off the interface thread, and use native code for genuinely intensive tasks.</li>
  <li>Use efficient list rendering and image loading for long, media-rich screens.</li>
  <li>Reduce start-up cost by loading only what the first screen needs.</li>
  <li>Profile on real mid-range and older devices, not just current flagships.</li>
  <li>Monitor crashes and slow screens in production, split by platform and version.</li>
</ol>

<h3>When native is the better answer</h3>
<ul>
  <li>Graphics-heavy games or advanced real-time rendering</li>
  <li>Apps built around the very newest platform features from release day</li>
  <li>Deep, low-level hardware or operating system integration</li>
  <li>Products where an extremely platform-specific feel is the main selling point</li>
</ul>
<p>In those cases we recommend separate native builds and help you plan them.</p>

<h3>Testing across two platforms</h3>
<p>We run unit and component tests on the shared code, interface tests on key journeys and manual checks on both operating systems. See our <a href="/services/qa-test-automation">QA and test automation</a> service and our <a href="/blog/software-testing-strategy">software testing strategy</a> guide.</p>

<h3>Security</h3>
<p>Secure storage using the Keychain and Keystore through vetted libraries, encrypted transport, careful token handling and review of every third-party dependency. We follow the practices in our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>.</p>
`,
    },
    {
      heading: "Process, timeline and engagement models",
      bodyHtml: `
<p>We work in short iterations and give you builds for both platforms early, so you can see the real app on real phones from the first weeks. Timelines depend on scope, integrations and design, and we agree them after discovery.</p>

<h3>Typical phases</h3>
<table>
  <thead><tr><th>Phase</th><th>Focus</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Discovery</td><td>Users, features, devices, framework choice</td><td>Scope and technical recommendation</td></tr>
    <tr><td>Design</td><td>Shared components, platform variants</td><td>Tested, build-ready design</td></tr>
    <tr><td>Build</td><td>Shared codebase, native modules, beta builds</td><td>Working app on iOS and Android</td></tr>
    <tr><td>Hardening</td><td>Device testing, performance, security</td><td>Release candidates</td></tr>
    <tr><td>Launch</td><td>Store submissions, staged rollout</td><td>App in both stores</td></tr>
    <tr><td>Evolve</td><td>Framework and OS updates, new features</td><td>Improving product</td></tr>
  </tbody>
</table>
<p>For new ideas, pair this with our <a href="/services/mvp-development">MVP development</a> approach to keep the first release small.</p>

<h3>Engagement models</h3>
<ul>
  <li><strong>Fixed-scope project.</strong> A defined first release for both platforms.</li>
  <li><strong>Iterative delivery.</strong> A cross-functional team working in sprints.</li>
  <li><strong>Dedicated mobile team.</strong> React Native or Flutter engineers embedded in your organisation through our <a href="/services/dedicated-development-team">dedicated development team</a> model.</li>
  <li><strong>Migration project.</strong> Consolidating separate native apps into a shared codebase in stages.</li>
</ul>
`,
    },
    {
      heading: "Cost drivers and common failure modes",
      bodyHtml: `
<p>A shared codebase typically reduces duplicated effort compared with two native builds, but it does not make the app free of platform work. We scope after discovery and avoid quoting numbers in the abstract.</p>

<h3>What drives cost</h3>
<ul>
  <li><strong>Feature scope.</strong> Real-time features, offline sync, payments and maps all add work regardless of approach.</li>
  <li><strong>Custom interface and animation.</strong> Highly bespoke design costs more than standard components.</li>
  <li><strong>Native module needs.</strong> Features that lack a reliable plugin need custom native code on each platform.</li>
  <li><strong>Back end development.</strong> Services and admin tools are often a large share of the project.</li>
  <li><strong>Store and compliance work.</strong> Two sets of store rules, privacy disclosures and review cycles.</li>
  <li><strong>Maintenance.</strong> Framework upgrades, operating system updates and plugin changes need regular attention.</li>
</ul>

<h3>Common failure modes</h3>
<ol>
  <li><strong>Expecting identical behaviour.</strong> Platforms differ, and ignoring that produces a mediocre experience on both.</li>
  <li><strong>Plugin sprawl.</strong> Dozens of unmaintained packages that block future upgrades.</li>
  <li><strong>Testing on one platform.</strong> A bug that exists only on the other one reaches users.</li>
  <li><strong>Choosing by trend.</strong> Selecting a framework that does not match the team or product.</li>
  <li><strong>Skipping framework upgrades.</strong> Falling many versions behind makes the eventual upgrade painful.</li>
  <li><strong>Forcing cross-platform on the wrong product.</strong> A graphics-intensive or hardware-heavy app fights its tools.</li>
  <li><strong>Ignoring store rules.</strong> Review rejections delay launch on either store, as our guide to <a href="/blog/app-store-rejection-reasons">app store rejection reasons</a> shows.</li>
</ol>
`,
    },
    {
      heading: "How to start working with us",
      bodyHtml: `
<p>Tell us what the app should do, who uses it and which platforms matter. Existing web products, designs and any must-have device features are useful. We will give an honest view on whether cross-platform, native or a progressive web app suits the job.</p>

<h3>What you receive from the first stage</h3>
<ol>
  <li>A written recommendation on approach and framework, with the reasoning and the trade-offs.</li>
  <li>A prioritised feature set for a first release on both platforms.</li>
  <li>A phased plan covering design, build, store release and early support.</li>
</ol>

<h3>What helps us move quickly</h3>
<ul>
  <li>Apple Developer and Google Play accounts in your organisation's name, or help creating them</li>
  <li>Access to current back end services, APIs and documentation</li>
  <li>A list of third-party SDKs or hardware the app must work with</li>
  <li>Brand guidelines and a decision maker for scope and design</li>
</ul>
<p>If a commerce experience is the goal, our <a href="/solutions/build-mobile-commerce-app">mobile commerce app solution</a> shows a typical shape. To begin, <a href="/contact">contact us</a> and describe the app you have in mind.</p>
`,
    },
  ],
  featuresHeading: "What our cross-platform app development covers",
  features: [
    {
      title: "React Native development",
      description:
        "TypeScript apps that render native components and share skills and logic with React web teams, with native modules where needed.",
    },
    {
      title: "Flutter development",
      description:
        "Dart apps with a consistent, highly customisable interface across iOS and Android, built on a single rendering engine.",
    },
    {
      title: "Native modules and device features",
      description:
        "Camera, biometrics, Bluetooth, notifications and payments, with custom Swift and Kotlin code where plugins fall short.",
    },
    {
      title: "Framework recommendation",
      description:
        "A reasoned, written choice between React Native, Flutter and native, based on your team, product and long-term plans.",
    },
    {
      title: "Release for both stores",
      description:
        "Automated builds, beta distribution, privacy declarations and submissions handled for the App Store and Google Play together.",
    },
    {
      title: "Migration and upgrades",
      description:
        "Consolidating separate native apps into a shared codebase, upgrading old framework versions and introducing cross-platform modules gradually.",
    },
  ],
  process: [
    {
      title: "Choose the approach",
      description:
        "We review your product, team and plans, and recommend React Native, Flutter or native with the trade-offs explained.",
    },
    {
      title: "Design shared and platform-specific parts",
      description:
        "We build a component system and decide where each platform's conventions should win, then test a prototype.",
    },
    {
      title: "Build on a shared codebase",
      description:
        "We develop in short cycles, with beta builds on both platforms and native modules added only where required.",
    },
    {
      title: "Test and harden on real devices",
      description:
        "We test on a range of iPhones and Android devices, review performance and security and prepare both store listings.",
    },
    {
      title: "Launch and keep current",
      description:
        "We release to both stores, monitor crashes by platform and handle framework and operating system upgrades as they arrive.",
    },
  ],
  faqs: [
    {
      question: "Is cross-platform development cheaper than building two native apps?",
      answer:
        "Usually it reduces duplicated work, because most logic and many screens are written once and one team serves both platforms. It does not eliminate platform-specific effort, such as store releases, native modules, permissions and device testing. The saving is real for typical business and consumer apps and shrinks for products with heavy platform-specific requirements.",
    },
    {
      question: "Should we choose React Native or Flutter?",
      answer:
        "Both are mature. React Native tends to suit teams with JavaScript or React experience and projects that share logic with a web app. Flutter suits products with a highly customised, consistent interface and teams comfortable adopting Dart. We recommend in writing after reviewing your team, product, required integrations and long-term maintenance plans.",
    },
    {
      question: "Will a cross-platform app feel as good as a native one?",
      answer:
        "For most business and consumer apps, yes, when built carefully. Performance and feel depend on engineering quality, sensible handling of platform conventions and profiling on real devices. For graphics-intensive products, deep hardware work or apps that must adopt new platform features immediately, a fully native build is the better choice, and we will say so.",
    },
    {
      question: "What if we need a feature the framework does not support?",
      answer:
        "We add a native module written in Swift or Kotlin and connect it to the shared code. Both frameworks are designed for this. Needing native code for a few features is normal and does not defeat the purpose of sharing. We identify such features in discovery so they appear in the estimate rather than as late surprises.",
    },
    {
      question: "Can you convert our existing native apps to a shared codebase?",
      answer:
        "Yes, and usually in stages rather than all at once. We can introduce cross-platform screens into an existing app, move shared features first and retire duplicated native code gradually. A review comes first to confirm that consolidation will genuinely reduce your maintenance cost and not just move the work around.",
    },
    {
      question: "How are updates and maintenance handled?",
      answer:
        "Both frameworks release regularly, and both iOS and Android ship yearly operating system updates that can affect the app. We keep frameworks and dependencies current, monitor crashes by platform and version and release fixes through the stores. We offer ongoing support or an embedded team so the app does not drift out of date.",
    },
  ],
  ctaHeading: "One team, both app stores: talk to us about cross-platform app development",
} satisfies EntityPageEntry;
