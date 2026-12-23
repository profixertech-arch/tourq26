import type { EntityPageEntry } from "../types";

export default {
  slug: "go",
  name: "Go",
  title: "Golang Development Services for Backend Services and Infrastructure Tools",
  h1: "Go development for services that need to be small, concurrent and predictable",
  metaTitle: "Golang Development Services | Torq Studio",
  metaDescription:
    "Golang development services for APIs, workers and platform tooling: concurrency design, timeouts, observability, testing and migration from slower services.",
  focusKeyword: "golang development services",
  secondaryKeywords: [
    "Go backend development",
    "Go microservices",
    "goroutine concurrency",
    "gRPC services",
    "migrate to Go",
  ],
  targetAudience:
    "Engineering leaders with high-throughput services, growing infrastructure costs or platform tooling needs who are deciding whether Go is justified",
  eyebrow: "TECHNOLOGY · GO",
  subheading:
    "Go is a compiled, garbage-collected language with concurrency built in and a deliberately small feature set. We use it where those qualities solve a real problem, and say so when another choice would be quicker.",
  takeaways: [
    "Go fits network services, gateways, workers and command line tools where concurrency, low memory use and simple deployment matter.",
    "Goroutines are cheap but not free of risk: every one needs a way to stop, and shared data needs protection.",
    "Timeouts, context cancellation and explicit error handling are what make a Go service dependable.",
    "For quick admin-heavy applications or data science work, other ecosystems usually deliver sooner.",
  ],
  sections: [
    {
      heading: "Where Go is a strong choice",
      bodyHtml: `
<p>Go was designed for building server software that teams can read and operate. It compiles quickly to a single binary, starts fast, handles many concurrent tasks and ships with a capable standard library that includes HTTP, testing and profiling support.</p>
<p>The language is intentionally plain. There is usually one obvious way to write a loop or handle an error, and the standard formatter ends arguments about layout. Code written by one person tends to look familiar to the next.</p>

<h3>Typical uses</h3>
<ul>
  <li>APIs and internal services with heavy concurrent traffic.</li>
  <li>API gateways, proxies and protocol adapters.</li>
  <li>Queue consumers and data pipelines that move and transform records.</li>
  <li>Command line tools, agents and operators for infrastructure.</li>
  <li>Services deployed in containers, where small images and quick start help.</li>
</ul>

<h3>Where we would look elsewhere</h3>
<ul>
  <li>Content-managed or form-heavy business applications where a full-featured web framework provides admin screens and conventions immediately.</li>
  <li>Machine learning and analysis work, where <a href="/technologies/python">Python</a> has the libraries.</li>
  <li>Very rich domain models that benefit from a more expressive type system.</li>
  <li>Hard real-time systems, where garbage collection pauses, though usually short, may not be acceptable.</li>
  <li>A small team fluent in another language with no performance or operational pressure to change.</li>
</ul>
`,
    },
    {
      heading: "Go compared with common backend alternatives",
      bodyHtml: `
<p>Language choice should follow the workload and the people who will own it.</p>

<table>
  <thead><tr><th>Option</th><th>Strength</th><th>Cost to weigh</th></tr></thead>
  <tbody>
    <tr><td>Go</td><td>Concurrency, simple deployment, modest memory</td><td>More explicit code, smaller web framework culture</td></tr>
    <tr><td>Node.js</td><td>Shared language with front end, huge ecosystem</td><td>CPU work blocks the event loop</td></tr>
    <tr><td>Java</td><td>Mature enterprise libraries and tuning</td><td>Heavier runtime and more configuration</td></tr>
    <tr><td>.NET</td><td>Productive language, integrated framework</td><td>Suits teams already in that ecosystem</td></tr>
    <tr><td>Rust</td><td>Fine control without a garbage collector</td><td>Steeper learning, slower early progress</td></tr>
  </tbody>
</table>

<h3>A fair performance question</h3>
<p>If your service is slow because of missing database indexes, repeated queries or a sluggish third-party API, rewriting it in Go will not help. Profile first. Go earns its place when the application itself is the constraint: CPU under concurrency, memory per instance, start-up time or the operational burden of many runtimes.</p>

<h3>Hiring and ownership</h3>
<p>Experienced developers in other languages often become productive in Go fairly quickly, but writing idiomatic concurrent code takes longer than learning syntax. Before adopting it, decide who reviews it, who is on call for it and whether one more language is worth it. Our article on choosing a tech stack covers these wider questions.</p>
`,
    },
    {
      heading: "Concurrency done carefully",
      bodyHtml: `
<p>Goroutines and channels are Go's best-known features. They make concurrent programs easy to start and just as easy to get subtly wrong.</p>

<h3>Rules we would follow</h3>
<ul>
  <li>Every goroutine has a clear owner and a way to finish, usually through context cancellation or a closed channel.</li>
  <li>Concurrency is bounded with worker pools or semaphores, so a traffic spike cannot exhaust connections or memory.</li>
  <li>Channels are used to pass work and signal events; a mutex is often clearer for protecting shared state.</li>
  <li>Maps are never written concurrently without synchronisation.</li>
  <li>Errors from concurrent tasks are collected and cancel sibling work where appropriate.</li>
</ul>

<h3>Failure modes to watch</h3>
<p>A goroutine leak happens when a task waits forever on a channel nobody will read. Memory climbs slowly and the service eventually falls over. Data races produce results that are wrong only under load. A blocked send inside a request handler can freeze traffic with no error at all.</p>

<h3>Tools that help</h3>
<p>The built-in race detector finds many unsafe accesses when tests exercise them, so it belongs in the pipeline. Profiling endpoints show goroutine counts, CPU and allocation, and should be exposed only on a protected internal interface. Tracking goroutine numbers as a metric makes leaks visible long before an outage.</p>
`,
    },
    {
      heading: "Errors, timeouts and resilient services",
      bodyHtml: `
<p>Go returns errors as ordinary values. It is verbose, and it forces a decision at each step. The value comes from adding context as errors travel up, checking for specific cases with the standard wrapping tools and logging each failure once rather than at every layer.</p>

<h3>Defaults that need changing</h3>
<ul>
  <li>The default HTTP client has no overall timeout, so set one.</li>
  <li>Configure read, write and idle timeouts on servers.</li>
  <li>Close response bodies and database rows to avoid leaking connections.</li>
  <li>Pass the request context into database and outbound calls so abandoned work stops.</li>
  <li>Size the database connection pool deliberately across all instances.</li>
</ul>

<h3>Shutting down cleanly</h3>
<p>During a deployment the process receives a termination signal. It should stop taking new work, finish or hand back what is in flight within a deadline and then exit. Queue consumers must not acknowledge a message before the work is safely done, and handlers should tolerate receiving it again.</p>

<h3>Subtle surprises</h3>
<p>A nil pointer stored in an interface does not compare equal to nil. Slices can share underlying arrays, so appending may alter data another part of the program holds. A panic in a goroutine you started is not caught by the server's recovery handling and will end the process. Code review should look for these specifically.</p>
`,
    },
    {
      heading: "Project structure, APIs and data access",
      bodyHtml: `
<p>Go does not push you into a framework, which leaves room for both clean designs and improvised ones. Borrowing elaborate layering from other languages is a common way to make Go code hard to follow.</p>

<h3>Keep structure proportionate</h3>
<p>Organise packages around business areas rather than generic names such as utilities or helpers. Define small interfaces where they are consumed, not large ones in advance. Pass dependencies explicitly through constructors. Start with few packages and divide when a boundary becomes clear.</p>

<h3>Interfaces between services</h3>
<ul>
  <li><strong>HTTP and JSON</strong> for public and browser-facing APIs, using the standard library or a light router.</li>
  <li><strong>gRPC</strong> for internal calls where strict contracts, code generation and streaming help. Browsers need an additional layer.</li>
  <li><strong>Message queues</strong> where the caller should not wait or the receiver may be unavailable.</li>
</ul>
<p>Define contracts in a specification and generate clients and server stubs where practical. That discipline is central to our <a href="/services/api-development">API development</a> work.</p>

<h3>Talking to the database</h3>
<p>Options range from the standard database interface to generators that turn SQL into typed functions, and full object mappers. Many Go teams prefer keeping SQL visible, which makes performance easier to reason about. Schema changes should be versioned migrations that can run safely while old and new code are both live.</p>
`,
    },
    {
      heading: "Testing, observability and deployment",
      bodyHtml: `
<p>Go's tooling covers a lot without extra libraries, which helps keep pipelines straightforward.</p>

<h3>Testing</h3>
<p>Table-driven tests express many cases compactly. The standard library can run an HTTP server in tests, and fuzzing support helps with parsers and other code that handles untrusted input. Integration tests against a real database or broker in a container catch mistakes that mocks cannot. Benchmarks are useful for comparing changes to hot code, but they should reflect realistic data.</p>

<h3>Observability</h3>
<ul>
  <li>Structured logs with a request or trace identifier.</li>
  <li>Metrics for request rate, errors, latency, queue depth and goroutines.</li>
  <li>Distributed tracing where requests cross several services.</li>
  <li>Health and readiness checks that reflect whether the service can actually do its job.</li>
</ul>

<h3>Deployment</h3>
<p>A statically linked binary allows very small container images, although C dependencies change that picture. Run as an unprivileged user and keep the image rebuilt with current base layers. In containers, check that runtime settings for processors and memory match the limits you set. Dependency and vulnerability scanning should run on each build. Pipelines and runtime platforms are part of our <a href="/services/devops">DevOps service</a>, and <a href="/technologies/kubernetes">Kubernetes</a> is worth it only when the number of services justifies operating it.</p>
`,
    },
    {
      heading: "Adopting Go and how we would help",
      bodyHtml: `
<p>Replacing a working system all at once is risky and rarely needed. Go can be introduced where it solves a specific problem while the rest stays put.</p>

<h3>A measured path</h3>
<ol>
  <li>Profile the current system and state the problem in measurable terms of your own.</li>
  <li>Pick one bounded component, such as a heavy worker or a high-traffic endpoint.</li>
  <li>Write down its current behaviour, including edge cases and error responses.</li>
  <li>Build the replacement and compare it under realistic load, mirroring traffic where safe.</li>
  <li>Shift traffic gradually with a clear way back.</li>
  <li>Review whether the gain justifies doing more.</li>
</ol>

<h3>For new systems</h3>
<p>We would start with a single well-structured service unless there are real reasons for several. Splitting adds network failure, versioning and tracing work that a small team pays for every day; our article on <a href="/blog/microservices-vs-monolith-for-growing-products">microservices and monoliths</a> explains the trade-off.</p>

<h3>What you receive</h3>
<p>Source code, build and deployment definitions, tests, API contracts and runbooks, plus walkthroughs so your engineers can review and change the code. If your team is new to Go, pairing during delivery teaches idioms better than a document. Broader architectural questions can begin with <a href="/services/technical-consulting">technical consulting</a> before any code is written.</p>
`,
    },
  ],
  featuresHeading: "What our Go development covers",
  features: [
    {
      title: "Backend services",
      description:
        "HTTP and gRPC APIs with explicit contracts, timeouts, validation and consistent error responses.",
    },
    {
      title: "Concurrent workers",
      description:
        "Bounded worker pools and queue consumers that cancel cleanly and tolerate repeated delivery of messages.",
    },
    {
      title: "Platform tooling",
      description:
        "Command line utilities, agents and automation distributed as simple binaries for your engineering teams.",
    },
    {
      title: "Performance profiling",
      description:
        "CPU, memory, allocation and goroutine analysis to locate the real constraint before changing design.",
    },
    {
      title: "Incremental migration",
      description:
        "Component-by-component replacement with behaviour comparison, gradual traffic shifting and rollback.",
    },
    {
      title: "Operational readiness",
      description:
        "Structured logging, metrics, tracing, health checks, graceful shutdown and compact container builds.",
    },
  ],
  process: [
    {
      title: "Confirm the case for Go",
      description:
        "We examine workload, current constraints and team skills, and say if another route is better.",
    },
    {
      title: "Design contracts and failure behaviour",
      description:
        "Interfaces, data ownership, concurrency limits, timeouts and retry rules are written down first.",
    },
    {
      title: "Build with checks in place",
      description:
        "Tests, race detection, linting and vulnerability scanning run in the pipeline from the first change.",
    },
    {
      title: "Load test and observe",
      description:
        "We exercise critical paths with realistic volume and watch latency, memory and goroutine counts.",
    },
    {
      title: "Release gradually and transfer",
      description:
        "Traffic moves in steps with rollback available, followed by runbooks and team walkthroughs.",
    },
  ],
  faqs: [
    {
      question: "Is Go faster than Node.js?",
      answer:
        "For CPU-bound and highly concurrent work it usually has an advantage, because it runs compiled code across multiple cores within one process. For an API that mostly waits on a database, the difference may barely matter. Measure where time goes before choosing a language to fix it.",
    },
    {
      question: "Should we rewrite our backend in Go?",
      answer:
        "Seldom the whole thing at once. Identify the component that causes the pain, confirm the cause is in the application rather than data access or a dependency, and replace that part behind a stable interface. Keep the rest unless there is a clear reason to move it.",
    },
    {
      question: "Is Go suitable for a startup product?",
      answer:
        "It can be, particularly if the core product is an API, infrastructure or real-time data service and the founders know it. If the product is mostly screens, forms and administration, a fuller web framework may get you to users sooner. Speed of learning from customers matters early.",
    },
    {
      question: "Do we need a web framework in Go?",
      answer:
        "Often not. The standard library plus a light router and a few focused packages serves many APIs well. Frameworks can add conveniences such as binding and middleware, at the price of conventions you must learn and upgrade. Choose the least you need and apply it consistently.",
    },
    {
      question: "How do you find goroutine or memory leaks?",
      answer:
        "We watch goroutine counts and memory over time, capture profiles from a protected internal endpoint and compare them after load. Leaks usually trace to channels without receivers, missing cancellation, unclosed response bodies or growing caches. Tests with the race detector catch related mistakes, though not every leak.",
    },
    {
      question: "Can you work alongside our existing Go team?",
      answer:
        "Yes. We would follow your repository conventions, review process and release practices, and take on defined components or join feature work. We can also review an existing codebase for concurrency, timeout and error handling risks and give you a prioritised list to act on.",
    },
  ],
  ctaHeading: "Considering Go for a demanding service? Let us test the case with you",
} satisfies EntityPageEntry;
