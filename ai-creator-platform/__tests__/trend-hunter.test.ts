import { describe, it, expect } from "vitest"
import { getTrendingProducts, getTrendingNiches, getMarketInsights, analyzeCustomerReviews } from "@/lib/trend-hunter"

describe("AI Trend Hunter", () => {
  it("returns trending products", () => {
    const products = getTrendingProducts()
    expect(products.length).toBeGreaterThan(0)
    expect(products[0]).toHaveProperty("name")
    expect(products[0]).toHaveProperty("demandScore")
    expect(products[0]).toHaveProperty("competitionScore")
    expect(products[0]).toHaveProperty("opportunityScore")
  })

  it("products are sorted by opportunity score descending", () => {
    const products = getTrendingProducts()
    for (let i = 1; i < products.length; i++) {
      expect(products[i - 1].opportunityScore).toBeGreaterThanOrEqual(products[i].opportunityScore)
    }
  })

  it("demand and competition scores are in valid range", () => {
    const products = getTrendingProducts()
    for (const p of products) {
      expect(p.demandScore).toBeGreaterThanOrEqual(0)
      expect(p.demandScore).toBeLessThanOrEqual(100)
      expect(p.competitionScore).toBeGreaterThanOrEqual(0)
      expect(p.competitionScore).toBeLessThanOrEqual(100)
    }
  })

  it("returns trending niches", () => {
    const niches = getTrendingNiches()
    expect(niches.length).toBeGreaterThan(0)
    expect(niches[0]).toHaveProperty("name")
    expect(niches[0]).toHaveProperty("growth")
  })

  it("returns market insights", () => {
    const insights = getMarketInsights()
    expect(insights).toHaveProperty("topCategories")
    expect(insights).toHaveProperty("seasonalTrends")
    expect(insights).toHaveProperty("opportunityGaps")
  })

  it("analyzes customer reviews", () => {
    const analysis = analyzeCustomerReviews("Test Product")
    expect(analysis).toHaveProperty("productName", "Test Product")
    expect(analysis).toHaveProperty("totalReviews")
    expect(analysis).toHaveProperty("averageRating")
    expect(analysis).toHaveProperty("marketGaps")
  })
})
