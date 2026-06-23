"use client"

import { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: "up" | "down" | "neutral"
  color?: "primary" | "accent" | "warning" | "danger"
}

export function StatCard({ title, value, description, icon: Icon, trend, color = "primary" }: StatCardProps) {
  const colorMap = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    warning: "bg-yellow-500/10 text-yellow-500",
    danger: "bg-red-500/10 text-red-500",
  }

  const trendIcons = {
    up: "↑",
    down: "↓",
    neutral: "→",
  }

  return (
    <div className="card-hover rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold tracking-tight">{value}</p>
          {description && (
            <p className="text-xs text-muted-foreground">
              {trend && <span className={`mr-1 ${trend === "up" ? "text-accent" : trend === "down" ? "text-red-500" : ""}`}>{trendIcons[trend]}</span>}
              {description}
            </p>
          )}
        </div>
        <div className={`rounded-lg p-2.5 ${colorMap[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}
