import { NextResponse } from "next/server"
import { callAI, IMPROVEMENT_SYSTEM_PROMPT } from "@/lib/ai/openai"
import { generateWeeklyReport, generateMonthlyReport } from "@/lib/improvements"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const week = parseInt(searchParams.get("week") || "1")
  const month = parseInt(searchParams.get("month") || "0")

  try {
    if (month > 0) {
      const aiResult = await callAI(
        IMPROVEMENT_SYSTEM_PROMPT,
        `Generate a monthly optimization report for month ${month} of a digital product business. Include visitor behavior, conversion rates, customer reviews analysis, refund rate, sales trends, competitor changes, SEO performance, advertising performance, and revenue growth. Return as JSON.`,
        "json"
      )

      if (aiResult) {
        return NextResponse.json(JSON.parse(aiResult))
      }
      return NextResponse.json(generateMonthlyReport(month))
    }

    const aiResult = await callAI(
      IMPROVEMENT_SYSTEM_PROMPT,
      `Generate a weekly optimization report for week ${week}. Include visitor behavior, conversion rates vs benchmarks, customer reviews, refund rate, sales trends, competitor changes, SEO performance, advertising ROAS, and recommendations. Return as JSON.`,
      "json"
    )

    if (aiResult) {
      return NextResponse.json(JSON.parse(aiResult))
    }
    return NextResponse.json(generateWeeklyReport(week))
  } catch {
    if (month > 0) return NextResponse.json(generateMonthlyReport(month))
    return NextResponse.json(generateWeeklyReport(week))
  }
}
