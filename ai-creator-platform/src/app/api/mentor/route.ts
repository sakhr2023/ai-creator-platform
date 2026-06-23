import { NextResponse } from "next/server"
import { callAI, MENTOR_SYSTEM_PROMPT } from "@/lib/ai/openai"
import { getMentorAdvice, getBusinessGrowthRoadmap } from "@/lib/mentor"
import { prisma } from "@/lib/db/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET() {
  const session = await getServerSession(authOptions)

  try {
    const aiResult = await callAI(
      MENTOR_SYSTEM_PROMPT,
      "Generate 6 high-quality business advice items for a digital product creator. Cover pricing, marketing, SEO, retention, upselling, and market expansion. Return as JSON array with category, title, description, priority (High/Medium/Low), impact, and actionItems.",
      "json"
    )

    if (aiResult) {
      const advice = JSON.parse(aiResult)
      if (session?.user && Array.isArray(advice)) {
        for (const item of advice.slice(0, 3)) {
          await prisma.mentorLog.create({
            data: {
              advice: item.title,
              category: item.category,
              impact: item.impact,
              userId: (session.user as any).id,
            },
          })
        }
      }
      return NextResponse.json({ advice, roadmap: getBusinessGrowthRoadmap() })
    }

    return NextResponse.json({
      advice: getMentorAdvice(6),
      roadmap: getBusinessGrowthRoadmap(),
    })
  } catch {
    return NextResponse.json({
      advice: getMentorAdvice(6),
      roadmap: getBusinessGrowthRoadmap(),
    })
  }
}
