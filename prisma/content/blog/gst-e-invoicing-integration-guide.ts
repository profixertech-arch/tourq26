import type { BlogEntry } from "../types";

export default {
  slug: "gst-e-invoicing-integration-guide",
  title: "GST E-Invoicing Integration Guide: IRN, APIs and Failure Handling",
  seoTitle: "GST E-Invoicing Integration Guide: IRN and APIs",
  description:
    "A developer and finance guide to GST e-invoicing integration: who must comply, how the IRN flow works, API routes, the 30-day limit, cancellations and errors.",
  excerpt:
    "How an invoice gets from your billing system to the Invoice Registration Portal and back, what can go wrong, and how to design an integration finance can trust.",
  date: "2026-12-23",
  focusKeyword: "GST e-invoicing integration guide",
  tags: ["GST", "E-Invoicing", "API Integration", "ERP", "Finance Systems"],
  takeaways: [
    "As of December 2026, e-invoicing applies to notified taxpayers whose aggregate turnover exceeded 5 crore rupees in any financial year from 2017-18, with some exempt categories.",
    "Your system sends invoice data to an Invoice Registration Portal, which returns an IRN and a signed QR code that must be stored and printed on the invoice.",
    "Taxpayers with aggregate turnover of 10 crore rupees or more cannot report documents older than 30 days, so a stuck queue can become a real problem.",
    "Good integrations handle duplicates, timeouts and portal outages safely, and reconcile every document daily.",
  ],
  body: `
<p>E-invoicing under GST does not mean creating invoices on a government website. You still create the invoice in your billing, ERP or accounting software. The difference is that for covered documents, the data is reported to an Invoice Registration Portal (IRP), which validates it and returns an Invoice Reference Number (IRN) and a digitally signed QR code. Integration is the work of making that happen reliably, without staff retyping anything.</p>
<p>This guide is for finance leads and developers planning that work. It reflects what we could verify as of December 2026. GST rules and portal specifications change, so confirm applicability and process with your chartered accountant and the official portal before you act.</p>

<h2>Who needs e-invoicing</h2>
<p>The threshold has been lowered in steps. From 1 August 2023, under Notification 10/2023-Central Tax, it covers notified registered persons whose aggregate turnover exceeded 5 crore rupees in any financial year from 2017-18 onwards. Turnover is counted at PAN level, so several GSTINs add up. Crossing the threshold once matters even if a later year is lower.</p>
<h3>Exempt categories</h3>
<p>Portal guidance lists exemptions including SEZ units, insurers, banks and financial institutions including NBFCs, goods transport agencies, passenger transport service providers and multiplex cinema admissions. See the <a href="https://einvoice.gst.gov.in/faqs">e-invoice portal FAQs</a> and have your accountant confirm your position. Supplies to SEZs and exports by a covered supplier are still in scope.</p>
<h3>Which documents</h3>
<p>Business-to-business invoices, export invoices and the related credit and debit notes are the core. Ordinary business-to-consumer invoices are not reported for an IRN. A separate dynamic QR code requirement on B2C invoices applies to very large taxpayers, with turnover above 500 crore rupees, and should not be confused with e-invoicing.</p>

<h2>Why it matters if the IRN is missing</h2>
<p>Under Rule 48(5) of the CGST Rules, a covered taxpayer's invoice issued in any other manner than prescribed is not treated as an invoice. That can lead to penalties for the supplier and trouble with input tax credit for the buyer, who may hold payment until they receive a valid document. In practice, a failed integration is a cash flow problem, not only a compliance one.</p>

<h2>The 30-day reporting limit</h2>
<p>From 1 April 2025, taxpayers with aggregate turnover of 10 crore rupees and above cannot report invoices, credit notes or debit notes on the IRP more than 30 days after the document date, according to the <a href="https://einvoice6.gst.gov.in/content/revised-time-limit-for-e-invoice-reporting-for-businesses-with-aato-of-%E2%82%B910-crores-above/">GSTN advisory published on the IRP</a>. The portal rejects late documents. Smaller covered taxpayers were not subject to this restriction in that advisory, but generating the IRN at the time of invoicing is the safer habit for everyone.</p>
<p>For your design this means an unsent queue needs an owner, an age indicator and an alert well before day 30.</p>

<h2>How the flow works</h2>
<ol>
<li>A user or an automated process raises an invoice in your system.</li>
<li>Your system validates it: GSTINs, document number and date, place of supply, HSN codes, tax rates, rounding and totals.</li>
<li>It maps the record to the government e-invoice schema, a structured JSON format.</li>
<li>It authenticates with the IRP, directly or through an intermediary, and submits.</li>
<li>The IRP checks the data and returns the IRN, acknowledgement details, signed invoice data and signed QR code.</li>
<li>Your system stores the whole response and prints the QR code and IRN on the invoice.</li>
<li>Only then is the invoice released to the customer and, where goods move, linked to e-way bill steps.</li>
</ol>
<p>Treat the IRN as a state of the invoice, not an extra column. A sensible set of states is draft, ready, submitted, registered, rejected, cancel requested and cancelled.</p>

<h2>Getting the data right before you send it</h2>
<p>The schema has mandatory and optional fields, and the portal validates many of them. Map each one to a real source in your system instead of filling gaps with fixed text.</p>
<h3>Field groups to map</h3>
<table>
<thead><tr><th>Group</th><th>Typical source</th><th>Frequent problem</th></tr></thead>
<tbody>
<tr><td>Supplier and buyer details</td><td>Company and customer master</td><td>Old address or wrong state for the GSTIN</td></tr>
<tr><td>Document details</td><td>Invoice header</td><td>Number format or duplicate across branches</td></tr>
<tr><td>Ship-to and dispatch-from</td><td>Order or warehouse record</td><td>Missing when goods move from another location</td></tr>
<tr><td>Line items</td><td>Item master and invoice lines</td><td>Missing HSN code or unit</td></tr>
<tr><td>Tax and totals</td><td>Tax engine or calculation</td><td>Rounding differences</td></tr>
</tbody>
</table>
<p>Decide where the authoritative value lives for each field. If sales staff can type a customer's address freely on every invoice, errors will recur however good the integration is. Validate GSTINs when the customer is created, not at the moment a truck is waiting.</p>

<h2>Choosing how to connect</h2>
<table>
<thead><tr><th>Route</th><th>How it works</th><th>Suits</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>Manual or offline upload</td><td>Export a file and upload it to the portal</td><td>Low volume</td><td>Human error and delay</td></tr>
<tr><td>Through a GSP or e-invoice provider API</td><td>Your system calls an intermediary's API</td><td>Most custom and mid-sized setups</td><td>Fees, uptime, data handling, lock-in</td></tr>
<tr><td>Direct IRP API access</td><td>Your system calls the portal APIs itself</td><td>Larger taxpayers meeting the access criteria</td><td>Onboarding, security setup, maintenance</td></tr>
<tr><td>Built into accounting or ERP software</td><td>Vendor feature does the call</td><td>Standard billing</td><td>Gaps when invoices start in another system</td></tr>
</tbody>
</table>
<p>Eligibility and onboarding steps for API access change, so check the portal or your provider for current conditions. The government also offers an <a href="https://einv-apisandbox.nic.in/">API sandbox</a> for building and testing before going live.</p>
<p>If your invoicing already lives in a packaged product, check whether its own e-invoice feature covers your cases before commissioning anything. If invoices start in an order system, marketplace or custom app, integration work is usually needed. See <a href="/services/tally-integration">Tally integration</a> if the books are in Tally.</p>

<h2>Designing for failure</h2>
<p>Most of the engineering effort belongs here. A demo that registers one clean invoice proves very little.</p>
<h3>Timeouts and duplicates</h3>
<p>A request can succeed at the portal while your side sees a timeout. Repeating the same document can return a duplicate IRN response (error 2150 is commonly seen), and NIC's <a href="https://einv-apisandbox.nic.in/NoteonTopErrors.html">note on common errors</a> explains that a repeat request with the same payload returns the details already generated. Your code should look up and attach the existing IRN, not raise a new invoice number.</p>
<h3>Validation errors</h3>
<p>Show errors to finance users in plain words with the field to fix. Common causes include inactive or mistyped GSTINs, wrong state codes or PIN combinations, invalid HSN codes, tax amounts that do not match rate times value and rounding differences between systems.</p>
<h3>Outages and limits</h3>
<p>Queue submissions, retry with increasing delays, and stop retrying errors that will never succeed. Keep authentication tokens reused until expiry and request a new one when the portal says so. Decide in advance what dispatch staff do if registration is delayed, with your accountant's guidance.</p>
<h3>Reconciliation</h3>
<p>Each day, compare documents that should have an IRN with those that do. Flag missing, rejected and cancelled items. Later, compare against GSTR-1 data, since e-invoice details flow towards return preparation.</p>

<h2>Cancellation, corrections and credit notes</h2>
<p>An IRN can be cancelled on the IRP within 24 hours of reporting. Cancellation is not permitted if a connected e-way bill is active or has been verified in transit. An e-invoice cannot simply be edited on the IRP. After the window, the usual route is a credit note, or amendment in the GST return where appropriate, on your accountant's advice. A cancelled document number should not be casually reused.</p>
<p>Your software should therefore lock registered invoices against editing and offer credit note creation instead. It should record who requested a cancellation and why.</p>

<h2>E-way bills and other connected steps</h2>
<p>Where goods move and an e-way bill is required, the IRP route can generate it from the same data if you supply transport details. That is convenient, but it couples two processes: a wrong vehicle or distance affects dispatch, and an active e-way bill restricts IRN cancellation. Decide who enters transport information, at what point, and what happens when it changes. Services are treated differently from goods, so ask your accountant which invoices need an e-way bill at all.</p>
<p>Also check downstream consumers. Your customer PDF, email template, customer portal and accounting export should all show the same registered document. A common fault is that the ERP holds the IRN while the emailed copy was generated before registration and has no QR code.</p>

<h2>Data, security and records</h2>
<ul>
<li>Keep API credentials in a secret store, never in source code or a spreadsheet.</li>
<li>Restrict who can submit and cancel, and log each action.</li>
<li>Store the signed response exactly as received, alongside your invoice, for the statutory retention period.</li>
<li>Mask GSTINs and contact details in general application logs.</li>
<li>Know where your intermediary stores data and what happens if you leave.</li>
</ul>

<h2>Who owns it after launch</h2>
<p>Name one finance owner and one technical owner. The first handles rejected documents and tax questions; the second handles credentials, schema changes and alerts. Watch portal and provider announcements, because validation rules are revised from time to time, and keep a test environment available so changes can be tried before they affect live billing.</p>

<h2>A rollout checklist</h2>
<ol>
<li>Confirm applicability and exemptions with your accountant.</li>
<li>List every place invoices originate, including branches and marketplaces.</li>
<li>Clean customer GSTINs, addresses, PIN codes and HSN codes.</li>
<li>Choose the connection route and complete onboarding.</li>
<li>Map fields and test invoices, exports, SEZ supplies, discounts, credit notes and failures in the sandbox.</li>
<li>Print and scan the QR code on real layouts.</li>
<li>Train finance and dispatch staff on rejected and delayed documents.</li>
<li>Go live with daily reconciliation and alerts from day one.</li>
</ol>
<p>Data cleaning usually takes longer than the API work. Our <a href="/blog/data-migration-checklist">data migration checklist</a> and <a href="/blog/api-integration-best-practices">API integration best practices</a> help with both sides. If you would rather have it built, see our <a href="/services/gst-e-invoicing-integration">e-invoice integration service</a>, or consider <a href="/solutions/build-billing-gst-software">custom billing and GST software</a> when your invoicing process itself needs replacing.</p>
`,
  faqs: [
    {
      question: "What is an IRN in GST e-invoicing?",
      answer:
        "The Invoice Reference Number is a unique identifier returned by the Invoice Registration Portal after it accepts your document data. The portal also returns a signed QR code. Both should be stored, and the QR code printed on the invoice you give your customer.",
    },
    {
      question: "What is the current e-invoicing turnover limit?",
      answer:
        "As of December 2026, it applies to notified taxpayers whose aggregate turnover exceeded 5 crore rupees in any financial year from 2017-18 onwards, subject to exemptions. Confirm with your chartered accountant, because notifications can change the limit.",
    },
    {
      question: "Can we generate an e-invoice after 30 days?",
      answer:
        "Not if your aggregate turnover is 10 crore rupees or more. From 1 April 2025 the IRP rejects documents older than 30 days for that group. Others were not covered by that restriction, but delaying registration still creates risk, so report when you invoice.",
    },
    {
      question: "Can an e-invoice be cancelled or edited?",
      answer:
        "It can be cancelled on the IRP within 24 hours of reporting, unless an active or verified e-way bill blocks it. It cannot simply be edited there. Later corrections are normally handled with a credit note or a return amendment, as your accountant advises.",
    },
    {
      question: "Do we need a GSP to integrate?",
      answer:
        "Not always. You can use manual upload, software with built-in support, an intermediary API, or direct API access if you meet the criteria. Many businesses use an intermediary for simpler onboarding. Compare reliability, fees, data handling and how easily you can switch.",
    },
  ],
  ctaHeading: "Planning an e-invoice integration?",
  ctaBody:
    "Tell us which systems raise your invoices and roughly how many each month. We can outline the connection route, data fixes and test plan.",
} satisfies BlogEntry;
