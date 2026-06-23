"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, TrendingUp, DollarSign, Sparkles,
  GraduationCap, LineChart, ChevronLeft, ChevronRight,
  Package, Briefcase, LogOut, X,
} from "lucide-react"
import { useState } from "react"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { signOut, useSession } from "next-auth/react"

const navItems = [
  { href: "/", labelKey: "common.dashboard", icon: LayoutDashboard },
  { href: "/trent-hunter", labelKey: "common.trendHunter", icon: TrendingUp },
  { href: "/revenue-predictor", labelKey: "common.revenuePredictor", icon: DollarSign },
  { href: "/auto-business", labelKey: "common.autoBusiness", icon: Sparkles },
  { href: "/mentor", labelKey: "common.businessMentor", icon: GraduationCap },
  { href: "/improvements", labelKey: "common.improvementEngine", icon: LineChart },
]

const userNavItems = [
  { href: "/my-products", labelKey: "myProducts", icon: Package },
  { href: "/my-businesses", labelKey: "myBusinesses", icon: Briefcase },
]

export function Sidebar() {
  const pathname = usePathname()
  const { t, locale } = useI18n()
  const { data: session } = useSession()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const sidebarContent = (
    <>
      <div className="flex items-center gap-3 border-b border-border p-4">
        <div className="bg-gradient-primary h-8 w-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shrink-0">
          AI
        </div>
        {!collapsed && (
          <>
            <span className="font-semibold text-sm truncate">{t("common.appName")}</span>
            <button onClick={() => setMobileOpen(false)} className="md:hidden ml-auto p-1 hover:bg-secondary rounded">
              <X className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{t(item.labelKey)}</span>}
            </Link>
          )
        })}

        {session && !collapsed && (
          <>
            <div className="my-3 border-t border-border pt-3">
              <p className="px-3 text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                {locale === "ar" ? "مشاريعي" : "My Items"}
              </p>
              {userNavItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
                      isActive
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    <span>{item.labelKey}</span>
                  </Link>
                )
              })}
            </div>
          </>
        )}
      </nav>

      <div className="border-t border-border p-3 space-y-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex w-full items-center justify-center rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
        {session && (
          <button
            onClick={() => signOut({ callbackUrl: "/auth/login" })}
            className="flex w-full items-center justify-center gap-2 rounded-lg p-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && <span>{locale === "ar" ? "تسجيل خروج" : "Sign Out"}</span>}
          </button>
        )}
      </div>
    </>
  )

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-3 left-3 z-50 rounded-lg bg-card border border-border p-2 text-muted-foreground"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>

      {/* Desktop sidebar */}
      <aside className={`hidden md:flex ${collapsed ? "w-16" : "w-64"} border-l border-border bg-card transition-all duration-300 flex-col`}>
        {sidebarContent}
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-64 bg-card border-l border-border flex flex-col z-50">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}
