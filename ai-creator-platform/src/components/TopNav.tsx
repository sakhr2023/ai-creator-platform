"use client"

import { Bell, Search, LogOut, Sun, Moon } from "lucide-react"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { LanguageSwitcher } from "./LanguageSwitcher"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState, useEffect, useCallback } from "react"

export function TopNav() {
  const { t, locale } = useI18n()
  const { data: session } = useSession()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [mounted, setMounted] = useState(false)
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => { setMounted(true) }, [])

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    const q = encodeURIComponent(searchQuery.trim())
    router.push(`/trent-hunter?search=${q}`)
  }, [searchQuery, router])

  const toggleDark = () => {
    const html = document.documentElement
    const isDark = html.classList.toggle("dark")
    setDarkMode(isDark)
    localStorage.setItem("darkMode", String(isDark))
  }

  useEffect(() => {
    const saved = localStorage.getItem("darkMode")
    if (saved === "false") {
      document.documentElement.classList.remove("dark")
      setDarkMode(false)
    }
  }, [])

  if (!mounted) return null

  return (
    <header className="border-b border-border bg-card">
      <div className="flex h-14 items-center justify-between px-6">
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("common.search")}
            className="w-80 rounded-lg border border-border bg-background py-2 pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </form>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />

          <button onClick={toggleDark} className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-all">
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button className="relative rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-all">
            <Bell className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-white">
              3
            </span>
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-primary text-[10px] font-bold text-white">
              {session?.user?.name?.[0]?.toUpperCase() || session?.user?.email?.[0]?.toUpperCase() || "U"}
            </div>
            {session?.user && (
              <span className="text-sm text-muted-foreground hidden md:block max-w-[120px] truncate">
                {session.user.name || session.user.email}
              </span>
            )}
          </div>

          {session && (
            <button
              onClick={() => signOut({ callbackUrl: "/auth/login" })}
              className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
              title={locale === "ar" ? "تسجيل خروج" : "Sign out"}
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
