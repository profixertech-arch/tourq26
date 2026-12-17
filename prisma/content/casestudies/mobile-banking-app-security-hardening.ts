import type { CaseStudyEntry } from "../types";

export default {
  slug: "mobile-banking-app-security-hardening",
  title: "A Security Hardening Exercise for a Mobile Banking App",
  seoTitle: "Mobile Banking App Security Hardening Exercise",
  client: "Confidential · Banking",
  industry: "Banking · Retail mobile banking",
  industries: ["Banking"],
  challenge:
    "A growing mobile banking app had passed its periodic checks, but the team wanted independent assurance that authentication, data storage and the API behind the app would hold up against realistic attacks.",
  outcome:
    "The team received a prioritised set of findings and fixes across the app, the API and the delivery pipeline, with guidance on retesting. Security work moved from an annual event toward a habit built into delivery.",
  metric: "Findings, fixes and retests",
  metricLabel: "across app, API and pipeline",
  icon: "/images/icons/mobile.svg",
  coverAlt:
    "Threat model diagram of a mobile banking app, its API and back-end services with trust boundaries and prioritised findings marked",
  description:
    "How Torq Studio ran a security hardening exercise for a mobile banking app, covering app, API and delivery pipeline, in an illustrative, anonymised case study.",
  date: "2026-12-12",
  services: ["Cybersecurity consulting", "Mobile app development", "DevOps", "QA & test automation"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client. Because this was a security review, findings and recommendations are described qualitatively; no counts, scores or measured results are claimed.</em></p>

<h2>The client and context</h2>
<p>The client was a retail bank's digital team responsible for a mobile banking app on the two major phone platforms. Customers used it to check balances, move money, pay bills and manage cards. The app talked to a set of back-end services through an API, and the team shipped updates regularly.</p>
<p>As a regulated financial service, the bank already carried out security assessments, and the app had a record of passing them. The digital team's concern was different. Assessments tend to test what is in front of them at a moment in time, while the product kept changing. They wanted an independent, practical exercise that would test assumptions, find what the periodic checks were missing, and leave the team better equipped to deal with the next change.</p>

<h2>The challenge</h2>
<p>Mobile banking carries a particular threat profile. The app runs on devices the bank does not control, some of them rooted or jailbroken, some carrying malicious software, many on untrusted networks. The attacker may be a thief with a stolen phone, a fraudster who has tricked a customer, or someone probing the API directly without the app at all.</p>
<p>The team expressed their concerns as questions:</p>
<ul>
  <li><strong>Could someone with a lost or stolen phone get further than they should?</strong></li>
  <li><strong>Does the API enforce the same rules as the app, or does it trust the app too much?</strong></li>
  <li><strong>What does the app store on the device, and who can read it?</strong></li>
  <li><strong>How would the bank notice and respond to abuse of the app or its API?</strong></li>
  <li><strong>Are the build and release steps themselves a weak point?</strong></li>
</ul>
<p>They also wanted the work to be constructive. They did not want a document of alarming findings; they wanted fixes their engineers could make and verify.</p>

<h2>Our approach</h2>
<p>We scoped the work through three connected views: the app on the device, the API behind it, and the pipeline that builds and ships both. Our <a href="/services/cybersecurity-consulting">cybersecurity consulting</a> practice led, supported by <a href="/services/mobile-app-development">mobile</a> and <a href="/services/devops">DevOps</a> engineers. We agreed the rules of engagement in writing before any testing: what was in scope, which environments were used, how findings would be reported, and who to call if something unexpected happened. Testing took place in non-production environments with test accounts.</p>

<h3>Start with a threat model</h3>
<p>We began with a working session to draw the system, mark trust boundaries and list realistic threats. This focused the testing on what mattered most to a bank, such as account takeover, fraudulent payments and exposure of customer data, rather than on a generic checklist. We used the OWASP mobile security guidance as a reference for structure and coverage, adapting it to the app's actual features.</p>

<h3>The app on the device</h3>
<p>We examined how the app handled authentication and session state, what it stored locally, how it protected data in memory and in backups, and how it behaved on altered devices. We reviewed use of the platform's secure storage, the handling of screens and clipboard for sensitive fields, and how the app reacted to tampering or an unsafe environment. We also reviewed the connection security, including certificate handling, and what the app logged.</p>

<h3>The API behind the app</h3>
<p>Many serious mobile issues live on the server. We tested whether every endpoint checked that the caller was allowed to act on the specific account or object requested, which is a common weak point, whether limits on sensitive operations were enforced server-side, how errors revealed internal detail, and how the API behaved under unusual input and repeated requests. We treated the app as one client among many, since an attacker can talk to the API directly.</p>

<h3>The delivery pipeline</h3>
<p>We reviewed how code became a released build: who could change it, how secrets were handled, how dependencies were tracked and updated, and whether the signing keys were protected. A secure app built by an insecure pipeline is not secure.</p>

<h2>What we found</h2>
<p>We describe the findings by theme, in general terms, since the detail belongs to the bank.</p>
<ul>
  <li><strong>Authorisation gaps in the API.</strong> A few endpoints relied on the app's behaviour to limit what a user could request, instead of enforcing it on the server.</li>
  <li><strong>Local data exposure.</strong> Some information was stored on the device in places that were convenient for development but broader than necessary.</li>
  <li><strong>Session handling inconsistencies.</strong> Timeouts and re-authentication for sensitive actions varied between features.</li>
  <li><strong>Limited abuse detection.</strong> Unusual patterns in API use were logged but not clearly surfaced to anyone who could act.</li>
  <li><strong>Dependency and secrets hygiene.</strong> Some third-party components lacked a clear update routine, and a few credentials in the pipeline were more widely accessible than needed.</li>
  <li><strong>Strengths.</strong> Transport security was well configured, secure storage was used for credentials, and the team had a clear culture of asking security questions. We reported these too, so they would be protected in future changes.</li>
</ul>

<h2>What we recommended</h2>
<p>We grouped recommendations by how quickly they reduced risk, and we paired each with a way to verify the fix.</p>
<ul>
  <li><strong>First, enforce authorisation on the server for every object.</strong> Add automated tests that attempt to access another customer's resources and expect refusal.</li>
  <li><strong>Second, narrow local storage.</strong> Store only what the app needs, use the platform's secure storage for anything sensitive, and clear data on logout and on suspicious state.</li>
  <li><strong>Third, standardise session and step-up rules.</strong> Define once which actions need recent authentication and apply the same policy across features.</li>
  <li><strong>Fourth, connect detection to response.</strong> Decide which patterns of API use indicate abuse, route them to a monitored place, and write down who responds.</li>
  <li><strong>Fifth, tighten the pipeline.</strong> Limit access to signing keys and secrets, track dependencies, and scan for known issues at build time.</li>
</ul>
<p>We were careful to mark which recommendations were quick fixes and which needed design work, so the team could plan them alongside normal releases. Security controls that make the app unusable will be removed by someone eventually, so we weighed each against customer experience.</p>

<h2>How we delivered</h2>
<ul>
  <li><strong>Scoping and threat modelling</strong> with the digital team and the bank's security function.</li>
  <li><strong>Hands-on testing</strong> across app, API and pipeline, with daily check-ins so the team could fix urgent issues immediately.</li>
  <li><strong>Reporting</strong> that explained each finding in plain language, with reproduction steps, the likely impact and a recommended fix.</li>
  <li><strong>Retest and handover.</strong> Once the team had addressed the priority items, we retested them and passed on the test cases so they could be run automatically in future, using the practices in our <a href="/services/qa-test-automation">QA and test automation</a> work.</li>
</ul>
<p>The bank's own sector expectations, including the standards it must meet, are discussed on our <a href="/industries/banking">banking industry page</a>. Our report supports the bank's compliance work but does not replace a formal audit or certification.</p>

<h2>The outcome</h2>
<p>The team came away with a clear, ranked list of issues, fixes their engineers understood, and a set of automated checks that now run with every build. Security shifted from an annual event toward a routine part of delivery, and the digital team and the bank's security function shared a common vocabulary for discussing risk.</p>
<p>Because this was a review, we do not claim measured results. The value lay in finding weaknesses before an attacker did, and in making the same classes of problem harder to reintroduce.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Never trust the client.</strong> Enforce every rule on the server, whatever the app does.</li>
  <li><strong>Test the API directly.</strong> It is the real attack surface.</li>
  <li><strong>Store less on the device.</strong> Data that is not there cannot be stolen.</li>
  <li><strong>Include the pipeline.</strong> Build and signing security belongs in scope.</li>
  <li><strong>Turn findings into tests.</strong> A fix without a regression test tends to come back.</li>
</ul>
<p>If you are preparing a mobile product for scrutiny, <a href="/contact">get in touch</a> and we can scope a hardening exercise together.</p>
`,
} satisfies CaseStudyEntry;
