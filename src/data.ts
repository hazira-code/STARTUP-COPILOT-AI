import { 
  ValidationResult, 
  CompetitorResult, 
  MarketResult, 
  RevenueResult, 
  BusinessPlanResult, 
  PitchDeckResult, 
  PitchSlide,
  RoadmapResult, 
  LeanCanvasResult, 
  DnaResult, 
  UnicornResult,
  TaskItem
} from "./types";

export const SAMPLE_STARTUPS = [
  {
    name: "AetherOps AI",
    description: "An autonomous DevOps co-pilot that predicts deployment failures, automatically rolls back buggy releases, and optimizes cloud resource allocations in real-time.",
    industry: "AI & Automation",
    targetAudience: "SREs, DevOps Engineers, and CTOs at scaling tech teams",
    problemStatement: "Cloud environments are too complex; manually triaging production failures takes hours of stressful on-call time.",
    region: "North America & Europe"
  },
  {
    name: "HealPath",
    description: "A decentralized direct-to-patient pediatric care management system that coordinates chronic illness plans and integrates wearable telemetry for instant symptom logging.",
    industry: "HealthTech",
    targetAudience: "Parents of children with chronic illnesses, and pediatric care teams",
    problemStatement: "Chronic pediatric care is fragmented, causing high parent anxiety and missing patient telemetry trends.",
    region: "Global"
  },
  {
    name: "FinFlow",
    description: "A real-time B2B liquidity routing protocol that allows e-commerce platforms to automatically sweep idle checkout funds into high-yield treasury products.",
    industry: "FinTech",
    targetAudience: "Scaling e-commerce operators and treasury leads",
    problemStatement: "Idle working capital sits in checking accounts earning 0% yield while waiting for payout cycles.",
    region: "Global"
  }
];

export const INDUSTRIES = [
  "AI & Automation",
  "SaaS & Developer Tools",
  "FinTech",
  "HealthTech",
  "EdTech & Future of Work",
  "Web3 & Decentralized Web",
  "ClimateTech & Sustainability",
  "Consumer Marketplace",
  "E-Commerce & Retail"
];

export const REGIONS = [
  "North America",
  "Europe",
  "Asia-Pacific",
  "Latin America",
  "Middle East & Africa",
  "Global"
];

// High-fidelity pre-compiled models for "AetherOps AI" demo startup
export const DEMO_VALIDATION: ValidationResult = {
  feasibilityAnalysis: "AetherOps AI represents a high-feasibility venture due to its clear target metrics and self-healing microservice integrations. The immediate bottleneck lies in establishing secure read/write permissions on customer cloud nodes, which must be overcome via local SOC2 certifications.",
  strengths: [
    "High ARR potential with clear usage expansion loops based on cloud node count.",
    "Very high urgency: SRE on-call fatigue is a major driver of high tech team churn.",
    "Self-reinforcing feedback loop: more deployment telemetry directly improves the predictive accuracy."
  ],
  weaknesses: [
    "Lengthy security audits when requesting write access to production clusters.",
    "High liability exposure if the automated roll-back protocol triggers a false positive during peak load.",
    "Extremely competitive talent pool for AI site reliability engineers."
  ],
  opportunities: [
    "Direct native integrations into top platforms like Vercel, AWS Control Tower, and GCP Console.",
    "Securing enterprise-level advisory contracts with premier cloud aggregators.",
    "Developing secondary compliance reporting modules as a premium add-on."
  ],
  risks: [
    "AWS or Google introducing native self-healing capabilities directly into their core consoles.",
    "High initial costs of model training on raw log databases.",
    "Potential enterprise sales resistance during tight economic software budget review cycles."
  ],
  validationScore: 89,
  growthScore: 92,
  marketFitScore: 86,
  fundingReadinessScore: 85,
  marketDemandScore: 91,
  successProbability: 82,
  recommendedNextSteps: [
    "Publish a technical open-source log analyzer script on GitHub to build developer trust.",
    "Run an invitation-only closed-beta with 10 engineering directors in your immediate network.",
    "Draft a strict SOC2 compliance protocol explaining how customer credentials are encrypted in transit."
  ]
};

