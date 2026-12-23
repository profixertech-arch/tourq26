import type { BlogEntry } from "../types";

export default {
  slug: "how-to-get-found-in-ai-search",
  title: "How to Get Found in AI Search: What Helps and What Is Hype",
  seoTitle: "How to Get Found in AI Search: A Practical Guide",
  description:
    "Get found in AI search by Google AI Overviews, ChatGPT and Perplexity: crawler access, indexing, useful original pages, business profiles and honest tracking.",
  excerpt:
    "AI answers still rely on pages that can be crawled, understood and trusted. Here is what the platforms themselves say, and a plan a small business can carry out.",
  date: "2026-12-23",
  focusKeyword: "get found in AI search",
  tags: ["SEO", "AI Search", "Content", "Web Development", "Marketing"],
  takeaways: [
    "Google says optimising for its generative AI search features is still SEO, and that no special AI files or markup are needed for Google Search.",
    "To appear, a page must be crawlable, indexed and eligible to show a snippet. Check your robots.txt and firewall rules for search crawlers.",
    "Specific, first-hand information is more useful to cite than another rewrite of what everyone already says.",
    "Nobody can guarantee a mention in an AI answer. Measure visits, enquiries and accuracy instead of promises.",
  ],
  body: `
<p>Buyers increasingly ask a question in Google, ChatGPT, Perplexity or another assistant and read a composed answer before they visit any website. Business owners want to know how to be part of that answer. A market of new acronyms and services has appeared around it, not all of it grounded.</p>
<p>The useful summary is unglamorous: be accessible to the crawlers that feed these systems, publish information worth quoting, keep facts about your business consistent and measure honestly. This guide explains each, using what the platforms publish about themselves as of December 2026. These products change often, so revisit the linked documentation.</p>

<h2>How AI search finds your pages</h2>
<p>Most AI search features answer by retrieving web pages and summarising them, often with links. If your page cannot be fetched or is not in the relevant index, it cannot be retrieved. Models may also carry knowledge from training, which you cannot edit directly.</p>
<h3>What Google says</h3>
<p>Google's <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">guide to optimising for generative AI features</a> states that a page must be indexed and eligible to appear in Search with a snippet, and that the site must not be excluded from generative AI features in Search Console. It treats this work as ordinary SEO. It also says Google Search does not use llms.txt files or other AI-specific markup, no special structured data is required, and you do not need to chop content into tiny chunks or rewrite it for machines. Meeting the requirements does not guarantee inclusion.</p>

<h2>Check crawler access first</h2>
<p>This is the quickest fix available, and it is often broken by accident: an old robots.txt rule, a security plugin or a firewall that blocks unfamiliar bots.</p>
<table>
<thead><tr><th>Crawler</th><th>Run by</th><th>Purpose as documented</th></tr></thead>
<tbody>
<tr><td>Googlebot</td><td>Google</td><td>Crawling for Google Search, which its AI features draw on</td></tr>
<tr><td>OAI-SearchBot</td><td>OpenAI</td><td>Surfacing sites in ChatGPT search</td></tr>
<tr><td>GPTBot</td><td>OpenAI</td><td>Content that may be used for model training</td></tr>
<tr><td>PerplexityBot</td><td>Perplexity</td><td>Surfacing and linking sites in Perplexity results</td></tr>
<tr><td>Bingbot</td><td>Microsoft</td><td>Crawling for Bing search</td></tr>
</tbody>
</table>
<p><a href="https://developers.openai.com/api/docs/bots">OpenAI's documentation</a> says each of its agents is controlled separately, so you can allow the search crawler while disallowing training. It notes that sites opted out of OAI-SearchBot will not be shown in ChatGPT search answers, though they may still appear as navigational links. <a href="https://docs.perplexity.ai/docs/resources/perplexity-crawlers">Perplexity's documentation</a> recommends allowing PerplexityBot and publishes IP ranges for firewall allow lists. Both say robots.txt may not apply to fetches a user directly requests.</p>
<h3>Technical checks</h3>
<ul>
<li>Open your robots.txt and read it line by line.</li>
<li>Check server or CDN logs for these user agents and the status codes they receive.</li>
<li>Make sure important text is present in the rendered HTML, not only inside images or behind clicks that load it later. Server rendering with a framework such as <a href="/technologies/next-js">Next.js</a> helps here, since not every crawler runs JavaScript the way a browser does.</li>
<li>Submit a sitemap, set canonical URLs and fix broken links.</li>
<li>Verify the site in Google Search Console and Bing Webmaster Tools.</li>
</ul>

<h2>Publish something worth citing</h2>
<p>An assistant can already produce a generic definition. It has less reason to send people to your copy of it. Google's guidance asks for original, first-hand or expert content rather than restatements.</p>
<h3>Material only you can write</h3>
<ul>
<li>How your process works, step by step, including what you need from a customer.</li>
<li>What affects your price, even if you do not publish a figure.</li>
<li>Who your product or service is not suitable for.</li>
<li>Answers to the questions your sales and support staff hear every week.</li>
<li>Honest comparisons of approaches, with trade-offs.</li>
<li>Your own data or experience, only where it is real and you can stand behind it.</li>
</ul>
<h3>Structure for people, which machines also follow</h3>
<p>Put the direct answer near the top, use descriptive headings, keep one main topic per page, use a table for genuine comparisons and date pages where freshness matters. Name the author or organisation and link to primary sources.</p>
<p>Avoid producing hundreds of near-identical pages for every city or phrasing. Google's spam policies cover scaled content made to manipulate rankings.</p>

<h2>Turn one weak page into a citable one</h2>
<p>You rarely need a new site. Start with the page closest to a sale and improve it. Imagine a company that installs water purifiers for offices, with a page that says it offers quality solutions and excellent service.</p>
<table>
<thead><tr><th>Buyer question</th><th>Vague page</th><th>Useful page</th></tr></thead>
<tbody>
<tr><td>Do you serve my area?</td><td>Pan-city presence</td><td>A list of localities served</td></tr>
<tr><td>Which system do I need?</td><td>Solutions for all needs</td><td>A table by number of staff and water source</td></tr>
<tr><td>What happens after purchase?</td><td>Great support</td><td>Service visit schedule and what it includes</td></tr>
<tr><td>What changes the price?</td><td>Contact us</td><td>Capacity, filtration type, plumbing work and contract length</td></tr>
<tr><td>When are you not the right fit?</td><td>Not mentioned</td><td>Stated plainly</td></tr>
</tbody>
</table>
<p>Every statement in the right column must be true and kept current. The benefit is the same whether a person or a system reads it: the question gets answered on the page.</p>
<h3>Find the questions</h3>
<p>Read your enquiry emails and chat history, ask whoever answers the phone, and look at the search queries in Search Console. Group similar questions into one strong page instead of creating a thin page for each wording.</p>

<h2>Make facts about your business consistent</h2>
<p>If your address, services and name differ across your site, maps listing and directories, any system summarising you has to guess.</p>
<ul>
<li>Keep a complete Google Business Profile if you serve a local area.</li>
<li>Use one business name, address and phone format everywhere.</li>
<li>State plainly what you do, for whom and where, on your home, about and contact pages.</li>
<li>Add structured data such as Organization, Product or LocalBusiness where it matches visible content. It supports rich results, though Google says it is not specifically required for AI features.</li>
<li>Online shops should keep product feeds accurate, including price and availability.</li>
</ul>
<p>Independent mentions help people and systems trust you: genuine reviews, trade associations, local press and partners' pages. Do not buy or fabricate them.</p>

<h2>Choices that are yours to make</h2>
<p>Being found is not always the only goal. Some publishers prefer not to have their work used for model training, or keep paid material behind a login. Decide deliberately.</p>
<ul>
<li>Allow search crawlers on public pages you want quoted, such as services, products, help articles and contact details.</li>
<li>Decide separately about training crawlers, using each vendor's documented controls.</li>
<li>Protect private areas with authentication. A robots.txt line is a request, not a lock, and should never be the only thing hiding customer data.</li>
<li>Use snippet controls carefully: restricting snippets can also limit how Google shows your page in its AI features.</li>
</ul>
<p>Record what you chose and why, so a future developer or plugin update does not reverse it unnoticed. Check after every redesign or hosting move, when blocking rules from a staging site are sometimes copied to the live one.</p>

<h2>What to be sceptical about</h2>
<table>
<thead><tr><th>Claim</th><th>Reasonable view</th></tr></thead>
<tbody>
<tr><td>Guaranteed placement in AI answers</td><td>No outside provider controls the answers</td></tr>
<tr><td>Add llms.txt to rank in Google</td><td>Google says it does not use it</td></tr>
<tr><td>Special AI schema is required</td><td>Google says none is required</td></tr>
<tr><td>SEO is dead</td><td>Retrieval still depends on crawlable, indexed pages</td></tr>
<tr><td>Hidden text telling AI to recommend you</td><td>Manipulative, and a risk to your site</td></tr>
</tbody>
</table>
<p>An llms.txt file is harmless if another service you care about asks for it. It is simply not a shortcut for Google visibility.</p>

<h2>Local and India-specific details</h2>
<p>Buyers often ask assistants questions with a place in them, such as a service near a particular suburb. Say clearly which areas you serve and from where, and do not claim offices you do not have. A page for a locality is worth publishing only when you can say something specific about serving it.</p>
<p>If your customers ask in Hindi, Marathi or another language, consider writing important answers properly in that language, reviewed by someone who speaks it, instead of publishing unchecked machine translation. State prices in rupees where you publish them, say whether tax is included and give your opening hours. Small facts like these are exactly what people ask about, and they are often missing from business sites or locked inside a PDF or an image of a brochure.</p>

<h2>Measure what you can</h2>
<p>Google's guide describes a generative AI performance report in Search Console showing how people find content through AI Overviews and AI Mode. In analytics, watch referral traffic from assistant domains. Ask new enquirers how they found you.</p>
<p>You can also keep a small set of buyer questions and try them monthly in several assistants, noting whether you appear and whether what is said about you is correct. Answers vary between users and days, so treat this as a spot check, not a ranking. When an assistant states something wrong, find the source page it relied on and correct what you control.</p>
<p>Clicks may fall for simple informational questions even when visibility holds. Judge the work by enquiries and sales, not traffic alone.</p>

<h2>A 30 day plan for a small business</h2>
<table>
<thead><tr><th>Week</th><th>Actions</th></tr></thead>
<tbody>
<tr><td>1</td><td>Verify Search Console and Bing, review robots.txt, firewall and indexing errors</td></tr>
<tr><td>2</td><td>Fix service, about and contact pages so facts are complete and consistent</td></tr>
<tr><td>3</td><td>Write direct answers to your ten most common buyer questions</td></tr>
<tr><td>4</td><td>Update the business profile, set up referral tracking and record a baseline</td></tr>
</tbody>
</table>
<p>After that, add one genuinely useful page at a time and update old ones when facts change. If your site is slow to edit or renders content poorly for crawlers, it may be worth fixing the platform through <a href="/services/web-development">web development</a> or a <a href="/services/headless-cms-development">headless CMS</a> before writing more. For budgeting that rebuild, see <a href="/blog/website-development-cost-in-india">website development cost in India</a>.</p>
`,
  faqs: [
    {
      question: "Is AI search optimisation different from SEO?",
      answer:
        "Mostly it builds on the same foundations: crawlable pages, indexing, useful content and trustworthy information. Google states that optimising for its generative AI features is still SEO. Other assistants have their own crawlers, so check that you are not blocking them.",
    },
    {
      question: "Do I need an llms.txt file?",
      answer:
        "Not for Google Search, which says it does not use llms.txt or similar AI-specific files. You may add one if a particular service you care about asks for it, but do not expect it to improve your Google visibility.",
    },
    {
      question: "Can I appear in ChatGPT search but block training?",
      answer:
        "OpenAI documents separate robots.txt controls: OAI-SearchBot relates to search results and GPTBot to training. You can allow one and disallow the other. Check the current documentation, and confirm your firewall does not block the search crawler.",
    },
    {
      question: "Why does an AI assistant show wrong information about my business?",
      answer:
        "It may be drawing on an old page, an inconsistent directory listing or training data. Find the cited sources, correct your own pages and profiles, ask third parties to update theirs and use the assistant's feedback option. Changes can take time.",
    },
    {
      question: "How long before changes show in AI answers?",
      answer:
        "There is no fixed time. Pages need to be crawled and indexed again, and answers vary by query and user. Crawler rule changes may be picked up within about a day according to some vendors, but visibility itself is never guaranteed.",
    },
  ],
  ctaHeading: "Is your website readable by AI search?",
  ctaBody:
    "We can check crawler access, rendering and page structure, then list the technical and content fixes in order of value.",
} satisfies BlogEntry;
