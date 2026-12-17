import type { CaseStudyEntry } from "../types";

export default {
  slug: "wms-rollout-for-3pl",
  title: "A Warehouse Management System Rollout for a Third-Party Logistics Provider",
  seoTitle: "Warehouse Management System Rollout for a 3PL",
  client: "Confidential · Logistics",
  industry: "Logistics · Third-party logistics (3PL)",
  industries: ["Logistics"],
  challenge:
    "Several client accounts shared one warehouse but ran on spreadsheets and a basic stock tool, so receiving, picking and billing varied by customer and errors were found only after goods had shipped.",
  outcome:
    "Receiving, put-away, picking, packing and dispatch now run through scanned workflows with stock held per client, and activity-based billing comes from recorded events. Each client sees its own inventory and orders without a phone call.",
  metric: "Every client, one warehouse",
  metricLabel: "with stock and billing tracked per account",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Warehouse operative scanning a pallet label with a handheld device beside a screen showing per-client stock locations",
  description:
    "How Torq Studio rolled out a warehouse management system for a 3PL with scanning, multi-client stock and activity billing, in an illustrative composite case study.",
  date: "2026-12-04",
  services: ["Custom software development", "System integration", "Mobile app development", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a third-party logistics provider operating a single large warehouse on behalf of a mix of customers: some in consumer goods, some in industrial parts, a few with temperature or handling requirements. Each customer had its own products, its own rules for how orders should be packed, and its own idea of what good service looked like. The 3PL earned its living by running all of that reliably and billing each customer fairly for the work done.</p>
<p>The operation had outgrown its tools. A basic stock application tracked quantities per product, spreadsheets filled the gaps, and a lot of knowledge sat with long-serving supervisors who knew where things were and which customer was particular about what.</p>

<h2>The challenge</h2>
<p>A 3PL is hard to run on informal methods because the product it sells is accuracy for other people's goods.</p>
<ul>
  <li><strong>Stock was tracked by product, not by owner and location.</strong> The same item code could belong to different customers, and finding the right pallet depended on memory and paper notes.</li>
  <li><strong>Receiving was slow and error-prone.</strong> Inbound goods were checked against advance notices in an email, discrepancies were noted by hand, and customers learned about shortages late.</li>
  <li><strong>Picking followed paper lists.</strong> Pickers walked the floor in order of the order, not the layout, and errors were caught at packing or, worse, by the customer.</li>
  <li><strong>Billing was reconstructed.</strong> Storage, handling, pick and pack charges were calculated in spreadsheets at month end from partial records, which invited disputes.</li>
  <li><strong>Customers had no visibility.</strong> Account managers answered inventory and order status questions by checking the floor and replying by email.</li>
</ul>
<p>Leadership wanted a proper warehouse management system. The question was whether to buy a packaged product, build a custom one, or combine them, and how to move a live operation onto it without stopping the dock.</p>

<h2>Our approach</h2>
<p>Before talking about software we spent time on the floor: following a pallet from the inbound door to a shelf, then following an order from release to dispatch. We drew the actual process, including the workarounds, and asked supervisors which steps they trusted and which they quietly distrusted.</p>

<h3>Build, buy or blend</h3>
<p>We compared packaged warehouse systems against a custom build, scoring each against the client's real requirements: multi-client ownership of stock, customer-specific packing rules, activity-based billing and a high level of integration with customers' own order systems. Packaged products covered the core warehouse functions well but needed heavy customisation for per-client billing and rules. The client chose a focused custom system covering the 3PL-specific parts, with the standard warehouse functions built conservatively around well-known patterns. We wrote down the reasoning so the decision could be revisited, and we laid out how the pieces would be separated so the choice was not irreversible. The thinking follows our guide to <a href="/blog/build-vs-buy-software-decision-framework">build versus buy</a>.</p>

<h3>Ownership and location as first-class concepts</h3>
<p>The data model placed the client account on every stock record. Stock is identified by owner, product, batch where relevant, status and a physical location, and moves between locations through recorded transactions rather than edits. That one design choice made the rest possible: per-client inventory views, per-client rules and per-client billing all fall out of knowing whose goods are where.</p>

<h3>Scanning at every step</h3>
<p>We used handheld scanners and barcode labels so the system knows what happened as it happens. Operators scan the location and the item for put-away and picking, and the system rejects wrong scans immediately. We designed the handheld screens with the operators, with large text, confirmation sounds and the minimum number of taps, because a warehouse tool lives or dies in the hands of the person on the third hour of a shift.</p>

<h3>Rules that belong to the customer</h3>
<p>Each client has its own handling instructions: pack in this carton type, include this insert, do not mix batches, expedite on this carrier. We modelled these as configurable rules attached to a client, product or order, so supervisors did not have to remember them and engineers did not have to change code to add a new customer.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Inbound and receiving</strong> with advance shipping notices, scan-in against expected quantities, discrepancy recording and quality holds.</li>
  <li><strong>Put-away and location management</strong> with suggested locations by product, size and rules, and cycle counting built into the daily rhythm.</li>
  <li><strong>Order allocation and picking</strong> with batch and wave options, routed pick paths, and scan verification at the shelf.</li>
  <li><strong>Packing and dispatch</strong> with client-specific packing instructions, label generation through carrier integrations and manifest creation.</li>
  <li><strong>Activity-based billing</strong> generating storage, handling, pick and pack charges from recorded events, with an exception view before invoices are issued.</li>
  <li><strong>Client portal</strong> where each customer sees its own stock, inbound and outbound orders, and can download activity reports.</li>
  <li><strong>Integrations</strong> with customer order feeds, carriers and the company's accounting system.</li>
</ul>
<p>This follows the shape described on our <a href="/solutions/build-wms">warehouse management system</a> page, and the client portal draws on our <a href="/solutions/build-customer-portal">customer portal</a> work. The integrations were delivered as part of our <a href="/services/system-integration">system integration</a> service.</p>

<h2>How we delivered</h2>
<p>You cannot pause a warehouse to switch systems, so the rollout was designed to be gradual and reversible.</p>
<ul>
  <li><strong>Phase one: map and clean.</strong> We agreed the location scheme, labelled the racking, and cleaned the product and owner data. This unglamorous step determined everything after it.</li>
  <li><strong>Phase two: receiving and stock.</strong> Inbound goods were scanned into the new system and put away, while existing stock was loaded after a full count. Outbound still ran on the old process for the first client group.</li>
  <li><strong>Phase three: outbound for pilot clients.</strong> Picking, packing and dispatch moved over for two friendly customers with simpler rules, which let supervisors and operators learn on lower-risk orders.</li>
  <li><strong>Phase four: all clients and billing.</strong> Remaining customers moved across, billing ran in parallel with the spreadsheet for a full cycle, and the client portal opened.</li>
</ul>
<p>We ran the old and new billing side by side for one full cycle and reviewed every difference with finance. Training was done on the floor in short sessions by shift, with supervisors as the first line of support and a visible "how do I" sheet at each station. Hosting, monitoring and release automation followed our <a href="/services/devops">DevOps</a> practice, including a tested fallback to paper processes for a dock-side outage.</p>

<h2>The outcome</h2>
<p>The warehouse now runs on recorded, scanned events. Goods are received against expected quantities, put away to known locations, picked along sensible paths and verified before they leave. Customers can see their own stock and orders without asking, and account managers spend their time on service rather than on answering status emails.</p>
<p>Billing moved from reconstruction to calculation: charges come from events the system already holds, so invoices are explainable and exceptions are visible before they reach a customer. We are deliberately not quoting figures. The clearest change was cultural: supervisors started trusting the stock figures enough to stop walking the aisles to confirm them.</p>

<h2>What we would tell a similar provider</h2>
<ul>
  <li><strong>Model ownership early.</strong> In a 3PL, knowing whose goods they are is the foundation for stock, rules and billing.</li>
  <li><strong>Fix the physical world first.</strong> Clear location labels and clean product data matter more than any feature.</li>
  <li><strong>Pilot outbound with simple clients.</strong> Learn on lower-risk orders before the demanding accounts.</li>
  <li><strong>Run billing in parallel.</strong> Reconcile one full cycle before you trust the new numbers.</li>
  <li><strong>Plan for the dock being offline.</strong> Have a tested fallback and rehearse it.</li>
</ul>
<p>Our <a href="/industries/logistics">logistics industry page</a> covers the wider constraints. If your warehouse is outgrowing its tools, <a href="/contact">talk to us</a> about a staged rollout.</p>
`,
} satisfies CaseStudyEntry;
