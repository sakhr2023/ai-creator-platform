"use client"

import { Suspense, useState, useEffect } from "react"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { SEO } from "@/components/SEO"
import { StatCard } from "@/components/StatCard"
import { TrendingUp, Search, BarChart3, AlertCircle, Zap, ArrowUp, ArrowDown } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts"
import { useSearchParams } from "next/navigation"

export default function TrendHunterPageWrapper() {
  return <Suspense fallback={<div className="flex items-center justify-center h-96"><div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto" /></div>}><TrendHunterPage /></Suspense>
}

function TrendHunterPage() {
  const { t } = useI18n()
  const searchParams = useSearchParams()
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const searchQuery = searchParams?.get("search") || ""

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError("")
      try {
        const params = searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : ""
        const res = await fetch(`/api/trends${params}`)
        if (res.ok) {
          const json = await res.json()
          if (json.products) setData(json)
          else setData(null)
        } else {
          throw new Error("API error")
        }
      } catch {
        const { getTrendingProducts, getTrendingNiches, getMarketInsights } = await import("@/lib/trend-hunter")
        setData({
          products: getTrendingProducts(),
          niches: getTrendingNiches(),
          insights: getMarketInsights(),
        })
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [searchQuery])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-4">
          <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="text-muted-foreground">{t("trendHunter.title")}...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center space-y-4">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <p className="text-muted-foreground">{error}</p>
        <button onClick={() => window.location.reload()} className="rounded-lg bg-primary px-4 py-2 text-sm text-white">
          {t("common.refresh")}
        </button>
      </div>
    )
  }

  const products = data?.products || []
  const niches = data?.niches || []
  const insights = data?.insights || { opportunityGaps: [] }

  return (
    <div className="space-y-6">
      <SEO title={t("trendHunter.title")} description={searchQuery ? `"${searchQuery}"` : t("trendHunter.subtitle")} />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("trendHunter.title")}</h1>
          <p className="text-muted-foreground mt-1">{searchQuery ? `"${searchQuery}"` : t("trendHunter.subtitle")}</p>
        </div>
        <button onClick={() => { setLoading(true); window.location.reload() }} className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-all">
          <Zap className="h-4 w-4" />
          {t("common.scan")}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title={t("trendHunter.trendingProducts")} value={products.length} icon={TrendingUp} color="primary" />
        <StatCard title={t("trendHunter.avgDemandScore")} value={products.length ? `${Math.round(products.reduce((s: number, p: any) => s + p.demandScore, 0) / products.length)}%` : "0%"} icon={BarChart3} color="accent" />
        <StatCard title={t("trendHunter.activeNiches")} value={niches.length} icon={Search} color="warning" />
        <StatCard title={t("trendHunter.opportunityGap")} value={insights.opportunityGaps?.length || 0} description={t("trendHunter.underservedNiches")} icon={AlertCircle} color="danger" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("trendHunter.demandVsCompetition")}</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={products.slice(0, 6)}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 14.9%)" />
                <XAxis dataKey="name" stroke="hsl(0, 0%, 63.9%)" fontSize={10} angle={-20} textAnchor="end" height={60} />
                <YAxis stroke="hsl(0, 0%, 63.9%)" fontSize={12} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(0, 0%, 7%)", border: "1px solid hsl(0, 0%, 14.9%)", borderRadius: "8px" }} />
                <Bar dataKey="demandScore" fill="#6366f1" radius={[4, 4, 0, 0]} name={t("trendHunter.demand")} />
                <Bar dataKey="competitionScore" fill="#ef4444" radius={[4, 4, 0, 0]} name={t("trendHunter.competition")} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("trendHunter.geographicDemand")}</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={products[0]?.geographicDemand || []}>
                <PolarGrid stroke="hsl(0, 0%, 14.9%)" />
                <PolarAngleAxis dataKey="region" stroke="hsl(0, 0%, 63.9%)" fontSize={10} />
                <PolarRadiusAxis stroke="hsl(0, 0%, 63.9%)" fontSize={10} domain={[0, 100]} />
                <Radar name={t("trendHunter.demand")} dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(0, 0%, 7%)", border: "1px solid hsl(0, 0%, 14.9%)", borderRadius: "8px" }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-4"><h3 className="font-semibold">{t("trendHunter.trendingProducts")}</h3></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="text-left p-4 font-medium">{t("trendHunter.product")}</th>
                <th className="text-left p-4 font-medium">{t("trendHunter.category")}</th>
                <th className="text-center p-4 font-medium">{t("trendHunter.demand")}</th>
                <th className="text-center p-4 font-medium">{t("trendHunter.competition")}</th>
                <th className="text-center p-4 font-medium">{t("trendHunter.opportunity")}</th>
                <th className="text-center p-4 font-medium">{t("trendHunter.difficulty")}</th>
                <th className="text-right p-4 font-medium">{t("trendHunter.estRevenue")}</th>
                <th className="text-center p-4 font-medium">{t("trendHunter.trend")}</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product: any) => (
                <tr key={product.id} className="border-b border-border hover:bg-secondary/50 transition-all">
                  <td className="p-4 font-medium">{product.name}</td>
                  <td className="p-4 text-muted-foreground">{product.category}</td>
                  <td className="p-4 text-center"><span className={product.demandScore >= 80 ? "text-accent" : "text-yellow-500"}>{product.demandScore}%</span></td>
                  <td className="p-4 text-center"><span className={product.competitionScore >= 70 ? "text-red-500" : product.competitionScore >= 40 ? "text-yellow-500" : "text-accent"}>{product.competitionScore}%</span></td>
                  <td className="p-4 text-center"><span className="font-bold text-primary">{product.opportunityScore}</span></td>
                  <td className="p-4 text-center"><span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${product.difficultyLevel === "Easy" ? "bg-accent/10 text-accent" : product.difficultyLevel === "Medium" ? "bg-yellow-500/10 text-yellow-500" : "bg-red-500/10 text-red-500"}`}>{product.difficultyLevel === "Easy" ? t("trendHunter.easy") : product.difficultyLevel}</span></td>
                  <td className="p-4 text-right font-medium">${product.estimatedRevenue?.toLocaleString()}</td>
                  <td className="p-4 text-center">{product.trend === "rising" ? <ArrowUp className="h-4 w-4 text-accent inline" /> : product.trend === "declining" ? <ArrowDown className="h-4 w-4 text-red-500 inline" /> : <span className="text-muted-foreground">→</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("trendHunter.topNiches")}</h3>
          <div className="space-y-4">{niches.slice(0, 5).map((niche: any, i: number) => (<div key={i} className="space-y-2"><div className="flex items-center justify-between text-sm"><span>{niche.name}</span><span className="text-accent">+{niche.growth}%</span></div><div className="h-1.5 rounded-full bg-secondary overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${niche.growth}%` }} /></div></div>))}</div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("trendHunter.seasonalForecast")}</h3>
          <div className="space-y-3">{products[0]?.seasonalForecast?.slice(0, 6).map((s: any, i: number) => (<div key={i} className="flex items-center gap-3"><span className="w-10 text-sm text-muted-foreground">{s.month}</span><div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden"><div className="h-full rounded-full bg-primary" style={{ width: `${s.score}%` }} /></div><span className="w-10 text-right text-sm">{s.score}%</span></div>))}</div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("trendHunter.marketGaps")}</h3>
          <div className="space-y-3">{insights?.opportunityGaps?.map((gap: string, i: number) => (<div key={i} className="flex items-start gap-3 rounded-lg bg-secondary/50 p-3"><Zap className="h-4 w-4 text-yellow-500 mt-0.5 shrink-0" /><p className="text-sm">{gap}</p></div>))}</div>
        </div>
      </div>
    </div>
  )
}
