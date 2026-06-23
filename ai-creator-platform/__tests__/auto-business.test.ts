import { describe, it, expect } from "vitest"
import { generateBusiness } from "@/lib/auto-business"

describe("Auto Business Mode", () => {
  it("generates a complete business from idea", () => {
    const result = generateBusiness("AI prompt packs for artists")
    expect(result).toHaveProperty("id")
    expect(result).toHaveProperty("idea", "AI prompt packs for artists")
    expect(result).toHaveProperty("validated", true)
  })

  it("generates product with name and features", () => {
    const result = generateBusiness("Notion templates")
    expect(result.product).toHaveProperty("name")
    expect(result.product).toHaveProperty("description")
    expect(result.product.features.length).toBeGreaterThan(0)
  })

  it("generates branding assets", () => {
    const result = generateBusiness("eBook bundle")
    expect(result.branding).toHaveProperty("logo")
    expect(result.branding).toHaveProperty("colorPalette")
    expect(result.branding.colorPalette.length).toBeGreaterThan(0)
  })

  it("generates marketing campaigns", () => {
    const result = generateBusiness("Online course")
    expect(result.marketingCampaigns.length).toBeGreaterThan(0)
    expect(result.marketingCampaigns[0]).toHaveProperty("channel")
    expect(result.marketingCampaigns[0]).toHaveProperty("budget")
  })

  it("generates email sequences", () => {
    const result = generateBusiness("Membership site")
    expect(result.emailSequences.length).toBeGreaterThan(0)
    expect(result.emailSequences[0]).toHaveProperty("emails")
  })

  it("generates export packages", () => {
    const result = generateBusiness("Digital product")
    expect(result.exportPackages.length).toBeGreaterThan(0)
  })
})
