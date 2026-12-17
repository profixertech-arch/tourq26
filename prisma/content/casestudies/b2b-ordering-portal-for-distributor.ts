import type { CaseStudyEntry } from "../types";

export default {
  slug: "b2b-ordering-portal-for-distributor",
  title: "A B2B Ordering Portal for a Wholesale Distributor",
  seoTitle: "B2B Ordering Portal for a Wholesale Distributor",
  client: "Confidential · Wholesale distribution",
  industry: "Wholesale · Trade distribution",
  industries: ["Logistics", "Retail"],
  challenge:
    "Trade customers ordered by phone, email and fax-style order forms, and a sales-support team re-keyed everything into the ERP. Customer-specific prices and stock levels could only be confirmed by asking someone.",
  outcome:
    "Customers log in to see their own prices, live availability and order history, and place orders that flow straight into the ERP. The sales-support team handles exceptions and relationships instead of data entry.",
  metric: "Self-service for trade accounts",
  metricLabel: "with each customer's own prices and stock",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Trade customer portal showing a quick-order form, account-specific pricing and live stock availability for a product list",
  description:
    "How Torq Studio built a B2B ordering portal with customer pricing and live stock for a wholesale distributor, in an illustrative, anonymised composite case study.",
  date: "2026-12-05",
  services: ["Web application development", "System integration", "API development", "Custom software development"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a wholesale distributor supplying trade customers such as contractors, installers and small retailers. Its catalogue ran to many thousands of items, and its customers ranged from small accounts that ordered a few times a year to large ones that placed several orders a week. Orders were typically repeat orders: the same core lines, adjusted for the job in hand.</p>
<p>Customers were busy tradespeople, not office workers. They wanted to place an order quickly, from a van or a job site, and know what they would pay and when it would arrive. The distributor had a capable ERP system for stock, pricing and invoicing, but customers had never been given a way to reach it.</p>

<h2>The challenge</h2>
<p>The distributor's real competitive weakness was ordinary: it was hard to order from them.</p>
<ul>
  <li><strong>Ordering ran through people.</strong> Phone calls, emails and spreadsheets all ended at a sales-support team that typed orders into the ERP, with the delays and transcription errors that implies.</li>
  <li><strong>Pricing was personal.</strong> Each account had negotiated prices, discount tiers and contract lines, so a generic price list was wrong for almost everyone and quotes were produced by hand.</li>
  <li><strong>Availability was a guess.</strong> Customers asked whether an item was in stock and the team had to check, so out-of-stock lines were discovered after the order was placed.</li>
  <li><strong>Account questions piled up.</strong> Order history, invoices and delivery status were requested by email, and each request took a colleague away from selling.</li>
  <li><strong>A public web shop was the wrong answer.</strong> A consumer-style storefront could not show negotiated pricing or credit terms, and the distributor did not want its trade prices visible to everyone.</li>
</ul>
<p>The goal was a logged-in trade portal that behaved like the account manager's knowledge, available at any hour.</p>

<h2>Our approach</h2>
<p>We interviewed customers as well as staff. A handful of trade accounts described how they actually ordered: from a saved list, from a previous order, or from a part number written on a scrap of paper. We also sat with sales support and watched how many of their keystrokes were pure copying.</p>

<h3>Design for repeat orders</h3>
<p>Most B2B ordering is not browsing. We therefore put the fast paths first: a quick-order form that accepts part numbers and quantities pasted from a spreadsheet, saved order lists per account, and a "reorder" button on past orders. Search and category browsing existed, but the first screen after login was built around getting a known order placed in minutes.</p>

<h3>Prices come from the ERP, not from the portal</h3>
<p>The most important rule was that the portal must never invent a price. The ERP already held customer-specific pricing, contract lines and discount logic, and re-implementing that in the portal would have created a second set of rules that drifted. We exposed pricing through an integration layer that asked the ERP for the price for a given account and line, and cached results briefly to stay fast. When there was a mismatch between what the portal showed and what the invoice produced, the fault was in the integration, and there was only one place to look.</p>

<h3>Availability people can rely on</h3>
<p>We showed availability in terms customers understood: in stock, low stock, due in on a date, or available to order. Showing raw quantities invites false precision and can expose commercial information. We refreshed availability from the ERP on a short schedule and confirmed it again at checkout, and we agreed with the client how to treat orders that could not be fully met: split shipment, backorder, or substitute, chosen by the customer.</p>

<h3>Accounts, users and approvals</h3>
<p>A trade customer is a company with several people. We modelled the company account with multiple users and roles, so that a buyer could place orders, a manager could approve those above a limit, and an accounts person could see invoices without being able to buy. Credit status and terms were visible, and orders that would breach a credit limit were routed for review rather than silently accepted or bluntly rejected.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Customer portal</strong> with login, company accounts, multiple users and role-based permissions.</li>
  <li><strong>Quick order and saved lists</strong> including bulk paste from a spreadsheet and one-click reorder.</li>
  <li><strong>Catalogue with search</strong> across part numbers, descriptions and previous purchases, with filters that reflect how trade customers talk about products.</li>
  <li><strong>Account-specific pricing and availability</strong> read from the ERP, with clear handling for items needing a quote.</li>
  <li><strong>Order, invoice and delivery tracking</strong> with downloadable documents and statements.</li>
  <li><strong>Approval and credit rules</strong> routing exceptions to the right person.</li>
  <li><strong>Staff console</strong> for the sales-support team to see portal orders, place orders on behalf of customers and manage accounts.</li>
  <li><strong>ERP integration service</strong> that sends orders in and reads prices, stock and statuses out, with retry and error visibility.</li>
</ul>
<p>The product combines the patterns on our <a href="/solutions/build-customer-portal">customer portal</a> page with a hands-on <a href="/services/system-integration">system integration</a> effort, since most of the difficulty lay in reliably connecting to the ERP. The integration followed the practices in our guide to <a href="/blog/api-integration-best-practices">API integration best practices</a>.</p>

<h2>How we delivered</h2>
<p>We chose a rollout that earned the sales team's confidence as well as customers', because staff who feel threatened by a portal will not promote it.</p>
<ul>
  <li><strong>Phase one: the integration.</strong> Before any screens, we built and tested the ERP connection for pricing, stock and order submission, because every other feature depended on it. We discovered irregularities in the data, such as inconsistent units and duplicate part numbers, and cleaned them at source.</li>
  <li><strong>Phase two: pilot accounts.</strong> A handful of friendly customers, chosen with the account managers, used the portal with the support team watching. We observed real orders and fixed friction quickly.</li>
  <li><strong>Phase three: invitation by cohort.</strong> Customers were invited in groups by their account manager, with a short walkthrough call for larger accounts.</li>
  <li><strong>Phase four: self-service extras.</strong> Statements, invoice downloads, approvals and credit views were added as customers asked for them.</li>
</ul>
<p>The sales-support team was involved from the start. Their role changed from typing orders to managing exceptions and helping customers get the most from the portal, and we gave them tooling to place and amend orders on a customer's behalf. Hosting, monitoring and release automation followed our <a href="/services/devops">DevOps</a> practice, including alerts when the ERP connection degraded so orders were never lost silently.</p>

<h2>The outcome</h2>
<p>Customers can see their own prices and availability, place an order in a few minutes and follow it through to delivery without contacting anyone. Orders arrive in the ERP complete and correctly priced, which removed most of the re-keying and the errors that came with it. The sales-support team now spends its time on substitutions, credit questions and the customers who need a conversation.</p>
<p>We are deliberately not quoting numbers. The teams described the change in simple terms: fewer routine calls, fewer corrections after the fact, and account managers who could use their time for selling. Customers also began ordering outside office hours, which the distributor had not been able to support before.</p>

<h2>What we would tell a similar distributor</h2>
<ul>
  <li><strong>Optimise for the repeat order.</strong> Quick order, saved lists and reorder matter more than elegant browsing.</li>
  <li><strong>Keep one source of pricing.</strong> Read it from the ERP; do not copy the rules into the portal.</li>
  <li><strong>Show availability honestly.</strong> Use plain states and confirm again at checkout.</li>
  <li><strong>Model companies, not individuals.</strong> Multiple users, roles and approvals are normal in B2B.</li>
  <li><strong>Bring sales support along.</strong> Their role should get better, not disappear.</li>
</ul>
<p>Distribution touches both logistics and retail concerns; see our <a href="/industries/logistics">logistics industry page</a> for the wider context. If your customers still order by phone and email, <a href="/contact">get in touch</a> and we will scope a first release with you.</p>
`,
} satisfies CaseStudyEntry;
