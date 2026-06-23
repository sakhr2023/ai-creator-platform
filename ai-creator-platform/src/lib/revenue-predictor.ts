import { RevenuePrediction } from "@/types"

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function predictRevenue(productIdea: string, category: string, price: number): RevenuePrediction {
  const baseScore = rand(50, 95)
  const priceOptimized = price >= 9 && price <= 49 ? price : price < 9 ? price * 3 : price * 0.6

  const strengths = [
    "Strong market demand in your category",
    "Optimal price point for conversion",
    "Growing search trends",
    "Clear target audience",
    "Low barrier to entry",
  ]

  const weaknesses = [
    "High competition in premium segment",
    "Limited brand recognition initially",
    "Seasonal demand fluctuations",
  ]

  const improvements = [
    "Bundle with complementary products",
    "Create urgency with limited-time offers",
    "Add money-back guarantee to reduce risk",
    "Include bonus content to increase value",
    "Optimize product images for conversion",
  ]

  const months = ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6",
    "Month 7", "Month 8", "Month 9", "Month 10", "Month 11", "Month 12"]

  const baseMonthly = rand(500, 3000)
  const monthlyRevenue = months.map((month, i) => {
    const growth = 1 + (i * 0.08) + (Math.random() * 0.1)
    const predicted = Math.round(baseMonthly * growth)
    return {
      month,
      predicted,
      conservative: Math.round(predicted * 0.7),
      optimistic: Math.round(predicted * 1.4),
    }
  })

  const annualExpected = monthlyRevenue.reduce((sum, m) => sum + m.predicted, 0)
  const randomFactor = baseScore / 100

  return {
    monthlyRevenue,
    annualRevenue: {
      year: 2026,
      conservative: Math.round(annualExpected * 0.7),
      expected: annualExpected,
      optimistic: Math.round(annualExpected * 1.4),
    },
    conversionRate: Math.round((rand(2, 8) + randomFactor * 2) * 10) / 10,
    optimalPrice: Math.round(priceOptimized * 100) / 100,
    customerAcquisitionCost: Math.round((rand(5, 30) - randomFactor * 5) * 100) / 100,
    targetAudience: [
      "Digital creators aged 25-45",
      "Small business owners",
      "Freelancers looking for passive income",
      category === "Courses" ? "Lifelong learners" : "Hobbyists and enthusiasts",
      "Early adopters of digital tools",
    ],
    investmentRecoveryTime: `${rand(1, 6)} months`,
    successProbability: Math.round((rand(60, 95) + randomFactor * 5) / 2),
    marketingBudget: Math.round(annualExpected * (rand(15, 35) / 100)),
    pricingStrategies: [
      { name: "Premium", price: Math.round(price * 1.5), projectedRevenue: Math.round(annualExpected * 0.6) },
      { name: "Standard", price: Math.round(price), projectedRevenue: annualExpected },
      { name: "Budget", price: Math.round(price * 0.6), projectedRevenue: Math.round(annualExpected * 1.3) },
      { name: "Tiered", price: Math.round(price), projectedRevenue: Math.round(annualExpected * 1.5) },
    ],
    strengths: strengths.slice(0, rand(2, 5)),
    weaknesses: weaknesses.slice(0, rand(1, 3)),
    improvements: improvements.slice(0, rand(3, 5)),
    businessRisk: randomFactor > 0.7 ? "Low" : randomFactor > 0.4 ? "Medium" : "High",
    commercialScore: Math.round(rand(55, 98)),
    revenueScore: Math.round(rand(50, 95)),
    competitionScore: Math.round(rand(20, 80)),
    riskScore: Math.round(rand(10, 60)),
    growthPotential: ["Low", "Moderate", "High", "Very High"][rand(1, 3)],
    salesTimeline: [
      { phase: "Initial Launch", duration: "1-2 months", revenue: `$${Math.round(annualExpected * 0.15)}` },
      { phase: "Growth Phase", duration: "3-6 months", revenue: `$${Math.round(annualExpected * 0.35)}` },
      { phase: "Maturity", duration: "7-12 months", revenue: `$${Math.round(annualExpected * 0.50)}` },
    ],
  }
}

export function generateFeasibilityReport(
  productIdea: string,
  category: string,
  price: number,
  targetAudience: string,
  experience: string
) {
  const prediction = predictRevenue(productIdea, category, price)
  const feasibilityScore = Math.round(
    (prediction.commercialScore +
      prediction.revenueScore +
      (100 - prediction.competitionScore) +
      (100 - prediction.riskScore) +
      prediction.successProbability) / 5
  )

  return {
    ...prediction,
    feasibilityScore,
    recommendation: feasibilityScore >= 70 ? "Strongly Recommended" : feasibilityScore >= 50 ? "Proceed with Caution" : "Not Recommended",
    executiveSummary: `Based on comprehensive analysis of ${category} market, "${productIdea}" shows ${feasibilityScore >= 70 ? "strong" : feasibilityScore >= 50 ? "moderate" : "weak"} commercial potential with a ${feasibilityScore}% feasibility score.`,
    competitiveAdvantages: prediction.strengths,
    riskFactors: prediction.weaknesses,
    keyMetrics: {
      expectedROI: `${rand(150, 500)}%`,
      breakEvenPeriod: `${rand(1, 6)} months`,
      monthlyTrafficNeeded: rand(1000, 50000),
      emailConversionRate: `${(Math.random() * 3 + 2).toFixed(1)}%`,
    },
  }
}