export const DEMO_COMPETITORS: CompetitorResult = {
  directCompetitors: [
    { name: "PagerDuty", strengths: "Immense legacy market share, robust incident alerting architecture, trusted enterprise brand", weaknesses: "Purely reactive alert triage, extremely expensive per-seat pricing, lacks automated rollback code execution", pricing: "$29 - $120/seat/mo", marketShare: "42%" },
    { name: "Dynatrace", strengths: "Deep stack telemetry observability, extensive host mapping capabilities", weaknesses: "Extremely heavy deployment agents, legacy setup workflows requiring weeks of professional setup", pricing: "Custom Enterprise ($10k+ / yr)", marketShare: "20%" }
  ],
  indirectCompetitors: [
    { name: "AWS CloudWatch", strengths: "Natively integrated with all AWS services, virtually zero configuration required", weaknesses: "Vastly limited multi-cloud capabilities, generic alerts that lack granular predictive logic", pricing: "Usage-based tiering" }
  ],
  emergingCompetitors: [
    { name: "Sentry.io AI Bot", strengths: "Huge existing dev install base, rapid automated exception triages", weaknesses: "Primarily application error tracking, lacks direct cluster node infrastructure remediation", threatLevel: "High", pricing: "Freemium / Developer" }
  ],
  gapAnalysis: "Incumbents operate primarily as reactive alerting dashboards, inundating SREs with alarm fatigue. The core gap is proactive, self-remediating action: actively executing safe automated rollbacks or resizing Kubernetes clusters before crashes manifest.",
  positioningStrategy: "Position AetherOps AI as 'The Self-Healing SRE Co-Pilot'—not an alert dashboard, but an autonomous operational team member that solves issues before they page an active human.",
  featureMatrix: [
    { featureName: "Automated Rollbacks", us: "Yes", direct1: "No", direct2: "No" },
    { featureName: "Predictive Alarm Triage", us: "Yes", direct1: "Partial", direct2: "Yes" },
    { featureName: "Multi-cloud Node Mapping", us: "Yes", direct1: "Yes", direct2: "Yes" },
    { featureName: "SOC2 Encrypted Tunneling", us: "Yes", direct1: "Yes", direct2: "Yes" }
  ],
  marketPositioningCoordinates: [
    { name: "AetherOps AI", priceScale: 40, featureScale: 92 },
    { name: "PagerDuty", priceScale: 85, featureScale: 65 },
    { name: "Dynatrace", priceScale: 95, featureScale: 80 },
    { name: "AWS CloudWatch", priceScale: 30, featureScale: 55 }
  ]
};

export const DEMO_MARKET: MarketResult = {
  tam: 18500,
  sam: 3400,
  som: 260,
  tamExplanation: "Estimated total software spend globally across Cloud Observability, AIOps, and DevOps tooling by mid-to-large size technology teams (~185,000 active enterprises averaging $100k yearly tooling budgets).",
  samExplanation: "The addressable subset within Cloud Native Kubernetes environments across North America & Europe (~34,000 active setups averaging similar license packages).",
  somExplanation: "Our projected captured SOM of 7.6% of Cloud Native SRE accounts within 36 months, driven primarily by our product-led developer distribution model.",
  industryTrends: [
    "Transition from reactive APM dashboards to autonomous self-healing AI agents.",
    "Vast increase in multi-cloud and sovereign cloud clusters driven by localized data localization acts.",
    "Consolidation of developer tools into unified observability suites to combat 'subscription fatigue'."
  ],
  painPoints: [
    "Alert fatigue: SRE leads getting woken up multiple times a night for non-critical warnings.",
    "Manual triaging: Spending hours searching Elasticsearch logs to locate a single bad commit.",
    "Cloud waste: Over-provisioning staging and production clusters due to fear of load spikes."
  ],
  customerPersonas: [
    {
      title: "Observability Lead David",
      description: "Manages a scaling cluster of 50+ Kubernetes nodes at a growth-stage FinTech firm. Strictly guards system uptime SLAs.",
      goals: ["Eliminate midnight alarm fatigue for non-critical incidents", "Automate post-mortem incident report compilation", "Bridge communication gaps between DevOps and Product teams"],
      frustrations: ["Too many fragmented alerts across Slack and PagerDuty", "Spike load crashes occurring before autoscaling triggers", "High pricing tiers from legacy observability providers"]
    },
    {
      title: "CTO Marcus",
      description: "Leads a 60-person technology division. Focuses heavily on resource efficiency, engineering velocity, and reducing operational risk.",
      goals: ["Reduce average Mean Time to Resolution (MTTR) by 50%", "Prevent SRE burn-out and talent churn", "Optimize monthly cloud infrastructure spend"],
      frustrations: ["High software licenses costing more than the core cloud servers", "Slow feature velocity because engineers are caught in triage loops"]
    }
  ]
};

