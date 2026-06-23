"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useI18n } from "@/lib/i18n/I18nProvider"

export default function LoginPage() {
  const { t, locale } = useI18n()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    })

    if (result?.error) {
      setError(locale === "ar" ? "البريد الإلكتروني أو كلمة المرور غير صحيحة" : "Invalid email or password")
      setLoading(false)
    } else {
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-8">
        <div className="text-center mb-6">
          <div className="bg-gradient-primary h-12 w-12 rounded-xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">AI</div>
          <h1 className="text-xl font-bold">{locale === "ar" ? "تسجيل الدخول" : "Sign In"}</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">{locale === "ar" ? "البريد الإلكتروني" : "Email"}</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" required />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">{locale === "ar" ? "كلمة المرور" : "Password"}</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" required />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-50 transition-all">
            {loading ? (locale === "ar" ? "جارٍ..." : "Loading...") : (locale === "ar" ? "تسجيل الدخول" : "Sign In")}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-muted-foreground">
          {locale === "ar" ? "ليس لديك حساب؟" : "Don't have an account?"}{" "}
          <a href="/auth/register" className="text-primary hover:underline">
            {locale === "ar" ? "إنشاء حساب" : "Register"}
          </a>
        </div>
      </div>
    </div>
  )
}
