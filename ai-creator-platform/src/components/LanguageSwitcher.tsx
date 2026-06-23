"use client"

import { useI18n } from "@/lib/i18n/I18nProvider"
import { Languages } from "lucide-react"

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n()

  return (
    <button
      onClick={() => setLocale(locale === "en" ? "ar" : "en")}
      className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary transition-all"
    >
      <Languages className="h-3.5 w-3.5" />
      {locale === "en" ? "العربية" : "English"}
    </button>
  )
}
