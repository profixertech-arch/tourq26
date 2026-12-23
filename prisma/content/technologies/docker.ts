import type { EntityPageEntry } from "../types";

export default {
  slug: "docker",
  name: "Docker",
  title: "Docker Development Services: Images, Builds and Container Delivery",
  h1: "Docker development services for builds that behave the same everywhere",
  metaTitle: "Docker Development Services | Containers | Torq Studio",
  metaDescription:
    "Docker development services: clean Dockerfiles, small secure images, Compose for local work, faster CI builds and a sensible route to running them in production.",
  focusKeyword: "docker development services",
  secondaryKeywords: [
    "application containerisation",
    "Dockerfile optimisation",
    "Docker Compose setup",
    "container image security",
    "multi-stage builds",
    "container deployment",
  ],
  targetAudience:
    "Engineering leads and founders whose applications behave differently between laptops, test servers and production, or whose container builds are slow, large or insecure",
  eyebrow: "TECHNOLOGY · DOCKER",
  subheading:
    "We containerise applications so that what you test is what you run. That means clear Dockerfiles, lean images, repeatable builds and a production setup your own team can understand.",
  takeaways: [
    "Docker is most useful when environment differences cause bugs, onboarding takes days, or several services with different runtimes have to run together.",
    "A good image is small, built in stages, runs as a non-root user, contains no secrets and is promoted unchanged from test to production.",
    "Containers isolate processes but share the host kernel, so they are not a complete security boundary for untrusted code.",
    "Docker does not require Kubernetes. Many products run well on a single host or a managed container service.",
  ],
  sections: [
    {
      heading: "What Docker solves, and what it does not",
      bodyHtml: `
<p>Docker packages an application together with its runtime, system libraries and configuration defaults into an image. A container is a running instance of that image. Because the image carries its own filesystem, the same build can run on a developer laptop, a test server and a cloud service with far fewer surprises than installing dependencies by hand on each machine.</p>
<p>It helps to be clear about the limits. A container is an isolated process, not a small virtual machine. It shares the kernel of the host, so kernel features and processor architecture still matter. An image built for one architecture will not run natively on another, which is a common surprise when developers use ARM laptops and servers run on x86. Docker also does not fix a poorly designed application: a service that stores uploads on local disk or keeps sessions in memory will still lose them when its container is replaced.</p>

<h3>When Docker is a good fit</h3>
<ul>
  <li>Developers spend hours getting a project to run, and every machine is set up slightly differently.</li>
  <li>Your system combines several runtimes, for example a <a href="/technologies/node-js">Node.js</a> API, a Python worker and a database.</li>
  <li>You want one build artifact that moves through test, staging and production without being rebuilt.</li>
  <li>You plan to use a platform that accepts container images, so you can change provider with less rework.</li>
</ul>

<h3>When not to use it</h3>
<p>A static website served from a content delivery network does not need a container. Neither does a small function that runs well on a serverless platform, or a mobile app, which is distributed through app stores. Desktop software with a graphical interface is rarely a natural fit. If your team already deploys reliably to a managed application platform that builds from source, adding Dockerfiles may give you one more thing to maintain without a clear return. We will say so when that is the case.</p>
`,
    },
    {
      heading: "Writing Dockerfiles that stay maintainable",
      bodyHtml: `
<p>Most container problems start in the Dockerfile. It is easy to write one that works and hard to write one that is small, fast to rebuild and safe. We treat it as production code, reviewed like everything else.</p>

<h3>Multi-stage builds</h3>
<p>A multi-stage build compiles the application in one stage with the full toolchain, then copies only the output into a clean runtime stage. Compilers, package caches and test tools never reach production. This matters a great deal for compiled languages such as <a href="/technologies/go">Go</a>, where the final image can be tiny, and it still helps for Java, .NET and front-end builds.</p>

<h3>Layer order and caching</h3>
<p>Each instruction creates a layer, and Docker reuses a layer only if it and everything before it are unchanged. Copying the dependency manifest and installing packages before copying source code means an ordinary code change does not reinstall every library. A tidy <code>.dockerignore</code> file keeps local build output, version control data and environment files out of the build context.</p>

<h3>Choosing a base image</h3>
<table>
  <thead><tr><th>Base type</th><th>Strength</th><th>Trade-off</th></tr></thead>
  <tbody>
    <tr><td>Full distribution</td><td>Familiar tools, easy debugging</td><td>Large, more packages to patch</td></tr>
    <tr><td>Slim variant</td><td>Good balance for most services</td><td>Some build tools missing</td></tr>
    <tr><td>Alpine</td><td>Very small</td><td>Different C library can break native packages</td></tr>
    <tr><td>Distroless or scratch</td><td>Minimal attack surface</td><td>No shell, debugging needs other methods</td></tr>
  </tbody>
</table>
<p>Smallest is not automatically best. We have to weigh image size against compatibility and the ability of your team to investigate a fault at an awkward hour.</p>

<h3>Runtime behaviour</h3>
<p>The process in a container should handle the stop signal and shut down cleanly, finishing requests and closing connections. A shell wrapper that swallows signals is a frequent cause of slow, abrupt restarts. Logs go to standard output, configuration arrives from the environment, and a health check tells the platform whether the service can actually do its job.</p>
`,
    },
    {
      heading: "Local development with Docker Compose",
      bodyHtml: `
<p>Compose describes a set of services, networks and volumes in one file, so a new developer can start the application, its database, cache and queue with a single command. It is often the quickest win in the whole exercise.</p>

<h3>What a useful setup includes</h3>
<ul>
  <li>Source code mounted into the container with automatic reload, so changes appear without rebuilding.</li>
  <li>Named volumes for database data, with a documented way to reset to a clean state.</li>
  <li>Health checks and dependency conditions, so the application waits for the database to be ready rather than merely started.</li>
  <li>An example environment file that lists every variable without containing real values.</li>
  <li>Optional profiles for services that only some developers need.</li>
</ul>

<h3>Where local containers hurt</h3>
<p>On macOS and Windows, containers run inside a virtual machine. File sharing between the host and that machine can make large dependency folders noticeably slow, and reload watchers sometimes miss changes. We handle this by keeping dependencies inside volumes, or by running only the backing services in containers while the application runs natively. Both are legitimate. The goal is a pleasant development loop, not container purity.</p>
<p>Also check the licensing terms of the desktop tooling you use. Some products require a paid subscription for larger organisations, and there are alternative runtimes that build and run the same images.</p>

<h3>Compose in production</h3>
<p>Compose can run a modest production system on one server, and that can be a sensible choice for an internal tool or an early product. You then own patching, backups, certificate renewal and recovery, and a single host is a single point of failure. We make that trade-off explicit before anyone depends on it.</p>
`,
    },
    {
      heading: "Container security and the software supply chain",
      bodyHtml: `
<p>An image is a bundle of other people's software plus your own. Securing it means knowing what is inside, keeping it current and limiting what a compromised process could do.</p>

<h3>Controls we apply</h3>
<ul>
  <li><strong>Non-root user.</strong> The application runs without administrative rights, with a read-only filesystem where it can tolerate one.</li>
  <li><strong>No secrets in images.</strong> Credentials never go into build arguments or copied files, because layers keep them even if a later step deletes the file. Build secrets and runtime secret stores exist for this.</li>
  <li><strong>Pinned dependencies.</strong> Base images are referenced by digest where reproducibility matters, with an automated process to move forward so pinning does not mean never patching.</li>
  <li><strong>Image scanning.</strong> Known vulnerabilities are checked in the pipeline and again for images already in the registry.</li>
  <li><strong>Reduced privileges.</strong> Unnecessary Linux capabilities are dropped, and privileged mode is avoided.</li>
  <li><strong>Trusted sources.</strong> Public images are chosen from official or verified publishers, not whatever appears first in a search.</li>
</ul>

<h3>The mistakes that matter most</h3>
<p>Mounting the Docker socket into a container effectively grants control of the host. Publishing a database port to all network interfaces can expose it to the internet, sometimes bypassing firewall rules the administrator believed were protecting it. Running untrusted code in an ordinary container and assuming it is contained is another. Where real isolation between tenants is needed, we look at virtual machines or sandboxed runtimes instead.</p>
`,
    },
    {
      heading: "Building and shipping images in CI",
      bodyHtml: `
<p>Containers pay off when building and releasing them is automatic. A typical pipeline builds the image once for each change, tests it, scans it, pushes it to a registry and deploys that exact image onward.</p>

<h3>Making builds fast</h3>
<p>Continuous integration runners often start empty, so a local layer cache does not help them. We configure remote or registry-backed caching, use cache mounts for package managers and split slow steps so that unchanged parts are reused. If you need images for more than one processor architecture, we build them on native runners where possible, because emulation can be very slow.</p>

<h3>Tags, digests and rollback</h3>
<p>A tag such as latest can point to different content tomorrow, which makes it impossible to say what is running. We tag images with the source commit and deploy by immutable reference. Rolling back then means pointing at a previous image, although database changes still need to be backward compatible for that to be safe.</p>

<h3>Registry hygiene</h3>
<p>Registries fill up quietly. Retention rules remove old untagged layers while keeping anything that is deployed or needed for rollback. Access is scoped so that build jobs can push and runtime systems can only pull. The wider pipeline practice is covered by our <a href="/services/devops">DevOps services</a>.</p>
`,
    },
    {
      heading: "Where containers should run",
      bodyHtml: `
<p>Building an image is the easy half. Running it reliably is a separate decision, and the right answer depends on the number of services, the traffic pattern and who will look after the platform.</p>

<h3>The usual options</h3>
<table>
  <thead><tr><th>Option</th><th>Suits</th><th>Watch out for</th></tr></thead>
  <tbody>
    <tr><td>Single server with Compose</td><td>Internal tools, early products</td><td>No redundancy, manual upkeep</td></tr>
    <tr><td>Managed container service</td><td>Most web APIs and workers</td><td>Provider-specific configuration</td></tr>
    <tr><td>Serverless containers</td><td>Spiky or low traffic</td><td>Cold starts, request time limits</td></tr>
    <tr><td>Kubernetes</td><td>Many services and several teams</td><td>Significant operational load</td></tr>
  </tbody>
</table>
<p>We generally recommend a managed service on your existing cloud, whether that is <a href="/technologies/aws">AWS</a>, <a href="/technologies/azure">Azure</a> or another provider, before anything heavier. Because the application is already packaged as an image, moving to <a href="/technologies/kubernetes">Kubernetes</a> later is possible without rewriting the software.</p>

<h3>State and data</h3>
<p>Containers are designed to be thrown away. Databases are not. In production we usually place data in a managed database service and keep containers stateless. Running a database in a container is workable, but only with deliberate storage, backup and restore procedures that someone owns and has actually practised.</p>

<h3>Limits and observability</h3>
<p>Set memory and processor limits so one service cannot starve the rest, and check that the application runtime respects them. A process killed for exceeding memory often leaves little explanation in its own logs, so platform events and metrics need to be collected too.</p>
`,
    },
    {
      heading: "Common failure modes we look for",
      bodyHtml: `
<p>When we review an existing container setup, the same problems appear repeatedly. None is exotic, and most are inexpensive to fix once someone looks.</p>

<h3>In images and builds</h3>
<ol>
  <li><strong>Very large images</strong> that include compilers, test data and version control history, slowing every deployment.</li>
  <li><strong>Secrets baked into layers</strong> and then pushed to a shared registry.</li>
  <li><strong>Unpinned dependencies</strong> that make a rebuild of old code produce something different.</li>
  <li><strong>Base images never updated</strong>, so known vulnerabilities stay for as long as the service does.</li>
</ol>

<h3>At runtime</h3>
<ol>
  <li><strong>Several unrelated processes in one container</strong>, so a crash of one goes unnoticed.</li>
  <li><strong>Data written inside the container</strong> and lost on the next release.</li>
  <li><strong>Unbounded log files</strong> that fill the disk of the host.</li>
  <li><strong>Health checks that always pass</strong> because they only prove the process exists.</li>
  <li><strong>Migrations run by every instance at start-up</strong>, competing with each other during a release.</li>
</ol>

<h3>How we work through them</h3>
<p>We start with the issues that create risk, such as exposed ports and embedded credentials, then improve build speed and image size, and finally tidy the developer experience. Each change is small enough to test and reverse. You receive the reasoning in writing, so future contributors understand why the Dockerfile looks the way it does.</p>
`,
    },
    {
      heading: "Engaging us for Docker work",
      bodyHtml: `
<p>Container work is often a part of a larger effort, so we scope it to match. It may be a focused review of existing images, containerising an application that has never used them, or preparing a release path ahead of a cloud move.</p>

<h3>What we ask for</h3>
<ul>
  <li>Access to the source repositories and current build scripts.</li>
  <li>A description of how the application is deployed today, including anything done by hand.</li>
  <li>The environments you run, their operating systems and processor architectures.</li>
  <li>Any compliance rules about where images may be stored and who may publish them.</li>
</ul>

<h3>What you receive</h3>
<p>You get Dockerfiles and Compose files in your own repository, a pipeline that builds and publishes images, a short runbook covering release and rollback, and a walkthrough for your developers. We favour ordinary, well-documented features over clever tricks, because your team has to live with the result. If the application itself needs changes to behave well in containers, such as moving file storage to object storage, we describe that work separately so you can decide when to do it.</p>
`,
    },
  ],
  featuresHeading: "What our Docker work includes",
  features: [
    {
      title: "Containerisation assessment",
      description:
        "A review of your application for local file use, session handling, configuration and architecture assumptions before anything is packaged.",
    },
    {
      title: "Lean multi-stage images",
      description:
        "Dockerfiles that separate build tools from the runtime, order layers for caching and run as an unprivileged user.",
    },
    {
      title: "Compose developer environment",
      description:
        "A one-command local setup with databases, queues and health checks, tuned so that reload stays responsive on your machines.",
    },
    {
      title: "Image security checks",
      description:
        "Vulnerability scanning, secret handling, pinned base images and reduced privileges wired into the build.",
    },
    {
      title: "CI build and registry setup",
      description:
        "Cached builds, traceable tags, scoped registry access and retention rules that keep storage under control.",
    },
    {
      title: "Production deployment path",
      description:
        "A recommended runtime with resource limits, logging, health checks and a documented rollback procedure.",
    },
  ],
  process: [
    {
      title: "Map the application",
      description:
        "We list services, runtimes, stored data and manual deployment steps, and note anything that will not survive a container restart.",
    },
    {
      title: "Package and run locally",
      description:
        "We write Dockerfiles and a Compose setup, then confirm that a developer can start the whole system from a clean checkout.",
    },
    {
      title: "Automate the build",
      description:
        "The pipeline builds, tests, scans and publishes one image per change, with caching to keep feedback quick.",
    },
    {
      title: "Release to production",
      description:
        "We move environments over in stages, verify health and shutdown behaviour and rehearse a rollback.",
    },
    {
      title: "Hand over",
      description:
        "We document decisions, walk your team through the files and agree how base images will be kept up to date.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between a Docker image and a container?",
      answer:
        "An image is a read-only package containing your application, its libraries and default settings. A container is a running instance of that image with its own writable layer and network identity. You can start many containers from one image. When a container is removed, anything written inside it goes too, unless it was stored in a volume.",
    },
    {
      question: "Do we need Kubernetes if we use Docker?",
      answer:
        "No. Docker images can run on a single server, a managed container service or a serverless container platform. Kubernetes becomes worthwhile when you operate many services, need fine control over scheduling and networking, and have people to run it. Starting simpler keeps cost and complexity down, and the same images can move later.",
    },
    {
      question: "Can you containerise an older application?",
      answer:
        "Often, yes. The difficulties are usually local file storage, hard-coded addresses, licences tied to a machine or dependencies on a particular operating system. We assess these first. Sometimes a few small code changes are enough, and sometimes the application is better left where it is until a wider modernisation is planned.",
    },
    {
      question: "Are containers secure?",
      answer:
        "They can be run securely, but they are not a strong boundary by default because they share the host kernel. Running as a non-root user, dropping unneeded privileges, scanning images, keeping secrets out of layers and patching base images all matter. For untrusted code or strict tenant separation we consider virtual machines or sandboxed runtimes.",
    },
    {
      question: "Why is our Docker build so slow?",
      answer:
        "Common causes are a large build context, source code copied before dependencies are installed, no shared cache between CI runners and emulated builds for a second processor architecture. Each has a specific fix. We measure where the time goes before changing anything, so the effort lands on the step that actually costs you.",
    },
  ],
  ctaHeading: "Tell us what breaks between laptop and production",
} satisfies EntityPageEntry;
