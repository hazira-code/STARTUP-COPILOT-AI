import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry headers as mandated by skills
let ai: GoogleGenAI | null = null;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API Client initialized successfully.");
  } catch (error) {
    console.error("Error initializing Gemini API Client:", error);
  }
} else {
  console.warn("GEMINI_API_KEY is not defined in environment variables. Falling back to high-fidelity simulated response generators.");
}

// Helper to query Gemini with fallbacks
async function queryGeminiJSON<T>(prompt: string, fallbackData: T): Promise<T> {
  if (!ai || !GEMINI_API_KEY) {
    console.log("Using local high-fidelity simulated database/generator for:", prompt.substring(0, 50) + "...");
    return fallbackData;
  }

  const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
  let lastError: any = null;

  for (const modelName of modelsToTry) {
    try {
      console.log(`Querying Gemini JSON using model: ${modelName}`);
      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const text = response.text;
      if (text) {
        return JSON.parse(text) as T;
      }
    } catch (error) {
      lastError = error;
      console.warn(`Gemini JSON query failed on model ${modelName}:`, error);
    }
  }

  console.error("All Gemini JSON model attempts failed. Using fallback dataset.", lastError);
  return fallbackData;
}

// Helper to query Gemini text (for chatbot)
async function queryGeminiText(prompt: string, systemInstruction: string, fallbackText: string): Promise<string> {
  if (!ai || !GEMINI_API_KEY) {
    return fallbackText;
  }

  const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
  let lastError: any = null;

  for (const modelName of modelsToTry) {
    try {
      console.log(`Querying Gemini Text using model: ${modelName}`);
      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.8,
        }
      });
      if (response.text) {
        return response.text;
      }
    } catch (error) {
      lastError = error;
      console.warn(`Gemini Text query failed on model ${modelName}:`, error);
    }
  }

  console.error("All Gemini Text model attempts failed. Using fallback text.", lastError);
  return fallbackText;
}

// ----------------- ENDPOINTS -----------------

