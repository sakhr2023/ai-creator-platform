"use client"

import { useState, useEffect } from "react"
import { useI18n } from "@/lib/i18n/I18nProvider"
import { useSession } from "next-auth/react"
import { Package, Plus, ExternalLink, DollarSign, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function MyProductsPage() {
  const { t, locale } = useI18n()
  const { data: session } = useSession()
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In production, fetch from API. For now, show demo data.
    const timer = setTimeout(() => {
      setProducts([
        { id: "1", name: "AI Art Prompt Bundle", category: "Digital Art", price: 29, status: "published", sales: 47, revenue: 1363, createdAt: "2026-06-01" },
        { id: "2", name: "Notion Template Pack", category: "Templates", price: 19, status: "draft", sales: 12, revenue: 228, createdAt: "2026-06-10" },
        { id: "3", name: "Social Media Kit Pro", category: "Templates", price: 39, status: "published", sales: 89, revenue: 3471, createdAt: "2026-05-15" },
      ])
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t("common.myProducts")}</h1>
          <p className="text-muted-foreground mt-1">{products.length} {locale === "ar" ? "منتج" : "products"}</p>
        </div>
        <Link
          href="/auto-business"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-all"
        >
          <Plus className="h-4 w-4" />
          {t("common.createProduct")}
        </Link>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 rounded-xl border border-border bg-card">
          <Package className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground">{t("common.noProducts")}</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div key={product.id} className="rounded-xl border border-border bg-card p-5 card-hover">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{product.category}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                  product.status === "published" ? "bg-accent/10 text-accent" : "bg-yellow-500/10 text-yellow-500"
                }`}>
                  {product.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground text-xs">{locale === "ar" ? "السعر" : "Price"}</p>
                  <p className="font-medium">${product.price}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">{locale === "ar" ? "المبيعات" : "Sales"}</p>
                  <p className="font-medium">{product.sales}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">{locale === "ar" ? "الإيرادات" : "Revenue"}</p>
                  <p className="font-medium text-accent">${product.revenue}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">{locale === "ar" ? "التاريخ" : "Date"}</p>
                  <p className="font-medium text-xs">{product.createdAt}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-lg bg-secondary py-1.5 text-xs hover:bg-secondary/80 transition-all">
                  {locale === "ar" ? "تعديل" : "Edit"}
                </button>
                <button className="flex-1 rounded-lg bg-primary/10 py-1.5 text-xs text-primary hover:bg-primary/20 transition-all">
                  {locale === "ar" ? "عرض" : "View"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
