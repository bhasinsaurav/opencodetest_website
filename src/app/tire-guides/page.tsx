import type { Metadata } from "next"
import GuideCard from "@/components/guide-card"
import { tireGuides } from "@/data/tireGuides"
import { SITE_URL } from "@/lib/constants"
import { sanitizeJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd"

const breadcrumb = breadcrumbJsonLd([
  { name: "Home", url: SITE_URL },
  { name: "Tire Guides", url: `${SITE_URL}/tire-guides` },
])

export const metadata: Metadata = {
  title: "Tire Guides & Resources | Roadwinn Tires | Brampton, ON",
  description:
    "Expert tire guides for drivers in Brampton, Mississauga, Toronto, and the GTA. Learn about winter tires, tire sizes, seasonal options, and more.",
}

export default function TireGuidesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(breadcrumb) }} />

      <section className="bg-[#1A1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold font-heading uppercase">Tire Guides</h1>
          <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">
            Expert advice on tire selection and maintenance for GTA drivers and dealers.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {tireGuides.length === 0 ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-3 font-heading uppercase">No Guides Yet</h2>
              <p className="text-gray-500">Check back soon for new tire guides.</p>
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
