import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/constants"
import { brands } from "@/data/brands"
import { tireGuides } from "@/data/tireGuides"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1.0 },
    { url: `${SITE_URL}/shop-tires`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${SITE_URL}/brands`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${SITE_URL}/rebates`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${SITE_URL}/wholesale`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${SITE_URL}/tire-guides`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
  ]

  const brandPages = brands.map((brand) => ({
    url: `${SITE_URL}/brands/${brand.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  const guidePages = tireGuides.map((guide) => ({
    url: `${SITE_URL}/tire-guides/${guide.slug}`,
    lastModified: new Date(guide.published),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...staticPages, ...brandPages, ...guidePages]
}
