import { AutoBusinessResult } from "@/types"

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function generateBusiness(idea: string): AutoBusinessResult {
  const name = `${idea.split(" ").slice(0, 2).join(" ")} Pro`
  const id = `biz-${Date.now()}`

  return {
    id,
    idea,
    validated: true,
    validationNotes: [
      "Strong market demand detected in your niche",
      "Low competition in premium segment",
      "Growing search trends (+34% YoY)",
      "Clear monetization path identified",
    ],
    marketResearch: [
      { finding: "Target audience size", detail: "Estimated 2.5M potential customers" },
      { finding: "Market growth rate", detail: "24% annual growth in this category" },
      { finding: "Top competitors", detail: "3 major competitors, 12 emerging" },
      { finding: "Price range", detail: "$15 - $97 (avg. $34)" },
      { finding: "Seasonal demand", detail: "Peak months: Sep - Dec" },
    ],
    product: {
      name,
      description: `A comprehensive ${idea.toLowerCase()} solution designed for modern creators and entrepreneurs.`,
      category: "Digital Products",
      features: [
        "Instant digital delivery",
        "Commercial use license included",
        "Regular updates and new content",
        "Multi-format compatibility",
        "Lifetime access with purchase",
      ],
    },
    branding: {
      logo: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff&size=256`,
      brandIdentity: [
        { element: "Brand Voice", value: "Professional, Approachable, Innovative" },
        { element: "Target Emotion", value: "Confidence, Excitement, Trust" },
        { element: "Unique Value", value: "AI-powered insights + handcrafted quality" },
        { element: "Brand Promise", value: "Launch smarter, not harder" },
      ],
      colorPalette: ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#0f172a"],
      fonts: ["Inter", "Playfair Display", "JetBrains Mono"],
    },
    salesPage: `# ${name}\n\nTransform your creative workflow with the power of AI.\n\n## What's Inside\n- ${rand(10, 25)} premium templates\n- ${rand(5, 15)} video tutorials\n- Commercial license\n- Lifetime updates\n\n## Perfect For\n- Digital creators\n- Freelancers\n- Small business owners\n- Entrepreneurs\n\n## Get Started Today\nLimited-time launch pricing available.`,
    onlineStore: {
      url: `${name.toLowerCase().replace(/\s+/g, "-")}.store.creatorplatform.com`,
      sections: ["Hero", "Features", "Preview", "Testimonials", "Pricing", "FAQ", "CTA"],
      theme: "Modern Dark with Accent Gradient",
    },
    legalPages: [
      "Terms of Service - Standard digital products terms",
      "Privacy Policy - GDPR and CCPA compliant",
      "Refund Policy - 30-day money-back guarantee",
      "License Agreement - Commercial use license",
    ],
    paymentGateways: [
      "Stripe - Credit/Debit cards",
      "PayPal - Global payments",
      "LemonSqueezy - Digital products optimized",
    ],
    marketingCampaigns: [
      { channel: "Instagram", strategy: "Visual showcases + Reels", budget: rand(200, 1000) },
      { channel: "Twitter/X", strategy: "Threads + Community engagement", budget: rand(100, 500) },
      { channel: "YouTube", strategy: "Tutorial content + Reviews", budget: rand(300, 1500) },
      { channel: "TikTok", strategy: "Short demos + Behind scenes", budget: rand(150, 700) },
      { channel: "Email", strategy: "Launch sequence + Newsletter", budget: rand(50, 300) },
    ],
    emailSequences: [
      {
        name: "Launch Sequence",
        emails: [
          "Day 0 - Welcome & What to Expect",
          "Day 1 - Your Product Overview",
          "Day 3 - Getting Started Guide",
          "Day 7 - Tips & Tricks",
          "Day 14 - Advanced Features",
        ],
      },
      {
        name: "Nurture Campaign",
        emails: [
          "Week 1 - Value bomb: Industry insights",
          "Week 2 - Case study: Success story",
          "Week 3 - Exclusive offer",
          "Week 4 - Community invitation",
        ],
      },
    ],
    socialMediaContent: [
      {
        platform: "Instagram",
        posts: [
          "Product reveal carousel post",
          "Behind-the-scenes creation process",
          "Customer testimonial graphic",
          "Feature spotlight video",
          "Limited-time offer story",
        ],
      },
      {
        platform: "Twitter/X",
        posts: [
          "Launch announcement thread",
          "Feature breakdown (5 tweets)",
          "Early adopter testimonial",
          "FAQ thread",
          "Community milestone celebration",
        ],
      },
      {
        platform: "LinkedIn",
        posts: [
          "Industry insight article",
          "Product launch announcement",
          "Creator success story",
          "Market trend analysis",
        ],
      },
    ],
    downloadableFiles: [
      { name: "Product Package (ZIP)", type: "application/zip" },
      { name: "Quick Start Guide (PDF)", type: "application/pdf" },
      { name: "User Manual (PDF)", type: "application/pdf" },
      { name: "Bonus Content Pack", type: "application/zip" },
    ],
    qrCodes: [
      { name: "Product Page", url: `https://${name.toLowerCase().replace(/\s+/g, "-")}.creatorplatform.com` },
      { name: "Direct Purchase", url: `https://buy.creatorplatform.com/${id}` },
      { name: "Affiliate Signup", url: `https://affiliates.creatorplatform.com/${id}` },
    ],
    affiliateLinks: [
      { name: "Standard Affiliate", url: `https://affiliates.creatorplatform.com/${id}/standard`, commission: 25 },
      { name: "Premium Affiliate", url: `https://affiliates.creatorplatform.com/${id}/premium`, commission: 35 },
      { name: "Influencer Program", url: `https://affiliates.creatorplatform.com/${id}/influencer`, commission: 50 },
    ],
    analyticsDashboard: {
      metrics: [
        "Unique visitors", "Page views", "Conversion rate",
        "Average order value", "Customer lifetime value",
        "Refund rate", "Email opt-in rate",
      ],
      tools: ["Google Analytics 4", "Hotjar heatmaps", "Prerender for SEO"],
    },
    exportPackages: [
      "Shopify theme package (ZIP)",
      "WordPress plugin package (ZIP)",
      "Gumroad product package",
      "Payhip store package",
    ],
  }
}
