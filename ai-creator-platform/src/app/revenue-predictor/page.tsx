"use client"

import { useState } from "react"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { SEO } from "@/components/SEO"
import { StatCard } from "@/components/StatCard"
import { DollarSign, TrendingUp, Shield, Target, AlertTriangle, Lightbulb, Users, Clock } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, BarChart, Bar } from "recharts"
import { RevenuePrediction } from "@/types"
import { predictRevenue } from "@/lib/revenue-predictor"

const categories = ["Digital Art", "Online Courses", "Templates", "Software", "eBooks", "Music", "Video", "Photography", "Fonts", "3D Models"]

export default function RevenuePredictorPage() {
  const { t } = useI18n()
  const [productIdea, setProductIdea] = useState("")
  const [category, setCategory] = useState(categories[0])
  const [price, setPrice] = useState(19)
  const [prediction, setPrediction] = useState<RevenuePrediction | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handlePredict = async () => {
    if (!productIdea.trim()) return
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productIdea: productIdea.trim(), category, price }),
      })
      if (res.ok) {
        setPrediction(await res.json())
      } else {
        throw new Error("API error")
      }
    } catch {
      setPrediction(predictRevenue(productIdea, category, price))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <SEO title={t("revenuePredictor.title")} description={t("revenuePredictor.subtitle")} />
      <div>
        <h1 className="text-2xl font-bold">{t("revenuePredictor.title")}</h1>
        <p className="text-muted-foreground mt-1">{t("revenuePredictor.subtitle")}</p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="md:col-span-2">
            <label className="text-sm font-medium mb-1.5 block">{t("revenuePredictor.productIdea")}</label>
            <input type="text" value={productIdea} onChange={(e) => setProductIdea(e.target.value)}
              placeholder="e.g., AI Art Prompt Bundle for Digital Artists"
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">{t("revenuePredictor.category")}</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
              {categories.map((c) => (<option key={c} value={c}>{c}</option>))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">{t("revenuePredictor.targetPrice")}</label>
            <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} min={1}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
          </div>
        </div>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        <button onClick={handlePredict} disabled={!productIdea.trim() || loading}
          className="mt-4 flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all">
          {loading ? (<><div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" /> {t("common.analyzing")}</>) : (<><DollarSign className="h-4 w-4" /> {t("revenuePredictor.predictRevenue")}</>)}
        </button>
      </div>

      {prediction && (<>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title={t("revenuePredictor.commercialScore")} value={`${prediction.commercialScore}%`} icon={DollarSign} color="primary" />
          <StatCard title={t("revenuePredictor.revenueScore")} value={`${prediction.revenueScore}%`} icon={TrendingUp} color="accent" />
          <StatCard title={t("revenuePredictor.successProbability")} value={`${prediction.successProbability}%`} icon={Target} color="warning" />
          <StatCard title={t("revenuePredictor.riskLevel")} value={prediction.businessRisk} icon={Shield} color={prediction.businessRisk === "Low" ? "accent" : prediction.businessRisk === "Medium" ? "warning" : "danger"} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold mb-4">{t("revenuePredictor.revenueForecast")}</h3>
            <div className="h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={prediction.monthlyRevenue}><defs><linearGradient id="predictedGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 14.9%)" /><XAxis dataKey="month" stroke="hsl(0, 0%, 63.9%)" fontSize={10} angle={-45} textAnchor="end" height={60} /><YAxis stroke="hsl(0, 0%, 63.9%)" fontSize={12} /><Tooltip contentStyle={{ backgroundColor: "hsl(0, 0%, 7%)", border: "1px solid hsl(0, 0%, 14.9%)", borderRadius: "8px" }} /><Area type="monotone" dataKey="predicted" stroke="#6366f1" fill="url(#predictedGrad)" strokeWidth={2} name={t("revenuePredictor.predicted")} /><Line type="monotone" dataKey="conservative" stroke="#eab308" strokeWidth={1.5} strokeDasharray="4 4" name={t("revenuePredictor.conservative")} /><Line type="monotone" dataKey="optimistic" stroke="#22c55e" strokeWidth={1.5} strokeDasharray="4 4" name={t("revenuePredictor.optimistic")} /></AreaChart></ResponsiveContainer></div>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold mb-4">{t("revenuePredictor.pricingStrategy")}</h3>
            <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={prediction.pricingStrategies}><CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 14.9%)" /><XAxis dataKey="name" stroke="hsl(0, 0%, 63.9%)" fontSize={11} /><YAxis stroke="hsl(0, 0%, 63.9%)" fontSize={12} /><Tooltip contentStyle={{ backgroundColor: "hsl(0, 0%, 7%)", border: "1px solid hsl(0, 0%, 14.9%)", borderRadius: "8px" }} /><Bar dataKey="projectedRevenue" fill="#6366f1" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold mb-4">{t("revenuePredictor.keyMetrics")}</h3>
            <div className="space-y-4">
              {[
                { labelKey: "revenuePredictor.optimalPrice", value: `$${prediction.optimalPrice}`, icon: DollarSign },
                { labelKey: "revenuePredictor.conversionRate", value: `${prediction.conversionRate}%`, icon: Target },
                { labelKey: "revenuePredictor.customerAcquisition", value: `$${prediction.customerAcquisitionCost}`, icon: Users },
                { labelKey: "revenuePredictor.investmentRecovery", value: prediction.investmentRecoveryTime, icon: Clock },
                { labelKey: "revenuePredictor.growthPotential", value: prediction.growthPotential, icon: TrendingUp },
                { labelKey: "revenuePredictor.annualRevenue", value: `$${prediction.annualRevenue.expected.toLocaleString()}`, icon: DollarSign },
              ].map((metric) => (
                <div key={metric.labelKey} className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                  <div className="flex items-center gap-2"><metric.icon className="h-4 w-4 text-muted-foreground" /><span className="text-sm text-muted-foreground">{t(metric.labelKey)}</span></div>
                  <span className="text-sm font-semibold">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold mb-4">{t("revenuePredictor.strengths")} & {t("revenuePredictor.improvements")}</h3>
            <div className="space-y-4">
              <div><h4 className="text-sm font-medium text-accent mb-2 flex items-center gap-2"><TrendingUp className="h-4 w-4" /> {t("revenuePredictor.strengths")}</h4><ul className="space-y-2">{prediction.strengths.map((s, i) => (<li key={i} className="flex items-start gap-2 text-sm text-muted-foreground"><span className="text-accent mt-0.5">✓</span> {s}</li>))}</ul></div>
              <div><h4 className="text-sm font-medium text-primary mb-2 flex items-center gap-2"><Lightbulb className="h-4 w-4" /> {t("revenuePredictor.improvements")}</h4><ul className="space-y-2">{prediction.improvements.map((imp, i) => (<li key={i} className="flex items-start gap-2 text-sm text-muted-foreground"><span className="text-primary mt-0.5">→</span> {imp}</li>))}</ul></div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold mb-4">{t("revenuePredictor.salesTimeline")} & {t("revenuePredictor.riskFactors")}</h3>
            <div className="space-y-4">
              <div><h4 className="text-sm font-medium mb-3">{t("revenuePredictor.salesTimeline")}</h4>{prediction.salesTimeline.map((phase, i) => (<div key={i} className="flex items-center justify-between border-b border-border py-2.5 last:border-0"><div><p className="text-sm font-medium">{phase.phase}</p><p className="text-xs text-muted-foreground">{phase.duration}</p></div><span className="text-sm font-semibold text-accent">{phase.revenue}</span></div>))}</div>
              <div><h4 className="text-sm font-medium mb-2 flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-yellow-500" /> {t("revenuePredictor.riskFactors")}</h4><ul className="space-y-2">{prediction.weaknesses.map((w, i) => (<li key={i} className="flex items-start gap-2 text-sm text-muted-foreground"><span className="text-yellow-500 mt-0.5">⚠</span> {w}</li>))}</ul></div>
            </div>
          </div>
        </div>
      </>)}
    </div>
  )
}
