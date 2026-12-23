import type { EntityPageEntry } from "../types";

export default {
  slug: "flutter",
  name: "Flutter",
  title: "Flutter App Development Services for Android and iOS",
  h1: "Flutter app development with one codebase and clear-eyed platform choices",
  metaTitle: "Flutter App Development Services | Torq Studio",
  metaDescription:
    "Flutter app development services for Android and iOS: architecture, state management, native integrations, offline support, performance and store release.",
  focusKeyword: "flutter app development services",
  secondaryKeywords: [
    "cross-platform mobile apps",
    "Dart development",
    "Flutter platform channels",
    "offline-first mobile app",
    "Flutter vs native",
  ],
  targetAudience:
    "Founders and businesses that want Android and iOS apps from a shared codebase and need to understand where that sharing ends",
  eyebrow: "TECHNOLOGY · FLUTTER",
  subheading:
    "Flutter draws its own interface and compiles to native code, giving consistent screens on Android and iOS. We plan the parts that are not shared, such as permissions, background behaviour and store rules, from the start.",
  takeaways: [
    "Flutter is a strong option when you want a consistent, custom design on Android and iOS built by one team.",
    "A shared codebase does not remove platform work: permissions, notifications, payments, signing and testing on real devices remain.",
    "Check early that the hardware features and vendor SDKs you depend on have maintained plugins, or budget for native code.",
    "Native development or a web app is the better route for some products, especially those tied closely to newest platform features or driven by search.",
  ],
  sections: [
    {
      heading: "What Flutter is and what makes it different",
      bodyHtml: `
<p>Flutter is a UI toolkit that uses the Dart language. Rather than asking each operating system for its own buttons and lists, Flutter paints widgets with its own rendering engine. Release builds are compiled to native machine code.</p>
<p>The result is that a screen looks and behaves very similarly on different devices, and a heavily branded design is straightforward to build. The other side of the coin is that platform look and behaviour are not inherited automatically. If you want the app to feel at home on iOS and Android, you have to choose that, using the Cupertino and Material widgets and adapting navigation, gestures and dialogs.</p>

<h3>Good fits</h3>
<ul>
  <li>Customer apps with a distinctive visual identity on both major platforms.</li>
  <li>Field, delivery and operations apps with forms, lists, maps and offline needs.</li>
  <li>Early products that must reach both stores with one team.</li>
  <li>Kiosk and embedded-style screens where you control the device.</li>
</ul>

<h3>Poor fits</h3>
<ul>
  <li>Public websites that rely on search traffic. Flutter's web output is geared to application-style interfaces rather than indexable documents.</li>
  <li>Apps built mainly around the newest platform capabilities, home screen widgets, watch or car interfaces, where much would be written natively anyway.</li>
  <li>Adding one small screen to large existing native apps, unless a wider move is planned.</li>
  <li>Very small single-platform tools where native code is just as quick.</li>
</ul>
`,
    },
    {
      heading: "Flutter, React Native, native or a web app",
      bodyHtml: `
<p>There is no universally best mobile approach. The right one depends on your features, team and release plans.</p>

<table>
  <thead><tr><th>Approach</th><th>Strength</th><th>Trade-off</th></tr></thead>
  <tbody>
    <tr><td>Flutter</td><td>Consistent custom UI, shared code</td><td>Dart skills, own rendering of widgets</td></tr>
    <tr><td>React Native</td><td>Native views, JavaScript skills reuse</td><td>Native dependencies to manage</td></tr>
    <tr><td>Native iOS and Android</td><td>Full, immediate platform access</td><td>Two codebases to build and maintain</td></tr>
    <tr><td>Progressive web app</td><td>No store needed, one web codebase</td><td>Limited device features, varying support</td></tr>
  </tbody>
</table>

<p>If your web team works in React, <a href="/technologies/react-native">React Native</a> may let them contribute sooner. If you have no such constraint and want tight control of the visual result, Flutter is attractive. Our article on <a href="/blog/react-native-vs-flutter-vs-native">React Native, Flutter and native</a> compares them in more depth.</p>

<h3>Questions to answer first</h3>
<ol>
  <li>Which device features are essential, and do reliable libraries exist for them?</li>
  <li>Must the app work without a connection?</li>
  <li>What happens in the background: location, audio, downloads, sync?</li>
  <li>Does anything need to be discoverable on the web?</li>
  <li>Who will maintain the app after launch, and what do they know?</li>
</ol>
<p>A short technical spike on the riskiest feature is often worth more than any comparison table.</p>
`,
    },
    {
      heading: "Architecture and state management",
      bodyHtml: `
<p>Flutter's widget model makes it easy to write a screen that fetches data, holds state, validates input and draws itself in one file. It works until the second developer arrives.</p>

<h3>Layers we would separate</h3>
<ul>
  <li><strong>Presentation:</strong> widgets that display state and forward user actions.</li>
  <li><strong>State holders:</strong> objects that decide what the screen shows, including loading and error conditions.</li>
  <li><strong>Domain rules:</strong> calculations and policies that should be testable without a screen.</li>
  <li><strong>Data:</strong> repositories that hide whether information came from the network or local storage.</li>
</ul>

<h3>Picking a state approach</h3>
<p>Built-in state handling is enough for purely local matters such as a toggled panel. For shared and asynchronous state, common choices include Riverpod, Bloc and Provider. Bloc makes events and transitions explicit, which helps in complex flows but adds code. Riverpod is flexible and testable with less boilerplate. The important thing is one convention applied consistently, not the particular library.</p>

<h3>Feature folders and navigation</h3>
<p>Organising by feature keeps related screens, state and data together. Routing should handle deep links, sign-in redirects and restoring a sensible back stack, which are awkward to retrofit. Models generated from an API specification reduce hand-written parsing mistakes, and the backend contract should be designed with mobile in mind: compact responses, pagination and versioning, because old app versions stay installed for a long time.</p>
`,
    },
    {
      heading: "Native integrations and plugins",
      bodyHtml: `
<p>Cameras, biometrics, Bluetooth, maps, payments and notifications are reached through plugins that wrap native code. Many are excellent. Some are lightly maintained.</p>

<h3>Assess each important plugin</h3>
<ul>
  <li>Does it support both platforms to the same level?</li>
  <li>Is it maintained, with recent responses to issues?</li>
  <li>Does it wrap the vendor's current native SDK?</li>
  <li>Could your team fork or replace it if it stalled?</li>
</ul>

<h3>When you write native code</h3>
<p>Platform channels pass messages between Dart and Swift or Kotlin, and a code generator can make those calls type-safe. Foreign function interfaces can call C libraries directly. Displaying a native view inside Flutter is possible but has performance and gesture subtleties, so test it early. Plan for someone who can read both native platforms, because build failures and SDK updates will eventually require it.</p>

<h3>Permissions and background limits</h3>
<p>Operating systems restrict what apps may do when not in the foreground, and the rules differ. Continuous location tracking or reliable scheduled work needs platform-specific design and a clear explanation to users and store reviewers. Ask for permission at the moment it is needed, and keep the app usable when the answer is no.</p>
`,
    },
    {
      heading: "Offline behaviour and performance",
      bodyHtml: `
<p>Mobile connections drop. Deciding what the app does then is a product decision with engineering consequences.</p>

<h3>Levels of offline support</h3>
<ol>
  <li>Show cached data with a clear indication of its age.</li>
  <li>Accept new entries and send them when the connection returns.</li>
  <li>Allow editing shared records offline and resolve conflicts afterwards.</li>
</ol>
<p>Each level is considerably harder than the one before. The third needs explicit conflict rules agreed with the business, because no library can guess whether the warehouse or the office is right.</p>

<h3>Keeping the interface smooth</h3>
<ul>
  <li>Use lazy list builders for long collections.</li>
  <li>Keep build methods cheap and split large widgets so less rebuilds.</li>
  <li>Use constant widgets where values never change.</li>
  <li>Move heavy parsing or image work to a background isolate.</li>
  <li>Size images appropriately and avoid holding many large ones in memory.</li>
</ul>
<p>Profile in profile or release mode on a modest physical device. Debug builds are much slower and give a misleading picture, while a powerful developer phone hides real problems. Download size also deserves attention, since the engine adds a baseline and bundled assets add quickly.</p>
`,
    },
    {
      heading: "Security, testing and store release",
      bodyHtml: `
<p>An app runs on a device you do not control. Assume that someone can inspect it.</p>

<h3>Security basics</h3>
<ul>
  <li>Keep secret keys on your server, never inside the app package.</li>
  <li>Store tokens in the platform's secure storage rather than plain preferences.</li>
  <li>Enforce prices, permissions and limits on the server.</li>
  <li>Keep personal data out of logs and crash reports.</li>
</ul>

<h3>Testing layers</h3>
<p>Unit tests cover rules, widget tests cover screens quickly without a device, and integration tests exercise whole journeys on real hardware or emulators. Manual testing across screen sizes, text scaling, poor networks and interrupted flows still matters. Accessibility needs semantic labels and support for screen readers and larger text.</p>

<h3>Release is part of the project</h3>
<p>Store accounts should belong to your business. Signing keys need safe backup, privacy declarations must match what the app and its libraries actually collect, and review can reject builds. An automated pipeline that builds, signs and distributes test versions removes much friction. Our article on <a href="/blog/app-store-rejection-reasons">app store rejection reasons</a> helps avoid predictable delays. Because older versions linger, include a way to ask users to update when a change makes that necessary.</p>
`,
    },
    {
      heading: "How we would deliver a Flutter app",
      bodyHtml: `
<p>We would start with user journeys and the features most likely to cause trouble. Discovery should end with a prioritised first release, not a list of every idea.</p>

<h3>Order of work</h3>
<ol>
  <li>Prototype the riskiest integration on real devices.</li>
  <li>Agree design, platform adaptations and accessibility expectations.</li>
  <li>Set up architecture, environments and automated builds.</li>
  <li>Deliver journeys in increments that you can install and try.</li>
  <li>Run a limited test release, fix what it reveals, then submit to stores.</li>
</ol>

<h3>After launch</h3>
<p>Operating systems, devices, plugins and store policies keep changing. An app left untouched will eventually fail to build or be rejected on update. Budget for regular upgrades, crash monitoring and small fixes; our <a href="/services/maintenance-and-support">maintenance and support</a> service is one way to cover that.</p>

<h3>Related work</h3>
<p>Most apps also need an API, an admin panel and sometimes a website. Planning them together through <a href="/services/mobile-app-development">mobile app development</a> avoids a mobile client waiting on a backend that was designed as an afterthought. If you are validating an idea, consider <a href="/services/mvp-development">MVP development</a> with a deliberately narrow first release.</p>
`,
    },
  ],
  featuresHeading: "What our Flutter app development covers",
  features: [
    {
      title: "Shared app architecture",
      description:
        "Layered, feature-based code with one state management convention, testable rules and room to grow without tangles.",
    },
    {
      title: "Platform-aware design",
      description:
        "A consistent brand with navigation, gestures, text scaling and dialogs that respect Android and iOS expectations.",
    },
    {
      title: "Native integration",
      description:
        "Plugin assessment and Swift or Kotlin bridges for cameras, biometrics, Bluetooth, maps, payments and vendor SDKs.",
    },
    {
      title: "Offline and sync",
      description:
        "Local storage, queued actions and agreed conflict rules so work continues when coverage does not.",
    },
    {
      title: "Testing on real devices",
      description:
        "Unit, widget and integration tests backed by checks on modest hardware, weak networks and interrupted journeys.",
    },
    {
      title: "Store release pipeline",
      description:
        "Automated builds and signing, test distribution, privacy declarations and submission under your own accounts.",
    },
  ],
  process: [
    {
      title: "Define journeys and risks",
      description:
        "We agree users, essential tasks, device features and offline needs, and flag what could derail the plan.",
    },
    {
      title: "Prove the hard parts",
      description:
        "A small prototype tests uncertain plugins, hardware or background behaviour on physical devices.",
    },
    {
      title: "Design and set up",
      description:
        "Screens, platform adaptations, architecture, environments and automated builds are prepared together.",
    },
    {
      title: "Build in installable steps",
      description:
        "Each increment can be tried on your own phone, with feedback folded into the next.",
    },
    {
      title: "Release and maintain",
      description:
        "Test release, store submission, crash monitoring and a plan for platform and plugin upgrades.",
    },
  ],
  faqs: [
    {
      question: "Will a Flutter app feel native to users?",
      answer:
        "It can feel very good, but it does not use each platform's standard controls by default. With appropriate widgets, navigation patterns and attention to text scaling, gestures and accessibility, most users will find it natural. If strict platform conventions are central to your product, native development deserves consideration.",
    },
    {
      question: "How much code is shared between Android and iOS?",
      answer:
        "Usually most screens, state and business logic. The differences sit in permissions, notifications, payments, background behaviour, signing and store configuration, plus any native bridges. We would not quote a percentage in advance, because it depends heavily on the device features your product needs.",
    },
    {
      question: "Can Flutter also build our website?",
      answer:
        "It can produce web applications, which may suit a signed-in tool that mirrors the mobile app. It is not our recommendation for marketing pages or content that needs search visibility, where ordinary HTML and a web framework work better. Sharing the backend API between both is usually the sensible form of reuse.",
    },
    {
      question: "Does our team need to learn Dart?",
      answer:
        "If they will maintain the app, yes. Developers familiar with typed languages tend to find it approachable. The larger learning curve is often Flutter's layout system and state patterns, along with native build tooling. We would document conventions and walk your developers through the codebase at handover.",
    },
    {
      question: "Can you take over an existing Flutter app?",
      answer:
        "Yes. We would first confirm it builds and can be signed, then check framework and package versions, abandoned plugins, structure, tests and crash reports. Upgrades are often needed before new features. You would get an ordered list of risks and what each means for release.",
    },
    {
      question: "Can updates reach users without a store release?",
      answer:
        "Data, text, configuration and server behaviour can change at any time, and remote flags can switch features. Changes to compiled app code normally go through a store release. Some third-party services patch Dart code, subject to store rules, so assess that carefully before relying on it.",
    },
  ],
  ctaHeading: "Share your app idea and the device features it depends on",
} satisfies EntityPageEntry;