// 1. Idea Validation Endpoint
app.post(["/api/copilot/validate", "/api/validate-idea"], async (req, res) => {
  const startup = req.body.startup || req.body;
  const { name, description, industry, targetAudience, problemStatement, region } = startup || {};

  const prompt = `
    You are an expert venture capitalist and startup incubator director.
    Analyze the following startup concept:
    Name: ${name}
    Description: ${description}
    Industry: ${industry}
    Target Audience: ${targetAudience}
    Problem Statement: ${problemStatement}
    Region: ${region}

    Return a JSON object conforming exactly to this structure:
    {
      "feasibilityAnalysis": "Detailed analysis of feasibility",
      "strengths": ["string"],
      "weaknesses": ["string"],
      "opportunities": ["string"],
      "risks": ["string"],
      "validationScore": number (0 to 100),
      "growthScore": number (0 to 100),
      "marketFitScore": number (0 to 100),
      "fundingReadinessScore": number (0 to 100),
      "marketDemandScore": number (0 to 100),
      "successProbability": number (0 to 100),
      "recommendedNextSteps": ["string"]
    }
  `;

  const fallback = {
    feasibilityAnalysis: `The concept for ${name} addresses a compelling need in the ${industry} space in ${region}. The main barrier to entry lies in customer acquisition and localized operational compliance, but technological scalability is high.`,
    strengths: [
      "Highly scalable digital infrastructure",
      "Direct alignment with an urgent user pain point",
      "Favorable growth dynamics in target segments"
    ],
    weaknesses: [
      "High initial customer acquisition costs (CAC)",
      "Vulnerability to rapid copying by established incumbents",
      "Dependence on highly specialized technical talent"
    ],
    opportunities: [
      "Expansion into adjacent vertical segments within the first 12 months",
      "Strategic distribution partnerships with platform providers",
      "Introduction of enterprise-tier SaaS models"
    ],
    risks: [
      "Regulatory shifts in regional data privacy and storage rules",
      "Potential market consolidation reducing available market share",
      "Slow initial adoption rate in the core target demographic"
    ],
    validationScore: 78,
    growthScore: 82,
    marketFitScore: 75,
    fundingReadinessScore: 70,
    marketDemandScore: 80,
    successProbability: 68,
    recommendedNextSteps: [
      "Conduct 15 customer discovery interviews with the target audience",
      "Build a low-fidelity landing page mockup to gather pre-registrations",
      "Establish a robust unit economic model focusing on LTV/CAC"
    ]
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 2. Competitor Analysis Endpoint
app.post(["/api/copilot/competitors", "/api/analyze-competitors"], async (req, res) => {
  const startup = req.body.startup || req.body;
  const { name, description, industry, region } = startup || {};

  const prompt = `
    Analyze competitors for the startup concept:
    Name: ${name}
    Description: ${description}
    Industry: ${industry}
    Region: ${region}

    Identify direct, indirect, and emerging competitors. Generate a pricing/feature comparison matrix and positioning data.
    Return a JSON object with this exact structure:
    {
      "directCompetitors": [
        { "name": "Competitor A", "strengths": "Strengths", "weaknesses": "Weaknesses", "pricing": "Pricing model", "marketShare": "Estimated market share" }
      ],
      "indirectCompetitors": [
        { "name": "Competitor B", "strengths": "Strengths", "weaknesses": "Weaknesses", "pricing": "Pricing model" }
      ],
      "emergingCompetitors": [
        { "name": "Competitor C", "strengths": "Strengths", "weaknesses": "Weaknesses", "threatLevel": "Low/Medium/High" }
      ],
      "gapAnalysis": "Detailed gap analysis of underserved customer segments",
      "positioningStrategy": "Recommended strategic positioning for our startup",
      "featureMatrix": [
        { "featureName": "Feature 1", "us": "Yes/No/Partial", "direct1": "Yes/No/Partial", "direct2": "Yes/No/Partial" }
      ],
      "marketPositioningCoordinates": [
        { "name": "Us", "priceScale": number (1-100), "featureScale": number (1-100) },
        { "name": "Competitor A", "priceScale": number (1-100), "featureScale": number (1-100) },
        { "name": "Competitor B", "priceScale": number (1-100), "featureScale": number (1-100) }
      ]
    }
  `;

  const fallback = {
    directCompetitors: [
      { name: "AlphaScale Tech", strengths: "Strong regional sales teams, legacy market trust", weaknesses: "Outdated user experience, high custom integration times", pricing: "$499 - $1,999/mo", marketShare: "32%" },
      { name: "Synapse Labs", strengths: "Excellent API-first architecture, fast data processing", weaknesses: "Poor developer documentation, high churn in mid-market", pricing: "$199 - $799/mo", marketShare: "15%" }
    ],
    indirectCompetitors: [
      { name: "Global Enterprise Suite", strengths: "Bundled pricing with other services, vast resource base", weaknesses: "Extremely complex onboarding, low product-level support", pricing: "Custom Enterprise Pricing" }
    ],
    emergingCompetitors: [
      { name: "Vortex AI", strengths: "Cutting-edge artificial intelligence automated matching", weaknesses: "Unproven stability, narrow target segment", threatLevel: "High" }
    ],
    gapAnalysis: "Incumbents focus heavily on high-end enterprise clients, leaving small-to-medium businesses and self-serve creators underserved with slow customer support and rigid custom setup costs.",
    positioningStrategy: `Position ${name} as a fast-onboarding, high-design, cost-efficient, and developer-friendly alternative optimized for small and agile teams.`,
    featureMatrix: [
      { featureName: "Automated Onboarding", us: "Yes", direct1: "No", direct2: "Partial" },
      { featureName: "Real-time AI Assist", us: "Yes", direct1: "No", direct2: "Yes" },
      { featureName: "Multi-tenant Analytics", us: "Yes", direct1: "Partial", direct2: "No" },
      { featureName: "Enterprise SSO / SAML", us: "Partial", direct1: "Yes", direct2: "Yes" }
    ],
    marketPositioningCoordinates: [
      { name: name, priceScale: 35, featureScale: 85 },
      { name: "AlphaScale Tech", priceScale: 85, featureScale: 70 },
      { name: "Synapse Labs", priceScale: 60, featureScale: 65 },
      { name: "Global Enterprise Suite", priceScale: 95, featureScale: 90 }
    ]
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 3. Market Research TAM/SAM/SOM Endpoint
app.post(["/api/copilot/market", "/api/explore-market"], async (req, res) => {
  const startup = req.body.startup || req.body;
  const { name, description, industry, region } = startup || {};

  const prompt = `
    Perform market research for:
    Name: ${name}
    Description: ${description}
    Industry: ${industry}
    Region: ${region}

    Estimate TAM (Total Addressable Market), SAM (Serviceable Addressable Market), SOM (Serviceable Obtainable Market) in millions of USD.
    Also compile industry trends, buyer personas, and customer pain points.
    Return JSON structure:
    {
      "tam": number (in millions USD),
      "sam": number (in millions USD),
      "som": number (in millions USD),
      "tamExplanation": "How TAM was calculated",
      "samExplanation": "How SAM was calculated",
      "somExplanation": "How SOM was calculated",
      "industryTrends": ["string"],
      "painPoints": ["string"],
      "customerPersonas": [
        { "title": "Persona Name", "description": "Bio", "goals": ["string"], "frustrations": ["string"] }
      ]
    }
  `;

  const fallback = {
    tam: 12500,
    sam: 1800,
    som: 140,
    tamExplanation: "Calculated based on total worldwide software spend across mid-to-large companies in the target industry (~125,000 global target accounts x average software license cost of $100,000/year).",
    samExplanation: "Calculated based on target companies explicitly operating within our primary geographic focus of North America & Europe (~18,000 active accounts x software cost).",
    somExplanation: "Our realistic target capture rate of 7.8% of the SAM within the first 3 years of launching operations, utilizing our direct-to-founder model.",
    industryTrends: [
      "Rapid migration towards cloud-native self-governing analytics systems",
      "Democratization of analytical interfaces through conversational user layouts",
      "Increasing regulatory scrutiny regarding localization and sovereign data storage"
    ],
    painPoints: [
      "Rigid user interface dashboards requiring complex SQL knowledge",
      "Delayed sync latency when dealing with large databases",
      "Inflexible pricing models that do not scale down for early test cycles"
    ],
    customerPersonas: [
      {
        title: "Agile Founder Sarah",
        description: "A fast-moving entrepreneur managing a lean team of 5. Values velocity, low operational complexity, and seamless integrations.",
        goals: ["Rapid proof of concept development", "Affordable self-serve pricing tiers", "Instant reports and charts without engineering support"],
        frustrations: ["Lengthy vendor approval cycles", "Having to read dense technical specifications to complete simple tasks", "Unpredictable usage fees"]
      },
      {
        title: "Director of Ops Michael",
        description: "An operations lead in a scaling team of 45. Focuses heavily on data integrity, team collaboration, and access permissions.",
        goals: ["Centralized secure workspace for active projects", "Granular user role settings", "Predictable annual license planning"],
        frustrations: ["Fragmented tooling across multiple disjoint systems", "Data silos creating communication lag", "Manual export routines"]
      }
    ]
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 4. Revenue Model Endpoint
app.post(["/api/copilot/revenue", "/api/generate-revenue"], async (req, res) => {
  const startup = req.body.startup || req.body;
  const { name, description, industry } = startup || {};

  const prompt = `
    Suggest revenue models and monetization paths for the startup:
    Name: ${name}
    Description: ${description}
    Industry: ${industry}

    Provide details on three distinct model types (SaaS, Freemium, Marketplace, etc.).
    Include pricing tier layouts and interactive variables.
    Return JSON structure:
    {
      "models": [
        {
          "name": "Model Name",
          "pros": ["string"],
          "cons": ["string"],
          "revenuePotential": "Low/Medium/High",
          "pricingStrategy": "pricing detail",
          "tiers": [
            { "tierName": "Starter", "price": "Price", "features": ["string"] }
          ]
        }
      ],
      "monetizationRoadmap": ["string"]
    }
  `;

  const fallback = {
    models: [
      {
        name: "SaaS Subscription Model",
        pros: ["Predictable recurring revenue (MRR/ARR)", "Higher company valuation multiples", "Easy customer tier progression"],
        cons: ["Requires high retention and customer success costs", "Tough initial conversion friction", "Constant feature development demand"],
        revenuePotential: "High",
        pricingStrategy: "Value-based flat subscriptions tailored to seat licenses and workspace volume usage.",
        tiers: [
          { tierName: "Starter Pack", price: "$29/mo", features: ["1 active project workspace", "Standard template designs", "Basic CSV exporting", "Community help board access"] },
          { tierName: "Growth Hub", price: "$89/mo", features: ["Unlimited project workspaces", "All advanced premium templates", "Custom styling controls", "Full priority help desk"] },
          { tierName: "Enterprise Vault", price: "Custom", features: ["Dedicated Account Architect", "SLA uptime certifications", "SAML SSO / advanced security options", "Unlimited custom API calls"] }
        ]
      },
      {
        name: "Usage-Based Token Model",
        pros: ["Very low barrier to entry for early stage adopters", "Charges grow linearly as client scales usage", "Captures extreme power-user value"],
        cons: ["Less predictable monthly revenues", "Can scare users from testing/running complex queries", "Complex tracking billing architecture required"],
        revenuePotential: "Medium-High",
        pricingStrategy: "Charge per automated task performed or dynamic query generated.",
        tiers: [
          { tierName: "Developer Sandbox", price: "Free", features: ["100 automated operations/mo", "Access to standard engines", "Local storage data sync"] },
          { tierName: "Pro API Tier", price: "$0.05 / operation", features: ["Unlimited operations", "Expanded speed bandwidth", "Comprehensive developer keys"] }
        ]
      }
    ],
    monetizationRoadmap: [
      "Month 1-3: Launch Free Sandbox & Starter tiers to gather operational telemetry and usage metrics.",
      "Month 4-6: Unveil Growth and Team collaboration tools to drive upsells.",
      "Month 7-12: Partner with ecosystem tool providers to establish value-add affiliate networks and direct API marketplaces."
    ]
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 5. Business Plan Endpoint
app.post(["/api/copilot/business-plan", "/api/generate-plan"], async (req, res) => {
  const startup = req.body.startup || req.body;
  const { name, description, industry, targetAudience, problemStatement, region } = startup || {};

  const prompt = `
    You are an elite business planner.
    Write a detailed, structured, highly professional business plan for:
    Startup Name: ${name}
    Description: ${description}
    Industry: ${industry}
    Audience: ${targetAudience}
    Problem: ${problemStatement}
    Region: ${region}

    Return a JSON object conforming exactly to this structure (use Markdown styling inside text):
    {
      "executiveSummary": "text",
      "companyOverview": "text",
      "missionVision": "text",
      "marketAnalysis": "text",
      "marketingSalesStrategy": "text",
      "operationalPlan": "text",
      "financialPlan": "text",
      "growthRiskAnalysis": "text"
    }
  `;

  const fallback = {
    executiveSummary: `### Executive Summary\n\n**${name}** is a pioneering force positioned to revolutionize the ${industry} sector. By developing an intuitive, fast, and cost-effective solution tailored specifically for ${targetAudience}, we address a critical industry gap. Our modern architecture enables users to bypass legacy bottlenecks, increasing productivity by up to 40% and cutting deployment overhead in half. We anticipate strong initial traction in ${region}, scaling rapidly through virality and targeted direct sales.`,
    companyOverview: `### Company Overview\n\n**${name}** is incorporated as a technology enterprise. Our core assets are proprietary software integration engines, customizable workspace environments, and high-performance design workflows. By leveraging modern cloud ecosystems, we ensure absolute uptime and reliable data security, positioning us as a trusted operational foundation for our customers.`,
    missionVision: `### Mission & Vision Statement\n\n* **Our Mission:** To democratize access to elite ${industry} capabilities, enabling fast-moving teams to scale their potential without friction.\n* **Our Vision:** To become the default global infrastructure layer powering the next generation of modern software deployments and operational workflows.`,
    marketAnalysis: `### Market Analysis\n\nOur target market in ${region} is undergoing a rapid transition towards digitized automation. With legacy suites failing to offer native collaborative features, customers are actively searching for lightweight alternatives. The addressable audience segment represents a massive market space, fueled by a high annual compound growth rate (CAGR). Our strategic entry point targets the high-growth mid-market segment, establishing a secure base before expanding upward to larger enterprise networks.`,
    marketingSalesStrategy: `### Marketing & Sales Strategy\n\nWe utilize a **Product-Led Growth (PLG)** model combined with a targeted direct-to-user sales team:\n\n1. **Inbound Funnel:** High-value developer resources, expert templates, and community guides.\n2. **Viral Loops:** Multi-user collaboration invitations that naturally expand account seat density.\n3. **Direct Outbound:** Segmented sales targeting scaling organizations requiring specialized service level agreements (SLAs).`,
    operationalPlan: `### Operational Plan\n\nOur operations are structured around high velocity and modular flexibility:\n\n* **Engineering & Product:** Bi-weekly continuous integration/continuous deployment sprints focusing on performance optimization.\n* **Support & Success:** Omnichannel round-the-clock technical assistance utilizing integrated AI agents for instant triage.\n* **Compliance:** Strict conformance with local regional security certifications, ensuring enterprise-grade data privacy.`,
    financialPlan: `### Financial Plan\n\nOur financial goals map to robust profitability and predictable cash dynamics:\n\n* **Year 1 Target:** Establish initial product validation, acquiring 500 paid teams ($150k ARR target).\n* **Year 2 Target:** Capitalize on growth features, expanding average contract value (ACV) and achieving cash-flow positive status ($1.2M ARR target).\n* **Primary Capital Allocation:** 60% dedicated to core product engineering, 30% to scalable acquisition, and 10% to compliance/operations.`,
    growthRiskAnalysis: `### Growth & Risk Analysis\n\nOur long-term growth roadmap centers on international regional localization and cross-platform integrations. Key risks include platform lock-in by massive cloud providers, which we mitigate by maintaining a strictly multi-cloud, containerized infrastructure. Customer churn risk is mitigated through highly proactive success monitoring and continuous optimization of the onboarding loop.`
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 6. Pitch Deck Generator Endpoint
app.post(["/api/copilot/pitch-deck", "/api/generate-pitch"], async (req, res) => {
  const startup = req.body.startup || req.body;
  const { name, description, industry, targetAudience, problemStatement } = startup || {};

  const prompt = `
    Generate a 12-slide investor pitch deck structure for:
    Name: ${name}
    Description: ${description}
    Industry: ${industry}
    Audience: ${targetAudience}
    Problem: ${problemStatement}

    Return a JSON object conforming exactly to this structure:
    {
      "slides": [
        {
          "slideNumber": number,
          "title": "Slide Title",
          "subtitle": "Slide Subtitle/Hook",
          "points": ["string"],
          "visualSuggestion": "Describe what graphics should be displayed",
          "speakerNotes": "Guidance for the founder during the pitch"
        }
      ]
    }
  `;

  const fallback = {
    slides: [
      { slideNumber: 1, title: name, subtitle: "The Future of Modern Operations", points: ["Empowering founders to build and scale faster", "AI-powered, high-fidelity startup command console", "Venture-ready templates and automated workflows"], visualSuggestion: "Sleek dark background with shimmering blue-purple ambient aurora particles and large display typography.", speakerNotes: "Welcome everyone. Today, I'm thrilled to introduce our platform, designed to solve the structural bottlenecks faced by scaling startups." },
      { slideNumber: 2, title: "The Problem", subtitle: "Operational Friction and Fragmented Tooling", points: ["Founders waste over 20 hours weekly coordinating across disparate systems", "Custom validation and competitive analysis costs thousands in advisory fees", "Outdated templates lead to high friction when crafting investor decks"], visualSuggestion: "High-contrast split layout showing a chaotic grid of disorganized, overlapping system logos versus a clean space.", speakerNotes: "Founders spend more time managing disjoint tools than focusing on their product. It's expensive, distracting, and slows down growth." },
      { slideNumber: 3, title: "The Solution", subtitle: "A Futuristic Command Console", points: ["Single cohesive workspace for validation, analysis, and roadmapping", "Automated real-time competitor tracking and AI-powered strategy coaching", "Instant exportable business files, pitch decks, and financial models"], visualSuggestion: "Bento-style mockup showcasing an ultra-modern dashboard preview with glowing metrics and clean progress rings.", speakerNotes: "Our platform integrates all startup operations into a unified dashboard, acting as an AI-powered co-founder." },
      { slideNumber: 4, title: "Market Opportunity", subtitle: "A Multi-Billion Dollar Growing Sector", points: ["Total Addressable Market is $12.5B globally", "TAM CAGR of 18.4% driven by self-serve digitization", "SOM target capture of $140M within Year 3"], visualSuggestion: "Clean nested circles visualizing the TAM, SAM, and SOM in descending sizes, using vibrant electric green and violet outlines.", speakerNotes: "We are entering a massive, rapidly expanding sector that is underserved by existing legacy enterprise architectures." },
      { slideNumber: 5, title: "Our Product", subtitle: "Craftsmanship Meets Deep AI Intelligence", points: ["AI Validation Engine with dynamic SWOT matrices", "Competitor Matrix Heatmaps with positioning coordinates", "Direct AI Startup Mentor with persistent conversation memory"], visualSuggestion: "Visual cards detailing specific modules: Idea Validation, Competitor Analysis, and AI Startup Mentor.", speakerNotes: "Our product combines high-end visual design with deep Gemini intelligence, offering real utility over gimmicky widgets." },
      { slideNumber: 6, title: "Business Model", subtitle: "Highly Predictable Subscription SaaS", points: ["Starter Tier: $29/mo for solo founders testing ideas", "Growth Tier: $89/mo for active collaborative teams", "Enterprise Tier: Custom pricing with custom compliance features"], visualSuggestion: "Elegant pricing tables displaying clean, clear columns with subtle frosted glass boundaries.", speakerNotes: "Our pricing scales directly with user value, driving low initial friction and predictable lifetime value metrics." },
      { slideNumber: 7, title: "Competitor Analysis", subtitle: "Positioned for Ultimate Flexibility", points: ["Competitors are slow, expensive, and require consultant assistance", "Our platform delivers instant updates and superior design layout", "Positioned at the intersection of high feature depth and affordable entry"], visualSuggestion: "A clean 2-axis positioning chart showing our brand high and to the right, surrounded by legacy brands in the lower quadrants.", speakerNotes: "We out-innovate incumbents who are slowed by enterprise technical debt and outdated onboarding steps." },
      { slideNumber: 8, title: "Marketing Strategy", subtitle: "Product-Led Growth (PLG) & Virality", points: ["Self-serve templates that naturally encourage user invites", "High-value SEO tools like free SWOT and logo mock-up generation", "Partner programs with top incubators, universities, and angel funds"], visualSuggestion: "A structured acquisition funnel displaying clean conversion metrics at each progression stage.", speakerNotes: "Our growth is organic. Every file or business document shared with an investor acts as a direct landing page for our app." },
      { slideNumber: 9, title: "Financial Forecast", subtitle: "Rapid Path to Cash-Flow Positive Operations", points: ["Year 1: 500 active teams ($150K ARR)", "Year 2: 4,000 active teams ($1.2M ARR)", "Gross margins projected to remain above 85%"], visualSuggestion: "Interactive bar charts mapping revenue progression versus operational expenses over a 3-year timeline.", speakerNotes: "With minimal overhead and a highly scalable software-only model, we project strong profitability by the end of Year 2." },
      { slideNumber: 10, title: "The Team", subtitle: "Proven Operators and Visionaries", points: ["CEO: Former founder with successful exit in operations space", "CTO: Expert systems architect specialized in AI agent structures", "Head of Product: Elite UI/UX designer from industry top tier"], visualSuggestion: "Polished circular profile slots with clean typography cards displaying experience bios.", speakerNotes: "Our team has lived this problem. We have the specific operational and design expertise required to win." },
      { slideNumber: 11, title: "The Ask", subtitle: "Accelerating Product and Market Scale", points: ["Seeking $1.5M Seed Round to expand our automated engine capacities", "Allocation: 60% Engineering, 30% Sales & PLG Funnel, 10% Support", "Targeting 10x growth in active team workspaces within 18 months"], visualSuggestion: "A visual clean pie chart or gauge tracking capital distribution across core segments.", speakerNotes: "We are raising to double down on our product engineering velocity and build out our high-growth self-serve funnel." },
      { slideNumber: 12, title: "Join the Future", subtitle: "Let's Build the Next Generation of Unicorns", points: ["Contact: team@startupcopilot.ai", "App: www.startupcopilot.ai", "The Operating System for Future Builders"], visualSuggestion: "Large stylized typography overlaying a soft shimmering violet ambient background.", speakerNotes: "Thank you for your time. Let's work together to redefine how global founders move from initial idea to massive scale." }
    ]
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 7. Roadmap Generator Endpoint
app.post(["/api/copilot/roadmap", "/api/generate-roadmap"], async (req, res) => {
  const startup = req.body.startup || req.body;
  const { name, description, industry } = startup || {};

  const prompt = `
    Generate a 30-day, 90-day, 6-month, and 1-year operational roadmap for:
    Startup: ${name}
    Description: ${description}
    Industry: ${industry}

    Return JSON structure:
    {
      "plan30Days": { "milestone": "Milestone title", "tasks": ["string"], "kpis": ["string"] },
      "plan90Days": { "milestone": "Milestone title", "tasks": ["string"], "kpis": ["string"] },
      "plan6Months": { "milestone": "Milestone title", "tasks": ["string"], "kpis": ["string"] },
      "plan1Year": { "milestone": "Milestone title", "tasks": ["string"], "kpis": ["string"] }
    }
  `;

  const fallback = {
    plan30Days: {
      milestone: "Product Discovery & Core Validation",
      tasks: [
        "Create high-fidelity wireframes for the core MVP utility",
        "Conduct 10 in-depth qualitative discovery interviews with targets",
        "Launch a basic splash page to capture pre-launch email signups"
      ],
      kpis: [
        "100+ landing page subscribers registered",
        "80%+ problem validation score achieved in user interviews"
      ]
    },
    plan90Days: {
      milestone: "Beta App Release & First Users",
      tasks: [
        "Deploy a closed-beta version to initial landing page signups",
        "Establish an automated onboarding sequence and feedback widget",
        "Set up Stripe billing hooks and integrate pricing tier models"
      ],
      kpis: [
        "50+ active beta team workspaces created",
        "NPS (Net Promoter Score) above 45 on core utility modules"
      ]
    },
    plan6Months: {
      milestone: "Public Launch & Traction Scale",
      tasks: [
        "Execute a public product launch campaign",
        "Activate referral viral loops (invite-a-founder benefits)",
        "Onboard dedicated Developer Relations support engineer"
      ],
      kpis: [
        "500+ active monthly workspaces",
        "Less than 4% monthly customer account churn rate"
      ]
    },
    plan1Year: {
      milestone: "Ecosystem Expansion & Enterprise Sales",
      tasks: [
        "Launch full public API integrations and webhooks support",
        "Introduce enterprise-grade SSO and granular organization controls",
        "Begin targeted outreach to top-tier global startup accelerators"
      ],
      kpis: [
        "3,500+ active team accounts",
        "Achieving $50,000+ monthly recurring revenue (MRR)"
      ]
    }
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 8. Lean Canvas Endpoint
app.post(["/api/copilot/lean-canvas", "/api/generate-canvas"], async (req, res) => {
  const startup = req.body.startup || req.body;
  const { name, description, industry, targetAudience, problemStatement } = startup || {};

  const prompt = `
    Generate a complete 9-block Lean Canvas for:
    Startup Name: ${name}
    Description: ${description}
    Industry: ${industry}
    Audience: ${targetAudience}
    Problem: ${problemStatement}

    Return JSON structure:
    {
      "problem": ["string"],
      "solution": ["string"],
      "keyMetrics": ["string"],
      "uniqueValueProposition": ["string"],
      "unfair优势": ["string"],
      "channels": ["string"],
      "customerSegments": ["string"],
      "costStructure": ["string"],
      "revenueStreams": ["string"]
    }
  `;

  const fallback = {
    problem: [
      "Fragmented software systems wasting productive founder hours",
      "Expensive traditional consulting for market research and decks",
      "Lack of real-time competitive insights during operational phases"
    ],
    solution: [
      "Unified operational command center powered by Gemini AI",
      "Instant investor-ready plans, SWOTs, and deck exports",
      "Direct streaming mentor console with deep memory retention"
    ],
    keyMetrics: [
      "Weekly Active Workspaces (WAW)",
      "Template export share rate (virality metric)",
      "LTV/CAC ratio of premium subscribers"
    ],
    uniqueValueProposition: [
      "The all-in-one AI operating system enabling fast-moving founders to validate, build, and pitch their startup in a single weekend."
    ],
    unfair优势: [
      "Proprietary pre-configured multi-agent orchestration layer that compiles deeply relevant competitor and TAM insights instantly at a fraction of standard cost."
    ],
    channels: [
      "Direct incubator/accelerator institutional partnerships",
      "Product Hunt and Hacker News product-led launch events",
      "Affiliate links printed directly on exported investor pitch decks"
    ],
    customerSegments: [
      "Agile early-stage software founders and entrepreneurs",
      "Student innovators and collegiate hackathon creators",
      "Venture managers wanting rapid evaluation tools for inbound pitch submissions"
    ],
    costStructure: [
      "Cloud runtime server deployment fees",
      "LLM API model computation license expenses",
      "Product engineering and localized regional marketing"
    ],
    revenueStreams: [
      "Starter Subscription Plan ($29/mo)",
      "Team Growth Subscription Plan ($89/mo)",
      "Custom Enterprise Single-Event Reports (Pay-Per-Analysis)"
    ]
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 8.5. Investor Discovery Endpoint
app.post(["/api/copilot/investors", "/api/discover-investors"], async (req, res) => {
  const startup = req.body.startup || req.body;
  const { name, description, industry, region } = startup || {};

  const prompt = `
    You are an expert venture capitalist. Generate a recommended seed funding ask, equity dilution play, capital allocation strategy, and a list of 4 highly aligned venture funds or angel syndicates for the following startup:
    Name: ${name}
    Description: ${description}
    Industry: ${industry}
    Region: ${region}

    Return JSON structure:
    {
      "fundingAsk": "string (e.g. $1.5M Seed round)",
      "equityDilutionExplanation": "string (e.g. Based on a $7.5M pre-money valuation...)",
      "capitalAllocation": "string (e.g. 60% Engineering, 30% Growth, 10% Operations...)",
      "investorList": [
        { "name": "Investor/Fund Name", "thesis": "Venture thesis", "checkSize": "e.g. $250k - $1M", "region": "Geography focus", "matchScore": number (0-100) }
      ]
    }
  `;

  const fallback = {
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

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 9. Startup DNA & Scorecard Endpoint
app.post("/api/copilot/dna", async (req, res) => {
  const { name, description, industry } = req.body;

  const prompt = `
    Generate a startup DNA and scorecard mapping for:
    Name: ${name}
    Description: ${description}
    Industry: ${industry}

    Return JSON structure:
    {
      "overallScore": number (0-100),
      "innovationScore": number (0-100),
      "scalabilityScore": number (0-100),
      "demandScore": number (0-100),
      "competitionScore": number (0-100),
      "profitabilityScore": number (0-100),
      "investmentPotentialScore": number (0-100),
      "innovationDNA": "description",
      "marketDNA": "description",
      "founderDNA": "description",
      "productDNA": "description",
      "dnaFingerprint": {
        "flexibility": number (0-100),
        "complexity": number (0-100),
        "aiCentricity": number (0-100),
        "capitalEfficiency": number (0-100),
        "speedToMarket": number (0-100)
      }
    }
  `;

  const fallback = {
    overallScore: 81,
    innovationScore: 88,
    scalabilityScore: 85,
    demandScore: 82,
    competitionScore: 72,
    profitabilityScore: 80,
    investmentPotentialScore: 78,
    innovationDNA: "Highly creative technology fusion leveraging modern LLMs and lightweight micro-workspaces to eliminate manual operational friction.",
    marketDNA: "Geared towards fast-growing SaaS and digital service verticals with high expansion margins and standard unit economics.",
    founderDNA: "Optimized for high-velocity, product-centric teams that favor automated operations over extensive headcount scaling.",
    productDNA: "Elegant minimal-friction user interface backed by direct AI integrations, ensuring rapid task completion and clear data visibility.",
    dnaFingerprint: {
      flexibility: 85,
      complexity: 40,
      aiCentricity: 95,
      capitalEfficiency: 90,
      speedToMarket: 88
    }
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 10. Unicorn Potential Predictor
app.post("/api/copilot/unicorn", async (req, res) => {
  const { name, description, industry } = req.body;

  const prompt = `
    Predict the Unicorn Potential and strategic scale milestones for:
    Name: ${name}
    Description: ${description}
    Industry: ${industry}

    Return JSON structure:
    {
      "unicornScore": number (0-100),
      "confidenceLevel": number (0-100),
      "growthPotential": "text detailing growth milestones",
      "marketDominancePath": "text outlining path to dominance",
      "fundingPotential": "text detailing VC attractiveness",
      "strategicRecommendations": ["string"]
    }
  `;

  const fallback = {
    unicornScore: 84,
    confidenceLevel: 75,
    growthPotential: "Strong potential to scale rapidly by capturing underserved SMB software teams before moving upward. Low marginal delivery cost ensures high compound growth multiplier.",
    marketDominancePath: "Build strong product-led viral loops combined with integrations into top Slack/MS Teams directories to capture developer mindshare.",
    fundingPotential: "Extremely attractive to Seed and Series A venture funds looking for high capital efficiency, high ARR expansion, and native AI capabilities.",
    strategicRecommendations: [
      "Focus heavily on the self-serve developer ecosystem in the first 6 months to bypass long direct sales times.",
      "Incorporate native security standard compliance (SOC2) early to streamline the enterprise sales pipeline.",
      "Create high-value downloadable static guides to naturally capture target customer leads."
    ]
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 11. AI Startup Mentor Chatbot Endpoint
app.post(["/api/copilot/mentor", "/api/mentor-chat"], async (req, res) => {
  const { message, messages, startupContext, startup } = req.body;
  const actualMessage = message || (messages && messages.length > 0 ? messages[messages.length - 1].text : "");
  const history = messages || req.body.history || [];
  const context = startupContext || startup || {};

  const systemInstruction = `
    You are 'Copilot Prime', the ultimate holographic AI startup co-founder and mentor.
    You possess the wisdom of Steve Jobs, the operational rigor of a Sequoia Partner, and the design standard of Jony Ive.
    Keep your guidance highly practical, actionable, energetic, and focused on founder velocity.
    Reference the user's startup if details are provided: ${JSON.stringify(context || {})}.
  `;

  const prompt = `
    User question: ${actualMessage}
    Previous chat history: ${JSON.stringify(history || [])}
  `;

  const fallback = `Hello founder! Regarding your question, my main advice is to maintain absolute focus on **speed of validation**. Do not spend weeks building features before you have gathered real payment intent or high-quality discovery feedback from at least 10 target clients. What is the single biggest bottleneck you are facing today? Let's solve it together.`;

  const reply = await queryGeminiText(prompt, systemInstruction, fallback);
  res.json({ reply });
});

// 11.5. AI Startup Mentor Chatbot Streaming Endpoint
app.post("/api/copilot/mentor-stream", async (req, res) => {
  const { message, history, startupContext } = req.body;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const systemInstruction = `
    You are 'Copilot Prime', the ultimate holographic AI startup co-founder and mentor.
    You possess the wisdom of Steve Jobs, the operational rigor of a Sequoia Partner, and the design standard of Jony Ive.
    Keep your guidance highly practical, actionable, energetic, and focused on founder velocity.
    Always format your text with clean Markdown bolding, lists, and spacing to make it exceptionally clean and scannable.
    Reference the user's startup if details are provided: ${JSON.stringify(startupContext || {})}.
  `;

  // Construct contents array for Gemini API
  const contents: any[] = [];
  if (history && Array.isArray(history)) {
    for (const msg of history) {
      contents.push({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.text }]
      });
    }
  }
  contents.push({
    role: "user",
    parts: [{ text: message }]
  });

  if (ai && GEMINI_API_KEY) {
    const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
    let streamStarted = false;
    let lastError: any = null;

    for (const modelName of modelsToTry) {
      try {
        console.log(`Starting Gemini stream with model: ${modelName}`);
        const responseStream = await ai.models.generateContentStream({
          model: modelName,
          contents,
          config: {
            systemInstruction,
            temperature: 0.8,
          }
        });

        streamStarted = true;
        for await (const chunk of responseStream) {
          const text = chunk.text;
          if (text) {
            res.write(`data: ${JSON.stringify({ text })}\n\n`);
          }
        }
        res.write("data: [DONE]\n\n");
        res.end();
        break; // Successfully completed stream
      } catch (error) {
        lastError = error;
        console.warn(`Gemini stream failed on model ${modelName}:`, error);
        // If we failed after writing some stream data, we can't cleanly try another model without corrupting the output, so break
        if (streamStarted) {
          break;
        }
      }
    }

    if (!streamStarted) {
      console.error("All Gemini stream attempts failed. Falling back to simulated stream.", lastError);
      await streamFallback(res, message, startupContext);
    }
  } else {
    await streamFallback(res, message, startupContext);
  }
});

// Helper for simulated streaming
async function streamFallback(res: any, message: string, startupContext: any) {
  const startupName = startupContext?.name || "AetherOps AI";
  let fallbackText = "";

  const queryLower = message.toLowerCase();
  if (queryLower.includes("competitor") || queryLower.includes("analyze my competitors")) {
    fallbackText = `**Competitor Audit & Market Landscape for ${startupName}**:\n\nOur telemetry highlights that incumbents like **AWS CloudWatch** and **Sentry.io** are entrenched, but they suffer from severe **alert fatigue** and reactive architectures.\n\nHere is how we win:\n1. **Zero-Latency Proactive Health**: Resolving issues *before* SREs get paged.\n2. **Low-Friction Configuration**: Eliminating weeks of onboarding setup.\n\n*Action Step:* I recommend navigating to the **Competitor Radar** tab to visualize our pricing and feature differentiation matrix. Let me know if you want me to draft a customer outreach campaign highlighting these specific advantages!`;
  } else if (queryLower.includes("revenue") || queryLower.includes("review my revenue model")) {
    fallbackText = `**Revenue Architecture Strategy for ${startupName}**:\n\nFor a developer-centric DevOps co-pilot, a **hybrid SaaS + Usage-Based Token Model** yields the highest lifetime value (LTV) and lowest initial friction.\n\nRecommended structure:\n* **Starter Tier ($29/mo)**: Ideal for individual engineers seeking basic cluster sandboxes.\n* **Growth Hub ($89/mo)**: Tailored for active teams requiring unlimited collaborative workspaces.\n* **Usage-Based Ingestion**: Scale charging based on total automated container rollbacks performed.\n\n*Action Step:* Check the **Revenue Model** tab to evaluate specific customer seat progressions and download a cashflow forecast. How does this pricing feel for your initial beta group?`;
  } else {
    fallbackText = `Hello founder! I'm **Copilot Prime**, your AI mentor.

Regarding your question: "${message}"

Here is my high-velocity guidance for **${startupName}**:
• **Validate First**: Gather letters of intent or run a splash-page test before locking in your architectural plans.
• **High Design Standard**: Ensure your user dashboard is stunningly clean. Craft builds ultimate brand trust.
• **Focus on MTTR**: Highlight how your product shrinks incident resolution from hours to 15 seconds.

What specific operational or funding hurdle should we tackle next? Let's keep moving.`;
  }

  // Stream out the fallback text in small chunks to simulate real-time AI generation
  const words = fallbackText.split(" ");
  for (let i = 0; i < words.length; i += 3) {
    const chunk = words.slice(i, i + 3).join(" ") + " ";
    res.write(`data: ${JSON.stringify({ text: chunk })}\n\n`);
    await new Promise(resolve => setTimeout(resolve, 60));
  }
  res.write("data: [DONE]\n\n");
  res.end();
}

// 12. Startup Name & Brand Generator
app.post(["/api/copilot/generate-names", "/api/generate-names"], async (req, res) => {
  const { description, industry, keywords } = req.body;

  const prompt = `
    Generate 8 creative startup names for an innovative project in the ${industry} space.
    Project description: ${description}
    Key terms: ${keywords}

    Return JSON structure:
    {
      "suggestions": [
        { "name": "BrandName", "domain": "brandname.io/co/ai", "tagline": "Elegant tagline", "description": "Why this name fits" }
      ]
    }
  `;

  const fallback = {
    suggestions: [
      { name: "Synaptiq AI", domain: "synaptiq.ai", tagline: "Ecosystem automation engineered with intelligence", description: "Fuses neural synapse metaphor with intelligence to project modern technology capabilities." },
      { name: "Vortex Labs", domain: "vortexlabs.co", tagline: "Accelerated execution for fast-growing teams", description: "Implements motion and force imagery, suggesting rapid progress and dynamic momentum." },
      { name: "FoundryPrime", domain: "foundryprime.io", tagline: "The direct launchpad for future digital unicorns", description: "References the historical industrial workshop, modernizing it as a digital manufacturing suite." },
      { name: "ApexCore", domain: "apexcore.net", tagline: "Reaching peak operational efficiency with code", description: "Represents peak performance, appealing directly to ops leads and venture managers." }
    ]
  };

  const result = await queryGeminiJSON(prompt, fallback);
  res.json(result);
});

// 13. Simulated SVG Logo Generator
app.post(["/api/copilot/generate-logo", "/api/generate-logo"], (req, res) => {
  const { name, colorTheme } = req.body;
  
  // Return interactive, stylish modern SVG markup tailored to their startup name and theme
  const strokeColor = colorTheme === "neon" ? "#8B5CF6" : colorTheme === "emerald" ? "#10B981" : "#3B82F6";
  const glowColor = colorTheme === "neon" ? "#C084FC" : colorTheme === "emerald" ? "#34D399" : "#60A5FA";
  const firstLetter = name ? name.substring(0, 1).toUpperCase() : "S";

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="120" height="120" class="logo-svg">
      <defs>
        <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${strokeColor}" />
          <stop offset="100%" stop-color="${glowColor}" />
        </linearGradient>
        <filter id="glow-effect" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <circle cx="50" cy="50" r="42" fill="none" stroke="url(#logo-grad)" stroke-width="2" stroke-dasharray="4,4" opacity="0.4" />
      <path d="M50,15 L80,35 L80,65 L50,85 L20,65 L20,35 Z" fill="none" stroke="url(#logo-grad)" stroke-width="3" filter="url(#glow-effect)" />
      <text x="50" y="58" font-family="'Inter', system-ui, sans-serif" font-size="24" font-weight="800" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">
        ${firstLetter}
      </text>
      <circle cx="50" cy="15" r="4" fill="#FFFFFF" filter="url(#glow-effect)" />
      <circle cx="80" cy="35" r="3" fill="${glowColor}" />
      <circle cx="20" cy="65" r="3" fill="${glowColor}" />
    </svg>
  `;

  res.json({ svg });
});

// ----------------- VITE MIDDLEWARE SETUP -----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Startup Copilot AI server running on port ${PORT}`);
  });
}

startServer();
