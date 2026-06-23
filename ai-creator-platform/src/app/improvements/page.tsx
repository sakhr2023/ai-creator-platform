"use client"

import { useState, useEffect } from "react"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { SEO } from "@/components/SEO"
import { generateWeeklyReport } from "@/lib/improvements"
import { ImprovementReport } from "@/types"
import { TrendingUp, Users, ShoppingCart, Star, AlertTriangle, BarChart3, Target, Download, ChevronLeft, ChevronRight } from "lucide-react"
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

export default function ImprovementsPage() {
  const { t } = useI18n()
  const [currentWeek, setCurrentWeek] = useState(1)
  const [report, setReport] = useState<ImprovementReport | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    ;(async () => {
      try {
        const res = await fetch(`/api/improvements?week=${currentWeek}`)
        if (res.ok) setReport(await res.json())
        else throw new Error("API error")
      } catch {
        setReport(generateWeeklyReport(currentWeek))
      } finally {
        setLoading(false)
      }
    })()
  }, [currentWeek])

  if (loading || !report) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-4">
          <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="text-muted-foreground">{t("improvements.title")}...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <SEO title={t("improvements.title")} description={t("improvements.subtitle")} />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("improvements.title")}</h1>
          <p className="text-muted-foreground mt-1">{t("improvements.subtitle")}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentWeek(Math.max(1, currentWeek - 1))} disabled={currentWeek === 1}
            className="rounded-lg border border-border p-2 hover:bg-secondary disabled:opacity-50 transition-all"><ChevronLeft className="h-4 w-4" /></button>
          <span className="text-sm font-medium px-3">{report.week}</span>
          <button onClick={() => setCurrentWeek(currentWeek + 1)}
            className="rounded-lg border border-border p-2 hover:bg-secondary transition-all"><ChevronRight className="h-4 w-4" /></button>
          <button className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm hover:bg-secondary transition-all ml-2">
            <Download className="h-4 w-4" /> {t("common.export")}
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { labelKey: "improvements.optimizationScore", value: `${report.optimizationScore}%`, icon: Target, color: report.optimizationScore >= 70 ? "text-accent" : "text-yellow-500" },
          { labelKey: "improvements.revenueGrowth", value: `${report.revenueGrowth > 0 ? "+" : ""}${report.revenueGrowth}%`, icon: TrendingUp, color: "text-primary" },
          { labelKey: "improvements.refundRate", value: `${report.refundRate}%`, icon: AlertTriangle, color: report.refundRate <= 5 ? "text-accent" : "text-red-500" },
          { labelKey: "improvements.activeRecommendations", value: report.recommendations.length, icon: LightbulbInline, color: "text-yellow-500" },
        ].map((stat, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{t(stat.labelKey)}</p>
                <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
              </div>
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary"><stat.icon className="h-5 w-5" /></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("improvements.salesTrend")}</h3>
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><RechartsLineChart data={report.salesTrend}><CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 14.9%)" /><XAxis dataKey="date" stroke="hsl(0, 0%, 63.9%)" fontSize={11} /><YAxis stroke="hsl(0, 0%, 63.9%)" fontSize={12} /><Tooltip contentStyle={{ backgroundColor: "hsl(0, 0%, 7%)", border: "1px solid hsl(0, 0%, 14.9%)", borderRadius: "8px" }} /><Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} dot={{ r: 4, fill: "#6366f1" }} /></RechartsLineChart></ResponsiveContainer></div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("improvements.conversionRates")}</h3>
          <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={report.conversionRates}><CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 14.9%)" /><XAxis dataKey="page" stroke="hsl(0, 0%, 63.9%)" fontSize={11} /><YAxis stroke="hsl(0, 0%, 63.9%)" fontSize={12} /><Tooltip contentStyle={{ backgroundColor: "hsl(0, 0%, 7%)", border: "1px solid hsl(0, 0%, 14.9%)", borderRadius: "8px" }} /><Bar dataKey="rate" fill="#6366f1" radius={[4, 4, 0, 0]} name={t("improvements.yourRate")} /><Bar dataKey="benchmark" fill="#22c55e" radius={[4, 4, 0, 0]} name={t("improvements.benchmark")} /></BarChart></ResponsiveContainer></div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Users className="h-4 w-4" /> {t("improvements.visitorBehavior")}</h3>
          <div className="space-y-3">{report.visitorBehavior.map((v, i) => (<div key={i} className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"><span className="text-sm">{v.metric}</span><div className="text-right"><p className="text-sm font-semibold">{v.value}</p><p className={`text-xs ${v.change.startsWith("+") ? "text-accent" : "text-red-500"}`}>{v.change}</p></div></div>))}</div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Star className="h-4 w-4" /> {t("improvements.customerReviews")}</h3>
          <div className="space-y-3">{report.customerReviews.map((r, i) => (<div key={i} className="rounded-lg bg-secondary/50 p-3"><div className="flex items-center justify-between mb-1"><span className="text-sm font-medium truncate">{r.summary}</span><span className="text-xs text-muted-foreground">{r.count} {t("improvements.reviews")}</span></div><div className="flex gap-0.5">{[1, 2, 3, 4, 5].map((star) => (<Star key={star} className={`h-3 w-3 ${star <= Math.round(r.sentiment * 5) ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"}`} />))}</div></div>))}</div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><BarChart3 className="h-4 w-4" /> {t("improvements.advertisingPerformance")}</h3>
          <div className="space-y-3">{report.advertisingPerformance.map((ad, i) => (<div key={i} className="rounded-lg bg-secondary/50 p-3"><div className="flex items-center justify-between mb-1"><span className="text-sm font-medium">{ad.campaign}</span><span className="text-xs text-accent font-medium">{ad.roas}x ROAS</span></div><div className="flex justify-between text-xs text-muted-foreground"><span>Spend: ${ad.spend}</span><span>Revenue: ${ad.revenue}</span></div></div>))}</div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("improvements.seoPerformance")}</h3>
          <div className="space-y-3">{report.seoPerformance.map((seo, i) => (<div key={i} className="flex items-center gap-4"><span className="w-1/3 text-sm truncate">{seo.keyword}</span><div className="flex-1 flex items-center gap-3"><div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-accent" style={{ width: `${Math.max(5, (15 - seo.position) / 15 * 100)}%` }} /></div><span className="w-8 text-sm font-medium text-right">#{seo.position}</span></div><span className={`w-12 text-right text-sm ${seo.change > 0 ? "text-accent" : seo.change < 0 ? "text-red-500" : "text-muted-foreground"}`}>{seo.change > 0 ? "+" : ""}{seo.change}</span></div>))}</div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("improvements.competitorChanges")}</h3>
          <div className="space-y-3">{report.competitorChanges.map((comp, i) => (<div key={i} className="rounded-lg border border-border p-4"><div className="flex items-start justify-between"><div><p className="text-sm font-medium">{comp.competitor}</p><p className="text-sm text-muted-foreground mt-1">{comp.change}</p></div><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${comp.impact === "High" ? "bg-red-500/10 text-red-500" : comp.impact === "Medium" ? "bg-yellow-500/10 text-yellow-500" : "bg-accent/10 text-accent"}`}>{t(`common.${comp.impact.toLowerCase()}`)}</span></div></div>))}</div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">{t("improvements.actionableRecommendations")}</h3>
          <span className="text-xs text-muted-foreground">Priority-based</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {report.recommendations.map((rec, i) => (
            <div key={i} className="flex items-start gap-3 rounded-lg bg-secondary/50 p-4">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">{i + 1}</div>
              <div><p className="text-sm">{rec}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function LightbulbInline(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.8 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg> }
