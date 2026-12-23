import type { EntityPageEntry } from "../types";

export default {
  slug: "kubernetes",
  name: "Kubernetes",
  title: "Kubernetes Consulting Services: Clusters, Workloads and Operations",
  h1: "Kubernetes consulting for teams that need it to be calm, not clever",
  metaTitle: "Kubernetes Consulting Services | Torq Studio",
  metaDescription:
    "Kubernetes consulting services covering fit assessment, managed cluster design, workload configuration, scaling, security and upgrades your team can sustain.",
  focusKeyword: "kubernetes consulting services",
  secondaryKeywords: [
    "managed Kubernetes setup",
    "Kubernetes migration",
    "cluster security",
    "autoscaling",
    "GitOps deployment",
    "Kubernetes cost optimisation",
  ],
  targetAudience:
    "CTOs and platform leads running several services who are considering Kubernetes, or who already run it and find it fragile, costly or poorly understood",
  eyebrow: "TECHNOLOGY · KUBERNETES",
  subheading:
    "We help you decide whether Kubernetes is warranted, then design and run it sensibly: managed control plane, clear workload settings, safe releases and an upgrade routine.",
  takeaways: [
    "Kubernetes earns its place when many services, several teams or unusual scheduling needs outgrow simpler container platforms.",
    "Use a managed control plane unless you have a firm reason and the skills to run your own.",
    "Resource requests, health probes and disruption settings decide whether a cluster is stable far more than any add-on does.",
    "Upgrades are a recurring duty, so plan and budget for them from the first day.",
  ],
  sections: [
    {
      heading: "Should you be running Kubernetes at all?",
      bodyHtml: `
<p>Kubernetes is a system for running containers across a group of machines. You declare what should exist, such as three copies of a service behind a stable address, and controllers work continuously to make reality match. It restarts failed containers, places work where capacity exists and rolls out new versions gradually.</p>
<p>That power has a price. Someone must understand networking, access control, storage, upgrades and the add-ons that most clusters accumulate. For a single web application with a database, that overhead usually outweighs the benefit.</p>

<h3>Good reasons to adopt it</h3>
<ul>
  <li>Many independently deployed services that need consistent release, scaling and monitoring behaviour.</li>
  <li>Several teams sharing a platform, with a need for isolation, quotas and self-service.</li>
  <li>Mixed workloads, such as web services, queue workers, scheduled jobs and jobs needing specialised hardware.</li>
  <li>A requirement to run the same platform across more than one cloud or on your own servers.</li>
  <li>Software you ship to customers who operate Kubernetes themselves.</li>
</ul>

<h3>Reasons to wait</h3>
<p>Adopting it because it is popular, because a single service might grow one day, or to fix an unreliable release process tends to disappoint. A managed container service or application platform gives you most of the practical benefit with a fraction of the upkeep. Our <a href="/technologies/docker">Docker</a> page explains how to containerise first, which keeps the later move open. If your team is small and nobody wants to own the platform, we will recommend against it.</p>
`,
    },
    {
      heading: "Architecture decisions that are hard to change later",
      bodyHtml: `
<p>Some choices are cheap to revisit and some are not. We spend our early effort on the second kind.</p>

<h3>Control plane</h3>
<p>Managed offerings from the major clouds run the control plane for you, including its data store. You still own the worker nodes, the workloads, the add-ons and the upgrade timing. Running your own control plane is justified for on-premises or strictly isolated environments, and it needs people who can recover it under pressure.</p>

<h3>Cluster layout</h3>
<table>
  <thead><tr><th>Layout</th><th>Benefit</th><th>Cost</th></tr></thead>
  <tbody>
    <tr><td>One shared cluster, namespaces per team</td><td>Efficient use of capacity</td><td>Weaker isolation, shared upgrades</td></tr>
    <tr><td>Separate production and non-production</td><td>Safe place to rehearse changes</td><td>Two sets of add-ons to maintain</td></tr>
    <tr><td>Cluster per tenant or product</td><td>Strong separation</td><td>Much more operational work</td></tr>
  </tbody>
</table>
<p>Separating production from everything else is our usual starting point. Namespaces organise resources and scope permissions, but on their own they do not stop network traffic or guarantee fair use of capacity.</p>

<h3>Networking and entry</h3>
<p>The network plugin determines whether network policies are enforced and how addresses are consumed. Running out of address space in a cloud network is awkward to fix after launch. For incoming traffic, Ingress is widely used and the newer Gateway API offers clearer separation between platform and application responsibilities. We pick based on what your provider and chosen controller support well.</p>

<h3>State</h3>
<p>Stateful sets and persistent volumes work, and operators can automate database tasks. A managed database outside the cluster is still the safer default for most businesses, because backup, failover and restore are the provider's problem to engineer.</p>
`,
    },
    {
      heading: "Configuring workloads so they stay up",
      bodyHtml: `
<p>A cluster can be perfectly built and still unstable if the workloads are described carelessly. These settings are where most incidents originate.</p>

<h3>Requests and limits</h3>
<p>A request tells the scheduler how much processor and memory to reserve. A limit is a ceiling. Exceeding a memory limit gets the container killed, while exceeding a processor limit throttles it, which can show up as mysterious latency. Requests set far too high waste money, and requests set too low cause crowded nodes and evictions. We set initial values from observation and revisit them.</p>

<h3>Health probes</h3>
<ul>
  <li><strong>Readiness</strong> decides whether a pod receives traffic.</li>
  <li><strong>Liveness</strong> decides whether it should be restarted. A liveness check that depends on the database can restart every healthy pod during a brief database problem and turn a small fault into an outage.</li>
  <li><strong>Startup</strong> protects slow-starting applications from being restarted before they are ready.</li>
</ul>

<h3>Graceful change</h3>
<p>Pods are removed often: during releases, node upgrades and scale-down. Applications must handle the termination signal, stop accepting work and finish what is in progress. Pod disruption budgets stop maintenance from taking all replicas at once, and spreading replicas across zones protects against losing one. A single replica is not made resilient by being on Kubernetes.</p>

<h3>Jobs and workers</h3>
<p>Scheduled jobs can occasionally run late, twice or not at all, so they should be safe to repeat. Queue workers, common in <a href="/technologies/python">Python</a> and Java systems, should acknowledge work only after it is done.</p>
`,
    },
    {
      heading: "Releases, configuration and GitOps",
      bodyHtml: `
<p>Kubernetes is configured through declarative files, which makes it well suited to version control and review. The question is how to organise them without drowning in repetition.</p>

<h3>Managing manifests</h3>
<p>Plain files are fine at a very small scale. Kustomize layers environment differences over a shared base. Helm packages applications with templates and is the usual way to install third-party software, though heavily templated charts can become hard to read. We choose the least machinery that avoids copy and paste.</p>

<h3>Pull-based delivery</h3>
<p>In a GitOps model, a controller in the cluster compares what is in the repository with what is running and applies the difference. You get a clear history, straightforward rollback of configuration and less need to give the build system powerful cluster credentials. It also means manual fixes are reverted, which is a benefit once the team expects it and a surprise before then.</p>

<h3>Safe rollout</h3>
<p>The built-in rolling update replaces pods gradually, but it only knows whether pods are ready, not whether users are being served correctly. Canary and blue-green releases, backed by error and latency measures, catch more. Database changes must be compatible with both the old and new version while both are running. Our <a href="/services/devops">DevOps services</a> cover the pipeline that feeds all of this.</p>

<h3>Secrets</h3>
<p>Kubernetes secrets are only encoded by default, which is not encryption. We enable encryption at rest, restrict who can read them and usually source values from a cloud secret manager, so plaintext credentials never sit in a repository.</p>
`,
    },
    {
      heading: "Scaling and cost",
      bodyHtml: `
<p>Scaling happens at two levels. A horizontal pod autoscaler changes the number of pods, and a node autoscaler changes the number of machines. They need to agree, and neither is instant.</p>

<h3>Choosing a signal</h3>
<p>Processor use is a reasonable signal for compute-bound services and a poor one for workers waiting on a queue or an external API. For those, queue depth or request rate reflects demand better. Vertical autoscaling can suggest better requests, but it should not fight a horizontal autoscaler over the same measure.</p>

<h3>Where money goes</h3>
<ul>
  <li>Idle capacity caused by inflated requests.</li>
  <li>Non-production clusters left running around the clock.</li>
  <li>Traffic between zones and out to the internet.</li>
  <li>Load balancers and volumes left behind by deleted applications.</li>
  <li>Log and metric storage that grows faster than anyone reads it.</li>
  <li>The engineering time spent looking after the platform, which is frequently the largest item.</li>
</ul>

<h3>Practical savings</h3>
<p>Right-size requests from real usage, consolidate onto suitable node types, use interruptible capacity only for work that tolerates being stopped, and attribute spend by namespace so teams can see their own share. Provider choice affects pricing and features, so we look at your existing <a href="/technologies/aws">AWS</a> or <a href="/technologies/azure">Azure</a> arrangements before suggesting anything new.</p>
`,
    },
    {
      heading: "Security and access control",
      bodyHtml: `
<p>A default cluster is permissive. Hardening is a deliberate task, and it is far easier at the start than after many teams have come to rely on broad access.</p>

<h3>Baseline controls</h3>
<ol>
  <li>Role-based access tied to your identity provider, with cluster-wide administrator rights held by very few.</li>
  <li>Service accounts scoped per workload, with tokens not mounted where they are not needed.</li>
  <li>Workload identity for cloud access in place of long-lived keys.</li>
  <li>Network policies that deny by default and allow the paths that should exist, on a plugin that enforces them.</li>
  <li>Pod security standards that block privileged containers and root users unless there is a documented exception.</li>
  <li>Admission rules that reject images from unknown registries or manifests missing resource settings.</li>
  <li>A private or tightly restricted API endpoint and audit logging that someone reviews.</li>
</ol>

<h3>Third-party components</h3>
<p>Many add-ons ask for wide permissions. Each is software you must patch and trust, so we keep the list short and record why each one is there. A service mesh, for example, can provide mutual encryption and fine traffic control, but it adds proxies, upgrades and a new layer to debug. Install it for a specific requirement, not as a default.</p>

<h3>Compliance</h3>
<p>Declarative configuration and audit logs help you demonstrate control. They do not by themselves make a system compliant, and your own compliance advisers should confirm what your sector requires.</p>
`,
    },
    {
      heading: "Operating the cluster: upgrades, visibility and failure",
      bodyHtml: `
<p>Kubernetes releases move steadily and older versions stop receiving fixes. A cluster that is never upgraded becomes harder and riskier to upgrade each month.</p>

<h3>An upgrade routine</h3>
<ul>
  <li>Check for removed or deprecated interfaces in your manifests and add-ons.</li>
  <li>Upgrade a non-production cluster first and run real checks against it.</li>
  <li>Upgrade the control plane, then replace nodes in stages with disruption budgets respected.</li>
  <li>Confirm add-ons, ingress and monitoring behave before calling it finished.</li>
</ul>

<h3>Seeing what is happening</h3>
<p>Collect metrics, logs and traces outside the cluster they describe, so a failing cluster can still be investigated. Keep cluster events, which explain why pods were evicted or could not be scheduled. Alert on user-facing symptoms first and on platform conditions that predict them second.</p>

<h3>Failure modes we see often</h3>
<ol>
  <li>Pods stuck pending because no node can satisfy their requests.</li>
  <li>Crash loops caused by missing configuration or an over-eager liveness probe.</li>
  <li>Name resolution becoming a bottleneck under load.</li>
  <li>Expired certificates on a webhook that blocks all deployments.</li>
  <li>Volumes that cannot follow a pod to another zone.</li>
</ol>
<p>Ask how you would rebuild the cluster from nothing. Infrastructure and manifests in code, plus backups of any data held inside, turn that from guesswork into a procedure.</p>
`,
    },
    {
      heading: "How we help",
      bodyHtml: `
<p>Engagements usually begin in one of three places: you are deciding whether to adopt Kubernetes, you are planning a migration, or you have a cluster that causes trouble. In each case we start by understanding the workloads and the people who will operate them.</p>

<h3>Forms of engagement</h3>
<ul>
  <li><strong>Fit assessment.</strong> A written recommendation that includes the simpler alternatives and what each would cost you in effort.</li>
  <li><strong>Platform build.</strong> Infrastructure as code, a managed cluster, delivery pipeline, monitoring and documented conventions.</li>
  <li><strong>Migration.</strong> Services moved one at a time, with the old environment available until the new one has proven itself.</li>
  <li><strong>Cluster review.</strong> Findings on reliability, security and spend, ordered by risk.</li>
</ul>

<h3>Handing it to your team</h3>
<p>The aim is a platform your engineers can reason about. We provide templates for new services, runbooks for the common faults and working sessions on real incidents and releases. Where you would rather not operate it yourselves, ongoing help is available through <a href="/services/maintenance-and-support">maintenance and support</a>, with responsibilities written down so nothing falls between us.</p>
`,
    },
  ],
  featuresHeading: "What our Kubernetes consulting covers",
  features: [
    {
      title: "Fit assessment",
      description:
        "An honest comparison of Kubernetes with managed container and application platforms, based on your services and team.",
    },
    {
      title: "Cluster and network design",
      description:
        "Managed control plane, environment separation, address planning and ingress, all defined as infrastructure code.",
    },
    {
      title: "Workload configuration",
      description:
        "Requests, limits, probes, disruption budgets and graceful shutdown set for each service from observed behaviour.",
    },
    {
      title: "Delivery and GitOps",
      description:
        "Reviewed manifests, automated reconciliation and staged rollouts with a clear path back to the previous version.",
    },
    {
      title: "Hardening",
      description:
        "Scoped roles, workload identity, network policies, pod security standards and protected secrets.",
    },
    {
      title: "Operations and upgrades",
      description:
        "Monitoring, alerting, upgrade rehearsals, cost visibility and runbooks for the faults that actually occur.",
    },
  ],
  process: [
    {
      title: "Understand the workloads",
      description:
        "We inventory services, data stores, traffic patterns and the skills available to operate a platform.",
    },
    {
      title: "Decide and design",
      description:
        "We recommend for or against, then agree cluster layout, networking, delivery approach and ownership.",
    },
    {
      title: "Build the platform",
      description:
        "We create the cluster and supporting services from code, with monitoring and access control in place before applications arrive.",
    },
    {
      title: "Migrate in stages",
      description:
        "Lower-risk services move first, each tested for scaling, shutdown and rollback before the next follows.",
    },
    {
      title: "Operate and transfer",
      description:
        "We rehearse upgrades and incidents with your engineers and leave written procedures behind.",
    },
  ],
  faqs: [
    {
      question: "Is Kubernetes too much for a startup?",
      answer:
        "Usually, at the beginning. A small team gets more from shipping the product than from running a platform. A managed container or application service covers most early needs. If you already have many services, or customers who require Kubernetes, the calculation changes. We assess your actual situation instead of applying a rule by company size.",
    },
    {
      question: "Does a managed Kubernetes service remove the operational work?",
      answer:
        "It removes running the control plane, which is a large and delicate part. You still configure workloads, manage add-ons, plan upgrades, secure access, watch costs and respond to incidents. Some providers offer modes that also manage nodes, which reduces the work further in exchange for less control over how machines are set up.",
    },
    {
      question: "Can we move to Kubernetes without downtime?",
      answer:
        "Often, if the applications are stateless or their data already lives in a separate service. We run the new environment alongside the old, shift traffic gradually and keep a way back. Data moves, long-running connections and scheduled jobs that must not run twice need specific planning, and some may require a short agreed window.",
    },
    {
      question: "Why are our pods restarting?",
      answer:
        "The frequent causes are exceeding the memory limit, a liveness probe that is too strict, a crash from missing configuration or eviction because a node ran short of resources. The pod status, previous container logs and cluster events usually point to the answer. We check these before changing settings, to avoid hiding the real fault.",
    },
    {
      question: "Should the database run inside the cluster?",
      answer:
        "It can, using stateful sets and a mature operator, and that suits teams with strong database and platform skills or environments without a managed option. For most businesses a managed database outside the cluster is simpler and safer. Whichever you choose, rehearse restoring a backup, because an untested backup is not a recovery plan.",
    },
  ],
  ctaHeading: "Ask us whether Kubernetes is the right call for your services",
} satisfies EntityPageEntry;