export const DEMO_REVENUE: RevenueResult = {
  models: [
    {
      name: "SaaS Per-Node Subscription",
      pros: ["Direct alignment with infrastructure scale", "Extremely predictable MRR expansion", "Frictionless expansion tiering"],
      cons: ["May disincentivize node growth scaling", "Requires constant node sync verification"],
      revenuePotential: "High",
      pricingStrategy: "Charge a flat monthly license calculated against active Kubernetes/Node clusters.",
      tiers: [
        { tierName: "Sandbox Pack", price: "$49/mo", features: ["Up to 5 server nodes", "Standard log predictive analysis", "Slack alert notifications", "2-day retention log pipeline"] },
        { tierName: "Production Core", price: "$249/mo", features: ["Up to 25 server nodes", "Automated rollbacks & recovery", "SAML SSO security integration", "30-day retention log pipeline", "SLA uptime guarantee"] },
        { tierName: "Global Fleet", price: "Custom", features: ["Unlimited cluster server nodes", "Dedicated solutions architect", "Custom compliance reports", "Real-time voice support hotlines"] }
      ]
    },
    {
      name: "Autonomous Action Token Pricing",
      pros: ["Zero setup cost friction for prospective accounts", "Direct value metrics (only pay when issues are actively prevented)"],
      cons: ["Unpredictable billing spikes", "Users fear running complex testing algorithms"],
      revenuePotential: "Medium-High",
      pricingStrategy: "Charge purely per automated remediation executed.",
      tiers: [
        { tierName: "SRE Ally", price: "$5 / automated fix", features: ["First 3 actions free every month", "Complete rollback logs", "Weekly analytics reports"] }
      ]
    }
  ],
  monetizationRoadmap: [
    "Q1: Launch the standard Per-Node SaaS subscription model to secure early predictable baseline revenue.",
    "Q2: Introduce advanced automated rollback tokens as a premium add-on for SREs handling complex fleets.",
    "Q3: Launch integrated custom analytics dashboards for enterprise CTOs as a value-add up-charge."
  ]
};

