"use client"

import { useState, useEffect } from "react"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { useSession } from "next-auth/react"
import { Briefcase, Plus, Sparkles, ExternalLink, Globe } from "lucide-react"
import Link from "next/link"

export default function MyBusinessesPage() {
  const { t, locale } = useI18n()
  const [businesses, setBusinesses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setBusinesses([
        { id: "1", name: "AI Art Bundle Pro", idea: "AI prompt packs for digital artists", status: "published", assets: 23, createdAt: "2026-06-01" },
        { id: "2", name: "Productivity Templates", idea: "Notion templates for creators", status: "draft", assets: 18, createdAt: "2026-06-12" },
      ])
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("common.myBusinesses")}</h1>
          <p className="text-muted-foreground mt-1">{businesses.length} {locale === "ar" ? "مشروع" : "businesses"}</p>
        </div>
        <Link
          href="/auto-business"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-all"
        >
          <Sparkles className="h-4 w-4" />
          {t("common.generateBusiness")}
        </Link>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
        </div>
      ) : businesses.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 rounded-xl border border-border bg-card">
          <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground">{t("common.noBusinesses")}</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {businesses.map((biz) => (
            <div key={biz.id} className="rounded-xl border border-border bg-card p-5 card-hover">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold">{biz.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{biz.idea}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                  biz.status === "published" ? "bg-accent/10 text-accent" : "bg-yellow-500/10 text-yellow-500"
                }`}>
                  {biz.status}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{biz.assets} {locale === "ar" ? "أصل" : "assets"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="h-3.5 w-3.5" />
                  <span>{biz.createdAt}</span>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-lg bg-secondary py-1.5 text-xs hover:bg-secondary/80 transition-all">
                  {locale === "ar" ? "إدارة" : "Manage"}
                </button>
                <button className="flex items-center justify-center gap-1 flex-1 rounded-lg bg-primary/10 py-1.5 text-xs text-primary hover:bg-primary/20 transition-all">
                  <ExternalLink className="h-3 w-3" />
                  {locale === "ar" ? "عرض" : "View"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
