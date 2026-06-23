"use client"

import { useState } from "react"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { SEO } from "@/components/SEO"
import { generateBusiness } from "@/lib/auto-business"
import { AutoBusinessResult } from "@/types"
import { Sparkles, Check, Loader2, Lightbulb, FileText, ShoppingCart, Shield, CreditCard, Megaphone, Mail, Share2, Calendar, Download, QrCode, Link, BarChart3, Globe, Image, Palette, Target, AlertCircle } from "lucide-react"

const workflowSteps = [
  { id: "validate", icon: Lightbulb }, { id: "research", icon: Target }, { id: "product", icon: Sparkles },
  { id: "branding", icon: Palette }, { id: "mockups", icon: Image }, { id: "sales", icon: FileText },
  { id: "store", icon: ShoppingCart }, { id: "legal", icon: Shield }, { id: "payment", icon: CreditCard },
  { id: "marketing", icon: Megaphone }, { id: "email", icon: Mail }, { id: "social", icon: Share2 },
  { id: "schedule", icon: Calendar }, { id: "downloads", icon: Download }, { id: "qr", icon: QrCode },
  { id: "affiliate", icon: Link }, { id: "analytics", icon: BarChart3 }, { id: "publish", icon: Globe },
]

const generatedAssets = [
  { nameKey: "Logo", icon: Palette }, { nameKey: "Brand Identity", icon: Palette }, { nameKey: "Product Cover", icon: Image }, { nameKey: "Product Mockups", icon: Image },
  { nameKey: "Landing Page", icon: FileText }, { nameKey: "Sales Funnel", icon: Target }, { nameKey: "Online Store", icon: ShoppingCart }, { nameKey: "Blog", icon: FileText },
  { nameKey: "FAQ", icon: FileText }, { nameKey: "Terms of Service", icon: Shield }, { nameKey: "Privacy Policy", icon: Shield }, { nameKey: "Refund Policy", icon: Shield },
  { nameKey: "Contact Page", icon: FileText }, { nameKey: "Email Templates", icon: Mail }, { nameKey: "Marketing Images", icon: Image }, { nameKey: "Promotional Videos", icon: Image },
  { nameKey: "Social Media Posts", icon: Share2 }, { nameKey: "SEO Metadata", icon: Target }, { nameKey: "Analytics Dashboard", icon: BarChart3 }, { nameKey: "Affiliate Program", icon: Link },
  { nameKey: "Coupon System", icon: CreditCard }, { nameKey: "Customer Portal", icon: Users }, { nameKey: "Vendor Portal", icon: Users },
]

const stepLabelKeys: Record<string, string> = {
  validate: "autoBusiness.validating", research: "autoBusiness.researching", product: "autoBusiness.generating",
  branding: "autoBusiness.designing", mockups: "autoBusiness.creatingMockups", sales: "autoBusiness.writingSales",
  store: "autoBusiness.creatingStore", legal: "autoBusiness.creatingLegal", payment: "autoBusiness.configuringPayments",
  marketing: "autoBusiness.preparingCampaigns", email: "autoBusiness.generatingEmails", social: "autoBusiness.creatingSocial",
  schedule: "autoBusiness.scheduling", downloads: "autoBusiness.preparingDownloads", qr: "autoBusiness.generatingQR",
  affiliate: "autoBusiness.creatingAffiliate", analytics: "autoBusiness.buildingAnalytics", publish: "autoBusiness.publishing",
}

