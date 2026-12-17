import type { EntityPageEntry } from "../types";

export default {
  slug: "build-wms",
  name: "Build WMS",
  title: "Build WMS",
  h1: "Custom warehouse management system development shaped around your floor",
  metaTitle: "Custom WMS Software Development | Torq Studio",
  metaDescription:
    "Custom WMS software development: receiving, putaway, picking, packing, shipping and inventory accuracy, with scanner apps and ERP integration.",
  focusKeyword: "custom wms software development",
  secondaryKeywords: [
    "warehouse management system development",
    "warehouse software",
    "barcode scanning app",
    "picking and packing software",
    "3pl warehouse software",
  ],
  targetAudience:
    "Operations, logistics and technology leaders running warehouses and distribution centres, including 3PLs, whose receiving, picking and stock accuracy rely on paper, spreadsheets or an ERP module that was never designed for the floor.",
  eyebrow: "SOLUTION · BUILD WMS",
  subheading:
    "We build warehouse management systems that direct work on the floor, keep stock accurate to the bin and connect receiving, picking, packing and dispatch to your ERP, e-commerce and carriers.",
  takeaways: [
    "A WMS controls what happens inside the warehouse: where stock is, what to move next, and how orders get picked, packed and shipped accurately.",
    "Custom WMS development is justified when your storage, handling or customer rules are unusual, or when you operate as a 3PL with different processes per client.",
    "Scanning discipline is the foundation. If every movement is scanned, accuracy follows; if not, no software can compensate.",
    "Warehouse layout and slotting logic often matter more than clever algorithms. Get the physical model right first.",
    "Pilot in one zone or one customer's flow, because the floor teaches lessons no workshop can.",
  ],
  sections: [
    {
      heading: "What a WMS does, and when to build one",
      bodyHtml: `
<p>A warehouse management system tells people and machines what to do inside a warehouse, and records what happened. It knows where each item is, what is arriving, what is promised to customers, and which task is most valuable to do next. Without it, knowledge lives in the heads of experienced staff, and accuracy depends on who is on shift.</p>

<h3>Who typically builds</h3>
<p>Distributors and wholesalers with growing order volumes, manufacturers managing raw materials and finished goods, e-commerce and omnichannel retailers, third-party logistics providers, cold-chain and food operators, and spare-parts and aftermarket businesses.</p>

<h3>Signals that packaged software falls short</h3>
<ul>
  <li>You handle unusual storage or handling: batch and expiry control, serial numbers, temperature zones, hazardous goods, kitting or value-added services.</li>
  <li>As a 3PL, each client has different receiving, labelling, packing and reporting rules, and the product cannot be configured per client without compromise.</li>
  <li>Your ERP inventory module records stock at warehouse level only, so pickers walk to find items and counts are never trusted.</li>
  <li>Peak seasons overwhelm manual processes, and mistakes show up as returns and credits.</li>
  <li>Licence costs per user, per site or per transaction rise faster than throughput.</li>
  <li>You want warehouse and transport data in one platform, with shared visibility for customers.</li>
</ul>
<p>Mature packaged WMS products exist and fit many standard operations. Our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a> explains how we compare, and we will recommend buying when it is the better fit. If your need is primarily stock records rather than floor execution, see our <a href="/solutions/build-inventory-software">inventory software</a> solution.</p>
`,
    },
    {
      heading: "Core capabilities across the warehouse flow",
      bodyHtml: `
<p>We follow stock through the building. Each stage has its own tasks, its own errors and its own opportunities for the system to prevent mistakes.</p>

<h3>The capability map</h3>
<table>
  <thead>
    <tr><th>Stage</th><th>What the system does</th><th>Typical floor user</th></tr>
  </thead>
  <tbody>
    <tr><td>Receiving</td><td>Matches deliveries to expected receipts, captures quantities, batches and serials, flags discrepancies, supports quality holds</td><td>Receiving clerks</td></tr>
    <tr><td>Putaway</td><td>Suggests or directs storage locations by rules such as product class, velocity and space</td><td>Forklift and reach truck operators</td></tr>
    <tr><td>Inventory control</td><td>Bin-level stock, movements, cycle counts, adjustments with reasons and approvals</td><td>Inventory controllers</td></tr>
    <tr><td>Order allocation and waving</td><td>Reserves stock, groups orders into waves or batches, releases work</td><td>Supervisors</td></tr>
    <tr><td>Picking</td><td>Directed tasks by order, batch, zone or cluster, with scan verification</td><td>Pickers</td></tr>
    <tr><td>Packing and labelling</td><td>Check, pack, weigh, label, print documents and select carrier service</td><td>Packers</td></tr>
    <tr><td>Shipping and dock</td><td>Load building, dock appointments, handover and shipment confirmation</td><td>Dispatch team</td></tr>
    <tr><td>Returns</td><td>Receive, inspect, grade and route back to stock, repair or disposal</td><td>Returns team</td></tr>
  </tbody>
</table>

<h3>Task management as the spine</h3>
<p>Underneath, a WMS is a task engine. Every movement is a task with a source, destination, quantity and status. Tasks are assigned by priority, zone, equipment and operator skills. Modelling work this way makes everything else, such as productivity reporting and exception handling, straightforward.</p>

<h3>Value-added services</h3>
<p>Kitting, labelling, inspection and light assembly are common extras, particularly for 3PLs. We build them as configurable workflows, so new services for a new client do not require new code.</p>
`,
    },
    {
      heading: "Warehouse data model: locations, stock and movements",
      bodyHtml: `
<p>The data model is where a WMS succeeds or fails. It has to represent the physical warehouse faithfully enough that screens, scans and reports agree with reality.</p>

<h3>The physical model</h3>
<ul>
  <li><strong>Site, zone, aisle, rack, bin:</strong> a hierarchy of locations with attributes such as capacity, dimensions, temperature range and restrictions.</li>
  <li><strong>Containers and licence plates:</strong> pallets, cartons and totes carry identifiers, so one scan moves many items.</li>
  <li><strong>Item master:</strong> units of measure, pack sizes, dimensions, weight, handling rules, shelf life and substitution relationships.</li>
  <li><strong>Stock records:</strong> quantity by item, location, batch, serial, status and owner, where owner matters for 3PLs holding stock for several clients.</li>
</ul>

<h3>Movements, not overwrites</h3>
<p>Stock changes are recorded as movements: received, moved, picked, adjusted, shipped. The current quantity is the result of the movement history, which gives an audit trail and makes it possible to find where a discrepancy began. Adjustments require a reason code and, above a threshold, approval.</p>

<h3>Status and holds</h3>
<p>Stock may be available, reserved, quarantined, damaged or awaiting inspection. Status determines whether it can be allocated. Quality holds, recalls and expiry blocks are enforced by the system, not by notes on pallets.</p>

<h3>Slotting and layout</h3>
<p>Where you store things changes how much walking pickers do. We support slotting rules that place fast-moving items near dispatch, heavy items low and compatible products together, and we make it easy to model layout changes, because warehouses evolve.</p>
`,
    },
    {
      heading: "Scanning, mobile devices and warehouse hardware",
      bodyHtml: `
<p>The warehouse floor is a hostile environment for software: gloves, noise, cold, glare, patchy wireless and tight time pressure. The interface and device strategy matter as much as the logic behind them.</p>

<h3>Mobile scanning</h3>
<ul>
  <li>Handheld scanners or rugged Android devices running a purpose-built app, with scan-first interactions and minimal typing.</li>
  <li>Confirmation by scanning the location and the item, so wrong picks are caught immediately.</li>
  <li>Clear audio and colour feedback, since people are not staring at the screen.</li>
  <li>Offline tolerance for wireless dead spots, with safe queued transactions.</li>
</ul>

<h3>Other hardware we integrate</h3>
<ul>
  <li>Label and document printers, including carrier label formats.</li>
  <li>Scales and dimensioners for automatic weight and size capture.</li>
  <li>Voice picking and pick-to-light systems where throughput justifies them.</li>
  <li>RFID readers for high-value or high-volume tracking.</li>
  <li>Conveyors, sorters and robotics through their control systems, using defined interfaces.</li>
</ul>

<h3>Technology choices</h3>
<p>Whether you use a native app, a cross-platform framework or a progressive web app depends on devices, scanner SDK support and offline needs. Our <a href="/services/mobile-app-development">mobile app development</a> team makes this decision with you, and our <a href="/blog/react-native-vs-flutter-vs-native">comparison of React Native, Flutter and native</a> explains the trade-offs.</p>

<h3>Supervisor and office views</h3>
<p>Supervisors need a live board of waves, task queues, bottlenecks and operator activity. We build it as a responsive web application, designed for a large screen on the floor as well as a desktop.</p>
`,
    },
    {
      heading: "Integrations: ERP, e-commerce, carriers and customers",
      bodyHtml: `
<p>A WMS is rarely the first system or the only one. It receives orders from upstream, reports stock and shipments back, and hands parcels or pallets to carriers. Integration quality determines whether inventory is trusted across the business.</p>

<h3>The common integrations</h3>
<ul>
  <li><strong>ERP and purchasing:</strong> purchase orders, sales orders, item master, and posting of receipts and shipments. See our <a href="/solutions/build-erp">ERP solution</a>.</li>
  <li><strong>E-commerce and marketplaces:</strong> order download, stock level publication and shipment confirmation with tracking.</li>
  <li><strong>Transport management and carriers:</strong> rate shopping, labels, manifests and pickup booking, aligned with our <a href="/solutions/build-tms">TMS solution</a>.</li>
  <li><strong>Point of sale and stores:</strong> replenishment and returns, linked to <a href="/solutions/build-pos">POS software</a>.</li>
  <li><strong>Customers and suppliers:</strong> advance shipping notices, stock reports and portals for 3PL clients.</li>
  <li><strong>Accounting:</strong> inventory valuation, adjustments and billing events for storage and handling.</li>
</ul>

<h3>Rules for dependable synchronisation</h3>
<ol>
  <li>One system of record per data type, for example the ERP for the item master and the WMS for bin-level stock.</li>
  <li>Idempotent messages, so repeated or delayed updates cannot double-count stock.</li>
  <li>A visible exception queue for failed transfers, with an owner who clears it.</li>
  <li>Safety buffers and reconciliation jobs that compare stock between systems and flag drift.</li>
</ol>
<p>Our <a href="/services/system-integration">system integration</a> practice designs these flows, and <a href="/blog/api-integration-best-practices">API integration best practices</a> describes the underlying patterns. Related sector expertise is in <a href="/industries/logistics">logistics</a>.</p>
`,
    },
    {
      heading: "Security, auditability and operational resilience",
      bodyHtml: `
<p>A warehouse stops when the system stops. It also holds valuable stock, so controls against error and theft matter as much as uptime.</p>

<h3>Access and accountability</h3>
<ul>
  <li>Role-based permissions: who can adjust stock, override a pick, release a hold or change locations.</li>
  <li>Approval for high-value adjustments, with mandatory reason codes.</li>
  <li>Complete movement history by operator, device and time.</li>
  <li>Cycle counting and exception reporting that spot patterns before they become losses.</li>
  <li>Strict client separation for 3PLs, so one customer's stock and data are invisible to another.</li>
</ul>

<h3>Technical protections</h3>
<ul>
  <li>Encrypted data in transit and at rest, and secure device registration for handhelds.</li>
  <li>Least-privilege credentials for integrations, rotated routinely.</li>
  <li>Monitoring and alerting for failed jobs, stalled queues and unusual activity.</li>
  <li>Regular, tested backups and a documented recovery plan.</li>
</ul>

<h3>Planning for downtime</h3>
<p>Even good systems have outages. We discuss in advance what the floor does when the system is unavailable: offline scanning that queues transactions, printed contingency pick lists, and a reconciliation routine afterwards. Having this designed beats improvising it at a busy dock.</p>

<h3>Compliance</h3>
<p>Food, pharmaceutical, chemical and other regulated goods may require lot traceability, storage conditions and recall capability. We identify the standards relevant to your sector during discovery and build the records needed, while recommending that your quality and compliance advisers confirm the requirements. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> covers the wider baseline.</p>
`,
    },
    {
      heading: "Delivery approach, team and what drives cost",
      bodyHtml: `
<p>Warehouse change is physical as well as digital, so delivery needs careful sequencing. We avoid promising durations before discovery since they depend on site count, hardware and integrations.</p>

<h3>Phases</h3>
<ol>
  <li><strong>Floor walk and discovery.</strong> We follow goods through receiving to dispatch, document layouts, rules and exceptions, and define the pilot zone or customer.</li>
  <li><strong>Data preparation.</strong> Item master, locations and opening stock need to be clean. We plan this early because data quality drives go-live success.</li>
  <li><strong>Core build.</strong> Receiving, putaway, picking, packing and shipping tasks, mobile app and integrations are built iteratively with floor staff.</li>
  <li><strong>Pilot and parallel running.</strong> One zone, shift or client runs on the new system with reconciliation against the old process.</li>
  <li><strong>Cutover and rollout.</strong> We schedule the switch around your trading calendar, with on-site support, then extend to remaining areas.</li>
</ol>

<h3>The team</h3>
<p>A product lead from the operational side, an architect, mobile and backend engineers, a designer for rugged-device interfaces, QA with real hardware and a delivery manager. Our <a href="/services/dedicated-development-team">dedicated team</a> model supports continuing improvement.</p>

<h3>What drives cost</h3>
<ul>
  <li>Storage and handling complexity: batches, serials, expiry, temperature.</li>
  <li>Number of sites, zones and operating clients (for 3PLs).</li>
  <li>Hardware and automation integrations.</li>
  <li>Number and quality of ERP, e-commerce and carrier connections.</li>
  <li>Data preparation and migration effort.</li>
  <li>Reporting and billing rules for storage and handling charges.</li>
</ul>
<p>See <a href="/blog/how-much-does-custom-software-cost">how much custom software costs</a> for general guidance, then <a href="/contact">contact us</a> about your warehouse.</p>
`,
    },
  ],
  features: [
    {
      title: "Directed receiving and putaway",
      description:
        "Deliveries matched to expected receipts, with batch and serial capture, quality holds and rule-based storage suggestions.",
    },
    {
      title: "Bin-level stock and movement history",
      description:
        "Every move is scanned and recorded, giving accurate stock by location, a full audit trail and trustworthy cycle counts.",
    },
    {
      title: "Flexible picking strategies",
      description:
        "Order, batch, zone and cluster picking with scan verification, so wrong picks are caught at the shelf, not at the customer.",
    },
    {
      title: "Packing, labelling and dispatch",
      description:
        "Pack verification, weight capture, carrier labels and dock handover in one flow, with shipment confirmation sent upstream.",
    },
    {
      title: "Rugged scanner and supervisor apps",
      description:
        "Scan-first mobile interfaces tolerant of weak wireless, plus live supervisor boards for task queues and bottlenecks.",
    },
    {
      title: "Multi-client 3PL support",
      description:
        "Client-level separation, configurable workflows and billing events for storage and handling, without custom code per customer.",
    },
  ],
  process: [
    {
      title: "Floor walk and discovery",
      description:
        "We follow stock from receiving to dispatch, document layout and rules, and choose a pilot zone, shift or client.",
    },
    {
      title: "Prepare locations and data",
      description:
        "We clean the item master, model locations and plan opening stock so the system starts from reliable data.",
    },
    {
      title: "Build core flows and integrations",
      description:
        "Receiving, putaway, picking, packing, shipping and the scanner app are built with floor staff and connected to ERP and carriers.",
    },
    {
      title: "Pilot with parallel reconciliation",
      description:
        "One area runs on the new system while counts are reconciled against the old process, and issues are fixed quickly.",
    },
    {
      title: "Cutover and rollout",
      description:
        "We switch over around your trading calendar with on-site support, then extend to further zones, sites and clients.",
    },
  ],
  faqs: [
    {
      question: "When is custom WMS software a better choice than a packaged WMS?",
      answer:
        "Custom is worth considering when your handling rules are unusual, when you run a 3PL with different workflows per client, when ERP stock records are too coarse for the floor, or when per-user and per-site fees outgrow the value. Standard operations often do well with a packaged product.",
    },
    {
      question: "Do we need barcode scanners for a WMS to work?",
      answer:
        "Scanning is the foundation of accuracy, so we strongly recommend it. Scanning locations and items at each movement catches errors immediately. We support dedicated handhelds and rugged Android devices, and can advise on hardware, but software cannot substitute for scanning discipline.",
    },
    {
      question: "Can the WMS connect to our ERP and online store?",
      answer:
        "Yes. Orders, item data and purchase orders come in, and receipts, stock levels and shipments go back. We define one system of record per data type, use safe retry patterns and add reconciliation checks that flag any drift between systems.",
    },
    {
      question: "What happens on the floor if the system goes down?",
      answer:
        "We plan for it. Scanners can queue transactions during short outages, printed contingency pick lists cover longer ones, and a reconciliation routine restores consistency afterwards. We agree the procedure with your team before go-live so nobody improvises at the dock.",
    },
    {
      question: "Can it handle batch, serial and expiry tracking?",
      answer:
        "Yes. Batch, lot, serial and expiry data can be captured at receiving and followed through storage, picking and dispatch, supporting traceability and first-expiry-first-out rules. We confirm the specific records your sector requires during discovery.",
    },
    {
      question: "Do we own the code and the data?",
      answer:
        "Yes. You receive the source code, documentation and data model, and your data stays in infrastructure you control. We build so another team can maintain the system, and we can continue as a development and support partner if you want.",
    },
  ],
  ctaHeading: "Know where every item is and what to do next. Let's scope your WMS.",
} satisfies EntityPageEntry;
