"use client"

import { useI18n } from "@/lib/i18n/I18nProvider"
import { SEO } from "@/components/SEO"
import { StatCard } from "@/components/StatCard"
import { TrendingUp, DollarSign, Sparkles, GraduationCap, Target } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, BarChart, Bar } from "recharts"

const revenueData = [
  { month: "Jan", revenue: 4200, predicted: 3800 },
  { month: "Feb", revenue: 5100, predicted: 4600 },
  { month: "Mar", revenue: 5800, predicted: 5400 },
  { month: "Apr", revenue: 6300, predicted: 6000 },
  { month: "May", revenue: 7200, predicted: 6800 },
  { month: "Jun", revenue: 8100, predicted: 7500 },
]

const trendData = [
  { category: "AI Prompts", demand: 95, competition: 35 },
  { category: "Notion Templates", demand: 88, competition: 55 },
  { category: "Canva Templates", demand: 82, competition: 62 },
  { category: "Digital Planners", demand: 76, competition: 48 },
  { category: "Social Kits", demand: 71, competition: 58 },
]

export default function Dashboard() {
  const { t } = useI18n()

  return (
    <div className="space-y-6">
      <SEO title={t("dashboard.title")} description={t("dashboard.subtitle")} />
      <div>
        <h1 className="text-2xl font-bold">{t("dashboard.title")}</h1>
        <p className="text-muted-foreground mt-1">{t("dashboard.subtitle")}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title={t("dashboard.opportunitiesFound")}
          value="24"
          description={`↑ 12% ${t("common.fromLastWeek")}`}
          icon={TrendingUp}
          trend="up"
          color="primary"
        />
        <StatCard
          title={t("dashboard.projectedRevenue")}
          value="$48,200"
          description={`↑ 18% ${t("common.growth")}`}
          icon={DollarSign}
          trend="up"
          color="accent"
        />
        <StatCard
          title={t("dashboard.activeBusinesses")}
          value="8"
          description={`3 ${t("common.inDevelopment")}`}
          icon={Sparkles}
          color="warning"
        />
        <StatCard
          title={t("dashboard.optimizationScore")}
          value="76%"
          description={`↑ 5 ${t("common.pointsThisMonth")}`}
          icon={Target}
          trend="up"
          color="primary"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("dashboard.revenueForecast")}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 14.9%)" />
                <XAxis dataKey="month" stroke="hsl(0, 0%, 63.9%)" fontSize={12} />
                <YAxis stroke="hsl(0, 0%, 63.9%)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 7%)",
                    border: "1px solid hsl(0, 0%, 14.9%)",
                    borderRadius: "8px",
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#colorRevenue)" strokeWidth={2} />
                <Line type="monotone" dataKey="predicted" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-4">{t("dashboard.trendingOpportunities")}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 14.9%)" />
                <XAxis type="number" stroke="hsl(0, 0%, 63.9%)" fontSize={12} domain={[0, 100]} />
                <YAxis type="category" dataKey="category" stroke="hsl(0, 0%, 63.9%)" fontSize={12} width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 7%)",
                    border: "1px solid hsl(0, 0%, 14.9%)",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="demand" fill="#6366f1" radius={[0, 4, 4, 0]} name={t("dashboard.demand")} />
                <Bar dataKey="competition" fill="#ef4444" radius={[0, 4, 4, 0]} name={t("dashboard.competition")} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-3">{t("dashboard.quickActions")}</h3>
          <div className="space-y-3">
            {[
              { icon: TrendingUp, labelKey: "dashboard.analyzeTrends", color: "text-primary", href: "/trent-hunter" },
              { icon: DollarSign, labelKey: "dashboard.predictRevenue", color: "text-accent", href: "/revenue-predictor" },
              { icon: Sparkles, labelKey: "dashboard.generateBusiness", color: "text-yellow-500", href: "/auto-business" },
              { icon: GraduationCap, labelKey: "dashboard.getMentorAdvice", color: "text-blue-500", href: "/mentor" },
            ].map((action) => (
              <a
                key={action.labelKey}
                href={action.href}
                className="flex items-center gap-3 rounded-lg p-3 text-sm hover:bg-secondary transition-all"
              >
                <action.icon className={`h-5 w-5 ${action.color}`} />
                <span>{t(action.labelKey)}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-3">{t("dashboard.mentorTip")}</h3>
          <div className="space-y-3">
            <div className="rounded-lg bg-primary/10 p-4">
              <p className="text-sm font-medium text-primary">{t("dashboard.highImpact")}</p>
              <p className="text-sm text-muted-foreground mt-2">
                {t("dashboard.mentorTipText")}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {t("dashboard.mentorTipImpact")}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold mb-3">{t("dashboard.recentActivity")}</h3>
          <div className="space-y-3">
            {[
              { textKey: "dashboard.activity1", timeKey: "2 min" },
              { textKey: "dashboard.activity2", timeKey: "15 min" },
              { textKey: "dashboard.activity3", timeKey: "1 hour" },
              { textKey: "dashboard.activity4", timeKey: "3 hours" },
            ].map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                <div>
                  <p className="text-sm">{t(activity.textKey)}</p>
                  <p className="text-xs text-muted-foreground">{activity.timeKey}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