export default function AutoBusinessPage() {
  const { t } = useI18n()
  const [idea, setIdea] = useState("")
  const [result, setResult] = useState<AutoBusinessResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [error, setError] = useState("")

  const handleGenerate = async () => {
    if (!idea.trim()) return
    setLoading(true)
    setError("")
    setCurrentStep(0)
    setResult(null)

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= workflowSteps.length - 1) { clearInterval(interval); return prev }
        return prev + 1
      })
    }, 300)

    try {
      const res = await fetch("/api/business", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea: idea.trim() }),
      })
      clearInterval(interval)
      setCurrentStep(workflowSteps.length - 1)

      if (res.ok) {
        setResult(await res.json())
      } else {
        throw new Error("API error")
      }
    } catch {
      clearInterval(interval)
      setResult(generateBusiness(idea))
    } finally {
      setTimeout(() => setLoading(false), 500)
    }
  }

  return (
    <div className="space-y-6">
      <SEO title={t("autoBusiness.title")} description={t("autoBusiness.subtitle")} />
      <div>
        <h1 className="text-2xl font-bold">{t("autoBusiness.title")}</h1>
        <p className="text-muted-foreground mt-1">{t("autoBusiness.subtitle")}</p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex gap-4">
          <input type="text" value={idea} onChange={(e) => setIdea(e.target.value)}
            placeholder={t("autoBusiness.enterIdea")}
            className="flex-1 rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" disabled={loading} />
          <button onClick={handleGenerate} disabled={!idea.trim() || loading}
            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all">
            {loading ? (<><Loader2 className="h-4 w-4 animate-spin" /> {t("common.generating")}</>) : (<><Sparkles className="h-4 w-4" /> {t("autoBusiness.generateBusiness")}</>)}
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
      </div>

      {loading && (
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("autoBusiness.aiBuilding")}</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {workflowSteps.map((step, i) => (
              <div key={step.id} className={`flex items-center gap-3 rounded-lg p-3 text-sm transition-all ${i < currentStep ? "bg-accent/10 text-accent" : i === currentStep ? "bg-primary/10 text-primary animate-pulse" : "text-muted-foreground"}`}>
                {i < currentStep ? <Check className="h-4 w-4 shrink-0" /> : i === currentStep ? <Loader2 className="h-4 w-4 animate-spin shrink-0" /> : <step.icon className="h-4 w-4 shrink-0" />}
                <span>{t(stepLabelKeys[step.id])}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 h-2 rounded-full bg-secondary overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-300" style={{ width: `${((currentStep + 1) / workflowSteps.length) * 100}%` }} />
          </div>
        </div>
      )}

      {result && (<>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6">
            <div className="flex items-start justify-between mb-4">
              <div><h3 className="font-semibold text-lg">{result.product.name}</h3><p className="text-sm text-muted-foreground mt-1">{result.product.description}</p></div>
              <div className="rounded-lg bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">{t("autoBusiness.validated")} ✓</div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 mb-4">
              <div><h4 className="text-sm font-medium mb-2">{t("autoBusiness.validationNotes")}</h4><ul className="space-y-1.5">{result.validationNotes.map((note, i) => (<li key={i} className="flex items-start gap-2 text-sm text-muted-foreground"><Check className="h-3.5 w-3.5 text-accent mt-0.5 shrink-0" /> {note}</li>))}</ul></div>
              <div><h4 className="text-sm font-medium mb-2">{t("autoBusiness.marketResearch")}</h4><ul className="space-y-1.5">{result.marketResearch.map((r, i) => (<li key={i} className="flex items-start gap-2 text-sm text-muted-foreground"><span className="text-primary shrink-0">•</span><span><strong>{r.finding}:</strong> {r.detail}</span></li>))}</ul></div>
            </div>
            <div><h4 className="text-sm font-medium mb-2">{t("autoBusiness.productFeatures")}</h4><div className="flex flex-wrap gap-2">{result.product.features.map((f, i) => (<span key={i} className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs">{f}</span>))}</div></div>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold mb-4">{t("autoBusiness.brandIdentity")}</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3"><img src={result.branding.logo} alt="Logo" className="h-16 w-16 rounded-lg" /><div><p className="text-sm font-medium">{result.product.name}</p></div></div>
              <div className="space-y-2">{result.branding.brandIdentity.map((item, i) => (<div key={i} className="flex justify-between border-b border-border pb-2 text-sm"><span className="text-muted-foreground">{item.element}</span><span className="font-medium">{item.value}</span></div>))}</div>
              <div><p className="text-xs text-muted-foreground mb-2">Color Palette</p><div className="flex gap-2">{result.branding.colorPalette.map((color, i) => (<div key={i} className="h-8 w-8 rounded-lg" style={{ backgroundColor: color }} />))}</div></div>
            </div>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6"><h3 className="font-semibold mb-4 flex items-center gap-2"><ShoppingCart className="h-4 w-4" /> {t("autoBusiness.onlineStore")}</h3><div className="space-y-3"><p className="text-sm text-muted-foreground break-all">{result.onlineStore.url}</p><div className="flex flex-wrap gap-2">{result.onlineStore.sections.map((s, i) => (<span key={i} className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs">{s}</span>))}</div><p className="text-sm"><strong>Theme:</strong> {result.onlineStore.theme}</p></div></div>
          <div className="rounded-xl border border-border bg-card p-6"><h3 className="font-semibold mb-4 flex items-center gap-2"><Megaphone className="h-4 w-4" /> {t("autoBusiness.marketingCampaigns")}</h3><div className="space-y-3">{result.marketingCampaigns.map((campaign, i) => (<div key={i} className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"><div><p className="text-sm font-medium">{campaign.channel}</p><p className="text-xs text-muted-foreground">{campaign.strategy}</p></div><span className="text-sm font-semibold text-accent">${campaign.budget}</span></div>))}</div></div>
          <div className="rounded-xl border border-border bg-card p-6"><h3 className="font-semibold mb-4 flex items-center gap-2"><Mail className="h-4 w-4" /> {t("autoBusiness.emailSequences")}</h3><div className="space-y-3">{result.emailSequences.map((seq, i) => (<div key={i}><p className="text-sm font-medium mb-1.5">{seq.name}</p><ul className="space-y-1">{seq.emails.map((email, j) => (<li key={j} className="flex items-start gap-2 text-xs text-muted-foreground"><span className="text-primary">•</span> {email}</li>))}</ul></div>))}</div></div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6"><h3 className="font-semibold mb-4">{t("autoBusiness.generatedAssets")} ({generatedAssets.length})</h3><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">{generatedAssets.map((asset, i) => { const Icon = asset.icon; return (<div key={i} className="flex flex-col items-center gap-2 rounded-lg bg-secondary/50 p-4 text-center"><Icon className="h-6 w-6 text-primary" /><span className="text-xs text-muted-foreground">{asset.nameKey}</span></div>) })}</div></div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6"><h3 className="font-semibold mb-4 flex items-center gap-2"><QrCode className="h-4 w-4" /> {t("autoBusiness.qrCodes")}</h3><div className="grid gap-3 sm:grid-cols-3">{result.qrCodes.map((qr, i) => (<div key={i} className="rounded-lg bg-secondary/50 p-4 text-center"><QrCode className="h-10 w-10 mx-auto mb-2 text-primary" /><p className="text-xs font-medium">{qr.name}</p><p className="text-[10px] text-muted-foreground truncate">{qr.url}</p></div>))}</div></div>
          <div className="rounded-xl border border-border bg-card p-6"><h3 className="font-semibold mb-4 flex items-center gap-2"><Link className="h-4 w-4" /> {t("autoBusiness.affiliateProgram")}</h3><div className="space-y-3">{result.affiliateLinks.map((link, i) => (<div key={i} className="flex items-center justify-between rounded-lg bg-secondary/50 p-3"><div><p className="text-sm font-medium">{link.name}</p><p className="text-xs text-muted-foreground truncate">{link.url}</p></div><span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">{link.commission}%</span></div>))}</div></div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6"><h3 className="font-semibold mb-4 flex items-center gap-2"><Download className="h-4 w-4" /> {t("autoBusiness.exportPackages")}</h3><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{result.exportPackages.map((pkg, i) => (<div key={i} className="flex items-center gap-3 rounded-lg bg-secondary/50 p-4"><Download className="h-5 w-5 text-primary" /><span className="text-sm">{pkg}</span></div>))}</div></div>
      </>)}
    </div>
  )
}

function Users(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
}
