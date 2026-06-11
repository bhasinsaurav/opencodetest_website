import type { Metadata } from "next"
import { getPremiumBrands, getValueBrands, type Brand } from "@/data/brands"
import BrandCard from "@/components/brand-card"
import { SITE_URL } from "@/lib/constants"
import { sanitizeJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd"

const breadcrumb = breadcrumbJsonLd([
  { name: "Home", url: SITE_URL },
  { name: "Brands", url: `${SITE_URL}/brands` },
])

export const metadata: Metadata = {
  title: "Tire Brands | Brampton, ON | Roadwinn Tires",
  description:
    "Browse premium tire brands Michelin, Goodyear, Hankook, Kumho and value brands Centara, Haida, Tourador at Roadwinn Tires in Brampton, ON.",
}

function BrandListSection({ title, brands, tier }: { title: string; brands: Brand[]; tier: string }) {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2 font-heading uppercase">{title}</h2>
        <p className="text-gray-500 mb-8">
          {tier === "premium"
            ? "World-class tire manufacturers known for quality, performance, and innovation."
            : "Affordable tire options that deliver reliable performance and solid value."}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {brands.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function BrandsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(breadcrumb) }} />

      <section className="bg-[#1A1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold font-heading uppercase">Tire Brands</h1>
          <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">
            From premium to value, we carry the brands that drivers and dealers trust across the GTA.
          </p>
        </div>
      </section>

      <div className="bg-white">
        <BrandListSection title="Premium Brands" brands={getPremiumBrands()} tier="premium" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <hr className="border-gray-200" />
        </div>
        <BrandListSection title="Value Brands" brands={getValueBrands()} tier="value" />
      </div>
    </>
  )
}
