import { NextResponse } from "next/server"
import { callAI, REVENUE_PREDICTOR_SYSTEM_PROMPT } from "@/lib/ai/openai"
import { predictRevenue } from "@/lib/revenue-predictor"
import { prisma } from "@/lib/db/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)

  try {
    const { productIdea, category, price } = await req.json()
    if (!productIdea || !category || !price) {
      return NextResponse.json({ error: "productIdea, category, and price required" }, { status: 400 })
    }

    const aiResult = await callAI(
      REVENUE_PREDICTOR_SYSTEM_PROMPT,
      `Predict revenue for "${productIdea}" in category "${category}" at $${price}. Return monthly revenue, annual projections, conversion rates, optimal price, CAC, target audience, risk analysis, and pricing strategies as JSON.`,
      "json"
    )

    if (aiResult) {
      const data = JSON.parse(aiResult)
      if (session?.user) {
        await prisma.revenuePrediction.create({
          data: {
            productIdea,
            category,
            price,
            results: aiResult,
            userId: (session.user as any).id,
          },
        })
      }
      return NextResponse.json(data)
    }

    const mockData = predictRevenue(productIdea, category, price)
    return NextResponse.json(mockData)
  } catch {
    return NextResponse.json({ error: "Prediction failed" }, { status: 500 })
  }
}