export const DEMO_BUSINESS_PLAN: BusinessPlanResult = {
  executiveSummary: "### Executive Summary\n\n**AetherOps AI** is an innovative developer operations platform designed to introduce **autonomous, self-healing orchestration** into scaling cloud fleets. By applying fine-tuned machine learning models directly onto real-time server logs, we predict cluster failures 10 minutes before they occur and automatically trigger safe, sandboxed rollbacks. We solve SRE burn-out, cut Mean Time to Resolution (MTTR) from hours to seconds, and reduce infrastructure spend by optimizing node scaling parameters dynamically.",
  companyOverview: "### Company Overview\n\nIncorporated as a cloud infrastructure SaaS, AetherOps AI is headquartered in North America. Our core technology is a proprietary log compression and anomaly matching engine that integrates natively with standard Kubernetes, AWS, and GCP endpoints. We prioritize absolute data integrity, encrypting all pipeline metrics in transit and at rest.",
  missionVision: "### Mission & Vision Statement\n\n* **Mission:** To eliminate the stress of system reliability operations, enabling tech teams to deploy software with complete confidence.\n* **Vision:** To become the default self-governing brain powering the world's secure cloud infrastructure ecosystems.",
  marketAnalysis: "### Market Analysis\n\nThe worldwide cloud observability and SRE tooling market represents an $18.5 Billion addressable opportunity, growing at 14.5% annually. Existing solutions are passive dashboards that require manual observation and custom rule writing. AetherOps AI targets the active mid-market cloud native segment, resolving alerts automatically without requiring SRE intervention.",
  marketingSalesStrategy: "### Marketing & Sales Strategy\n\nWe utilize a specialized **Developer-Led Growth (DLG)** engine:\n\n1. **Open-Source Log Analyzer:** A free CLI utility that scans server history logs and prints a detailed 'Reliability Audit Report' locally.\n2. **Targeted Tech Blogs:** Actionable technical analysis highlighting common failure patterns (e.g. Memory Leak patterns in Node.js).\n3. **Institutional Hubs:** Presenting case study results demonstrating 60%+ alert fatigue reduction at tech conferences.",
  operationalPlan: "### Operational Plan\n\n* **Product Lifecycle:** Bi-weekly Agile development cycles with automated regression testing on complex cluster arrays.\n* **Customer Support:** Integrated AI-assisted incident desks with 15-minute response times for critical production events.\n* **Security:** Continuous SOC2 compliance monitoring and rigorous third-party penetration audits.",
  financialPlan: "### Financial Plan\n\n* **Year 1 Target:** Onboard 80 mid-market companies to achieve $240,000 in Annual Recurring Revenue (ARR).\n* **Year 2 Target:** Expand seat density and introduce Enterprise Fleet options to achieve $1.8M ARR with positive cash flows.\n* **Use of Capital:** 65% core DevOps engineering, 25% product-led marketing, 10% compliance and legal.",
  growthRiskAnalysis: "### Growth & Risk Analysis\n\nPrimary growth vectors include native partnerships with AWS Marketplace and Heroku/Vercel integrations. Key operational risks include false rollbacks of legitimate service configurations, mitigated via multi-factor health check confirmations and optional 'human-in-the-loop' authorization toggles."
};

