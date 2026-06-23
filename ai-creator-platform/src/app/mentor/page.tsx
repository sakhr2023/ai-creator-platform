"use client"

import { useState, useEffect } from "react"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { SEO } from "@/components/SEO"
import { getMentorAdvice, getBusinessGrowthRoadmap } from "@/lib/mentor"
import { MentorAdvice } from "@/types"
import { GraduationCap, Lightbulb, TrendingUp, Target, ArrowRight, Zap, Award, BookOpen, RefreshCw } from "lucide-react"

const categoryIcons: Record<string, any> = {
  "Product Strategy": Lightbulb, "Pricing": DollarSign, "Marketing": TrendingUp, "Sales": Target,
  "SEO": Search, "Customer Retention": Users, "Upselling": TrendingUp, "Cross-selling": ArrowRight,
  "Subscriptions": RefreshCw, "Market Expansion": Globe, "Localization": BookOpen, "Growth": Zap,
}

export default function MentorPage() {
  const { t } = useI18n()
  const [advice, setAdvice] = useState<MentorAdvice[]>([])
  const [roadmap, setRoadmap] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/mentor")
      if (res.ok) {
        const data = await res.json()
        setAdvice(data.advice ?? getMentorAdvice(6))
        setRoadmap(data.roadmap ?? getBusinessGrowthRoadmap())
      } else {
        throw new Error("API error")
      }
    } catch {
      setAdvice(getMentorAdvice(6))
      setRoadmap(getBusinessGrowthRoadmap())
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-4">
          <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="text-muted-foreground">{t("mentor.title")}...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <SEO title={t("mentor.title")} description={t("mentor.subtitle")} />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("mentor.title")}</h1>
          <p className="text-muted-foreground mt-1">{t("mentor.subtitle")}</p>
        </div>
        <button onClick={fetchData} className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:bg-secondary transition-all">
          <RefreshCw className="h-4 w-4" /> {t("mentor.refreshInsights")}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { labelKey: "mentor.activeInsights", value: advice.length, icon: Lightbulb },
          { labelKey: "mentor.highPriority", value: advice.filter(a => a.priority === "High").length, icon: Zap },
          { labelKey: "mentor.growthPotential", value: t("common.high"), icon: TrendingUp },
          { labelKey: "mentor.mentorScore", value: "92%", icon: Award },
        ].map((stat, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{t(stat.labelKey)}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary"><stat.icon className="h-5 w-5" /></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("mentor.highPriorityAdvice")}</h3>
          <div className="space-y-4">
            {advice.filter(a => a.priority === "High").map((item) => {
              const CatIcon = categoryIcons[item.category] || Lightbulb
              return (
                <div key={item.id} className="rounded-lg border border-border p-4 hover:border-primary/30 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-red-500/10 p-2"><CatIcon className="h-5 w-5 text-red-500" /></div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div><p className="text-sm font-medium">{item.title}</p><p className="text-xs text-muted-foreground mt-0.5">{item.category}</p></div>
                        <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-xs font-medium text-red-500 shrink-0">{t("common.high")}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-1 text-sm text-accent"><Zap className="h-3.5 w-3.5" /><span className="text-xs">{item.impact}</span></div>
                        <button className="text-xs text-primary hover:underline">{t("common.viewDetails")}</button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("mentor.businessRoadmap")}</h3>
          <div className="space-y-4">
            {roadmap?.phases.map((phase: any, i: number) => (
              <div key={i} className="relative">
                {i < roadmap.phases.length - 1 && <div className="absolute left-5 top-12 bottom-0 w-px bg-border" />}
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">{i + 1}</div>
                  <div className="flex-1 pb-4">
                    <h4 className="font-medium text-sm">{phase.name}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{phase.focus}</p>
                    <ul className="space-y-1">{phase.goals.map((goal: string, j: number) => (<li key={j} className="flex items-start gap-2 text-xs text-muted-foreground"><span className="text-accent mt-0.5">✓</span> {goal}</li>))}</ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="font-semibold mb-4">{t("mentor.allRecommendations")}</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {advice.map((item) => {
            const CatIcon = categoryIcons[item.category] || Lightbulb
            return (
              <div key={item.id} className="rounded-lg border border-border p-4 hover:border-primary/30 transition-all">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg p-2 bg-primary/10 text-primary"><CatIcon className="h-4 w-4" /></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.category}</p>
                    <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{item.description}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${item.priority === "High" ? "bg-red-500/10 text-red-500" : item.priority === "Medium" ? "bg-yellow-500/10 text-yellow-500" : "bg-blue-500/10 text-blue-500"}`}>
                        {t(`common.${item.priority.toLowerCase()}`)}
                      </span>
                      <span className="text-[10px] text-accent">{item.impact}</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function DollarSign(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> }
function Search(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg> }
function Users(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> }
function Globe(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> }
