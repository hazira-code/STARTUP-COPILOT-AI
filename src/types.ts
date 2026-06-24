export interface StartupInput {
  name: string;
  description: string;
  industry: string;
  targetAudience: string;
  problemStatement: string;
  region: string;
}

export interface ValidationResult {
  feasibilityAnalysis: string;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  risks: string[];
  validationScore: number;
  growthScore: number;
  marketFitScore: number;
  fundingReadinessScore: number;
  marketDemandScore: number;
  successProbability: number;
  recommendedNextSteps: string[];
}

export interface Competitor {
  name: string;
  strengths: string;
  weaknesses: string;
  pricing: string;
  marketShare?: string;
  threatLevel?: string;
}

export interface FeatureMatrixItem {
  featureName: string;
  us: string;
  direct1: string;
  direct2: string;
}

export interface PositioningCoordinate {
  name: string;
  priceScale: number;
  featureScale: number;
}

export interface CompetitorResult {
  directCompetitors: Competitor[];
  indirectCompetitors: Competitor[];
  emergingCompetitors: Competitor[];
  gapAnalysis: string;
  positioningStrategy: string;
  featureMatrix: FeatureMatrixItem[];
  marketPositioningCoordinates: PositioningCoordinate[];
}

export interface CustomerPersona {
  title: string;
  description: string;
  goals: string[];
  frustrations: string[];
}

export interface MarketResult {
  tam: number;
  sam: number;
  som: number;
  tamExplanation: string;
  samExplanation: string;
  somExplanation: string;
  industryTrends: string[];
  painPoints: string[];
  customerPersonas: CustomerPersona[];
}

export interface PricingTier {
  tierName: string;
  price: string;
  features: string[];
}

export interface RevenueModel {
  name: string;
  pros: string[];
  cons: string[];
  revenuePotential: string;
  pricingStrategy: string;
  tiers: PricingTier[];
}

export interface RevenueResult {
  models: RevenueModel[];
  monetizationRoadmap: string[];
}

export interface BusinessPlanResult {
  executiveSummary: string;
  companyOverview: string;
  missionVision: string;
  marketAnalysis: string;
  marketingSalesStrategy: string;
  operationalPlan: string;
  financialPlan: string;
  growthRiskAnalysis: string;
}

export interface PitchSlide {
  slideNumber: number;
  title: string;
  subtitle: string;
  points: string[];
  visualSuggestion: string;
  speakerNotes: string;
}

export interface PitchDeckResult {
  slides: PitchSlide[];
}

export interface RoadmapPlan {
  milestone: string;
  tasks: string[];
  kpis: string[];
}

export interface RoadmapResult {
  plan30Days: RoadmapPlan;
  plan90Days: RoadmapPlan;
  plan6Months: RoadmapPlan;
  plan1Year: RoadmapPlan;
}

export interface Investor {
  name: string;
  thesis: string;
  checkSize: string;
  region: string;
  matchScore: number;
}

export interface InvestorResult {
  fundingAsk: string;
  equityDilutionExplanation: string;
  capitalAllocation: string;
  investorList: Investor[];
}

export interface LeanCanvasResult {
  problem: string;
  solution: string;
  keyMetrics: string;
  uniqueValueProposition: string;
  unfairAdvantage: string;
  channels: string;
  customerSegments: string;
  costStructure: string;
  revenueStreams: string;
}

export interface DnaFingerprint {
  flexibility: number;
  complexity: number;
  aiCentricity: number;
  capitalEfficiency: number;
  speedToMarket: number;
}

export interface DnaResult {
  overallScore: number;
  innovationScore: number;
  scalabilityScore: number;
  demandScore: number;
  competitionScore: number;
  profitabilityScore: number;
  investmentPotentialScore: number;
  innovationDNA: string;
  marketDNA: string;
  founderDNA: string;
  productDNA: string;
  dnaFingerprint: DnaFingerprint;
}

export interface UnicornResult {
  unicornScore: number;
  confidenceLevel: number;
  growthPotential: string;
  marketDominancePath: string;
  fundingPotential: string;
  strategicRecommendations: string[];
}

export interface ChatMessage {
  sender: "user" | "copilot";
  text: string;
  timestamp?: string;
}

export interface BrandSuggestion {
  name: string;
  domain: string;
  tagline: string;
  description: string;
}

export interface BrandResult {
  suggestions: BrandSuggestion[];
}

export interface TaskItem {
  id: string;
  title: string;
  category: "product" | "marketing" | "funding" | "legal";
  status: "todo" | "doing" | "done";
  dueDate?: string;
}
