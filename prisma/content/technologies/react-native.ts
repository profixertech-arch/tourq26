import type { EntityPageEntry } from "../types";

export default {
  slug: "react-native",
  name: "React Native",
  title: "React Native Development Services for Mobile Products",
  h1: "React Native development for mobile apps that share skills with your web team",
  metaTitle: "React Native Development Services | Torq Studio",
  metaDescription:
    "React Native development services covering Expo or bare setup, native modules, smooth lists and animation, upgrades, over-the-air updates and store release.",
  focusKeyword: "react native development services",
  secondaryKeywords: [
    "React Native app development",
    "Expo development",
    "React Native upgrade",
    "native modules",
    "over-the-air updates",
  ],
  targetAudience:
    "Companies with React or TypeScript experience that want Android and iOS apps, and teams maintaining a React Native app that has fallen behind",
  eyebrow: "TECHNOLOGY · REACT NATIVE",
  subheading:
    "React Native renders real native views from React code. It can bring web skills to mobile quickly, provided upgrades, native dependencies and performance on modest phones are treated as ongoing work.",
  takeaways: [
    "React Native suits teams that already know React and want one codebase producing native Android and iOS interfaces.",
    "Code sharing with the web is mostly logic, types and API clients, not screens.",
    "Upgrades and third-party native libraries are the main long-term cost, so choose dependencies carefully and update regularly.",
    "Graphics-heavy games, deep hardware control and platform-first experiences are usually better built with other tools.",
  ],
  sections: [
    {
      heading: "What React Native actually does",
      bodyHtml: `
<p>With React Native you write components in JavaScript or TypeScript, and they appear as the platform's own views. A text input is a real native text input, so much platform behaviour comes with it. Your application logic runs in a JavaScript engine alongside the native side of the app.</p>
<p>The architecture has been substantially reworked so that JavaScript and native code communicate more directly than the older asynchronous bridge allowed, with a new renderer and native module system. This improves responsiveness in demanding cases, but it also means older libraries must be checked for compatibility before upgrading.</p>

<h3>Good fits</h3>
<ul>
  <li>Companion apps for an existing web product, sharing an API and business rules.</li>
  <li>Commerce, booking, content, account and workflow apps built mainly from lists, forms and media.</li>
  <li>Startups needing both platforms with a team already strong in React.</li>
  <li>Adding React Native screens to an established native app, one area at a time.</li>
</ul>

<h3>Poor fits</h3>
<ul>
  <li>3D or fast-action games, which belong in a game engine.</li>
  <li>Apps dominated by real-time camera, audio or sensor processing, where most code would be native.</li>
  <li>Products that must adopt new operating system features the moment they appear.</li>
  <li>Teams with neither React experience nor willingness to touch native tooling.</li>
</ul>
`,
    },
    {
      heading: "Expo or a bare setup",
      bodyHtml: `
<p>Expo is a toolkit and set of services around React Native. It once imposed tight limits on native code; today it supports custom native modules and configuration plugins, and the official React Native guidance recommends using a framework such as Expo for new projects.</p>

<table>
  <thead><tr><th>Consideration</th><th>Expo</th><th>Bare React Native</th></tr></thead>
  <tbody>
    <tr><td>Setup and tooling</td><td>Much prepared for you</td><td>Assembled by your team</td></tr>
    <tr><td>Native project files</td><td>Can be generated from config</td><td>Maintained by hand</td></tr>
    <tr><td>Upgrades</td><td>Coordinated library versions</td><td>Manual alignment</td></tr>
    <tr><td>Unusual native needs</td><td>Via modules and plugins</td><td>Direct editing</td></tr>
    <tr><td>Cloud build services</td><td>Available, optional</td><td>Your own pipeline</td></tr>
  </tbody>
</table>

<h3>How we would choose</h3>
<p>We would usually start with Expo for a new app, because less hand-maintained native configuration means fewer upgrade headaches. A bare project can be right when the app is embedded in existing native code, depends on vendor SDKs requiring extensive build changes, or your organisation has native engineers who prefer direct control.</p>

<h3>Do not confuse tooling with services</h3>
<p>Using Expo's open tooling does not oblige you to use its hosted build or update services. Those are separate decisions with their own cost and data considerations, and builds can run in your own continuous integration if that is required.</p>
`,
    },
    {
      heading: "Performance: threads, lists and animation",
      bodyHtml: `
<p>Smoothness depends on not overloading either the JavaScript thread or the native UI thread. When JavaScript is busy, taps and JavaScript-driven animations stutter.</p>

<h3>Frequent causes of jank</h3>
<ul>
  <li>Long lists rendered all at once, or list rows that are expensive to draw.</li>
  <li>State updates high in the tree that re-render an entire screen on every keystroke.</li>
  <li>Large images decoded at full resolution for small thumbnails.</li>
  <li>Heavy calculation or parsing during a navigation transition.</li>
  <li>Verbose logging left active in release builds.</li>
</ul>

<h3>Practical remedies</h3>
<p>Use virtualised list components with stable keys and lightweight rows, and consider higher-performance list libraries for very large feeds. Run gestures and animations with libraries that execute on the UI thread. Move intensive work to native code or the server. Keep frequently changing state close to where it is shown.</p>

<h3>Measure in realistic conditions</h3>
<p>Development builds are far slower than release builds, so judge performance on a release build and a mid-range Android phone. Start-up time deserves its own attention: trim dependencies, defer work that the first screen does not need and check that the JavaScript engine is configured as intended. Premature memoisation everywhere makes code harder to read without fixing the structural causes above.</p>
`,
    },
    {
      heading: "Native modules, dependencies and upgrades",
      bodyHtml: `
<p>The ecosystem is a major advantage and the main source of maintenance pain. A dependency containing native code must keep working with React Native, the operating systems and their build tools.</p>

<h3>Before adding a native library</h3>
<ul>
  <li>Check recent maintenance and open issues.</li>
  <li>Confirm support for the current architecture on both platforms.</li>
  <li>Prefer well-supported community or vendor packages over abandoned forks.</li>
  <li>Ask whether a small native module of your own would be safer.</li>
</ul>

<h3>Upgrade routine</h3>
<p>Upgrading a little and often is far easier than leaping across many releases. We would schedule upgrades, read the release notes, use the upgrade comparison tools, rebuild both platforms from clean and test on devices. Store requirements for minimum platform targets move forward, so deferring indefinitely eventually blocks your ability to publish fixes.</p>

<h3>Rescuing a stale app</h3>
<p>For an app several releases behind, we would inventory every native dependency, find replacements for abandoned ones and decide between stepwise upgrading and creating a fresh shell into which the existing JavaScript is moved. The second is often quicker when native folders have accumulated unexplained edits. Either way, tests or a written checklist of current behaviour come first. See <a href="/services/legacy-modernization">legacy modernization</a> for the broader approach.</p>
`,
    },
    {
      heading: "Over-the-air updates, offline use and security",
      bodyHtml: `
<p>Because much of a React Native app is a JavaScript bundle, fixes to that part can be delivered without a new store release. This is useful and limited.</p>

<h3>Using updates responsibly</h3>
<ul>
  <li>Native changes still require a store build.</li>
  <li>Each update must be compatible with the native runtime it lands on.</li>
  <li>Store policies restrict changing the app's purpose or behaviour in ways that bypass review.</li>
  <li>Roll out gradually, watch crash reports and keep a rollback ready.</li>
  <li>Protect the publishing credentials, since they control code running on users' phones.</li>
</ul>

<h3>Offline behaviour</h3>
<p>Decide which data must be available without a connection, where it is stored and how queued actions are retried. Records edited in two places need agreed conflict rules. A server-state library handles caching and refetching, while a local database suits larger offline datasets.</p>

<h3>Security</h3>
<p>Anything bundled into the app can be extracted, including environment values used at build time. Keep secrets on the server, store session tokens in secure platform storage, validate deep links before acting on them and enforce every permission in the API. Good <a href="/services/api-development">API design</a> also allows for old app versions that remain installed long after you release new ones.</p>
`,
    },
    {
      heading: "Sharing with the web and choosing between options",
      bodyHtml: `
<p>Teams often hope to write everything once. A realistic plan shares what benefits from sharing and keeps screens native to their setting.</p>

<h3>Worth sharing</h3>
<ul>
  <li>Type definitions and validation schemas.</li>
  <li>API client code and data-fetching hooks.</li>
  <li>Pure business rules such as pricing and eligibility display.</li>
  <li>Design tokens for colour, spacing and type.</li>
</ul>

<h3>Usually separate</h3>
<p>Navigation, layout, gestures, tables and forms behave differently on phones and desktops. Libraries exist for rendering React Native components on the web, and they suit some products, but forcing a complex web interface through them often serves neither audience well. A web app in <a href="/technologies/react">React</a> with a shared package is frequently cleaner.</p>

<h3>Compared with Flutter and native</h3>
<p><a href="/technologies/flutter">Flutter</a> draws its own widgets and offers very consistent custom visuals, using Dart. Fully native development gives the most direct platform access at the cost of two codebases. React Native sits between, with native views and JavaScript skills. Choose based on your team and features; a comparison is in our article on <a href="/blog/react-native-vs-flutter-vs-native">React Native, Flutter and native</a>.</p>
`,
    },
    {
      heading: "Our approach from first release to ongoing care",
      bodyHtml: `
<p>We would begin by listing journeys, device features and offline requirements, then identify anything needing native work. Those items are prototyped before the main build, because they carry the schedule risk.</p>

<h3>Steps</h3>
<ol>
  <li>Choose Expo or bare, navigation, state and testing conventions.</li>
  <li>Set up environments, signing and automated builds that produce installable versions.</li>
  <li>Build journeys end to end, including loading, empty, error and denied-permission states.</li>
  <li>Test on a range of real devices, with screen readers and larger text.</li>
  <li>Release to a test group, then submit to both stores from accounts you own.</li>
</ol>

<h3>Operating the app</h3>
<p>Crash reporting with readable stack traces, basic usage analytics with consent, a way to require updates when necessary and a regular dependency upgrade window keep the app healthy. These are small jobs when routine and large ones when ignored.</p>

<h3>What we ask from you</h3>
<p>Access to store and developer accounts, a representative who can test builds, the API documentation or the owner of the backend, and clarity on which platform matters most if trade-offs arise. If you are still shaping the idea, <a href="/services/product-discovery">product discovery</a> is a sensible first step.</p>
`,
    },
  ],
  featuresHeading: "What our React Native work includes",
  features: [
    {
      title: "Project foundations",
      description:
        "Expo or bare setup, typed navigation, state conventions, environments and automated builds for both platforms.",
    },
    {
      title: "Native capability work",
      description:
        "Library assessment and custom Swift or Kotlin modules where existing packages do not meet the need safely.",
    },
    {
      title: "Smooth interaction",
      description:
        "Virtualised lists, UI-thread animation, image handling and start-up tuning verified on modest devices.",
    },
    {
      title: "Upgrades and rescue",
      description:
        "Planned version upgrades, replacement of abandoned dependencies and recovery of apps that no longer build.",
    },
    {
      title: "Update delivery",
      description:
        "Store releases plus, where appropriate, staged over-the-air updates with version matching and rollback.",
    },
    {
      title: "Web and mobile sharing",
      description:
        "Shared types, validation, API clients and design tokens, with screens designed properly for each surface.",
    },
  ],
  process: [
    {
      title: "Scope journeys and native needs",
      description:
        "We list what users must do, which device features are involved and what must work offline.",
    },
    {
      title: "Prototype the uncertain parts",
      description:
        "Risky SDKs and hardware behaviour are tried on real phones before the plan is fixed.",
    },
    {
      title: "Build the foundation",
      description:
        "Tooling, navigation, sign-in, signing and test distribution are working before feature work grows.",
    },
    {
      title: "Deliver journeys and test",
      description:
        "Increments are installable, reviewed and checked for errors, accessibility and slow networks.",
    },
    {
      title: "Publish and look after",
      description:
        "Store submission, crash monitoring and a regular upgrade rhythm that keeps releases possible.",
    },
  ],
  faqs: [
    {
      question: "Is React Native really native?",
      answer:
        "The interface uses native platform views, so controls behave like native ones in many respects. Your application logic runs in JavaScript. Where you need deep or very fast device access, native modules fill the gap. It differs from wrapping a website inside an app shell, which renders in a web view.",
    },
    {
      question: "Can our React web developers build the app?",
      answer:
        "They can contribute quickly to components and logic. Mobile still requires new knowledge: navigation patterns, platform conventions, permissions, build tooling, store processes and performance on phones. Pairing them with someone experienced in native releases avoids the slowest part of the learning curve.",
    },
    {
      question: "Should we use Expo?",
      answer:
        "For most new apps it is a sensible default and can handle custom native code. A bare setup may suit apps embedded in existing native projects or those with unusual build requirements. The decision is reversible to a degree, but we would settle it early by checking your required SDKs.",
    },
    {
      question: "Why are React Native upgrades difficult?",
      answer:
        "The framework, operating systems, build tools and native libraries all change, and they must agree. Difficulty grows with the gap between versions and the number of unmaintained dependencies or manual native edits. Regular smaller upgrades and fewer native packages reduce it considerably.",
    },
    {
      question: "Can we fix bugs without waiting for store approval?",
      answer:
        "Fixes limited to JavaScript and assets can often be delivered over the air, within store policy and only to compatible native builds. Anything touching native code needs a new release. We would design staged rollout and rollback before relying on it in a live product.",
    },
    {
      question: "Do we need separate apps for Android and iOS?",
      answer:
        "You publish two apps to two stores, built from largely one codebase. Some platform-specific code is normal for permissions, notifications, payments and visual conventions. Each platform needs its own testing, so plan time for both even though development is shared.",
    },
  ],
  ctaHeading: "Bring us your app plans or the upgrade that keeps being postponed",
} satisfies EntityPageEntry;
