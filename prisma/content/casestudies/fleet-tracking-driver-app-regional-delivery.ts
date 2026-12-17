import type { CaseStudyEntry } from "../types";

export default {
  slug: "fleet-tracking-driver-app-regional-delivery",
  title: "Fleet Tracking and a Driver App for a Regional Delivery Operator",
  seoTitle: "Fleet Tracking and Driver App for a Delivery Operator",
  client: "Confidential · Logistics",
  industry: "Logistics · Regional delivery",
  industries: ["Logistics"],
  challenge:
    "Dispatch planned routes on whiteboards and phone calls, drivers reported progress by text, and customers had no way to see where their parcel was. Proof of delivery was a paper slip filed days later.",
  outcome:
    "Dispatchers see every vehicle and stop on one live map, drivers follow a route and capture proof of delivery on their phone, and customers receive accurate delivery windows. Questions are answered from the system, not by calling drivers.",
  metric: "Live view of every route",
  metricLabel: "with proof of delivery captured on the phone",
  icon: "/images/icons/mobile.svg",
  coverAlt:
    "Dispatcher map showing delivery vehicles, planned stops and delivery status alongside a driver's phone displaying the next stop",
  description:
    "How Torq Studio built fleet tracking, dispatch tools and a driver app for a regional delivery operator, in an illustrative, anonymised composite case study.",
  date: "2026-12-03",
  services: ["Mobile app development", "Custom software development", "API integration", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a regional delivery operator running a mixed fleet of vans and small trucks out of a few depots. Its work was a blend of scheduled business deliveries, which recur on predictable routes, and ad hoc consumer parcels, which change daily. A small dispatch team assigned jobs each morning and adjusted throughout the day as orders arrived, vehicles broke down or customers were not home.</p>
<p>The business had grown steadily and its coordination methods had not kept up. Planning relied on the experience of two senior dispatchers. Everything else depended on drivers calling in.</p>

<h2>The challenge</h2>
<p>Nothing was broken in a dramatic way. The cost was constant friction.</p>
<ul>
  <li><strong>Blind dispatch.</strong> Dispatchers did not know where vehicles were without phoning, so reassigning a late job meant guessing which driver was closest.</li>
  <li><strong>Route planning by memory.</strong> Routes were sound when the two senior dispatchers built them and inconsistent when anyone else did, and nobody could explain the logic to a new starter.</li>
  <li><strong>Paper proof of delivery.</strong> Signed slips came back to the depot at the end of the day or week, so disputes about whether something was delivered took days to resolve.</li>
  <li><strong>Customers in the dark.</strong> A delivery window of "sometime Tuesday" generated a stream of inbound calls, which tied up the same dispatchers trying to run the day.</li>
  <li><strong>No data on performance.</strong> The company could not easily say which routes ran late, where time was lost at stops or how long a typical stop took.</li>
</ul>
<p>The brief was to give dispatch a live picture, give drivers a tool they would actually use in a cab, and give customers honest information, without a long, disruptive transition.</p>

<h2>Our approach</h2>
<p>We began by riding along. Spending a day in a van is the fastest way to learn that a screen that looks fine in an office is unusable with gloves, bright sun and a parcel in one hand. We also sat with dispatch through a full morning of planning to see what decisions they made and which information they reached for.</p>

<h3>Drivers first</h3>
<p>The driver app determines whether the data in the rest of the system is any good, because it generates the events everything else relies on. We built it as a native-feeling mobile app with large touch targets, a single clear "next stop" view, one-tap actions for arrived, delivered and failed, and a simple set of reasons for an exception. Navigation handed off to the driver's preferred maps app instead of trying to replace it. We cut every field a driver did not need while moving.</p>

<h3>Offline by design</h3>
<p>Rural stretches and loading bays have poor coverage. The app stores the day's route locally, records every action with a timestamp and location on the device, and syncs when a connection returns. Each event carries an idempotency key so a retried upload cannot create a duplicate delivery record. Dispatchers see an honest "last seen" time rather than a stale dot pretending to be live.</p>

<h3>Location tracking with restraint</h3>
<p>Continuous location tracking drains batteries and raises legitimate privacy questions. We sampled location at an interval that matched movement, reduced it when a vehicle was stationary, and tracked only while a driver was on shift. We worked with the client to write a plain-language policy for drivers on what is recorded, when and who can see it, because a tracking system that staff distrust will be quietly worked around.</p>

<h3>Planning that explains itself</h3>
<p>We did not try to replace the dispatchers' judgement with an opaque optimiser. We built route suggestions that grouped stops by area and time window and showed the reasoning, such as the travel estimate between stops and which constraints were binding, and then let dispatchers drag stops between vehicles. This kept experienced people in control while giving newer staff a defensible starting point. Where an optimisation service was useful, we integrated a routing provider behind our own interface rather than coupling the product to it.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Driver app</strong> for iOS and Android with route list, stop details, barcode scanning of parcels, signature and photo proof of delivery, and structured failure reasons.</li>
  <li><strong>Dispatch console</strong> with a live map, a job board, drag-and-drop reassignment, and alerts for late or stalled vehicles.</li>
  <li><strong>Order intake</strong> through an API and a bulk upload for business customers, with address validation and time-window rules.</li>
  <li><strong>Customer notifications</strong> with a tracking link, a narrowing delivery window as the driver approaches, and a record of the proof of delivery.</li>
  <li><strong>Back-office reporting</strong> on stop duration, route adherence, failed delivery reasons and vehicle utilisation.</li>
  <li><strong>Integration layer</strong> to the company's existing order and invoicing systems, so delivered jobs flow into billing without re-keying.</li>
</ul>
<p>The product combines patterns from our <a href="/solutions/build-fleet-management-software">fleet management software</a> work with a focused <a href="/services/mobile-app-development">mobile app development</a> effort for the driver side.</p>

<h2>How we delivered</h2>
<p>A tool used in a moving vehicle has to earn trust fast, so we rolled it out in a way that kept the old process available until the new one had proved itself.</p>
<ul>
  <li><strong>Phase one: dispatch visibility.</strong> We started by tracking vehicles from the driver app on a single route group, so dispatchers could see positions while drivers still used their normal paperwork.</li>
  <li><strong>Phase two: driver workflow.</strong> Route lists, scanning and proof of delivery replaced paper for the pilot group. A driver from the pilot sat in each review and had real authority to say what to cut.</li>
  <li><strong>Phase three: customer notifications.</strong> Tracking links and delivery windows launched for business customers who had asked for them most.</li>
  <li><strong>Phase four: depots and reporting.</strong> The remaining depots joined and the reporting layer was added once there was enough data to be useful.</li>
</ul>
<p>We shipped app updates through staged release tracks, kept the backend versioned so older app builds kept working while drivers updated, and monitored sync failures as closely as crashes. Hosting and release automation followed our <a href="/services/devops">DevOps</a> practice.</p>

<h2>The outcome</h2>
<p>Dispatchers now work from a live map instead of a phone. When a vehicle falls behind, the console flags it and shows which nearby driver could take a job, and the reassignment reaches the driver's phone straight away. Proof of delivery is captured at the door with a signature or photo and is available to the office and the customer immediately, so disputes are settled by looking at the record.</p>
<p>Customers get a window that narrows as the day progresses and a link instead of a call, which reduced the inbound questions the dispatch desk had to field. We are not quoting figures. The clearest sign, in the team's words, was that the morning no longer began with a round of phone calls to find out where everyone was.</p>

<h2>What we would tell a similar operator</h2>
<ul>
  <li><strong>Design for the cab, not the office.</strong> Ride along before you design a single screen.</li>
  <li><strong>Make offline the default.</strong> Queue events, deduplicate them, and show honest freshness.</li>
  <li><strong>Be open about tracking.</strong> A clear policy builds the trust the system depends on.</li>
  <li><strong>Keep planners in charge.</strong> Suggestions that explain themselves are adopted; black boxes are ignored.</li>
  <li><strong>Pilot with a real route group.</strong> A small, motivated group teaches you more than a launch plan.</li>
</ul>
<p>Transport and delivery businesses share many of these constraints, covered on our <a href="/industries/logistics">logistics industry page</a>. If you are weighing a similar project, <a href="/contact">contact us</a> and we will help you scope a first release.</p>
`,
} satisfies CaseStudyEntry;
