import { NextResponse } from "next/server"
import { callAI, AUTO_BUSINESS_SYSTEM_PROMPT } from "@/lib/ai/openai"
import { generateBusiness } from "@/lib/auto-business"
import { prisma } from "@/lib/db/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)

  try {
    const { idea } = await req.json()
    if (!idea) {
      return NextResponse.json({ error: "idea required" }, { status: 400 })
    }

    const aiResult = await callAI(
      AUTO_BUSINESS_SYSTEM_PROMPT,
      `Transform this business idea into a complete online business: "${idea}". Generate product details, branding, sales page, online store, legal pages, payment gateways, marketing campaigns, email sequences, social media content, downloadable files, QR codes, affiliate links, analytics dashboard, and export packages. Return as JSON.`,
      "json"
    )

    let result
    if (aiResult) {
      result = JSON.parse(aiResult)
    } else {
      result = generateBusiness(idea)
    }

    if (session?.user) {
      await prisma.business.create({
        data: {
          idea,
          name: result.product?.name || idea,
          status: "generated",
          assets: JSON.stringify(result),
          userId: (session.user as any).id,
        },
      })
    }

    return NextResponse.json(result)
  } catch {
    return NextResponse.json({ error: "Business generation failed" }, { status: 500 })
  }
}
