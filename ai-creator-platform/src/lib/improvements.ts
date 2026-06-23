import { ImprovementReport } from "@/types"

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateWeeklyReport(weekNumber: number): ImprovementReport {
  const revenue = rand(1000, 15000)
  const previousRevenue = Math.round(revenue * (Math.random() * 0.4 + 0.6))

  return {
    week: `Week ${weekNumber}`,
    visitorBehavior: [
      { metric: "Total Visitors", value: `${rand(500, 10000)}`, change: `+${rand(5, 40)}%` },
      { metric: "Avg. Session Duration", value: `${rand(1, 8)}m ${rand(0, 59)}s`, change: `+${rand(2, 25)}%` },
      { metric: "Pages per Session", value: `${(Math.random() * 3 + 1.5).toFixed(1)}`, change: `+${rand(1, 20)}%` },
      { metric: "Bounce Rate", value: `${rand(25, 65)}%`, change: `-${rand(1, 15)}%` },
    ],
    conversionRates: [
      { page: "Landing Page", rate: Math.round((Math.random() * 8 + 2) * 10) / 10, benchmark: 4.5 },
      { page: "Product Page", rate: Math.round((Math.random() * 12 + 3) * 10) / 10, benchmark: 6.0 },
      { page: "Checkout Page", rate: Math.round((Math.random() * 15 + 10) * 10) / 10, benchmark: 12.0 },
      { page: "Email Opt-in", rate: Math.round((Math.random() * 10 + 5) * 10) / 10, benchmark: 8.0 },
    ],
    customerReviews: [
      { summary: "Great product, easy to use", sentiment: 0.85, count: rand(5, 30) },
      { summary: "Good value for the price", sentiment: 0.75, count: rand(3, 20) },
      { summary: "Could use more features", sentiment: 0.45, count: rand(1, 10) },
      { summary: "Excellent customer support", sentiment: 0.95, count: rand(2, 15) },
    ],
    refundRate: Math.round((Math.random() * 8 + 1) * 10) / 10,
    salesTrend: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() - (6 - i) * 86400000).toLocaleDateString(),
      revenue: rand(50, 500),
    })),
    competitorChanges: [
      { competitor: "Competitor A", change: "Reduced pricing by 20%", impact: "Medium - May affect price-sensitive customers" },
      { competitor: "Competitor B", change: "Launched new feature set", impact: "High - Need to highlight our unique advantages" },
      { competitor: "Competitor C", change: "Increased ad spend 3x", impact: "Low - Different target audience" },
    ],
    seoPerformance: [
      { keyword: "digital products bundle", position: rand(1, 15), change: rand(-3, 3) },
      { keyword: "printable templates", position: rand(1, 10), change: rand(-2, 2) },
      { keyword: "creator tools", position: rand(1, 20), change: rand(-4, 4) },
      { keyword: "online business kit", position: rand(1, 12), change: rand(-2, 2) },
    ],
    advertisingPerformance: [
      { campaign: "Facebook Launch Ads", roas: Math.round((Math.random() * 3 + 1.5) * 10) / 10, spend: rand(200, 1000), revenue: rand(500, 3000) },
      { campaign: "Google Search Ads", roas: Math.round((Math.random() * 4 + 2) * 10) / 10, spend: rand(150, 800), revenue: rand(400, 2500) },
      { campaign: "Instagram Promotions", roas: Math.round((Math.random() * 2.5 + 1) * 10) / 10, spend: rand(100, 500), revenue: rand(200, 1500) },
    ],
    revenueGrowth: Math.round(((revenue - previousRevenue) / previousRevenue) * 100),
    recommendations: [
      "Add video testimonials to product page (estimated +15% conversion)",
      "Optimize checkout flow for mobile users (estimated +8% conversion)",
      "Create limited-time bundle offer to increase AOV",
      "Improve page load speed on product pages",
      "Add live chat support for reducing cart abandonment",
    ],
    optimizationScore: rand(45, 95),
  }
}

export function generateMonthlyReport(month: number) {
  const weeks = Array.from({ length: 4 }, (_, i) => generateWeeklyReport((month - 1) * 4 + i + 1))

  return {
    month: `Month ${month}`,
    weeks,
    summary: {
      totalRevenue: weeks.reduce((sum, w) => sum + w.salesTrend.reduce((s, d) => s + d.revenue, 0), 0),
      avgConversionRate: weeks.reduce((sum, w) => sum + w.conversionRates[0].rate, 0) / weeks.length,
      avgOptimizationScore: weeks.reduce((sum, w) => sum + w.optimizationScore, 0) / weeks.length,
      topPerformingCampaign: "Google Search Ads",
      biggestGap: "Mobile checkout optimization",
    },
    keyInsights: [
      "Week 3 saw a significant spike in mobile traffic",
      "Customer reviews increasingly mention desire for advanced features",
      "Competitor pricing changes require strategic response",
      "Email campaigns outperforming social ads by 40% ROAS",
    ],
    nextMonthFocus: [
      "Mobile optimization sprint",
      "Launch premium tier pricing",
      "Scale top-performing ad campaigns",
      "Publish 4 new tutorial videos",
    ],
  }
}
