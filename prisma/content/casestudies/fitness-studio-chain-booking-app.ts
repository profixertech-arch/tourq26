import type { CaseStudyEntry } from "../types";

export default {
  slug: "fitness-studio-chain-booking-app",
  title: "A Class Booking and Membership App for a Multi-Location Fitness Studio Chain",
  seoTitle: "Booking and Membership App for a Fitness Studio Chain",
  client: "Confidential · Sports and fitness",
  industry: "Sports & fitness · Boutique studio chain",
  industries: ["Sports & Fitness"],
  challenge:
    "Members booked classes through a clunky web page and front-desk calls, while waitlists, passes and cancellations were handled by hand, leaving classes uneven and staff stretched.",
  outcome:
    "Members now book, join waitlists and manage memberships from a mobile app, and studios see accurate class lists in real time. Waitlist promotion and late-cancellation rules run automatically instead of by front-desk judgement.",
  metric: "Booking in a few taps",
  metricLabel: "with waitlists that run themselves",
  icon: "/images/icons/mobile.svg",
  coverAlt:
    "Mobile app screens showing a weekly class timetable, a booking confirmation and a membership summary for a fitness studio",
  description:
    "How Torq Studio built a class booking and membership app for a multi-location fitness studio chain, with waitlists and passes, in an illustrative case study.",
  date: "2026-12-07",
  services: ["Mobile app development", "Custom software development", "API integration", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client operated a small chain of boutique fitness studios offering group classes such as strength, cycling, yoga and conditioning. Each studio ran a daily timetable with fixed capacity, since equipment and floor space limit how many people can attend. Members held a mixture of monthly memberships, class packs and occasional drop-in passes, and many trained at more than one location.</p>
<p>Class attendance drives the business, so booking is the heart of the customer experience. The chain had outgrown the generic booking page it started with, and members had begun to say so in reviews and at the front desk.</p>

<h2>The challenge</h2>
<p>The existing booking page was a basic embedded form. It did not know about memberships, so front-desk staff reconciled who had a valid pass by hand. Waitlists were a notepad or a spreadsheet, and when someone cancelled, a staff member phoned or texted the next person, if they had time.</p>
<p>The problems the team raised were these:</p>
<ul>
  <li><strong>Uneven classes.</strong> Popular sessions overflowed while others ran half empty, because members could not see availability across studios.</li>
  <li><strong>Manual waitlists.</strong> Freed spaces often went unused because the next person was not told quickly enough.</li>
  <li><strong>Pass confusion.</strong> Staff checked packs and expiry dates manually, leading to disputes at the desk.</li>
  <li><strong>Late cancellations and no-shows.</strong> The policy existed, but applying it consistently was awkward and sometimes avoided to keep members happy.</li>
  <li><strong>No mobile experience.</strong> Members wanted to book from their phone on the way home from work, and the page was awkward to use there.</li>
</ul>
<p>The chain wanted a branded app that members would actually open, plus tools that took routine work off the front desk. They also wanted the option to add new studios without a new project each time.</p>

<h2>Our approach</h2>
<p>We spent time in the studios, watching how a busy evening worked, and we sat with instructors and front-desk staff. We also looked at how members behaved: when they booked, how often they cancelled, and why.</p>

<h3>Model the commercial rules explicitly</h3>
<p>Memberships, packs and passes behave differently. A monthly membership may allow a certain number of classes, a pack is consumed class by class and expires, and a drop-in is a one-off. We modelled each as a type of entitlement with its own rules for use, expiry, pause and refund. When a member books, the system chooses which entitlement to use, following rules the business defined, and tells the member what it used. Rules were configuration, so the commercial team could change a policy without a release.</p>

<h3>Make waitlists fair and fast</h3>
<p>A waitlist is a promise about order. We built it as an ordered queue per class, and when a space opens, the next eligible member is offered it automatically with a short window to accept. If they do not respond, the offer moves on. Members could see their position, and the system explained when someone further back was offered a place because the first person lacked a valid entitlement. That kept the process feeling fair.</p>

<h3>Enforce policy gently and visibly</h3>
<p>Late-cancellation and no-show rules are only tolerable when they are clear and consistently applied. We showed the cancellation deadline at the time of booking, sent a reminder ahead of it, and let staff grant exceptions with a recorded reason. That removed awkward debates at the desk and gave managers visibility into how often exceptions happened.</p>

<h3>One app, many studios</h3>
<p>Locations, rooms, instructors and capacities became data. Adding a studio meant configuring it, not building it. Members could browse all studios or filter to a favourite, which helped fill quieter sessions.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Member mobile app</strong> for browsing timetables, booking, cancelling, joining waitlists, managing memberships and receiving reminders.</li>
  <li><strong>Entitlement engine</strong> handling memberships, packs, drop-ins, pauses and expiry under configurable rules.</li>
  <li><strong>Waitlist and offer logic</strong> with timed offers, position visibility and automatic promotion.</li>
  <li><strong>Studio staff tools</strong> for live class lists, check-in, walk-in bookings, exceptions and instructor notes.</li>
  <li><strong>Payments and billing integration</strong> with the chain's existing payment provider, keeping card details with the provider rather than in our system.</li>
  <li><strong>Reporting</strong> on attendance by class, studio and time of day, so managers could adjust the timetable using evidence.</li>
</ul>
<p>The booking core follows the ideas in our guidance on <a href="/solutions/build-appointment-scheduling-system">appointment scheduling systems</a>, and the build sits within our <a href="/services/mobile-app-development">mobile app development</a> practice. The sector context is covered on our <a href="/industries/sports-fitness">sports and fitness</a> page.</p>

<h2>How we delivered</h2>
<p>We released in stages and kept members informed throughout, since a booking app is a high-trust product.</p>
<ul>
  <li><strong>Stage one: one studio.</strong> A single location piloted the app with a group of regular members. We watched real evenings and fixed the friction that surfaced.</li>
  <li><strong>Stage two: entitlements and waitlists.</strong> Once booking was stable, we added pass handling and automatic waitlist promotion.</li>
  <li><strong>Stage three: all studios.</strong> Remaining locations joined with a short launch campaign and desk staff trained to help members install and sign in.</li>
  <li><strong>Stage four: reporting and refinement.</strong> Managers started using attendance data to adjust timetables.</li>
</ul>
<p>Several risks needed care. Two members must never take the last space at once, so booking used transactional checks on capacity. Push notifications had to be useful rather than noisy, so members controlled which reminders they received. And because the app handles personal and payment-related data, we followed secure development practice throughout, as we do on every <a href="/services/custom-software-development">custom software</a> project.</p>

<h2>The outcome</h2>
<p>Members book in a few taps, see availability across studios, and receive an offer automatically when a space opens. Front-desk staff spend less time checking passes and chasing waitlists and more time with the people in front of them. Managers can see which classes fill, which do not, and adjust.</p>
<p>We are not quoting figures, since this is an illustrative account. The qualitative shift was that cancellations became useful information instead of lost revenue: a freed place was usually taken quickly, and the class stayed full.</p>

<h2>What we would tell a similar business</h2>
<ul>
  <li><strong>Treat pricing rules as data.</strong> Memberships and packs change, and hard-coded rules turn every promotion into a release.</li>
  <li><strong>Make waitlists automatic and explainable.</strong> Fairness matters as much as speed.</li>
  <li><strong>Show policy before it bites.</strong> Display cancellation deadlines at booking, not after a member is charged.</li>
  <li><strong>Pilot in one studio.</strong> A single busy evening teaches more than a month of planning.</li>
  <li><strong>Design for growth.</strong> Locations and instructors should be configuration, not code.</li>
</ul>
<p>Planning a booking or membership product? <a href="/contact">Get in touch</a> and we can talk through the rules that matter most to your studios.</p>
`,
} satisfies CaseStudyEntry;