export const DEMO_PITCH_DECK: PitchSlide[] = [
  { slideNumber: 1, title: "AetherOps AI", subtitle: "Autonomous Self-Healing Cloud Infrastructure", points: ["Predicting and remediating server failures automatically", "Slashing MTTR from hours to seconds", "Eliminating SRE alert fatigue and midnight outages"], visualSuggestion: "Deep dark background with glowing purple network matrix node visualization and crisp Space Grotesk display headers.", speakerNotes: "Good afternoon. We are here today to share AetherOps AI, an intelligent co-pilot that makes cloud infrastructure completely self-healing." },
  { slideNumber: 2, title: "The SRE Alert Crisis", subtitle: "Wasting Thousands on Alarm Fatigue", points: ["DevOps leads spend 40% of their day triaging redundant alarms", "Legacy alerts are purely reactive: telling you only *after* a system crashed", "On-call stress is the #1 driver of talent attrition in technology teams"], visualSuggestion: "Split layout: left side has cascading alert notifications; right side highlights the statistic '74% of SREs suffer on-call burnout'.", speakerNotes: "Server incident dashboards have not kept pace with cloud scale. Engineers are drowning in noise, missing critical warnings because of alarm fatigue." },
  { slideNumber: 3, title: "The Solution: AetherOps", subtitle: "Proactive Autonomous Remediation", points: ["Predictive log scanning catches anomalies 10 mins before crashes", "Automated, sandboxed rollbacks execute remediation immediately", "Optimized autoscaling sweeps idle node servers to cut costs by 30%"], visualSuggestion: "A polished bento grid showing real-time automated action tracking logs and a clean reliability score gauge moving upward.", speakerNotes: "Instead of paging an engineer at 2 AM, AetherOps automatically triages, identifies the bad deployment commit, and rolls it back safely." },
  { slideNumber: 4, title: "A Multi-Billion Market", subtitle: "Capturing the Observability Landscape", points: ["TAM: $18.5 Billion cloud observability market space", "SAM: $3.4 Billion specifically within Kubernetes systems in NA & EU", "SOM: $260 Million realistic Year 3 capture target"], visualSuggestion: "Beautiful nested SVG circles illustrating TAM, SAM, and SOM with glowing border paths.", speakerNotes: "Observability spend is growing rapidly as companies move towards complex Kubernetes microservices. We target a highly active, expanding sector." },
  { slideNumber: 5, title: "The Self-Healing Engine", subtitle: "Under the Hood of AetherOps", points: ["Proprietary log compression model scans 1GB of logs in milliseconds", "Pre-built connectors to Kubernetes, GCP, AWS, and major CI tools", "Secure sandboxed environment ensures absolute safety on execution"], visualSuggestion: "Sleek architecture flowchart illustrating log ingestion mapping to predictive analysis and automated rollback execution.", speakerNotes: "Our technical edge lies in our rapid log parsing technology, allowing us to capture microscopic error patterns without impacting server speeds." },
  { slideNumber: 6, title: "Business Model", subtitle: "Predictable, Scale-Aligned SaaS", points: ["Sandbox Pack: $49/mo for early-stage test teams", "Production Core: $249/mo for scaling development hubs", "Global Fleet: Custom enterprise licenses with dedicated support"], visualSuggestion: "Three glassmorphism pricing cards with clear feature checklists, highlighting the 'Production Core' tier.", speakerNotes: "Our pricing scales directly with client server node count. It lowers friction for early adopters while maximizing ARR as customers scale." },
  { slideNumber: 7, title: "Competitor positioning", subtitle: "Moving Beyond Reactive Dashboards", points: ["Legacy APMs (PagerDuty, Datadog) are slow, reactive, and expensive", "Cloud-native default tools lack predictive automation and multi-cloud support", "AetherOps AI is the only platform actively implementing safe rollbacks"], visualSuggestion: "A clean 2D chart plotting price versus active automated remediation, putting AetherOps alone in the high-value quadrant.", speakerNotes: "While competitors charge thousands to show you graphs of your systems crashing, we actively prevent the crash from occurring." },
  { slideNumber: 8, title: "Product-Led Growth", subtitle: "Building a Viral Developer Loop", points: ["Free open-source CLI CLI utility generates immediate reliability reports", "Technical developer content drives inbound organic developer trust", "Accelerator integrations onboard entire founder cohorts instantly"], visualSuggestion: "Funnel visual mapping open-source developers to active platform registrations and premium conversions.", speakerNotes: "We don't rely on long enterprise sales lunches. SREs download our free CLI tool, see security gaps in their logs, and register on our platform." },
  { slideNumber: 9, title: "Financial Forecast", subtitle: "Rapid Path to Operational Scale", points: ["Year 1 Target: 80 active enterprise accounts ($240K ARR)", "Year 2 Target: 600 active enterprise accounts ($1.8M ARR)", "Target gross margin of 88% driven by lean model routing"], visualSuggestion: "Elegant interactive bar graph displaying ARR growth mapping against operational margins.", speakerNotes: "Due to our low marginal cost and PLG model, we project reaching cash-flow positive status within our first 15 months." },
  { slideNumber: 10, title: "Our Visionary SRE Team", subtitle: "Built by Operators, for Operators", points: ["CEO: Former DevOps Lead at Unicorn SaaS, scaled fleet to 10k nodes", "CTO: PhD in ML, author of 4 patents in automated log triaging", "Head of Growth: Led dev marketing at premier database platform"], visualSuggestion: "Profile card layouts with sleek rounded slot visuals and concise experience text badges.", speakerNotes: "We have lived on-call fatigue. Our team possesses the exact combination of operational, machine learning, and developer marketing experience needed to lead." },
  { slideNumber: 11, title: "Seed Ask: $1.5M", subtitle: "Accelerating Engineering and Growth", points: ["60% allocated to scaling ML core reliability models", "30% dedicated to product-led developer acquisition funnels", "10% for security certification and SOC2 compliance monitoring"], visualSuggestion: "A minimal, clean visual gauge dividing the $1.5M funding round across engineering, marketing, and compliance.", speakerNotes: "We are raising to accelerate our engineering timeline and acquire the target developer accounts awaiting our public launch." },
  { slideNumber: 12, title: "Join Us", subtitle: "Building the Autonomous SRE Co-Pilot", points: ["Email: hello@aetherops.ai", "SaaS: www.aetherops.ai", "Redefining system reliability for the next century"], visualSuggestion: "Clean, large, centered contact details against an ambient dark-violet background aura.", speakerNotes: "Thank you for your time. Let's build a future where cloud infrastructure is completely self-healing." }
];

