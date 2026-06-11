import type { Metadata } from "next"
import RebateCard from "@/components/rebate-card"
import { rebates } from "@/data/rebates"
import { SITE_URL } from "@/lib/constants"
import { sanitizeJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd"

const breadcrumb = breadcrumbJsonLd([
  { name: "Home", url: SITE_URL },
  { name: "Rebates & Deals", url: `${SITE_URL}/rebates` },
])

export const metadata: Metadata = {
  title: "Rebates & Deals | Brampton, ON | Roadwinn Tires",
  description:
    "Current tire rebates: Goodyear $80, Hankook $100, Kumho $60, Michelin $100. Save on premium tires at Roadwinn Tires in Brampton.",
}

export default function RebatesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(breadcrumb) }} />

      <section className="bg-[#D32F2F] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold font-heading uppercase">Rebates &amp; Deals</h1>
          <p className="mt-3 text-lg text-white/80 max-w-2xl mx-auto">
            Save on top-quality tires with current manufacturer rebates available at Roadwinn Tires.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {rebates.length === 0 ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-3 font-heading uppercase">No Current Rebates</h2>
              <p className="text-gray-500">Check back soon for new rebates and special offers.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {rebates.map((rebate) => (
                <RebateCard key={rebate.id} rebate={rebate} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
