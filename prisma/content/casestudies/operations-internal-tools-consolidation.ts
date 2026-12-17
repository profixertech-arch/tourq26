import type { CaseStudyEntry } from "../types";

export default {
  slug: "operations-internal-tools-consolidation",
  title: "Consolidating a Sprawl of Internal Tools for an Operations Team",
  seoTitle: "Internal Tools Consolidation for an Operations Team",
  client: "Confidential · Logistics and operations",
  industry: "Professional services · Operations team",
  industries: ["Professional Services"],
  challenge:
    "An operations team ran its daily work across a dozen spreadsheets, scripts and small apps built by different people, with duplicate data, no ownership and constant reconciliation.",
  outcome:
    "The team now works from one internal platform covering its core workflows, with shared data, clear permissions and a named owner. Reconciliation between tools mostly stopped because the tools stopped being separate.",
  metric: "One internal platform",
  metricLabel: "replacing a dozen scattered tools",
  icon: "/images/icons/team.svg",
  coverAlt:
    "Internal operations portal showing a task queue, a records table and a status board that replace separate spreadsheets",
  description:
    "How Torq Studio consolidated a sprawl of spreadsheets and small apps into one internal platform for an operations team, in an illustrative, anonymised case study.",
  date: "2026-12-13",
  services: ["Custom software development", "API integration", "Data migration", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was an operations team inside a mid-sized services business. It handled the work that keeps the rest of the company running: onboarding new accounts, tracking requests, managing suppliers, checking documents, chasing exceptions and reporting on all of it. The team was not large, but it touched almost every part of the business, and over the years it had solved its problems one at a time with whatever tool was nearest.</p>
<p>The result was a collection that no one had designed. A tracker in a spreadsheet, a form that fed another spreadsheet, a script that one analyst had written to tidy a weekly export, a small app built by a contractor who had since left, and a shared mailbox acting as a queue. Each tool made sense when it was created. Together they were a burden.</p>

<h2>The challenge</h2>
<p>The team described the work as moving information between places. The same customer or supplier appeared in several tools with slightly different details, and each tool was the source of truth for something. A status change in one place had to be repeated in two others, and mistakes crept in during the repeating.</p>
<p>Specific pains included:</p>
<ul>
  <li><strong>Duplicate data entry</strong> across trackers, with versions that drifted apart.</li>
  <li><strong>No ownership.</strong> When a spreadsheet broke or a script failed, nobody was clearly responsible for fixing it.</li>
  <li><strong>Fragile personal tools.</strong> Several workflows depended on formulas and scripts that only one person understood.</li>
  <li><strong>Weak access control.</strong> Spreadsheets shared widely contained information that only some staff should see, and edits were not tracked.</li>
  <li><strong>Reporting by hand.</strong> Management reports required collecting data from several sources and reconciling it each time.</li>
</ul>
<p>The operations lead did not want a grand platform. She wanted fewer places to look, fewer things to keep in sync, and a system the team could change without waiting months. We were asked to consolidate the sprawl into something coherent and maintainable.</p>

<h2>Our approach</h2>
<p>The danger in consolidation is replacing many small messes with one large one. We took care to understand the real workflows before proposing anything, and we followed the ideas in our guidance on <a href="/solutions/build-internal-tools">building internal tools</a>.</p>

<h3>Inventory every tool and follow the data</h3>
<p>We catalogued each tool, who used it, what data it held, what fed it and what depended on it. For each we asked what job it did for the team. This produced a map of the real workflows underneath the tools, and it showed that a dozen tools were really four or five processes: intake of requests, case tracking, supplier and account records, document checks and reporting.</p>

<h3>Decide what to merge, keep or retire</h3>
<p>Not every tool deserved replacement. A few were working and cheap, and some belonged in standard software the company already owned. We sorted tools into those to merge into the new platform, those to keep and connect through an interface, and those to retire outright. Being willing to retire things was important, since consolidation that only adds is not consolidation.</p>

<h3>One data model for the shared things</h3>
<p>Customers, suppliers, cases and documents became first-class records in a single model, each stored once and referenced everywhere. Workflows were built on top of those records, instead of keeping their own copies. This is what removed most of the duplicate entry: updating a supplier's details in one place updated it for every process that used them.</p>

<h3>Design for the people who change it</h3>
<p>Because needs shift, we built the platform so that the team could adjust forms, statuses and simple rules without a developer. We kept more complex logic in code, with tests, under developer ownership. Every part of the platform had a named owner, which addressed the ownership gap directly.</p>

<h2>What we built</h2>
<ul>
  <li><strong>A single internal portal</strong> with sign-in through the company's identity provider and role-based permissions.</li>
  <li><strong>Request intake and case tracking</strong> replacing the shared mailbox and tracker spreadsheets, with assignment, due dates, comments and history.</li>
  <li><strong>Shared records for customers and suppliers</strong> with a change history and a clear owner for each.</li>
  <li><strong>Document checks</strong> with checklists, status and reminders for missing items.</li>
  <li><strong>Integrations</strong> to the finance and messaging systems, so people were notified in the tools they already used and data was not copied by hand.</li>
  <li><strong>Reporting</strong> built directly on the shared data, so management views no longer needed manual assembly.</li>
</ul>
<p>The build drew on the same principles as our <a href="/services/custom-software-development">custom software development</a> work, and the connections to other systems followed our <a href="/blog/api-integration-best-practices">API integration best practices</a>. For firms with similar back-office needs, the broader context is on our <a href="/industries/professional-services">professional services</a> page.</p>

<h2>How we delivered</h2>
<p>We moved one workflow at a time, since the team could not stop working while we rebuilt their tools.</p>
<ul>
  <li><strong>Step one: the data foundation.</strong> We migrated customer and supplier records into the shared model, cleaning duplicates with the team's help, using the practices from our <a href="/services/data-migration">data migration</a> work.</li>
  <li><strong>Step two: request intake.</strong> The shared mailbox became a proper queue first, because it was the most visibly painful and the most contained.</li>
  <li><strong>Step three: case tracking and documents.</strong> The core trackers moved over, with the old spreadsheets set to read-only on a published date.</li>
  <li><strong>Step four: reporting and retirement.</strong> Management reports moved to the new data, and the remaining redundant tools were switched off.</li>
</ul>
<p>Switching things off was the hardest part, socially. People are attached to the spreadsheet they built. We handled this by involving each tool's creator in designing its replacement, and by publishing a retirement date for each old tool at the start. We also wrote short guides and recorded walkthroughs, and we nominated a power user in the team to answer everyday questions.</p>

<h2>The outcome</h2>
<p>The operations team now works from one platform for its main workflows. Information is entered once, status is visible to everyone who needs it, and permissions reflect who should see what. Reconciliation between tools, previously a recurring chore, largely disappeared because the tools were no longer separate. Management reports draw on the same data the team works with, so they match.</p>
<p>We are not quoting figures, since this is an illustrative account. The team's own summary was that they spent less of the week moving information around and more of it solving problems, and that when something broke, it was clear who should fix it.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Map workflows, not tools.</strong> A dozen tools are usually a handful of processes in disguise.</li>
  <li><strong>Be willing to retire things.</strong> Set dates, and keep to them.</li>
  <li><strong>Store shared things once.</strong> Duplicate data is the root of most reconciliation.</li>
  <li><strong>Name an owner for everything.</strong> Unowned tools decay.</li>
  <li><strong>Involve the people who built the originals.</strong> They hold the rules and the goodwill.</li>
</ul>
<p>If your team's work is scattered across spreadsheets and small apps, <a href="/contact">get in touch</a> and we can look at what a consolidated platform would replace.</p>
`,
} satisfies CaseStudyEntry;
