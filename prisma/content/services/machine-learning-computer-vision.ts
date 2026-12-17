import type { EntityPageEntry } from "../types";

export default {
  slug: "machine-learning-computer-vision",
  name: "Machine Learning & Computer Vision",
  title: "Machine Learning and Computer Vision: From Data to Production Systems",
  h1: "Machine learning and computer vision built for production, not demos",
  metaTitle: "Machine Learning & Computer Vision Services | Torq Studio",
  metaDescription:
    "Machine learning and computer vision development: problem framing, data, model building, evaluation, deployment and monitoring. See our approach and process.",
  focusKeyword: "machine learning development services",
  secondaryKeywords: [
    "computer vision development",
    "image recognition",
    "object detection",
    "predictive modelling",
    "MLOps",
    "visual inspection",
  ],
  targetAudience:
    "CTOs, product leaders and operations managers at growing businesses and enterprises who want to apply machine learning or computer vision to a concrete business problem and run it reliably",
  eyebrow: "SERVICE · MACHINE LEARNING & COMPUTER VISION",
  subheading:
    "We help you decide where machine learning and computer vision are worth using, then build, evaluate, deploy and monitor models that work on your real data. The aim is a dependable capability inside your product or process, not a clever prototype.",
  takeaways: [
    "Machine learning pays off for problems with patterns in data, repeated decisions and a clear cost of error. Many problems are better solved with rules or simple analytics.",
    "Data is the project. Quality, coverage and labelling usually decide the outcome more than the choice of model.",
    "Evaluation must reflect real use. A model that scores well on a tidy test set can still fail on the cases that matter in production.",
    "A model is a living component. Deployment, monitoring and retraining are part of the build, not an afterthought.",
  ],
  sections: [
    {
      heading: "What machine learning and computer vision are used for",
      bodyHtml: `
<p>Machine learning is the practice of building systems that learn patterns from data instead of following hand-written rules. Computer vision is the branch that works with images and video: recognising objects, reading text, detecting defects, measuring things and understanding scenes.</p>
<p>Both are tools. They are valuable when a decision is made often, depends on patterns that are hard to write as rules and has data to learn from. They are poor value when the problem is rare, undefined or better handled by a spreadsheet and a clear policy.</p>

<h3>Typical machine learning applications</h3>
<ul>
  <li><strong>Prediction.</strong> Forecasting demand, churn, equipment failure or delivery times.</li>
  <li><strong>Classification and scoring.</strong> Routing support tickets, flagging suspicious transactions, ranking leads.</li>
  <li><strong>Recommendation and personalisation.</strong> Suggesting products, content or next actions.</li>
  <li><strong>Anomaly detection.</strong> Spotting unusual patterns in sensors, logs or payments.</li>
  <li><strong>Optimisation.</strong> Scheduling, routing and pricing decisions informed by learned estimates.</li>
</ul>

<h3>Typical computer vision applications</h3>
<ul>
  <li><strong>Visual inspection.</strong> Detecting defects or missing parts on a production line.</li>
  <li><strong>Document and text extraction.</strong> Reading forms, labels, receipts and identity documents.</li>
  <li><strong>Counting and tracking.</strong> Stock on shelves, people flow, vehicles and equipment.</li>
  <li><strong>Quality and safety monitoring.</strong> Checking for protective equipment, hazards or compliance.</li>
  <li><strong>Medical and scientific imaging support</strong>, where regulation and clinical validation apply.</li>
</ul>

<h3>Where this sits in our work</h3>
<p>This service concentrates on classic and deep learning models for prediction and vision. For language-model products and assistants, see <a href="/services/ai-development">AI development</a>, and for workflow automation see <a href="/services/ai-automation">AI automation</a>.</p>
`,
    },
    {
      heading: "Framing the problem and deciding if ML is the right tool",
      bodyHtml: `
<p>Most failed projects fail before any model is trained, because the problem was never framed clearly. We spend deliberate time here.</p>

<h3>Questions we ask first</h3>
<ol>
  <li><strong>What decision or action will the model support?</strong> If nothing changes when the model speaks, it has no value.</li>
  <li><strong>What does a wrong answer cost?</strong> A missed defect and a false alarm have different costs, and both shape design.</li>
  <li><strong>What is the current baseline?</strong> People, rules or nothing. The model has to beat it meaningfully to justify itself.</li>
  <li><strong>What data exists, and is it representative?</strong> Is it the data the model will see in production?</li>
  <li><strong>Who uses the output and how?</strong> A prediction nobody trusts or sees does not help.</li>
  <li><strong>What are the constraints?</strong> Latency, hardware, privacy, explainability and regulation.</li>
</ol>

<h3>Simpler alternatives first</h3>
<p>We test whether rules, statistics or a standard analytics approach can meet the need. Business intelligence and reporting may answer the question without a model at all, see <a href="/services/business-intelligence">business intelligence</a>. If a simpler method is enough, we will recommend it, since it will be cheaper to build and easier to run.</p>

<h3>A feasibility step</h3>
<p>For uncertain problems we run a short feasibility study on a slice of real data. It tells you whether the signal is there, what accuracy might be possible and what it would take to reach it, before you commit to a full build. This is similar in spirit to our <a href="/services/product-discovery">product discovery</a> work.</p>
`,
    },
    {
      heading: "Data: collection, labelling and quality",
      bodyHtml: `
<p>In practice, data work is most of the effort, and it decides the ceiling on quality.</p>

<h3>Data assessment</h3>
<p>We look at volume, coverage, balance, drift over time, leakage and bias. For tabular problems, we check that features are available at the time of prediction. For vision, we look at lighting, angles, devices, backgrounds and the range of conditions in the real environment.</p>

<h3>Collection and pipelines</h3>
<p>Where data is missing, we help design capture: cameras, sensors, logging and user feedback loops. Reliable pipelines bring data into a governed store, which often overlaps with our <a href="/services/data-engineering">data engineering</a> work.</p>

<h3>Labelling</h3>
<p>Supervised models need examples with correct answers. We design labelling guidelines, choose tools, use domain experts for ambiguous cases, measure agreement between labellers and review samples of the labels for errors. Consistent labelling matters more than a large volume of inconsistent labels. Where useful, models can help pre-label data, with humans correcting it.</p>

<h3>Splitting and test design</h3>
<p>We separate training, validation and test data carefully, avoiding leakage such as near-duplicate images or the same customer appearing on both sides. We build test sets that include difficult and rare cases, because average performance hides the failures that matter.</p>

<h3>Privacy and governance</h3>
<p>Images of people and personal records raise privacy duties. We minimise what is collected, control access, document provenance and consider rules such as GDPR, or sector regulation, with your legal advisers. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> covers related protections.</p>
`,
    },
    {
      heading: "Modelling, evaluation and explainability",
      bodyHtml: `
<p>With a clear problem and good data, model building becomes disciplined experimentation.</p>

<h3>Approach to modelling</h3>
<ul>
  <li><strong>Start simple.</strong> A baseline, such as a linear model or a small gradient-boosted model for tabular data, sets the bar and is often good enough.</li>
  <li><strong>Use proven architectures.</strong> For vision, fine-tuning established pretrained networks usually beats building from scratch with limited data.</li>
  <li><strong>Iterate on data before models.</strong> Fixing labels and adding hard examples often helps more than tuning.</li>
  <li><strong>Track experiments.</strong> Code, data versions, parameters and results are recorded so work is reproducible.</li>
</ul>

<h3>Evaluation that reflects reality</h3>
<table>
  <thead><tr><th>Question</th><th>How we answer it</th></tr></thead>
  <tbody>
    <tr><td>Does it beat the baseline?</td><td>Compare with current process or a simple model</td></tr>
    <tr><td>Where does it fail?</td><td>Error analysis by segment, condition and class</td></tr>
    <tr><td>What is the cost trade-off?</td><td>Choose thresholds from the business cost of each error type</td></tr>
    <tr><td>Will it hold in production?</td><td>Test on recent, held-out data from live conditions</td></tr>
    <tr><td>Is it fair?</td><td>Check performance across groups where relevant</td></tr>
  </tbody>
</table>

<h3>Explainability and human oversight</h3>
<p>Where decisions affect people or require audit, we favour interpretable models or add explanation methods, confidence scores and review queues. A common pattern is automating clear cases and routing uncertain ones to a person, which improves safety and generates fresh labels.</p>

<h3>Edge cases and limits</h3>
<p>We document what the model is intended for, what it was tested on and where it should not be trusted. That model documentation is shared with your team and kept up to date.</p>
`,
    },
    {
      heading: "Deployment, MLOps and monitoring",
      bodyHtml: `
<p>A model that stays in a notebook delivers nothing. Putting it into production, and keeping it healthy, is half the work.</p>

<h3>Deployment options</h3>
<ul>
  <li><strong>Batch scoring.</strong> Predictions computed on a schedule, such as nightly forecasts.</li>
  <li><strong>Real-time API.</strong> A service that returns predictions within a latency budget, inside an application or workflow.</li>
  <li><strong>Edge deployment.</strong> Models running on devices or cameras where connectivity, latency or privacy demands it, with compression and hardware tuning.</li>
  <li><strong>Embedded in a product.</strong> Packaged into a mobile or web app. See <a href="/services/mobile-app-development">mobile app development</a>.</li>
</ul>

<h3>MLOps practices</h3>
<ol>
  <li><strong>Versioned data, code and models</strong> with reproducible training.</li>
  <li><strong>Automated pipelines</strong> for training, evaluation and release, using the delivery practices described in our <a href="/services/devops">DevOps</a> work.</li>
  <li><strong>Staged rollout</strong> with shadow mode and canary release to compare against the current process.</li>
  <li><strong>Rollback</strong> to a previous model version when needed.</li>
  <li><strong>Documentation and approval steps</strong> proportionate to the risk.</li>
</ol>

<h3>Monitoring and drift</h3>
<p>The world changes, and models degrade. We monitor input data, prediction distributions, latency, errors and, where outcomes are known, actual accuracy. Alerts fire when inputs shift or quality drops, and retraining is triggered by evidence, not by a calendar alone.</p>

<h3>Feedback loops</h3>
<p>User corrections and reviewed cases flow back into labelled data, so the system improves with use. We design this loop deliberately and watch for feedback effects that can reinforce errors.</p>

<h3>Cost and scale</h3>
<p>Inference cost, hardware and cloud usage are designed and monitored, with choices such as model size and batching balanced against accuracy.</p>
`,
    },
    {
      heading: "Process, timeline and engagement models",
      bodyHtml: `
<p>We reduce risk by proving value in steps. Early stages are small and cheap, and each one decides whether the next is justified. Timelines depend on data readiness, problem difficulty and integration needs, and we agree them as we learn.</p>

<h3>Typical phases</h3>
<table>
  <thead><tr><th>Phase</th><th>Focus</th><th>Outcome</th></tr></thead>
  <tbody>
    <tr><td>Frame</td><td>Problem, baseline, success measures, constraints</td><td>Clear brief and go or no-go criteria</td></tr>
    <tr><td>Data assessment</td><td>Availability, quality, labelling needs</td><td>Data plan and feasibility view</td></tr>
    <tr><td>Proof of concept</td><td>Baseline and first models on real data</td><td>Evidence of what is achievable</td></tr>
    <tr><td>Build</td><td>Pipeline, model, evaluation, integration</td><td>Production-ready system</td></tr>
    <tr><td>Deploy</td><td>Staged rollout, monitoring, documentation</td><td>Live, observed capability</td></tr>
    <tr><td>Operate and improve</td><td>Drift checks, retraining, new cases</td><td>Sustained performance</td></tr>
  </tbody>
</table>

<h3>Engagement models</h3>
<ul>
  <li><strong>Feasibility study.</strong> A short, fixed-scope step to learn whether the idea works on your data.</li>
  <li><strong>Project delivery.</strong> A defined system from data work to deployment.</li>
  <li><strong>Embedded ML engineers</strong> working with your team, through <a href="/services/staff-augmentation">staff augmentation</a> or a <a href="/services/dedicated-development-team">dedicated development team</a>.</li>
  <li><strong>Ongoing operations.</strong> Monitoring, retraining and improvement after launch.</li>
</ul>
`,
    },
    {
      heading: "Cost drivers, risks and how to start",
      bodyHtml: `
<p>ML projects carry more uncertainty than ordinary software, so we use staged commitments and avoid promising accuracy before seeing data.</p>

<h3>What drives cost</h3>
<ul>
  <li><strong>Data readiness.</strong> Collecting, cleaning and labelling data is often the largest line.</li>
  <li><strong>Problem difficulty.</strong> Subtle distinctions, rare events and variable conditions demand more data and iteration.</li>
  <li><strong>Accuracy requirements.</strong> Each step of improvement tends to cost more than the previous one.</li>
  <li><strong>Deployment target.</strong> Edge devices, strict latency and high throughput add engineering.</li>
  <li><strong>Integration.</strong> Connecting predictions into workflows, apps and systems of record.</li>
  <li><strong>Regulation and oversight.</strong> Validation, documentation and audit trails for sensitive uses.</li>
  <li><strong>Operations.</strong> Monitoring, retraining and infrastructure continue after launch.</li>
</ul>

<h3>Common failure modes</h3>
<ol>
  <li><strong>Starting with the technique.</strong> Looking for somewhere to use a model instead of a problem to solve.</li>
  <li><strong>Unrepresentative data.</strong> Great results in the lab, poor ones on the factory floor.</li>
  <li><strong>No baseline.</strong> Nobody can say whether the model is better than the current approach.</li>
  <li><strong>Ignoring deployment.</strong> A working prototype with no route to production.</li>
  <li><strong>No monitoring.</strong> Quality decays silently.</li>
  <li><strong>Overpromising.</strong> Expecting perfect accuracy from imperfect data.</li>
</ol>

<h3>How to start</h3>
<p>Tell us the decision you want to improve, the data you have and the constraints. We will propose a feasibility step and a plan. Use the <a href="/contact">contact page</a> to begin.</p>
`,
    },
  ],
  featuresHeading: "What our machine learning and computer vision work covers",
  features: [
    {
      title: "Problem framing and feasibility",
      description:
        "Clear definition of the decision, cost of errors and baseline, plus a short feasibility study on real data before a full build.",
    },
    {
      title: "Data pipelines and labelling",
      description:
        "Collection, cleaning and labelling workflows with guidelines, agreement checks and test sets that include the hard cases.",
    },
    {
      title: "Predictive and analytical models",
      description:
        "Forecasting, classification, scoring, recommendation and anomaly detection, starting with strong simple baselines.",
    },
    {
      title: "Computer vision systems",
      description:
        "Detection, classification, inspection, text extraction and tracking, using fine-tuned proven networks and real-condition testing.",
    },
    {
      title: "Deployment and MLOps",
      description:
        "Batch, real-time and edge deployment with versioning, automated pipelines, staged rollout and rollback.",
    },
    {
      title: "Monitoring and retraining",
      description:
        "Drift and quality monitoring, feedback loops and evidence-based retraining that keep performance steady as conditions change.",
    },
  ],
  process: [
    {
      title: "Frame the problem",
      description:
        "We define the decision, error costs, baseline and success measures, and check that a simpler approach would not do.",
    },
    {
      title: "Assess and prepare data",
      description:
        "We evaluate quality and coverage, design collection and labelling, and build test sets that reflect real conditions.",
    },
    {
      title: "Prove it on real data",
      description:
        "We build baselines and first models, analyse errors and report what accuracy is achievable and what it would take.",
    },
    {
      title: "Build and integrate",
      description:
        "We engineer the pipeline, serving layer and workflow integration, with human review paths where the stakes call for it.",
    },
    {
      title: "Deploy, monitor and improve",
      description:
        "We roll out in stages, monitor drift and quality, and retrain on evidence so the capability stays reliable.",
    },
  ],
  faqs: [
    {
      question: "How do we know if machine learning is right for our problem?",
      answer:
        "Look for a repeated decision, patterns in data that are hard to write as rules, available data and a clear cost of error. We test simpler options first, such as rules or analytics, and run a short feasibility study on your data. If the signal is not there, we will tell you before a full build.",
    },
    {
      question: "How much data do we need?",
      answer:
        "It varies with problem difficulty and approach. Fine-tuning pretrained models can work with modest labelled data, while subtle or rare cases need more. Quality and representativeness matter more than raw volume. A feasibility study on a slice of your data gives a much better answer than a general rule.",
    },
    {
      question: "Can you guarantee a level of accuracy?",
      answer:
        "Not before seeing the data. Accuracy depends on data quality, problem difficulty and conditions in production. We define success measures early, test against a baseline and report honestly what is achievable. Staged commitments mean you learn the likely result at low cost before investing in the full system.",
    },
    {
      question: "What is the difference between this and your AI development service?",
      answer:
        "Machine learning and computer vision here refers to models trained to predict, classify or see, such as forecasts, inspection and image recognition. AI development usually centres on language-model products, assistants and retrieval systems. The boundary is soft, and many projects combine both, which we scope together.",
    },
    {
      question: "Can models run on devices or cameras rather than the cloud?",
      answer:
        "Yes. Edge deployment is common for vision where latency, connectivity or privacy matter. It involves compressing and optimising models for the target hardware and testing on real devices. We weigh it against cloud deployment, which is simpler to update and monitor, and recommend based on your constraints.",
    },
    {
      question: "What happens when the model gets worse over time?",
      answer:
        "We monitor input data and predictions for drift, track real accuracy where outcomes are known and alert on changes. Retraining is triggered by evidence and goes through the same evaluation and staged rollout as the first release, with rollback to the previous version if the new one underperforms.",
    },
  ],
  ctaHeading: "Put machine learning to work on a real problem: talk to us",
} satisfies EntityPageEntry;
