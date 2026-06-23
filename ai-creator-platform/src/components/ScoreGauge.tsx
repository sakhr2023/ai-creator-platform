"use client"

interface ScoreGaugeProps {
  label: string
  score: number
  size?: "sm" | "md" | "lg"
}

export function ScoreGauge({ label, score, size = "md" }: ScoreGaugeProps) {
  const getColor = (s: number) => {
    if (s >= 80) return "text-accent"
    if (s >= 60) return "text-yellow-500"
    return "text-red-500"
  }

  const getStrokeColor = (s: number) => {
    if (s >= 80) return "#22c55e"
    if (s >= 60) return "#eab308"
    return "#ef4444"
  }

  const dimensions = { sm: 60, md: 80, lg: 100 }
  const strokeWidth = { sm: 4, md: 5, lg: 6 }
  const fontSize = { sm: "text-sm", md: "text-base", lg: "text-xl" }

  const d = dimensions[size]
  const sw = strokeWidth[size]
  const radius = (d - sw) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg width={d} height={d} className="transform -rotate-90">
        <circle
          cx={d / 2}
          cy={d / 2}
          r={radius}
          fill="none"
          stroke="hsl(0, 0%, 14.9%)"
          strokeWidth={sw}
        />
        <circle
          cx={d / 2}
          cy={d / 2}
          r={radius}
          fill="none"
          stroke={getStrokeColor(score)}
          strokeWidth={sw}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <span className={`${fontSize[size]} font-bold ${getColor(score)}`}>{score}%</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}
