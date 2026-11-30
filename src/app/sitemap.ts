import type { MetadataRoute } from "next"
import { createClient } from "@supabase/supabase-js"

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://quantifyrellp.space"

export const revalidate = 3600

async function slugs(table: string): Promise<string[]> {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: false } }
    )
    const { data } = await supabase.from(table).select("slug")
    return (data ?? []).map((r: { slug: string | null }) => r.slug).filter((s): s is string => !!s)
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ["", "/about", "/services", "/portfolio", "/pitch-desk", "/blog", "/contact", "/privacy", "/terms"]
  const [services, projects, posts] = await Promise.all([
    slugs("services"),
    slugs("portfolio_projects"),
    slugs("blog_posts"),
  ])

  const now = new Date()
  return [
    ...staticPaths.map((p) => ({ url: `${SITE}${p}`, lastModified: now, priority: p === "" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${SITE}/services/${s}`, lastModified: now, priority: 0.7 })),
    ...projects.map((s) => ({ url: `${SITE}/portfolio/${s}`, lastModified: now, priority: 0.6 })),
    ...posts.map((s) => ({ url: `${SITE}/blog/${s}`, lastModified: now, priority: 0.6 })),
  ]
}
