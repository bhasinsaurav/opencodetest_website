import type { Metadata } from "next"
import Link from "next/link"
import { tireGuides } from "@/data/tireGuides"
import GuideCard from "@/components/guide-card"
import { SITE_NAME } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Tire Guides",
  description: `Expert tire guides from ${SITE_NAME}. Learn about tire sizes, maintenance, seasonal tires, and more.`,
}

const categories = [...new Set(tireGuides.map((g) => g.category))]

export default function TireGuidesPage() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold">Tire Guides</h1>
          <p className="mt-3 text-lg text-white/80 max-w-2xl mx-auto">
            Expert advice on tire selection, maintenance, and safety to keep you informed on the road.
          </p>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            <span className="text-sm font-medium text-neutral-500 mr-2 py-2">Filter:</span>
            <Link
              href="/tire-guides"
              className="px-4 py-2 rounded-lg text-sm font-medium bg-primary text-white"
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/tire-guides?category=${cat.toLowerCase()}`}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200 transition-colors"
              >
                {cat}
              </Link>
            ))}
          </div>

          {tireGuides.length === 0 ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">No Guides Yet</h2>
              <p className="text-neutral-600">Check back soon for new tire guides.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tireGuides.map((guide) => (
                <GuideCard key={guide.slug} guide={guide} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
