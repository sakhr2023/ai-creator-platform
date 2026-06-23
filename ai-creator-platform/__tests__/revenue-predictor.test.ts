import { describe, it, expect } from "vitest"
import { predictRevenue, generateFeasibilityReport } from "@/lib/revenue-predictor"

describe("AI Revenue Predictor", () => {
  it("predicts revenue with all required fields", () => {
    const result = predictRevenue("AI Art Bundle", "Digital Art", 29)
    expect(result).toHaveProperty("monthlyRevenue")
    expect(result).toHaveProperty("annualRevenue")
    expect(result).toHaveProperty("conversionRate")
    expect(result).toHaveProperty("optimalPrice")
    expect(result).toHaveProperty("successProbability")
    expect(result).toHaveProperty("businessRisk")
    expect(result).toHaveProperty("commercialScore")
    expect(result).toHaveProperty("revenueScore")
  })

  it("generates 12 months of revenue data", () => {
    const result = predictRevenue("Test Product", "Templates", 19)
    expect(result.monthlyRevenue).toHaveLength(12)
  })

  it("calculates annual revenue correctly", () => {
    const result = predictRevenue("Test", "eBooks", 9.99)
    expect(result.annualRevenue.expected).toBeGreaterThan(0)
    expect(result.annualRevenue.conservative).toBeLessThanOrEqual(result.annualRevenue.expected)
    expect(result.annualRevenue.optimistic).toBeGreaterThanOrEqual(result.annualRevenue.expected)
  })

  it("scores are in valid range", () => {
    const result = predictRevenue("Test", "Software", 49)
    expect(result.commercialScore).toBeGreaterThanOrEqual(0)
    expect(result.commercialScore).toBeLessThanOrEqual(100)
    expect(result.revenueScore).toBeGreaterThanOrEqual(0)
    expect(result.revenueScore).toBeLessThanOrEqual(100)
  })

  it("generates feasibility report", () => {
    const report = generateFeasibilityReport("Test Product", "Digital Art", 29, "Creators", "Beginner")
    expect(report).toHaveProperty("feasibilityScore")
    expect(report).toHaveProperty("recommendation")
    expect(report).toHaveProperty("executiveSummary")
    expect(report).toHaveProperty("keyMetrics")
  })
})
