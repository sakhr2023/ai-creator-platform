import { TrendingProduct } from "@/types"

const categories = [
  "Digital Art", "Courses", "Templates", "Software", "eBooks",
  "Music", "Video", "Photography", "Fonts", "3D Models"
]

const niches = [
  "AI Art Prompts", "Notion Templates", "Canva Templates",
  "Digital Planners", "Social Media Kits", "Resume Templates",
  "Meditation Guides", "Coding Tutorials", "NFT Art",
  "Spreadsheet Templates", "Journaling Prompts", "Workout Plans",
  "Meal Prep Guides", "Budget Planners", "Online Course Kits"
]

const regions = [
  "North America", "Europe", "Asia Pacific", "Latin America",
  "Middle East", "Africa", "Australia"
]

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
]

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateKeywords(base: string): string[] {
  const modifiers = ["digital", "printable", "template", "bundle", "kit", "guide", "pack", "set", "collection", "pro"]
  const count = rand(3, 6)
  const keywords = new Set<string>()
  keywords.add(base.toLowerCase())
  while (keywords.size < count) {
    keywords.add(`${pick(modifiers)} ${base.toLowerCase()}`)
  }
  return Array.from(keywords)
}

export function getTrendingProducts(): TrendingProduct[] {
  const products: TrendingProduct[] = []
  const count = rand(8, 12)

  for (let i = 0; i < count; i++) {
    const niche = pick(niches)
    const difficultyOptions: ("Easy" | "Medium" | "Hard")[] = ["Easy", "Medium", "Hard"]
    const trendOptions: ("rising" | "stable" | "declining")[] = ["rising", "stable", "declining"]

    const demandScore = rand(60, 98)
    const competitionScore = rand(20, 85)
    const difficulty = competitionScore > 70 ? "Hard" : competitionScore > 45 ? "Medium" : "Easy"

    products.push({
      id: `trend-${i + 1}`,
      name: `${niche} ${pick(["Bundle", "Kit", "Pack", "Pro", "Ultimate"])}`,
      category: pick(categories),
      demandScore,
      competitionScore,
      estimatedRevenue: rand(500, 25000),
      difficultyLevel: difficulty,
      opportunityScore: Math.round((demandScore + (100 - competitionScore)) / 2),
      geographicDemand: regions.map(r => ({ region: r, score: rand(30, 95) })),
      seasonalForecast: months.map(m => ({ month: m, score: rand(40, 98) })),
      trend: pick(trendOptions),
      keywords: generateKeywords(niche),
    })
  }

  return products.sort((a, b) => b.opportunityScore - a.opportunityScore)
}

export function getTrendingNiches() {
  return niches.map(niche => ({
    name: niche,
    growth: rand(15, 95),
    productCount: rand(50, 5000),
    avgPrice: rand(5, 200),
    demand: rand(60, 99),
    competition: rand(20, 80),
  })).sort((a, b) => b.growth - a.growth)
}

export function getMarketInsights() {
  return {
    topCategories: categories.map(c => ({
      name: c,
      growth: rand(10, 90),
      revenue: rand(10000, 500000),
      products: rand(100, 10000),
    })).sort((a, b) => b.growth - a.growth),
    seasonalTrends: months.map(m => ({
      month: m,
      activeNiches: rand(20, 50),
      avgDemand: rand(55, 95),
      competitionLevel: rand(30, 80),
    })),
    opportunityGaps: [
      "Low-competition AI prompt engineering bundles",
      "Niche-specific Notion workspace templates",
      "Localized digital planner translations",
      "Sustainable living digital guides",
      "Senior-friendly tech tutorial packages",
    ],
  }
}

export function analyzeCustomerReviews(productName: string) {
  const sentiments = ["positive", "neutral", "negative"]
  const gaps = [
    "Customers want more customization options",
    "Users requesting video tutorials",
    "Need better mobile responsiveness",
    "Desire for more frequent updates",
    "Request for bundle discounts",
  ]

  return {
    productName,
    totalReviews: rand(50, 5000),
    averageRating: (Math.random() * 2 + 3).toFixed(1),
    sentimentDistribution: {
      positive: rand(50, 80),
      neutral: rand(10, 30),
      negative: rand(5, 20),
    },
    commonComplaints: [
      "Pricing too high for premium features",
      "Limited template variations",
      "Steep learning curve",
    ],
    marketGaps: gaps.slice(0, rand(2, 4)),
    recommendations: [
      "Create tiered pricing with basic and pro versions",
      "Add video walkthroughs and tutorials",
      "Release monthly template updates",
    ],
  }
}
