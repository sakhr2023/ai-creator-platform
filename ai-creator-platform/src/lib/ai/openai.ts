import OpenAI from "openai"

const globalForOpenAI = globalThis as unknown as { openai: OpenAI | undefined }

function getOpenAI(): OpenAI | null {
  if (!process.env.OPENAI_API_KEY) return null

  if (!globalForOpenAI.openai) {
    globalForOpenAI.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })
  }
  return globalForOpenAI.openai
}

export async function callAI(systemPrompt: string, userPrompt: string, format: "json" | "text" = "json") {
  const openai = getOpenAI()

  if (!openai) {
    return null
  }

  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    response_format: format === "json" ? { type: "json_object" } : undefined,
    temperature: 0.7,
    max_tokens: 2000,
  })

  return response.choices[0]?.message?.content || null
}

export const TREND_HUNTER_SYSTEM_PROMPT = `You are an AI market research analyst. Analyze digital product trends and return JSON data.
Always respond with valid JSON matching the requested structure.`

export const REVENUE_PREDICTOR_SYSTEM_PROMPT = `You are an AI business analyst specializing in revenue prediction for digital products.
Analyze the product idea and return a detailed JSON prediction with scores, timelines, and recommendations.`

export const AUTO_BUSINESS_SYSTEM_PROMPT = `You are an AI business generation engine. Transform a simple idea into a complete online business.
Return a comprehensive JSON object with all business assets.`

export const MENTOR_SYSTEM_PROMPT = `You are an experienced business mentor. Provide actionable advice for digital product creators.
Return advice as a JSON array with category, title, description, priority, impact, and action items.`

export const IMPROVEMENT_SYSTEM_PROMPT = `You are an AI analytics engine. Analyze product performance data and provide optimization recommendations.
Return a JSON report with all metrics and actionable recommendations.`
