import type { CaseStudyEntry } from "../types";

export default {
  slug: "multi-vendor-ecommerce-replatform",
  title: "Replatforming a Multi-Vendor E-Commerce Marketplace",
  seoTitle: "Multi-Vendor E-Commerce Replatform Case Study",
  client: "Confidential · E-commerce",
  industry: "E-commerce · Multi-vendor marketplace",
  industries: ["E-commerce & D2C", "Retail"],
  challenge:
    "A marketplace built on a heavily customised legacy platform struggled with slow pages, fragile vendor onboarding and payouts calculated by hand. Every change risked breaking something else.",
  outcome:
    "The marketplace now runs on a modern, modular platform with fast catalogue and checkout, self-service vendor tools and automated commissions and payouts. The team ships changes with confidence instead of dread.",
  metric: "Modern platform, same marketplace",
  metricLabel: "migrated without a long outage",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Marketplace admin view showing vendors, product listings, orders split by seller and a payout schedule",
  description:
    "How Torq Studio replatformed a multi-vendor marketplace with vendor tools, split payments and a careful migration, in an illustrative composite case study.",
  date: "2026-12-08",
  services: ["E-commerce development", "Custom software development", "API development", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client ran an online marketplace on which independent vendors sold products to consumers. Shoppers browsed a single catalogue, added items from several sellers to one basket and paid once. Behind the scenes, each seller fulfilled its own items, and the marketplace took a commission and paid out the remainder.</p>
<p>The business had been running for several years on a platform that began as a conventional online shop and had been bent, patch by patch, into a marketplace. It still worked. But the people who understood the patches were stretched thin, and the business had plans that the platform could not support.</p>

<h2>The challenge</h2>
<p>Replatforming is rarely about technology for its own sake. The team could point to specific, recurring costs.</p>
<ul>
  <li><strong>Performance.</strong> Category and search pages were slow, particularly with the full catalogue loaded, and the checkout had grown heavy with extensions that each added a bit more delay.</li>
  <li><strong>Fragile customisation.</strong> A change to shipping logic could break the commission calculation, because both lived in the same tangle of overridden code. Upgrades to the underlying platform were avoided for that reason, which left known security patches uninstalled.</li>
  <li><strong>Manual vendor onboarding.</strong> New sellers were set up by staff entering details and importing product files by hand, which limited growth and caused catalogue quality problems.</li>
  <li><strong>Payouts on spreadsheets.</strong> Commissions, refunds, returns and fees were reconciled by hand before each payout run, and sellers frequently queried the totals.</li>
  <li><strong>Search engine visibility at risk.</strong> The marketplace depended on organic traffic, and any migration that broke URLs, redirects or structured data could damage it.</li>
</ul>
<p>The brief was to move to a platform that could grow, without losing customers, sellers or search traffic on the way.</p>

<h2>Our approach</h2>
<p>We started by cataloguing everything the existing platform did, including the things nobody remembered it doing. We exported the configuration, read the customisations and interviewed customer service, finance and vendor support about the exceptions they handled. That inventory became the scope, the test plan and the migration checklist.</p>

<h3>Marketplace logic as its own module</h3>
<p>The central design decision was to treat marketplace behaviour, namely vendors, split orders, commissions and payouts, as a distinct service with a clear interface, rather than as modifications to a storefront. Orders were split into one sub-order per vendor, each with its own fulfilment status, shipping and returns, while the shopper saw a single order. Commission rules, such as a rate per category or vendor and exceptions for promotions, were configuration with effective dates, and each calculation was recorded so a payout could always be explained.</p>

<h3>Split payments done properly</h3>
<p>Taking a payment for several sellers and paying them later raises regulatory and operational questions. We used a payment provider that offers marketplace payment flows, so that funds were routed and held by a regulated provider and the client did not become the holder of other people's money. The provider handled identity verification of vendors on its own onboarding flow. We structured the ledger so that every refund, chargeback and fee was a recorded entry linked to its order, and payouts were generated from the ledger. We advised the client to confirm its obligations with its own legal and financial advisers rather than assume.</p>

<h3>Choose the storefront for the catalogue and the team</h3>
<p>We evaluated a headless approach, with a custom storefront on a commerce backend, against a more conventional hosted platform. The marketplace's custom vendor logic and performance goals favoured headless, but the client's small team had to be able to maintain it. We selected a modular commerce backend with a server-rendered storefront and kept the rule that anything which could be configuration should be configuration. Our <a href="/solutions/build-ecommerce-platform">e-commerce platform</a> work outlines the options we weigh.</p>

<h3>Protect search traffic</h3>
<p>We treated search visibility as a first-class migration requirement. We mapped every old URL to its new equivalent, planned permanent redirects, preserved titles, headings and structured data, kept the sitemap current and tested a selection of pages before and after the switch. Rankings can move after any migration, so we agreed a monitoring period and a plan to fix regressions quickly.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Storefront</strong> with fast category, search and product pages, a streamlined checkout and multi-vendor basket handling.</li>
  <li><strong>Vendor portal</strong> for onboarding, product management with bulk import, inventory, orders, shipping labels and payout statements.</li>
  <li><strong>Order splitting</strong> into vendor sub-orders with independent fulfilment, returns and refund flows.</li>
  <li><strong>Commission and payout engine</strong> with configurable rules, a recorded ledger and scheduled payouts with approval.</li>
  <li><strong>Moderation tools</strong> for reviewing new vendors and listings, with quality checks on images, descriptions and attributes.</li>
  <li><strong>Admin console</strong> for customer service, disputes, promotions and reporting by vendor and category.</li>
  <li><strong>Data migration pipeline</strong> for customers, products, orders and vendors, with validation reports at each run.</li>
</ul>
<p>The build combined <a href="/services/ecommerce-development">e-commerce development</a> with a service-style approach to the marketplace layer, and the vendor and platform interfaces were built as versioned APIs per our <a href="/services/api-development">API development</a> practice. For a related earlier build, see our <a href="/case-studies/b2b-marketplace-mvp-launch">B2B marketplace MVP launch</a> story.</p>

<h2>How we delivered</h2>
<p>A live marketplace cannot go dark for a rebuild, so the migration was designed to be repeatable and reversible.</p>
<ul>
  <li><strong>Phase one: foundations and data.</strong> We built the backend and migration scripts, then ran the migration repeatedly against copies of production data, fixing the data problems it exposed. By the time we migrated for real it was a routine.</li>
  <li><strong>Phase two: vendor tools first.</strong> A pilot group of sellers used the new portal while the old storefront continued to take orders, which gave us real feedback on onboarding and imports.</li>
  <li><strong>Phase three: storefront switch.</strong> We launched the new storefront at a low-traffic time, with the old platform held in read-only reserve for a rollback window, and watched checkout and search closely.</li>
  <li><strong>Phase four: payouts and retirement.</strong> The payout engine ran in parallel with the old spreadsheet process for a full cycle, then replaced it. The old platform was decommissioned after the monitoring period.</li>
</ul>
<p>Load testing before launch, feature flags for risky changes and staged traffic shifts kept the risk visible. Hosting, caching and release automation followed our <a href="/services/devops">DevOps</a> practice.</p>

<h2>The outcome</h2>
<p>The marketplace moved to a platform the team can change safely. Pages load quickly, checkout is simpler, and the marketplace logic is isolated so a change to shipping no longer endangers commissions. New vendors onboard themselves and upload their catalogues in bulk, with moderation catching quality problems before they reach shoppers.</p>
<p>Finance now generates payouts from a recorded ledger and can explain any figure to a seller, which turned a recurring source of disputes into a routine task. We are not quoting figures. The team's own measure was that releases stopped being scary, and that the vendor support queue shifted from payout questions to ordinary merchandising help.</p>

<h2>What we would tell a similar marketplace</h2>
<ul>
  <li><strong>Inventory the hidden behaviour first.</strong> The old platform does things nobody wrote down, and the migration must replicate or retire them deliberately.</li>
  <li><strong>Isolate the marketplace logic.</strong> Vendors, splits and payouts deserve their own module, not a layer of overrides.</li>
  <li><strong>Use a payments provider built for marketplaces.</strong> Holding other people's funds has legal consequences.</li>
  <li><strong>Rehearse the migration.</strong> Repeated dry runs turn a risky event into a rehearsed one.</li>
  <li><strong>Treat search traffic as a requirement.</strong> Redirects and structured data are part of the plan, not an afterthought.</li>
</ul>
<p>Our <a href="/industries/ecommerce-d2c">e-commerce and D2C industry page</a> covers more of the context. If your platform is holding the business back, <a href="/contact">get in touch</a> and we will help you plan a migration that does not put revenue at risk.</p>
`,
} satisfies CaseStudyEntry;
