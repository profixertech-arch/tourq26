import type { CaseStudyEntry } from "../types";

export default {
  slug: "restaurant-group-loyalty-app",
  title: "A Loyalty App for a Multi-Venue Restaurant Group",
  seoTitle: "Loyalty App for a Multi-Venue Restaurant Group",
  client: "Confidential · Food and beverage",
  industry: "Food & Beverage · Multi-venue restaurant group",
  industries: ["Food & Beverage", "Retail"],
  challenge:
    "Each venue ran its own paper stamp cards and occasional promotions, so the group knew little about repeat guests and could not reward loyalty across venues. Staff had no quick way to recognise a regular.",
  outcome:
    "Guests now earn and redeem rewards across every venue from one app, and the group can see who returns, where and why. Staff redeem rewards at the till in seconds, and marketing sends offers that match what guests actually order.",
  metric: "One loyalty scheme",
  metricLabel: "across every venue in the group",
  icon: "/images/icons/mobile.svg",
  coverAlt:
    "Phone showing a restaurant loyalty app with a points balance, a reward ready to redeem and a list of nearby venues",
  description:
    "How Torq Studio built a cross-venue loyalty app with till integration and guest insight for a restaurant group, in an illustrative, anonymised composite case study.",
  date: "2026-12-06",
  services: ["Mobile app development", "Custom software development", "API integration", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a restaurant group operating several venues under a few different brands: a casual dining place, a couple of cafes and a cocktail bar. The venues shared a head office and some suppliers but otherwise ran with considerable independence, including their own point-of-sale terminals and local promotions. Guests often visited more than one venue without ever being recognised as the same person.</p>
<p>The group's owners suspected, correctly, that they were leaving repeat business on the table. A guest who loved the cafe might never have heard of the restaurant next door. But with no shared record of who visited, they could not act on it.</p>

<h2>The challenge</h2>
<p>The venues had loyalty of a kind, but it was scattered and mostly invisible.</p>
<ul>
  <li><strong>Paper stamp cards.</strong> They were easy to lose, easy to forget and impossible to analyse, and each worked only at the venue that issued it.</li>
  <li><strong>No guest recognition.</strong> Staff could not tell a first-time visitor from a regular of several years, so service was equal but never personal.</li>
  <li><strong>No cross-venue view.</strong> Head office could see sales per venue but not whether the same guests were moving between brands.</li>
  <li><strong>Blunt marketing.</strong> Promotions were sent to a general email list with no connection to what a guest had actually ordered or when they had last visited.</li>
  <li><strong>Different tills.</strong> The venues did not all use the same point-of-sale software, so any scheme had to fit more than one system.</li>
</ul>
<p>A loyalty scheme that adds a task to a busy service is a scheme staff will quietly skip. That shaped the whole approach.</p>

<h2>Our approach</h2>
<p>We began by spending service periods in the venues, behind the till and on the floor. In a restaurant, what matters is the second or two a staff member has between a guest asking to pay and the next demand on their attention. If a reward takes longer than that to apply, it will not be applied.</p>

<h3>Keep the till workflow short</h3>
<p>The redemption step was designed to be nearly as fast as scanning a loyalty card: the guest shows a rotating code in the app, the staff member scans it or types a short number, and the available reward appears for one-tap application. We tested the flow with staff during a busy lunch period before building anything else, and cut steps until nobody complained.</p>

<h3>Integrate with the tills through a thin layer</h3>
<p>Because the venues used different point-of-sale systems, we built a small integration layer with one interface to the loyalty platform and an adapter per till. Each adapter translated the till's own events, such as a paid order with its items, into a common format. Where a till offered an API we used it; where it did not, we used the best supported route, such as a back-office export, and were open with the client about the delay that implied. The aim was to avoid being locked to any single till. The approach follows our notes on <a href="/blog/api-integration-best-practices">API integration best practices</a>.</p>

<h3>Rewards that fit a restaurant</h3>
<p>Points per visit suit a coffee shop, but a dining room with a wide range of spend needs different rules. We designed a flexible rules engine: points by spend, visit-based milestones, birthday gifts, and brand-specific offers, all configurable by the marketing team without a software release. We also made sure rewards expired in clear, communicated ways, because a surprise expiry creates complaints rather than loyalty.</p>

<h3>Respect the guest's data</h3>
<p>A loyalty programme holds personal data, and guests should know exactly what they are agreeing to. We kept the sign-up short, asked for consent to marketing separately from the scheme itself, and designed deletion and export so that a guest's request could be handled without engineering effort. Retention rules and consent records were set with the group's own advisers, and we did not claim legal compliance on their behalf.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Guest app</strong> for iOS and Android with quick sign-up, a points balance, available rewards, venue information and order history.</li>
  <li><strong>Till redemption</strong> with a rotating code, scan-or-type lookup and one-tap reward application at each venue.</li>
  <li><strong>Rules engine</strong> for points, milestones, time-limited offers and brand-specific rewards, with scheduling and preview.</li>
  <li><strong>Segmented messaging</strong> through push notifications and email, targeted by visit patterns, favourite venues and what a guest typically orders.</li>
  <li><strong>Head-office console</strong> showing active members, repeat rates by venue, reward redemptions and cross-venue movement.</li>
  <li><strong>Venue staff view</strong> that shows a guest's first name, last visit and a short note on what they usually order, so staff can greet regulars personally.</li>
  <li><strong>Till adapters</strong> and a central loyalty service with an audit trail of every points movement.</li>
</ul>
<p>The platform follows the structure in our <a href="/solutions/build-loyalty-platform">loyalty platform</a> work, delivered through a focused <a href="/services/mobile-app-development">mobile app development</a> engagement. Related thinking on the food-service side is on our <a href="/industries/food-and-beverage">food and beverage industry page</a>.</p>

<h2>How we delivered</h2>
<p>We aimed to be live in one venue quickly and learn there, rather than launch everywhere with an untested idea.</p>
<ul>
  <li><strong>Phase one: one venue, one brand.</strong> The app and till integration launched in a single cafe with a simple points rule. We stayed on site during the first service days, watching the till flow and fixing small frictions the same week.</li>
  <li><strong>Phase two: tuning the rewards.</strong> Using real behaviour from the pilot, the marketing team adjusted rules and tested messages. The rules engine let them do this without waiting for a release.</li>
  <li><strong>Phase three: the remaining venues.</strong> Each venue joined with its own till adapter, a short staff briefing and a printed table card inviting guests to join, with a venue champion on every shift pattern.</li>
  <li><strong>Phase four: cross-venue offers.</strong> Once members existed at several venues, the group introduced rewards that crossed brands, the original reason for the project.</li>
</ul>
<p>We kept push messaging deliberately restrained, with frequency limits per guest, because over-messaging is the quickest way to lose the relationship. Releases and monitoring followed our <a href="/services/devops">DevOps</a> practice, and we watched till-integration failures as a first-class signal, since a failed redemption in front of a guest is the moment trust is made or lost.</p>

<h2>The outcome</h2>
<p>The group has a single guest record that follows people between venues. Guests earn and redeem with one app, staff apply rewards in seconds, and head office can finally see repeat behaviour: who comes back, which venue they favour and how often they cross to another brand. Marketing moved from sending the same message to everyone to sending offers that reflect what a guest actually does.</p>
<p>We are deliberately not quoting numbers. The signs the team valued were qualitative: staff greeting regulars by name, venue managers asking for more rules instead of fewer, and the owners finally being able to answer questions about repeat guests with data rather than instinct.</p>

<h2>What we would tell a similar group</h2>
<ul>
  <li><strong>Protect the till flow.</strong> If redemption is slower than a stamp card, staff will bypass it.</li>
  <li><strong>Abstract the tills.</strong> A thin adapter layer keeps the scheme independent of any one point-of-sale vendor.</li>
  <li><strong>Make rules configurable.</strong> Marketing should be able to test an idea this week, not next quarter.</li>
  <li><strong>Start in one venue.</strong> Learn in the real environment before scaling the scheme.</li>
  <li><strong>Be sparing with messages.</strong> Relevance beats frequency.</li>
</ul>
<p>If you run several venues and want to know your repeat guests, <a href="/contact">talk to us</a> about a pilot in a single location.</p>
`,
} satisfies CaseStudyEntry;
