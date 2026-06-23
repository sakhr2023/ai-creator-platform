import { NextResponse } from "next/server"
import { callAI, TREND_HUNTER_SYSTEM_PROMPT } from "@/lib/ai/openai"
import { getTrendingProducts, getTrendingNiches, getMarketInsights } from "@/lib/trend-hunter"
import { prisma } from "@/lib/db/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET() {
  const session = await getServerSession(authOptions)

  try {
    const aiResult = await callAI(
      TREND_HUNTER_SYSTEM_PROMPT,
      "Scan current digital product market trends. Return trending products, niches, demand scores, competition analysis, and opportunity gaps as JSON.",
      "json"
    )

    if (aiResult) {
      const data = JSON.parse(aiResult)
      if (session?.user) {
        await prisma.trendAnalysis.create({
          data: {
            category: "market-scan",
            demandScore: data.products?.[0]?.demandScore || 0,
            competitionScore: data.products?.[0]?.competitionScore || 0,
            opportunityScore: data.products?.[0]?.opportunityScore || 0,
            results: aiResult,
            userId: (session.user as any).id,
          },
        })
      }
      return NextResponse.json(data)
    }

    const mockData = {
      products: getTrendingProducts(),
      niches: getTrendingNiches(),
      insights: getMarketInsights(),
    }
    return NextResponse.json(mockData)
  } catch {
    const mockData = {
      products: getTrendingProducts(),
      niches: getTrendingNiches(),
      insights: getMarketInsights(),
    }
    return NextResponse.json(mockData)
  }
}

export async function POST(req: Request) {
  try {
    const { productName, category } = await req.json()
    if (!productName) {
      return NextResponse.json({ error: "productName required" }, { status: 400 })
    }

    const aiResult = await callAI(
      TREND_HUNTER_SYSTEM_PROMPT,
      `Analyze the market opportunity for "${productName}" in category "${category}". Return demand score, competition level, pricing insights, market gaps, and recommendations as JSON.`,
      "json"
    )

    if (aiResult) {
      return NextResponse.json(JSON.parse(aiResult))
    }

    const { analyzeCustomerReviews } = await import("@/lib/trend-hunter")
    return NextResponse.json(analyzeCustomerReviews(productName))
  } catch {
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 })
  }
}
