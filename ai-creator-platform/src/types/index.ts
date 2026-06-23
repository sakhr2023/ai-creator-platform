export interface TrendingProduct {
  id: string
  name: string
  category: string
  demandScore: number
  competitionScore: number
  estimatedRevenue: number
  difficultyLevel: "Easy" | "Medium" | "Hard"
  opportunityScore: number
  geographicDemand: { region: string; score: number }[]
  seasonalForecast: { month: string; score: number }[]
  trend: "rising" | "stable" | "declining"
  keywords: string[]
}

export interface RevenuePrediction {
  monthlyRevenue: { month: string; predicted: number; conservative: number; optimistic: number }[]
  annualRevenue: { year: number; conservative: number; expected: number; optimistic: number }
  conversionRate: number
  optimalPrice: number
  customerAcquisitionCost: number
  targetAudience: string[]
  investmentRecoveryTime: string
  successProbability: number
  marketingBudget: number
  pricingStrategies: { name: string; price: number; projectedRevenue: number }[]
  strengths: string[]
  weaknesses: string[]
  improvements: string[]
  businessRisk: "Low" | "Medium" | "High"
  commercialScore: number
  revenueScore: number
  competitionScore: number
  riskScore: number
  growthPotential: string
  salesTimeline: { phase: string; duration: string; revenue: string }[]
}

export interface AutoBusinessResult {
  id: string
  idea: string
  validated: boolean
  validationNotes: string[]
  marketResearch: { finding: string; detail: string }[]
  product: {
    name: string
    description: string
    category: string
    features: string[]
  }
  branding: {
    logo: string
    brandIdentity: { element: string; value: string }[]
    colorPalette: string[]
    fonts: string[]
  }
  salesPage: string
  onlineStore: {
    url: string
    sections: string[]
    theme: string
  }
  legalPages: string[]
  paymentGateways: string[]
  marketingCampaigns: { channel: string; strategy: string; budget: number }[]
  emailSequences: { name: string; emails: string[] }[]
  socialMediaContent: { platform: string; posts: string[] }[]
  downloadableFiles: { name: string; type: string }[]
  qrCodes: { name: string; url: string }[]
  affiliateLinks: { name: string; url: string; commission: number }[]
  analyticsDashboard: { metrics: string[]; tools: string[] }
  exportPackages: string[]
}

export interface MentorAdvice {
  id: string
  category: string
  title: string
  description: string
  priority: "High" | "Medium" | "Low"
  impact: string
  actionItems: string[]
}

export interface ImprovementReport {
  week: string
  visitorBehavior: { metric: string; value: string; change: string }[]
  conversionRates: { page: string; rate: number; benchmark: number }[]
  customerReviews: { summary: string; sentiment: number; count: number }[]
  refundRate: number
  salesTrend: { date: string; revenue: number }[]
  competitorChanges: { competitor: string; change: string; impact: string }[]
  seoPerformance: { keyword: string; position: number; change: number }[]
  advertisingPerformance: { campaign: string; roas: number; spend: number; revenue: number }[]
  revenueGrowth: number
  recommendations: string[]
  optimizationScore: number
}