export const DEMO_ROADMAP: RoadmapResult = {
  plan30Days: {
    milestone: "Kubernetes Integration MVP",
    tasks: [
      "Finalize the core Kubernetes webhook listener architecture.",
      "Integrate basic log parsing machine learning models.",
      "Conduct alpha tests with 5 developer-friends in closed network."
    ],
    kpis: [
      "Successfully parse 500,000 server logs under 1 second.",
      "Achieve zero false-positive automated rollbacks in test runs."
    ]
  },
  plan90Days: {
    milestone: "Beta Release & Alert Integrations",
    tasks: [
      "Incorporate native Slack and PagerDuty alert forwarding.",
      "Deploy self-serve cloud dashboard UI to early pre-registrations.",
      "Establish basic unit economic tracking dashboards."
    ],
    kpis: [
      "Onboard 40+ active beta team clusters.",
      "NPS above 50 on alert triage modules."
    ]
  },
  plan6Months: {
    milestone: "Public Launch & Traction Expansion",
    tasks: [
      "Execute public Product Hunt launch and developer blog campaigns.",
      "Unveil the Per-Node premium SaaS pricing tiers.",
      "Achieve SOC2 Type I compliance certification."
    ],
    kpis: [
      "Secure $15,000 MRR from growth-stage teams.",
      "Under 3% monthly customer account churn."
    ]
  },
  plan1Year: {
    milestone: "AWS Marketplace & SOC2 Type II",
    tasks: [
      "Integrate directly with AWS Marketplace for standard one-click purchasing.",
      "Obtain formal SOC2 Type II security certification.",
      "Launch specialized enterprise features like saml SSO and log exports."
    ],
    kpis: [
      "Secure 300+ paid developer accounts ($1.2M ARR run rate).",
      "LTV/CAC ratio of premium acquisition exceeding 4.5x."
    ]
  }
};

export const DEMO_LEAN_CANVAS: LeanCanvasResult = {
  problem: "• SRE alert fatigue wakes up engineers multiple times a night.\n• Manual triaging of microservice logs takes hours of precious developer time.\n• Cloud infrastructure is over-provisioned due to fear of load crashes.",
  solution: "• Predictive machine learning models that detect errors 10 mins before crashes.\n• Safe, sandboxed, automated rollbacks of faulty deployment commits.\n• Dynamic cluster autoscaling matching real-time resource demands.",
  keyMetrics: "• Mean Time to Resolution (MTTR) under 15 seconds.\n• Alert triage fatigue reduction rate (%).\n• Average monthly cloud spending saved ($).",
  uniqueValueProposition: "The self-healing co-pilot for cloud native SREs that resolves incident outages and alert fatigue autonomously before your on-call team can even open their laptops.",
  unfairAdvantage: "Proprietary pre-trained server anomaly model trained on billions of real-world cluster failure logs, achieving 94% prediction accuracy.",
  channels: "• Direct integrations in Slack App Directory and AWS Marketplace.\n• Open-source local log analyzer utility published on GitHub.\n• Inbound technical blog articles detailing production incident root-causes.",
  customerSegments: "• Kubernetes Observability Leads handling scaling microservice clusters.\n• Venture CTOs managing fast-moving tech divisions with high-stress SRE teams.\n• Developer Operations managers wanting to consolidate observability licensing costs.",
  costStructure: "• Vast log data ingestion server processing costs.\n• LLM model routing and predictive token computation fees.\n• Compliance auditing, penetration testing, and technical security certifications.",
  revenueStreams: "• Sandbox Pack: $49/mo for basic fleet testing.\n• Production Core subscription: $249/mo for scaling clusters.\n• Custom enterprise custom-volume license packages."
};

export const DEMO_DNA: DnaResult = {
  overallScore: 89,
  innovationScore: 94,
  scalabilityScore: 92,
  demandScore: 88,
  competitionScore: 78,
  profitabilityScore: 86,
  investmentPotentialScore: 91,
  innovationDNA: "High-density technical innovation applying automated rollback code execution to predictively heal production deployments.",
  marketDNA: "Operating within high-growth DevOps and B2B Observability space. Favorable ARR multiples with extremely high user retention indicators.",
  founderDNA: "Deep technical domain expertise with rapid product-led engineering velocity, favoring automated tools over massive human headcount.",
  productDNA: "Pristine developer-focused user interface combining conversational AI guidance with powerful single-click cluster action dashboards.",
  dnaFingerprint: {
    flexibility: 85,
    complexity: 70,
    aiCentricity: 98,
    capitalEfficiency: 92,
    speedToMarket: 80
  }
};

