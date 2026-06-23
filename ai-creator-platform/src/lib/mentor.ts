import { MentorAdvice } from "@/types"

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

const adviceCategories = [
  "Product Strategy", "Pricing", "Marketing", "Sales",
  "SEO", "Customer Retention", "Upselling", "Cross-selling",
  "Subscriptions", "Market Expansion", "Localization", "Growth"
]

const highPriorityAdvice: Omit<MentorAdvice, "id">[] = [
  {
    category: "Product Strategy",
    title: "Expand your product line with AI Prompt Packs",
    description: "AI prompt engineering is growing 280% YoY. Creating specialized prompt packs for your niche could open a new revenue stream with minimal production cost.",
    priority: "High",
    impact: "+$2,500-5,000/month",
    actionItems: [
      "Research top 20 AI tools in your niche",
      "Create 50 specialized prompts",
      "Bundle with video tutorials",
      "Price at $19-29",
    ],
  },
  {
    category: "Pricing",
    title: "Implement tiered pricing strategy",
    description: "Products with 3 pricing tiers convert 40% better. Consider adding a premium tier with additional features, commercial rights, or 1-on-1 support.",
    priority: "High",
    impact: "+35% revenue increase expected",
    actionItems: [
      "Create Basic ($19), Pro ($49), Enterprise ($99) tiers",
      "Add exclusive content to each tier",
      "Highlight value progression",
    ],
  },
  {
    category: "Marketing",
    title: "Launch a content marketing machine",
    description: "Businesses that blog generate 67% more leads. Creating valuable content around your digital products builds authority and organic traffic.",
    priority: "High",
    impact: "+200% organic traffic in 6 months",
    actionItems: [
      "Publish 2 blog posts per week",
      "Create YouTube tutorials",
      "Guest post on 5 industry blogs",
      "Repurpose content for LinkedIn",
    ],
  },
]

const mediumPriorityAdvice: Omit<MentorAdvice, "id">[] = [
  {
    category: "SEO",
    title: "Optimize product pages for long-tail keywords",
    description: "Long-tail keywords have 3-5x higher conversion rates. Targeting specific problem-based queries can dramatically improve your organic rankings.",
    priority: "Medium",
    impact: "+150% organic conversions",
    actionItems: [
      "Research 20 long-tail keywords",
      "Update product titles and descriptions",
      "Add FAQ schema markup",
      "Create dedicated landing pages",
    ],
  },
  {
    category: "Customer Retention",
    title: "Build a customer loyalty program",
    description: "Returning customers spend 67% more than new ones. A simple points system or exclusive member benefits can significantly boost CLV.",
    priority: "Medium",
    impact: "+40% customer lifetime value",
    actionItems: [
      "Design a 3-tier loyalty program",
      "Offer early access to new products",
      "Create a referral bonus system",
      "Send monthly exclusive content",
    ],
  },
  {
    category: "Market Expansion",
    title: "Expand to the European market",
    description: "Your product category shows 45% higher demand in Europe. Localizing for German, French, and Spanish markets could double your revenue.",
    priority: "Medium",
    impact: "+$8,000-12,000/month",
    actionItems: [
      "Translate product pages to 3 languages",
      "Add EUR currency pricing",
      "Research local competitors",
      "Adapt marketing for local platforms",
    ],
  },
]

const lowPriorityAdvice: Omit<MentorAdvice, "id">[] = [
  {
    category: "Subscriptions",
    title: "Introduce a monthly subscription box",
    description: "Subscription models generate 2-5x higher customer lifetime value. Curated monthly digital asset packs can create predictable recurring revenue.",
    priority: "Low",
    impact: "+$3,000/month recurring",
    actionItems: [
      "Design monthly content calendar",
      "Set up subscription billing",
      "Create exclusive subscriber content",
      "Build community features",
    ],
  },
  {
    category: "Cross-selling",
    title: "Create strategic product bundles",
    description: "Complementary product bundles increase average order value by 30%. Analyze purchase patterns to create irresistible bundle offers.",
    priority: "Low",
    impact: "+$15 average order value",
    actionItems: [
      "Analyze product affinity data",
      "Create 3 strategic bundles",
      "Price bundles at 20% discount",
      "Feature bundles on checkout page",
    ],
  },
  {
    category: "Localization",
    title: "Localize for Middle Eastern market",
    description: "The digital products market in MENA is growing 52% annually. Arabic localization with regional pricing represents a significant untapped opportunity.",
    priority: "Low",
    impact: "+$5,000/month new revenue",
    actionItems: [
      "Full Arabic translation",
      "Adapt visuals for regional preferences",
      "Enable regional payment methods",
      "Create Arabic marketing content",
    ],
  },
]

let adviceIdCounter = 0

export function getMentorAdvice(count: number = 5): MentorAdvice[] {
  const allAdvice = [
    ...highPriorityAdvice.map(a => ({ ...a, id: `advice-${++adviceIdCounter}` })),
    ...mediumPriorityAdvice.map(a => ({ ...a, id: `advice-${++adviceIdCounter}` })),
    ...lowPriorityAdvice.map(a => ({ ...a, id: `advice-${++adviceIdCounter}` })),
  ]

  return allAdvice
    .sort(() => Math.random() - 0.5)
    .slice(0, count)
    .sort((a, b) => {
      const priorityOrder = { High: 0, Medium: 1, Low: 2 }
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    })
}

export function getBusinessGrowthRoadmap() {
  return {
    phases: [
      {
        name: "Foundation (Month 1-3)",
        focus: "Product launch and initial validation",
        goals: [
          "Launch minimum viable product",
          "Get first 100 customers",
          "Collect 20+ reviews",
          "Establish social media presence",
        ],
        keyMetrics: { revenue: "$2,000-5,000", customers: 100, reviews: 20 },
      },
      {
        name: "Growth (Month 4-6)",
        focus: "Scale marketing and expand product line",
        goals: [
          "Scale ads to $50/day",
          "Launch 2 complementary products",
          "Build email list of 1,000+",
          "Secure 5 affiliate partners",
        ],
        keyMetrics: { revenue: "$8,000-15,000", customers: 500, affiliates: 5 },
      },
      {
        name: "Expansion (Month 7-12)",
        focus: "Market expansion and automation",
        goals: [
          "Enter 2 new markets",
          "Launch subscription offering",
          "Automate 80% of operations",
          "Build team of 3-5 contractors",
        ],
        keyMetrics: { revenue: "$20,000-50,000", markets: 3, teamSize: 5 },
      },
    ],
    totalProjectedRevenue: "$30,000-70,000 (Year 1)",
    recommendedHires: [
      "Virtual assistant (part-time)",
      "Content creator/video editor",
      "Customer support specialist",
    ],
  }
}
