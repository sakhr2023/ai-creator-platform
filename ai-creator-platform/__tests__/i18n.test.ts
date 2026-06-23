import { describe, it, expect } from "vitest"
import { translations } from "@/lib/i18n/translations"

describe("i18n Translations", () => {
  it("contains English translations", () => {
    expect(translations.en).toBeDefined()
    expect(translations.en.common).toBeDefined()
    expect(translations.en.common.appName).toBe("AI Creator Platform")
  })

  it("contains Arabic translations", () => {
    expect(translations.ar).toBeDefined()
    expect(translations.ar.common).toBeDefined()
    expect(translations.ar.common.appName).toBe("منصة الإبداع بالذكاء الاصطناعي")
  })

  it("has matching section structure between languages", () => {
    const enSections = Object.keys(translations.en).sort()
    const arSections = Object.keys(translations.ar).sort()
    expect(enSections).toEqual(arSections)
  })

  it("has matching common keys between languages", () => {
    const enKeys = Object.keys(translations.en.common).sort()
    const arKeys = Object.keys(translations.ar.common).sort()
    expect(enKeys).toEqual(arKeys)
  })

  it("all sections have matching keys between languages", () => {
    for (const section of Object.keys(translations.en)) {
      const enKeys = Object.keys((translations.en as any)[section]).sort()
      const arKeys = Object.keys((translations.ar as any)[section]).sort()
      expect(enKeys).toEqual(arKeys)
    }
  })
})