export const DEMO_UNICORN: UnicornResult = {
  unicornScore: 91,
  confidenceLevel: 82,
  growthPotential: "Massive scale velocity. By mapping directly onto Kubernetes server node count, revenue expands naturally in unison with our client's success.",
  marketDominancePath: "Distribute our open-source CLI analyzer across SRE communities, establish a secure standard, and launch native marketplace additions to lock out reactive suites.",
  fundingPotential: "Vastly appealing to premier global SaaS venture capitalists. Low marginal hosting costs and high ARR expansion multiples make this a high-conviction candidate.",
  strategicRecommendations: [
    "Establish the open-source CLI analyzer quickly to bypass enterprise technical gatekeepers.",
    "Formally register for SOC2 compliance within the first 60 days to reduce friction in the enterprise pipeline.",
    "Focus on Kubernetes microservices first as your wedge segment before expanding to legacy servers."
  ]
};

// Simulated Investors list
export const DEMO_INVESTOR = {
  fundingAsk: "$1.5M Seed Ask",
  equityDilutionExplanation: "Based on a target pre-money valuation of $7.5M, raising a $1.5M Seed round yields a post-money dilution profile of 16.7%.",
  capitalAllocation: "60% Engineering ($900k) to scale the ML prediction cores, 30% Product-Led Growth ($450k) to acquire SRE accounts, 10% Operations & compliance ($150k).",
  investorList: [
    { name: "First Round Capital", thesis: "Seed-stage developer tools and enterprise software platforms.", checkSize: "$500k - $2M", region: "North America", matchScore: 94 },
    { name: "Sequoia Capital", thesis: "High-conviction AI automation, infrastructure systems, and developer-first platforms.", checkSize: "$1M - $5M", region: "Global", matchScore: 91 },
    { name: "Y Combinator", thesis: "Pre-seed standard terms accelerator with extensive alumni network.", checkSize: "$500k flat", region: "Global", matchScore: 88 },
    { name: "Naval Ravikant Syndicate", thesis: "Deep tech, open source, and capital-efficient software solutions.", checkSize: "$100k - $1M", region: "Remote", matchScore: 85 }
  ]
};

export const MOCK_INVESTORS = [
  { name: "Sequoia Capital", type: "Venture Capital", stage: "Seed & Series A", range: "$500k - $5M", focus: "AI, B2B SaaS, Infrastructure", location: "Menlo Park, CA" },
  { name: "Y Combinator", type: "Accelerator", stage: "Pre-seed", range: "$500k flat", focus: "All Verticals, Technology-First", location: "San Francisco, CA" },
  { name: "First Round Capital", type: "Venture Capital", stage: "Pre-seed & Seed", range: "$250k - $2M", focus: "Enterprise Software, Developer Tools", location: "New York, NY" },
  { name: "Techstars", type: "Accelerator", stage: "Pre-seed", range: "$120k flat", focus: "Tech Startups, Local Hubs", location: "Global" },
  { name: "Benchmark", type: "Venture Capital", stage: "Series A", range: "$2M - $10M", focus: "Enterprise, Consumer Social, Infrastructure", location: "San Francisco, CA" },
  { name: "Naval Ravikant Syndicate", type: "Angel Group", stage: "Seed", range: "$100k - $1M", focus: "AI, Web3, Deep Tech", location: "Remote" }
];

// Initial task checklist
export const INITIAL_TASKS: TaskItem[] = [
  { id: "task-1", title: "Conduct 10 parent qualitative discovery interviews", category: "marketing", status: "todo", dueDate: "2026-07-01" },
  { id: "task-2", title: "Design the initial high-fidelity landing page mockup", category: "product", status: "doing", dueDate: "2026-06-28" },
  { id: "task-3", title: "Incorporate the corporate legal entity structure", category: "legal", status: "done", dueDate: "2026-06-20" },
  { id: "task-4", title: "Prepare initial financial sweep projection model", category: "funding", status: "todo", dueDate: "2026-07-05" }
];
