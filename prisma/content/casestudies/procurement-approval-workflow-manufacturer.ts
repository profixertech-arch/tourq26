import type { CaseStudyEntry } from "../types";

export default {
  slug: "procurement-approval-workflow-manufacturer",
  title: "A Procurement Request and Approval Workflow for a Mid-Sized Manufacturer",
  seoTitle: "Procurement Approval Workflow for a Manufacturer",
  client: "Confidential · Manufacturing",
  industry: "Manufacturing · Discrete components",
  industries: ["Manufacturing"],
  challenge:
    "Purchase requests travelled by email and paper, so approvers could not see what was pending, buyers re-keyed orders, and nobody could trace spend back to a budget.",
  outcome:
    "Requests, approvals and purchase orders now flow through one system with clear rules about who approves what. Buyers and approvers see the same status, and finance can trace each order to its budget.",
  metric: "One approval trail",
  metricLabel: "from request to purchase order",
  icon: "/images/icons/team.svg",
  coverAlt:
    "Approval queue showing purchase requests with amounts, requesters and status next to a budget summary by department",
  description:
    "How Torq Studio built a procurement request and approval workflow for a manufacturer, with spend rules and an audit trail, in an illustrative case study.",
  date: "2026-12-06",
  services: ["Custom software development", "API integration", "Business process automation", "QA & test automation"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a mid-sized manufacturer producing components for other businesses. Its purchasing covered three broad areas: production materials, maintenance and spare parts, and general items such as tools, safety equipment and office supplies. A small purchasing team placed orders, department heads controlled budgets, and the finance team reconciled invoices against what had been ordered.</p>
<p>The company already ran an accounting package and a production planning system. Neither handled the front end of purchasing, the stage where someone asks for something and someone else agrees to it. That stage ran on email, printed forms and a few spreadsheets.</p>

<h2>The challenge</h2>
<p>The process worked while the company was small, because everyone knew who to ask. It strained as volume and headcount grew. A request might sit in an approver's inbox for days with no one aware, and a buyer might raise an order from a forwarded email whose approval no one could later prove.</p>
<p>The team listed their frustrations:</p>
<ul>
  <li><strong>No visibility.</strong> Requesters could not see where a request was stuck, so they chased by message and phone.</li>
  <li><strong>Unclear authority.</strong> The rules about who could approve what existed as a document and as habit, and the two did not always agree.</li>
  <li><strong>Re-keying.</strong> Buyers retyped approved requests into the purchasing system, which introduced errors and delay.</li>
  <li><strong>Weak budget control.</strong> Spend was reconciled after the fact, so overruns surfaced at month end instead of at the moment of request.</li>
  <li><strong>Audit effort.</strong> Proving that an order had been approved properly meant searching mailboxes.</li>
</ul>
<p>The finance director did not want a heavyweight procurement suite. The brief was narrower: make requests and approvals visible, enforce the company's own rules, and connect cleanly to the systems already in place.</p>

<h2>Our approach</h2>
<p>We began by documenting the process as it actually ran, with the purchasing team and two department heads walking us through recent real requests. Several themes shaped the design.</p>

<h3>Rules as data, not code</h3>
<p>Approval authority depended on category, amount, department and sometimes the supplier. Rather than hard-code these conditions, we modelled approval rules as configurable data owned by finance: for example, spare parts below a threshold need the department head, while above it they also need operations, and new suppliers always need a purchasing review. When policy changed, an administrator edited a rule, and no developer was involved. Every change to a rule was itself recorded.</p>

<h3>One request, several shapes</h3>
<p>A request for a standard catalogue item is very different from an urgent request for a machine part, or a request to renew a service. We built request types with different required fields, so a simple request stayed simple while a larger one collected quotes and a justification. Urgent requests had a faster path with a mandatory reason, visible to finance afterwards.</p>

<h3>Handle absence and delegation properly</h3>
<p>Approval workflows fail on holidays and sick days. We included delegation with dates, escalation when a request waited too long, and reminders that nudged approvers without flooding them. Approvers could act from an email notification as well as from the application, since plenty of them would not log in otherwise.</p>

<h3>Connect, do not duplicate</h3>
<p>Suppliers, budgets and cost centres already lived in the accounting system. We synchronised them into the workflow and sent approved orders back, so there was one source of truth for each piece of data. This follows the approach in our notes on <a href="/blog/api-integration-best-practices">API integration best practices</a>.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Request forms</strong> by type, with attachments, quotes and structured line items.</li>
  <li><strong>Rule-driven approval routing</strong> with parallel and sequential steps, delegation, escalation and reminders.</li>
  <li><strong>Budget awareness</strong> showing the remaining budget for the cost centre at the moment of request and approval, with a warning when a request would exceed it.</li>
  <li><strong>Purchase order generation</strong> that passes approved requests to the purchasing team and into the accounting system without retyping.</li>
  <li><strong>Receipt and invoice matching support</strong> so finance can compare what was approved, ordered and delivered.</li>
  <li><strong>Reporting and audit trail</strong> covering spend by category, approval times, and a complete history of every request.</li>
</ul>
<p>This is the territory we describe in our guidance on <a href="/solutions/build-procurement-software">procurement software</a>. The same manufacturer later considered extending the work toward the wider platform described in <a href="/case-studies/manufacturer-shop-floor-erp-rollout">our shop floor ERP rollout case study</a>, which is a good example of where this kind of module can eventually sit.</p>

<h2>How we delivered</h2>
<p>We chose a phased rollout by purchasing category, beginning with the one that had the lowest risk and the most complaints.</p>
<ul>
  <li><strong>Phase one: general items.</strong> Low-value, high-volume requests went first. The approval chains were short, and any problems were cheap.</li>
  <li><strong>Phase two: maintenance and spares.</strong> Urgent paths, quotes and supplier checks were added and tested with the maintenance team.</li>
  <li><strong>Phase three: production materials.</strong> These connected most closely to planning and required the most careful integration.</li>
  <li><strong>Phase four: reporting and tuning.</strong> Once data accumulated, we refined routing rules and built the spend views finance wanted.</li>
</ul>
<p>Approval logic is easy to get subtly wrong, so we wrote automated tests for the routing rules, covering thresholds, delegation and escalation cases that people tend to forget. Our <a href="/services/qa-test-automation">QA and test automation</a> approach treats rules like these as the part most deserving of tests. We also ran the new and old processes in parallel for a short period on the first category, to check that nothing slipped between them.</p>

<h2>The outcome</h2>
<p>Requests now move through a visible process, and requesters can see where their request sits without asking. Approvers act from a queue or from an email. Buyers no longer retype orders, and finance can trace each order to the request, the approver, the budget and, later, the invoice.</p>
<p>We are not quoting numbers because this is an illustrative account. The most telling change was cultural: people stopped forwarding emails to prove they had permission, because the system held the proof.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Document the real process, not the policy.</strong> The gap between them is where the useful requirements live.</li>
  <li><strong>Keep rules configurable.</strong> Policy changes more often than software releases.</li>
  <li><strong>Plan for absence.</strong> Delegation and escalation decide whether the workflow survives a holiday week.</li>
  <li><strong>Show the budget at decision time.</strong> Early warning is worth more than a tidy month-end report.</li>
  <li><strong>Start small and stay narrow.</strong> A focused workflow that connects to existing systems beats a broad suite nobody adopts.</li>
</ul>
<p>Manufacturers have their own mix of materials, suppliers and shop-floor pressures, which we outline on our <a href="/industries/manufacturing">manufacturing industry page</a>. If approvals are your bottleneck, <a href="/contact">get in touch</a> and we can look at where a workflow would help most.</p>
`,
} satisfies CaseStudyEntry;
