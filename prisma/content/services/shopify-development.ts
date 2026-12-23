import type { EntityPageEntry } from "../types";

export default {
  slug: "shopify-development",
  name: "Shopify Development",
  title: "Shopify Development Services for Indian Brands",
  h1: "Shopify development for Indian brands that want a fast store they can run themselves",
  metaTitle: "Shopify Development Services in India | Torq Studio",
  metaDescription:
    "Shopify development services in India: theme builds, custom apps, UPI and COD setup, migration, speed and SEO, with cost drivers and honest trade-offs.",
  focusKeyword: "Shopify development services",
  secondaryKeywords: [
    "Shopify store development India",
    "Shopify theme customisation",
    "custom Shopify app development",
    "Shopify migration",
    "Shopify UPI payment setup",
    "headless Shopify",
  ],
  targetAudience:
    "D2C founders, retail brands and ecommerce managers in India launching, redesigning or migrating a Shopify store",
  eyebrow: "SERVICE · SHOPIFY DEVELOPMENT",
  subheading:
    "We design, build and extend Shopify stores around how Indian customers buy: mobile first, UPI and cash on delivery ready, fast on ordinary connections and simple for your team to manage.",
  takeaways: [
    "Shopify suits brands that want to sell quickly and not run servers. Heavily unusual pricing or order logic may justify a custom build instead.",
    "Shopify Payments does not list India as a supported country, so Indian stores use third-party gateways and Shopify charges a transaction fee on top.",
    "Every installed app adds monthly cost and often page weight. Add them deliberately and remove what you do not use.",
    "Migration protects search traffic only if URLs, redirects, content and tracking are planned before the switch.",
  ],
  sections: [
    {
      heading: "What our Shopify development services cover",
      bodyHtml: `
<p>Shopify is a hosted commerce platform: it runs the servers, checkout and admin, while your developer shapes the storefront and connects the rest of your business. Our Shopify development services cover new stores, redesigns, custom apps, integrations and moves from other platforms.</p>

<h3>Typical requests</h3>
<ul>
  <li>A new D2C brand needs a store that looks like itself and launches without months of work.</li>
  <li>An existing store is slow on mobile after years of added apps and theme edits.</li>
  <li>A retailer needs stock and orders shared with a warehouse or accounting system.</li>
  <li>A business on WooCommerce or a custom cart wants to move without losing rankings.</li>
  <li>A brand needs bundles, wholesale pricing, subscriptions or delivery rules that the default setup does not offer.</li>
</ul>

<h3>What stays with you</h3>
<p>The Shopify account, domain, gateway accounts and analytics should all be owned by your business. We work through collaborator or staff access that you can revoke. We are an independent developer and do not claim Shopify partner status.</p>
`,
    },
    {
      heading: "Is Shopify the right platform for you",
      bodyHtml: `
<p>Choosing well matters more than building cleverly. Our longer comparison of <a href="/blog/shopify-vs-woocommerce-vs-custom-store">Shopify, WooCommerce and a custom store</a> covers this in depth; here is the short version.</p>
<table>
  <thead><tr><th>Option</th><th>Strength</th><th>Trade-off</th></tr></thead>
  <tbody>
    <tr><td>Shopify</td><td>Hosted, quick to launch, large app ecosystem</td><td>Subscription and app fees; platform rules limit deep changes</td></tr>
    <tr><td>WooCommerce</td><td>Full control on WordPress, open source</td><td>You handle hosting, updates and security</td></tr>
    <tr><td>Custom build</td><td>Any workflow, full ownership</td><td>Higher cost and ongoing engineering</td></tr>
  </tbody>
</table>

<h3>Questions to answer first</h3>
<ul>
  <li>How many products and variants do you sell, and how often do they change?</li>
  <li>Is pricing simple retail, or does it differ by dealer, region or contract?</li>
  <li>Do you sell to multiple vendors? A marketplace is a different product, covered under <a href="/services/marketplace-development">marketplace development</a>.</li>
  <li>Who will update content and offers each week?</li>
</ul>
<p>Check current plan features and prices on Shopify's own pricing page, since some capabilities depend on the plan and these change.</p>
`,
    },
    {
      heading: "Theme design, custom sections and storefront speed",
      bodyHtml: `
<p>Most brands should start from a well maintained theme and customise it. It is faster, cheaper and easier to upgrade than building every template from nothing. A fully custom theme makes sense when brand presentation is central and you have the budget to maintain it.</p>

<h3>What good theme work looks like</h3>
<ul>
  <li>Reusable sections your team can rearrange without a developer.</li>
  <li>Product pages that answer size, material, delivery and return questions early.</li>
  <li>Variant selection that is obvious on a small screen.</li>
  <li>Images served at sensible sizes, with scripts kept to a minimum.</li>
  <li>Accessible contrast, labels and tap targets.</li>
</ul>

<h3>Headless Shopify</h3>
<p>Headless means a separate front end, often built with a framework such as Next.js, talking to Shopify through its APIs. It gives design freedom and can be very fast, but you take on hosting and engineering, and some apps that inject code into themes will not work. We suggest it only when the theme approach has a concrete limit you can name. Our <a href="/services/web-development">web development</a> team handles the front end in that case.</p>
`,
    },
    {
      heading: "Payments, cash on delivery, shipping and tax in India",
      bodyHtml: `
<p>India has practical differences that imported store templates ignore.</p>

<h3>Payment gateways</h3>
<p>Shopify's <a href="https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries">supported countries list for Shopify Payments</a> does not include India as of December 2026, so stores here connect third-party providers. Shopify states that it <a href="https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/third-party-transaction-fees">charges third-party transaction fees</a> when Shopify Payments is not active. Budget for that fee plus the gateway's own charges, and confirm both on the vendors' pages. We set up UPI and other methods, test refunds and check that paid orders are recorded even if the shopper never returns to the site. More on this in <a href="/services/upi-payment-gateway-integration">payment gateway integration</a>.</p>

<h3>Cash on delivery</h3>
<p>Cash on delivery remains important to many buyers and raises return to origin risk. Options include address checks, order confirmation messages, limits by value or pin code and a small incentive for prepaid orders. Confirmation messages can run over WhatsApp with consent.</p>

<h3>Shipping and GST</h3>
<p>Courier or aggregator integration covers serviceability, rates, labels and tracking. GST needs correct rates and HSN codes on products and invoices that carry the required details. Shopify's default documents may not be enough for your case, so agree the invoicing approach with your accountant early.</p>
`,
    },
    {
      heading: "Custom apps, automation and integrations",
      bodyHtml: `
<p>Shopify covers common needs. The gaps usually appear where the store meets the rest of the business.</p>

<h3>App or custom code</h3>
<p>We first look for a reputable existing app. It is the right answer when the need is standard. A custom app is better when you would otherwise stack several apps, pay for features you do not use, or need logic none of them provide. Custom apps need maintenance as Shopify's API versions move on, which belongs in the budget.</p>

<h3>Checkout changes</h3>
<p>Shopify restricts how checkout can be altered, and supports changes through its extension and function mechanisms, with availability varying by plan. We confirm what your plan allows before promising a checkout feature.</p>

<h3>Integrations we commonly design</h3>
<ul>
  <li>Accounting and inventory, including <a href="/services/tally-integration">Tally integration</a> for posting sales and returns.</li>
  <li>Warehouse or point of sale stock synchronisation.</li>
  <li>CRM and marketing tools with consent carried across.</li>
  <li>Order updates and support over WhatsApp.</li>
  <li>Reporting that combines orders, ad spend, returns and margin.</li>
</ul>
<p>Every integration should have a defined source of truth for stock and price, and a visible list of failed syncs.</p>
`,
    },
    {
      heading: "Migrating to Shopify without losing traffic",
      bodyHtml: `
<p>A migration is a data project and a search project at once. Treat both seriously.</p>

<h3>Migration checklist</h3>
<ol>
  <li>Export products, variants, customers, order history and reviews, and decide what is worth moving.</li>
  <li>List every indexed URL and its traffic, then map each to a new address.</li>
  <li>Set permanent redirects; Shopify's URL structure differs from many platforms.</li>
  <li>Carry across titles, descriptions, headings, image alt text and useful content.</li>
  <li>Handle customer passwords openly: they generally cannot be moved, so plan the reactivation message.</li>
  <li>Reinstall analytics and conversion tracking, and test them with real orders.</li>
  <li>Watch search console errors and sales for several weeks after launch.</li>
</ol>
<p>Some ranking movement after a platform change is normal. Careful redirects and unchanged content reduce the risk; nobody can promise it away. The general method is set out in our <a href="/blog/data-migration-checklist">data migration checklist</a>.</p>
`,
    },
    {
      heading: "What moves the cost of a Shopify store",
      bodyHtml: `
<p>Torq Studio gives a quote after understanding your scope. In relative terms, effort compares like this.</p>
<table>
  <thead><tr><th>Store type</th><th>Relative effort</th><th>Typical work</th></tr></thead>
  <tbody>
    <tr><td>Starter store on a theme</td><td>Lowest</td><td>Theme setup, catalogue, payments and shipping</td></tr>
    <tr><td>Growing D2C store</td><td>Moderate</td><td>Original sections, integrations, migration and redirects</td></tr>
    <tr><td>Fully custom or headless commerce</td><td>Highest</td><td>Separate front end, custom apps and more testing</td></tr>
  </tbody>
</table>
<p>For the wider picture, read <a href="/blog/website-development-cost-in-india">website development cost in India</a>.</p>

<h3>Cost drivers</h3>
<ul>
  <li>Theme customisation versus original design.</li>
  <li>Catalogue size and quality of product data and photographs.</li>
  <li>Number of integrations and custom apps.</li>
  <li>Migration volume and redirect work.</li>
  <li>Languages, currencies and international shipping.</li>
</ul>
<p>Also count running costs: Shopify subscription, app fees, transaction and gateway charges, messaging and support.</p>
`,
    },
    {
      heading: "Launch, SEO and support after go-live",
      bodyHtml: `
<p>A store launch is the start of merchandising, not the end of a project.</p>

<h3>Before launch</h3>
<ul>
  <li>Place real test orders for each payment method, including a refund and a cash on delivery order.</li>
  <li>Check shipping rates for several pin codes.</li>
  <li>Publish privacy, returns, shipping and contact pages that match how you actually operate.</li>
  <li>Confirm order, dispatch and refund notifications read correctly.</li>
  <li>Verify structured data, sitemap, titles and canonical tags.</li>
</ul>

<h3>Search basics that matter</h3>
<p>Write unique product and collection descriptions, keep a clear collection hierarchy, avoid thin filtered pages and publish helpful guides that answer buyer questions. Manufacturer copy repeated across many sites rarely stands out.</p>

<h3>Ongoing support</h3>
<p>We can handle theme updates, app reviews, speed checks, campaign landing pages and integration fixes through <a href="/services/maintenance-and-support">maintenance and support</a>. We document what we change so your team, or another developer, can carry on.</p>
<h3>What your team should learn before handover</h3>
<p>Plan a short working session for the people who will run the store. They should be able to add a product with variants, schedule an offer, edit a home page section, process a return and a partial refund, and read the basic sales reports. Agree who may install apps or edit theme code, keep staff accounts individual rather than shared, and duplicate the live theme before any significant change so there is always a version to return to. A one page note of installed apps, what each does and what it costs makes the next review far quicker.</p>
`,
    },
  ],
  featuresHeading: "What a Shopify engagement includes",
  features: [
    { title: "Store setup and theme build", description: "Catalogue structure, a customised theme and editable sections designed for mobile shoppers." },
    { title: "Indian checkout essentials", description: "Gateway setup with UPI, cash on delivery rules, shipping options and tax configuration." },
    { title: "Custom apps", description: "Private functionality for pricing, bundles, order rules or workflows that existing apps do not handle." },
    { title: "Integrations", description: "Accounting, inventory, courier, CRM and messaging connections with visible error handling." },
    { title: "Platform migration", description: "Data transfer, URL mapping, redirects and tracking checks when moving from another system." },
    { title: "Speed and SEO care", description: "App and script cleanup, image handling, structured data and collection page improvements." },
  ],
  process: [
    { title: "Understand the business", description: "We review products, customers, order flow, current tools and what must not break." },
    { title: "Plan platform and scope", description: "We agree theme approach, apps, integrations, content and who provides what." },
    { title: "Design and build", description: "Templates and features are built in a development theme you can review as they progress." },
    { title: "Test real orders", description: "Payments, refunds, shipping, tax and notifications are checked end to end before launch." },
    { title: "Launch and improve", description: "We switch the domain, monitor orders and errors, and refine from actual buyer behaviour." },
  ],
  faqs: [
    { question: "How long does a Shopify store take to build?", answer: "It depends mainly on content readiness and integrations. A theme based store with prepared product data moves quickly, while migration, custom apps or several connected systems take longer. We give a schedule after scoping. Delayed photographs and descriptions are a common cause of slipped launch dates." },
    { question: "Can I accept UPI on a Shopify store in India?", answer: "Yes, through third-party payment providers that support UPI. Shopify Payments does not list India as supported as of December 2026. Expect the provider's charges plus Shopify's third-party transaction fee, and check current figures on both vendors' websites before choosing a plan." },
    { question: "Do I own my store and data?", answer: "Your business should hold the Shopify account, domain and gateway accounts. You can export core data such as products, customers and orders, though app data may need separate export. Because the platform is hosted by Shopify, you do not receive its underlying software." },
    { question: "Will Shopify be good for SEO?", answer: "It handles many technical basics and gives you control over titles, descriptions, content and redirects, within its own URL structure. Results depend more on useful content, clean collections, speed and your reputation than on the platform. No developer can honestly guarantee a ranking position." },
    { question: "Can you fix a slow existing store?", answer: "Usually. We audit apps, theme code, third-party scripts and image sizes, then remove or replace what costs more than it returns. Leftover code from uninstalled apps is a frequent find. We measure before and after on mobile so changes are judged on evidence." },
    { question: "Should a brand go headless from day one?", answer: "Rarely. A good theme reaches market sooner, keeps app compatibility and lets your team edit pages easily. Consider headless later if a specific design, content or performance requirement cannot be met, and budget for the extra hosting and engineering it brings." },
  ],
  ctaHeading: "Plan your store: send us your catalogue size and current setup",
} satisfies EntityPageEntry;
