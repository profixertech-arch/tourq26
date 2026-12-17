import type { BlogEntry } from "../types";

export default {
  slug: "integrate-payment-gateways-safely",
  title: "How to Integrate Payment Gateways Safely",
  seoTitle: "How to Integrate Payment Gateways Safely",
  description:
    "Integrate a payment gateway safely: choose a hosted or tokenised approach, verify webhooks, handle idempotency and failures, and reduce PCI DSS scope from day one.",
  excerpt:
    "Safe payment gateway integration means keeping card data off your servers, trusting only verified webhooks, designing for retries and failures, and reconciling every payment against your own records.",
  date: "2026-12-08",
  focusKeyword: "integrate payment gateway",
  tags: ["Payments", "Security", "PCI DSS", "API Integration", "E-commerce"],
  takeaways: [
    "The safest design keeps raw card data away from your systems entirely by using the provider's hosted fields or checkout, which also keeps your PCI DSS obligations as small as possible.",
    "Never trust the browser to tell you a payment succeeded: confirm outcomes on the server through verified webhooks or direct API checks, and verify amounts and currency.",
    "Design for failure with idempotency keys, safe retries, a clear payment state machine, timeouts and reconciliation, because networks drop and webhooks arrive late, twice or out of order.",
    "Treat the integration as a product: test in the sandbox including failure cases, protect keys, log carefully without sensitive data, monitor payment health and plan refunds, disputes and reporting.",
  ],
  body: `
<p>Taking money online looks easy in a provider's quick-start guide: a few lines of code, a test card and a success message. Production is different. Payments involve real money, regulation, fraud, flaky networks, duplicate events and customers who close the browser at the worst moment. A careless integration might work for months and then double-charge a customer, ship goods for a payment that never completed or expose card data in a log file.</p>
<p>This guide explains how to integrate a payment gateway so that it stays correct and safe. It is written for product owners and engineers. It does not replace the documentation of your chosen provider or advice on legal and compliance obligations, but it covers the design decisions that matter most and the mistakes we see repeatedly.</p>

<h2>Start with the right architecture: keep card data off your servers</h2>
<p>The most valuable security decision is simple: do not handle raw card numbers if you can avoid it. The less sensitive data touches your systems, the smaller your risk and your compliance burden.</p>

<h3>Understand the integration patterns</h3>
<ul>
<li><strong>Redirect or hosted checkout.</strong> The customer is sent to a page hosted by the provider, pays there and returns to your site. It is the least effort and the smallest compliance scope, with limited control of the look and flow.</li>
<li><strong>Embedded hosted fields.</strong> Your page displays card inputs that are actually served by the provider inside secure frames, so card data goes straight from the customer's browser to the provider. You get a more integrated design with much of the same protection.</li>
<li><strong>Mobile SDKs and wallets.</strong> Provider SDKs collect payment details in the app and return a token. Digital wallets add convenience and reduce friction.</li>
<li><strong>Direct API with raw card data.</strong> Your servers receive card numbers and send them on. It gives maximum control and carries the heaviest security and compliance obligations. Few businesses should choose it.</li>
</ul>

<h3>Tokenisation: the idea that makes it work</h3>
<p>In the safer patterns the provider returns a token, a reference that stands for the payment method but cannot be used elsewhere. Your system stores the token and amount, never the card number. Subsequent charges, refunds and subscription renewals use the token. If your database is breached, the attacker obtains tokens that are useless outside your provider account.</p>

<h3>PCI DSS in plain terms</h3>
<p>The Payment Card Industry Data Security Standard is the set of requirements for organisations that store, process or transmit cardholder data. The scope of what you must prove depends on how card data flows through your systems. Using hosted checkout or hosted fields typically places you in the lightest self-assessment category, while handling raw card data brings far heavier requirements. The exact category and obligations depend on your volume, your acquirer and your architecture, so confirm them with your provider or a qualified assessor rather than assuming. The architectural principle holds regardless: reduce the footprint, reduce the work.</p>

<h2>Choosing a gateway: questions that matter</h2>
<p>Features are similar across major providers. Differences lie in coverage, pricing structure, reliability and fit for your business model. Evaluate against your own needs.</p>
<ul>
<li><strong>Coverage:</strong> the countries, currencies and payment methods your customers use, including local methods such as bank transfers and wallets, which can matter more than cards in some markets.</li>
<li><strong>Business model support:</strong> one-off payments, subscriptions, usage billing, marketplace payouts and split payments, invoicing, saved payment methods.</li>
<li><strong>Risk tools:</strong> fraud screening, strong customer authentication support where regulations require it, and dispute management.</li>
<li><strong>Developer experience:</strong> clear documentation, a complete sandbox, reliable webhooks, client libraries for your stack and good error messages.</li>
<li><strong>Reliability and support:</strong> status history, escalation routes and clarity about settlement timing.</li>
<li><strong>Cost structure:</strong> transaction fees, fixed fees, currency conversion, dispute fees and payout charges, evaluated at your expected volume.</li>
<li><strong>Portability:</strong> the ability to export tokens and customer data if you switch provider, which affects lock-in.</li>
</ul>
<p>Keep your payment code behind a thin internal interface so you could add or swap providers with limited rework. Good boundary design is a theme in our guide to <a href="/blog/api-integration-best-practices">API integration best practices</a>.</p>

<h2>The core payment flow, done correctly</h2>
<p>A typical online payment has four steps. Where you place the logic determines whether the system is trustworthy.</p>
<ol>
<li><strong>Your server creates a payment intent or order</strong> with the amount, currency and your own reference. The amount comes from your own database or pricing logic, never from a value the browser submits.</li>
<li><strong>The client collects payment details</strong> through the provider's hosted fields or SDK and confirms the payment, handling any extra authentication step the bank requires.</li>
<li><strong>The provider processes the payment</strong> and notifies your server through a webhook, while the customer's browser may also receive a result.</li>
<li><strong>Your server updates the order</strong> only after verifying the outcome with the provider, then fulfils the order.</li>
</ol>

<h3>Never trust the front end</h3>
<p>The browser can be closed, manipulated or simply lose connection. A redirect to a "thank you" page proves nothing, and a client-side callback can be forged. Treat the server-side confirmation as the only source of truth, either via a verified webhook or by retrieving the payment status directly from the provider's API. Check the amount, currency and order reference against what you expected before marking anything as paid.</p>

<h3>Compute prices on the server</h3>
<p>Discounts, taxes, shipping and totals must be calculated by your back end. A common vulnerability is accepting the price or the discount from client input, which lets a user pay less than they should. Store money as integers in the smallest currency unit, or use a decimal type, never floating point, and keep the currency alongside every amount.</p>

<h2>Webhooks: reliable, verified and idempotent</h2>
<p>Webhooks are how providers tell you what really happened, including events outside the customer's session such as delayed bank confirmations, refunds, disputes and subscription renewals. They are also a classic attack surface and a classic source of bugs.</p>

<h3>Verify the signature</h3>
<p>Anyone who discovers your webhook URL can post fake events. Providers sign each request; verify the signature using the provider's method and your secret, over the raw request body, and reject anything that fails. Check timestamps to resist replay attacks. Never act on an unverified event.</p>

<h3>Expect duplicates and disorder</h3>
<p>Providers retry when they do not receive a success response, so the same event can arrive more than once. Events can also arrive out of order, for example a refund notification before the payment confirmation is processed. Handle this by:</p>
<ul>
<li>Storing the event identifier and ignoring ones already processed.</li>
<li>Making each handler idempotent, so applying the same event twice produces the same result.</li>
<li>Designing state transitions that tolerate order, or fetching the current object state from the provider when in doubt.</li>
</ul>

<h3>Acknowledge quickly, process reliably</h3>
<p>Return a success response promptly, then do the heavy work asynchronously from a queue. A slow handler causes timeouts, retries and duplicate processing. Keep a dead-letter path and alerts for events that repeatedly fail, since a silently dropped event may mean an unfulfilled order or an unrefunded customer.</p>

<h2>Idempotency, retries and the state machine</h2>

<h3>Use idempotency keys on every write</h3>
<p>Most gateways let you send an idempotency key with a request. If the network times out and you retry with the same key, the provider returns the original result instead of charging twice. Generate a key per intended operation, for example per order attempt, and store it. This single practice prevents the most common cause of double charges.</p>

<h3>Model payments as a state machine</h3>
<p>Do not represent payment as a boolean. Track explicit states such as created, requires action, processing, succeeded, failed, cancelled, partially refunded, refunded and disputed, and define which transitions are valid. Reject impossible ones and log them. This makes edge cases visible and simplifies support.</p>

<h3>Handle timeouts and ambiguity</h3>
<p>The scariest outcome is not a clear failure; it is not knowing. If a request times out, you do not know whether the charge happened. The correct response is to query the provider using your reference or idempotency key before retrying or telling the customer anything. Build a periodic job that checks payments stuck in an intermediate state.</p>

<h3>Be careful with retries of declined payments</h3>
<p>Do not retry failed card payments automatically in a loop. Repeated attempts irritate customers, may violate network rules and can raise fraud flags. Provide clear messages, let the customer try another method and, for subscriptions, use the provider's recommended retry schedule and customer notifications.</p>

<h2>Secure the credentials and the surrounding system</h2>
<ul>
<li><strong>Protect API keys.</strong> Keep secret keys in a secrets manager or environment configuration, never in source code, front-end bundles or chat messages. Use restricted keys limited to the operations you need. Separate test and live keys clearly and rotate them on a schedule and after any suspected exposure.</li>
<li><strong>Use HTTPS everywhere</strong> with modern TLS, and set sensible security headers on pages that render payment elements.</li>
<li><strong>Minimise logging of sensitive data.</strong> Never log full card data, secrets or entire request bodies from payment calls. Log references, states and error codes instead.</li>
<li><strong>Restrict access.</strong> Few people should view payment dashboards or issue refunds, with named accounts, multi-factor authentication and an audit trail.</li>
<li><strong>Protect against abuse.</strong> Card testing attacks, where bots try many stolen card numbers on a small payment form, are common. Use rate limiting, bot protection and the provider's fraud tools.</li>
<li><strong>Keep dependencies current,</strong> including the provider's client library and the scripts included on checkout pages, since compromised third-party scripts are a known route to skimming.</li>
</ul>
<p>Broader safeguards are listed in our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>, and if payments are central to your product, our <a href="/services/cybersecurity-consulting">cybersecurity consulting</a> team can review the design.</p>

<h2>Plan the money side, not just the checkout</h2>

<h3>Refunds, cancellations and disputes</h3>
<p>Decide early how refunds are requested, approved and issued, whether partial refunds are possible and how they affect inventory, access or commissions. Handle chargebacks as a process: receive the notification, collect evidence quickly, respond within the deadline and record the outcome. Poor dispute handling is expensive.</p>

<h3>Subscriptions and recurring billing</h3>
<p>Recurring payments add proration, plan changes, trial periods, failed-payment recovery and tax. Let the provider's billing engine manage the schedule where possible, and synchronise your entitlements through webhooks. Test every lifecycle state, not only the first successful charge.</p>

<h3>Taxes, invoices and currency</h3>
<p>Tax rules vary by place and product; use a tax service or specialist advice rather than hard-coded rates. Issue proper invoices and receipts, record exchange rates when currencies differ and keep records in line with your accounting requirements.</p>

<h3>Reconciliation</h3>
<p>Match what your system believes against what the provider and your bank report. Run a daily or weekly job that compares payments, refunds, fees and payouts to your orders and flags differences. Reconciliation catches lost webhooks, duplicate orders and fraud long before an accountant does. Share the data with finance in a reliable format; our <a href="/services/data-engineering">data engineering</a> work often includes building these reporting pipelines.</p>

<h3>Marketplaces and payouts</h3>
<p>If you split payments between sellers and your platform, extra rules apply: onboarding and identity checks for sellers, holding funds, payout schedules and regulation around who is allowed to hold money. Use the provider's marketplace products, which are designed for this, and seek advice. See our <a href="/services/marketplace-development">marketplace development</a> and <a href="/services/ecommerce-development">e-commerce development</a> services for the wider product context.</p>

<h2>Test like the money is real</h2>
<p>A sandbox lets you rehearse the unhappy paths. Do not stop at the success card. Build a test plan that covers:</p>
<ul>
<li>Declined cards, insufficient funds, expired cards and incorrect security codes.</li>
<li>Extra authentication challenges that the customer completes, abandons or fails.</li>
<li>Network timeouts between your server and the provider, and between the provider and your webhook endpoint.</li>
<li>Duplicate and out-of-order webhooks, and webhooks received while your system is down.</li>
<li>Double-click on the pay button and two browser tabs submitting the same order.</li>
<li>Refunds, partial refunds, disputes and subscription failures.</li>
<li>Currency and rounding edge cases, large amounts and zero-value orders.</li>
</ul>
<p>Automate as many of these as practical, and run a small live transaction with a real card before launch, then refund it. Our guide to <a href="/blog/software-testing-strategy">software testing strategy</a> explains how to decide what to automate and what to check manually.</p>

<h2>Monitor after launch</h2>
<p>A payment system that is quietly failing costs revenue. Track success and failure rates by payment method, error codes, webhook delivery and processing lag, payments stuck in intermediate states, refund and dispute rates and checkout conversion. Set alerts for sudden changes, and review them after any release. Keep a runbook that says what to do when the provider has an outage, including a clear message to customers and a way to avoid taking orders you cannot complete.</p>

<h2>A launch checklist</h2>
<ol>
<li>Card data never touches your servers, or you have accepted and met the heavier obligations.</li>
<li>Prices and totals calculated server-side; amounts stored safely.</li>
<li>Webhook signatures verified; handlers idempotent; events stored.</li>
<li>Idempotency keys used on all create and charge calls.</li>
<li>Payment state machine defined; stuck payments reviewed by a scheduled job.</li>
<li>Keys protected, restricted and rotatable; test and live separated.</li>
<li>Logs free of sensitive data; access restricted and audited.</li>
<li>Refund, dispute and subscription processes defined and tested.</li>
<li>Reconciliation automated; finance has the reports it needs.</li>
<li>Monitoring, alerts and an outage runbook in place.</li>
</ol>
<p>Payment code deserves senior attention and independent review. If you are adding payments to a product or you suspect an existing integration has gaps, <a href="/contact">contact Torq Studio</a>. We build and audit payment flows as part of our <a href="/services/custom-software-development">custom software development</a> work and can advise on provider selection, architecture and testing.</p>
`,
  faqs: [
    {
      question: "Do I need to be PCI DSS compliant if I use a hosted checkout?",
      answer:
        "Yes, the standard still applies to anyone accepting card payments, but hosted checkout and hosted fields usually reduce your scope to the lightest self-assessment level because card data never reaches your servers. Confirm your exact category with your provider, acquirer or a qualified assessor.",
    },
    {
      question: "How do I avoid charging a customer twice?",
      answer:
        "Send an idempotency key with every charge or payment creation request so a retry returns the original result, make webhook handlers idempotent by storing processed event identifiers, and query the provider before retrying after a timeout. Also disable the pay button after the first click.",
    },
    {
      question: "Can I trust the success page after payment?",
      answer:
        "No. A redirect or client-side callback can be missed, forged or interrupted. Confirm the outcome on the server through a signature-verified webhook or a direct API lookup, and check the amount, currency and order reference before fulfilling anything.",
    },
    {
      question: "How do I handle webhooks that arrive twice or out of order?",
      answer:
        "Store each event identifier and ignore repeats, design handlers so applying an event twice has the same result, and use a state machine that tolerates ordering. When in doubt, fetch the current object from the provider instead of relying on the event payload alone.",
    },
    {
      question: "Should I build my own payment integration or use a platform plugin?",
      answer:
        "For standard storefronts, a well-maintained platform plugin is often the sensible choice. Build a custom integration when you need unusual flows such as marketplace payouts, usage billing or deep workflow integration. In both cases keep card data off your servers and verify outcomes server-side.",
    },
  ],
  ctaHeading: "Take payments you can trust",
  ctaBody:
    "We design, build and review payment integrations: provider selection, hosted or tokenised architecture, webhook handling, reconciliation and testing. Tell us what you need to charge for.",
} satisfies BlogEntry;
