"use client"

import { useEffect } from "react"

interface SEOProps {
  title: string
  description?: string
}

export function SEO({ title, description }: SEOProps) {
  useEffect(() => {
    document.title = `${title} | AI Creator Platform`
    const meta = document.querySelector('meta[name="description"]')
    if (meta && description) meta.setAttribute("content", description)
  }, [title, description])
  return null
}
