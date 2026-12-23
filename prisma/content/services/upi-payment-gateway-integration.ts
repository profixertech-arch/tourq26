import type { EntityPageEntry } from "../types";

export default {
  slug: "upi-payment-gateway-integration",
  name: "UPI and Payment Gateway Integration",
  title: "UPI and Payment Gateway Integration Services for Indian Businesses",
  h1: "UPI and payment gateway integration that reconciles to the last rupee",
  metaTitle: "UPI Payment Gateway Integration Services | Torq Studio",
  metaDescription:
    "UPI and payment gateway integration for websites and apps in India: intent and QR flows, webhooks, refunds, reconciliation, RBI rules and a go-live checklist.",
  focusKeyword: "UPI payment gateway integration",
  secondaryKeywords: [
    "payment gateway integration services",
    "UPI intent integration",
    "UPI AutoPay integration",
    "payment webhook and reconciliation",
    "payment gateway for website India",
    "payment gateway for mobile app",
  ],
  targetAudience:
    "Founders, product owners and finance leads in India adding online payments to a website, app or internal system, or fixing an integration that loses or duplicates orders",
  eyebrow: "SERVICE · PAYMENT INTEGRATION",
  subheading:
    "We connect your website, app or back office to a payment gateway so that every payment ends in exactly one correct order state. UPI, cards, net banking, refunds, subscriptions and settlement reconciliation are designed together.",
  takeaways: [
    "A payment integration is finished when the server, not the customer's browser, confirms the result and your books match the settlement report.",
    "For UPI on websites and apps, plan around intent and QR flows. Razorpay's documentation says the manual UPI ID collect flow was deprecated from 28 February 2026, with listed exemptions.",
    "Webhooks arrive late, twice or out of order. Idempotent handling and a scheduled status check are what prevent duplicate or missing orders.",
    "Never store card details on your own servers. Use the gateway's hosted or tokenised checkout.",
  ],
  sections: [
    {
      heading: "What UPI and payment gateway integration involves",
      bodyHtml: `
<p>UPI payment gateway integration means connecting your product to a payment aggregator so customers can pay by UPI, card, net banking or wallet, and so your system learns the true outcome. Adding the checkout button is the small part. The larger part is what happens when a customer closes the app midway, a bank responds slowly, money is debited but the order page never loads, or finance cannot match a settlement to the orders inside it.</p>
<p>A gateway, or payment aggregator, collects money from your customers and settles it to your bank account. You sign an agreement with it, pass its merchant checks, and receive API keys. Your developers then create orders, open the checkout, verify results, handle notifications and process refunds.</p>

<h3>Who this service suits</h3>
<ul>
  <li>Online stores and D2C brands adding UPI to a custom site or app.</li>
  <li>SaaS and membership businesses that need recurring billing through mandates.</li>
  <li>Schools, clinics, distributors and service firms collecting fees or invoice payments by link or QR code.</li>
  <li>Teams with a live integration where orders sometimes stay "pending" after money has left the customer's account.</li>
</ul>
<p>If you are building a store from the ground up, payments are one part of our <a href="/services/ecommerce-development">ecommerce development</a> work. If you already have a product, we can add or repair payments without rebuilding it.</p>
`,
    },
    {
      heading: "Choosing UPI flows and payment methods",
      bodyHtml: `
<p>UPI is not one screen. The flow you choose affects how many customers complete payment and what your code must handle.</p>
<table>
  <thead><tr><th>Flow</th><th>How the customer pays</th><th>Best fit</th></tr></thead>
  <tbody>
    <tr><td>Intent</td><td>Your app or mobile page opens the installed UPI app</td><td>Mobile checkout</td></tr>
    <tr><td>QR code</td><td>Customer scans with any UPI app</td><td>Desktop checkout, counters, invoices</td></tr>
    <tr><td>Mandate (AutoPay)</td><td>Customer approves a recurring debit once, within set limits</td><td>Subscriptions and instalments</td></tr>
    <tr><td>Collect request</td><td>Customer types a UPI ID and approves a request</td><td>Only where an exemption applies</td></tr>
  </tbody>
</table>

<h3>The collect flow change</h3>
<p>Many older integrations ask the customer to type a UPI ID. <a href="https://razorpay.com/docs/payments/payment-methods/upi/">Razorpay's UPI documentation</a> states that NPCI deprecated this collect flow from 28 February 2026, and lists exemptions such as iOS transactions, certain securities market merchant categories, mandate management operations and cross-border payment aggregator businesses. As of December 2026, check your own gateway's current documentation before relying on any collect screen, and move mobile checkouts to intent and desktop checkouts to QR where no exemption applies.</p>

<h3>Cards, net banking and everything else</h3>
<p>UPI covers much of Indian consumer payment behaviour, yet business buyers, high-value orders and EMI purchases often need cards or net banking. We enable methods according to your customers and order values, and check each gateway's method-wise charges, settlement cycle and activation requirements on its own pricing page before you commit.</p>
`,
    },
    {
      heading: "The architecture that keeps orders and money in step",
      bodyHtml: `
<p>Most payment bugs come from trusting the browser. A customer's phone can lose signal, switch apps or show a success screen that never reaches your server. The server must be the authority.</p>

<h3>A reliable payment sequence</h3>
<ol>
  <li>Your server creates an order with a fixed amount and your own unique reference. The client never decides the price.</li>
  <li>The gateway checkout opens with that order identifier.</li>
  <li>On return, your server verifies the signature or queries the gateway before showing success.</li>
  <li>A signed webhook notifies your server independently of the customer's device.</li>
  <li>A scheduled job queries the status of any order still pending after a short interval.</li>
  <li>Fulfilment starts only once, triggered by a state change rather than by a page visit.</li>
</ol>

<h3>Rules for webhooks</h3>
<ul>
  <li>Verify the signature before reading the contents.</li>
  <li>Store every event with its identifier and ignore repeats.</li>
  <li>Accept events in any order, and never move a paid order back to pending because an older message arrived late.</li>
  <li>Respond quickly and do slow work, such as invoices and emails, in a background queue.</li>
</ul>

<h3>Order states worth modelling</h3>
<p>We usually separate created, pending, paid, failed, expired, partly refunded and refunded. A single "success" flag cannot describe a late success after a customer has already retried and paid twice. That case needs a defined rule: detect the second capture and refund it automatically or route it to a person. These patterns are explained further in our guide to <a href="/blog/integrate-payment-gateways-safely">integrating payment gateways safely</a>.</p>
`,
    },
    {
      heading: "Refunds, subscriptions and reconciliation",
      bodyHtml: `
<p>The first successful payment is where many projects stop. The finance work starts there.</p>

<h3>Refunds</h3>
<p>Refunds need permissions, limits and an audit trail. Support staff may raise a refund while a manager approves larger amounts. Each refund is its own object with its own status, because it can be accepted by the gateway and reach the customer later. Your order history should show both.</p>

<h3>Recurring payments</h3>
<p>Subscriptions use mandates on UPI or cards. Mandate creation, pre-debit notification, execution, pause, cancellation and failure each need handling. Limits and authentication rules for recurring debits are set by the RBI and NPCI and have been revised over time, so we design against the gateway's current documentation and keep thresholds configurable. If billing logic is complex, a dedicated <a href="/solutions/build-subscription-billing-platform">subscription billing platform</a> keeps plans, proration and retries out of your main application.</p>

<h3>Reconciliation</h3>
<p>A gateway typically settles many payments in one bank credit, after deducting its fees and taxes, and may net off refunds. Matching the bank statement to orders by hand does not scale. We build an import of settlement reports that ties each line to an order and flags:</p>
<ul>
  <li>payments captured by the gateway with no order in your system,</li>
  <li>orders marked paid with no settlement entry after the expected cycle,</li>
  <li>amount differences, duplicate captures and refunds not yet netted,</li>
  <li>fees and tax lines that finance needs to post separately.</li>
</ul>
<p>The output can feed your accounting software. For businesses on Tally, see <a href="/services/tally-integration">Tally integration</a>.</p>
`,
    },
    {
      heading: "Security and regulatory points to settle early",
      bodyHtml: `
<p>Payment rules in India come from the Reserve Bank of India and NPCI, and your gateway passes many of them on through its agreement. The points below are as of December 2026. They are engineering notes, not legal advice, so confirm your obligations with a qualified professional.</p>

<h3>What the RBI Master Direction says</h3>
<p>The <a href="https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896">RBI Master Direction on Regulation of Payment Aggregators</a>, dated 15 September 2025, requires aggregators to carry out due diligence on their merchants, so expect to provide business and identity documents. It leaves the timing of credit to merchants to the agreement between aggregator and merchant, which makes your settlement clause worth reading. It also says card credentials must not be stored in the database or server accessed by the merchant.</p>

<h3>Engineering controls we apply</h3>
<ul>
  <li>Hosted or tokenised checkout, so raw card numbers never touch your systems.</li>
  <li>API secrets kept in a secret manager, separate test and live keys, and rotation when staff leave.</li>
  <li>Server-side amount and currency checks against the order.</li>
  <li>Rate limits on order creation and status endpoints to slow abuse.</li>
  <li>Logs that record events and references without card data or full personal details.</li>
  <li>Restricted, logged access to refund and settlement screens.</li>
</ul>
<p>Check the gateway's prohibited and restricted business list as well. Some categories need extra approval or are refused, and it is far better to learn that before development than at activation.</p>
`,
    },
    {
      heading: "Website, mobile app and offline collection",
      bodyHtml: `
<p>The same order and webhook logic should serve every channel. What differs is the front end.</p>

<h3>Websites and web apps</h3>
<p>We use the gateway's standard or custom checkout depending on how much control you need. A standard checkout is quicker and safer to maintain. A custom one gives design control but leaves you more to test and update.</p>

<h3>Android and iOS apps</h3>
<p>Mobile checkout needs attention to app switching. The customer leaves for a UPI app and may return slowly or not at all, so the app should show a clear waiting state and ask your server for the result. Digital goods sold inside mobile apps may also fall under app store billing rules, which differ from physical goods and services. We check this during design because it can decide the whole approach.</p>

<h3>Links, QR codes and counters</h3>
<p>Payment links suit invoices and reminders. Dynamic QR codes carrying the amount and reference suit counters and printed bills and reconcile far better than a static code. A billing or point of sale system can generate them per transaction. See <a href="/solutions/build-billing-gst-software">billing and GST software</a> if invoices and collections need to live together.</p>

<h3>What we will not promise</h3>
<p>No integration can guarantee that every bank and app succeeds every time. Good design shortens the doubt, records what happened and gives your support team a clear answer to "my money was debited".</p>
`,
    },
    {
      heading: "Timeline, cost drivers and choosing a gateway",
      bodyHtml: `
<p>We scope after seeing your product. A standard checkout on a clean codebase is a short piece of work, while marketplaces, mandates and accounting sync take considerably longer. Gateway activation depends on its review of your documents and website, so start that early.</p>

<h3>What drives effort</h3>
<ul>
  <li>Number of channels: web, Android, iOS, counter.</li>
  <li>One-time payments only, or mandates and instalments as well.</li>
  <li>Split settlement to sellers or partners, common in marketplaces.</li>
  <li>Refund approval rules and finance reporting.</li>
  <li>The state of existing code, especially where order status is set from the browser.</li>
  <li>A second gateway for fallback, which adds routing and two reconciliation formats.</li>
</ul>

<h3>Comparing gateways fairly</h3>
<p>Ask each provider the same questions: charges by method, settlement cycle, refund behaviour, mandate support, split payments, quality of documentation and test environment, support response route, and how you export settlement data. Prices and features change, so read the vendor's current pricing page and agreement rather than a comparison article. We integrate with the provider you choose and claim no partnership with any of them.</p>
<p>If payments are one link in a wider chain of systems, our <a href="/services/api-development">API development</a> work covers the surrounding services.</p>
`,
    },
    {
      heading: "Testing, go-live and support",
      bodyHtml: `
<p>Payment code needs testing for failure more than success. Gateways provide test keys and simulators, but some behaviour only appears with real money in small amounts.</p>

<h3>Go-live checklist</h3>
<ol>
  <li>Success, failure, cancellation and timeout each end in the correct order state.</li>
  <li>Closing the browser or app after paying still results in a paid order.</li>
  <li>A repeated webhook changes nothing.</li>
  <li>A webhook with a bad signature is rejected and logged.</li>
  <li>Full and partial refunds update the order and reports.</li>
  <li>Live keys, live webhook address and alerting are configured separately from test.</li>
  <li>A small real transaction is made, settled and reconciled.</li>
  <li>Support staff know where to look up a payment by reference.</li>
</ol>

<h3>After launch</h3>
<p>Gateway SDKs, payment rules and app behaviour change. We recommend alerts for a sudden fall in success rate, a growing pending queue and webhook failures, plus a periodic review of SDK versions and deprecation notices. You keep the gateway account and keys in your own name, so you are never tied to us to get paid.</p>
`,
    },
  ],
  featuresHeading: "What our payment integration work includes",
  features: [
    { title: "Checkout integration", description: "UPI intent and QR, cards, net banking and wallets through your chosen gateway on web and mobile." },
    { title: "Server-side verification", description: "Signature checks, status queries and signed webhooks so the result never depends on a customer's screen." },
    { title: "Refund workflows", description: "Full and partial refunds with roles, approval limits, status tracking and an audit trail." },
    { title: "Recurring payments", description: "Mandate creation, debits, failures, retries, pause and cancellation for subscriptions and instalments." },
    { title: "Settlement reconciliation", description: "Import of settlement reports matched to orders, with exceptions listed for finance to review." },
    { title: "Repair of existing setups", description: "Diagnosis of stuck, duplicate or missing orders, then a fix with tests that cover the failure." },
  ],
  process: [
    { title: "Map payment journeys", description: "We list who pays, for what, through which channel, and what must happen on success, failure and refund." },
    { title: "Start gateway onboarding", description: "You apply in your own business name while we confirm methods, restrictions and settlement terms." },
    { title: "Build and test failure paths", description: "Orders, checkout, webhooks and status jobs are built and tested against interrupted and repeated events." },
    { title: "Go live with a real payment", description: "We switch to live keys, make a small transaction, confirm settlement and set alerts." },
    { title: "Reconcile and maintain", description: "We review early exceptions with finance and keep SDKs and flows current." },
  ],
  faqs: [
    { question: "Which payment gateway should an Indian business use?", answer: "It depends on your payment methods, order values, settlement needs and whether you require mandates or split settlement. Compare current charges, settlement terms, documentation and support on each vendor's own pages. We can set up the comparison and integrate your choice, but the merchant agreement is between you and the provider." },
    { question: "Why does a customer get debited while the order shows pending?", answer: "Usually the bank confirmation arrives late, or the system relies on the browser returning after payment. Server-side webhooks, a scheduled status query and a rule for late successes resolve most cases. If the payment finally fails, the reversal follows bank and gateway timelines, which your support team should be able to explain." },
    { question: "Can I still ask customers to enter a UPI ID?", answer: "Razorpay's documentation says the collect flow was deprecated from 28 February 2026, with exemptions that include iOS transactions, some securities market categories and certain mandate operations. Confirm with your gateway as of today, and use intent or QR flows wherever no exemption covers you." },
    { question: "Do we need PCI DSS certification?", answer: "Obligations depend on how card data is handled. Using a gateway's hosted or tokenised checkout keeps card numbers off your servers and greatly reduces your scope, but it does not automatically remove every duty. Ask your gateway and a qualified assessor what applies to your setup." },
    { question: "Can you integrate payments into an existing app?", answer: "Yes. We review the current order logic first, then add server-side order creation, verification, webhooks and reconciliation around it. If status is currently set by the client, we move that decision to the server before adding new methods, because otherwise every new method inherits the same weakness." },
    { question: "Who owns the gateway account and the code?", answer: "The merchant account and keys should be in your business name, with access given to developers only as needed. Code ownership is defined in the project agreement, and we recommend you hold the repository so another team can maintain the integration if you ever choose." },
  ],
  ctaHeading: "Fix or add payments with confidence: share your checkout flow with us",
} satisfies EntityPageEntry;
