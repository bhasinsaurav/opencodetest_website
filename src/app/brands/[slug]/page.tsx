import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { brands, getBrandBySlug, categoryLabels } from "@/data/brands"
import CTAButton from "@/components/cta-button"
import { SITE_URL } from "@/lib/constants"
import { sanitizeJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const brand = getBrandBySlug(slug)
  if (!brand) return {}
  return {
    title: `${brand.name} Tires Wholesale & Retail | Brampton, ON | Roadwinn Tires`,
    description: `${brand.name} tires available wholesale and retail in Brampton, ON. ${brand.tagline}. Shop all-season, winter, and performance tires at Roadwinn Tires.`,
  }
}

export default async function BrandDetailPage({ params }: Props) {
  const { slug } = await params
  const brand = getBrandBySlug(slug)

  if (!brand) {
    notFound()
  }

  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Brands", url: `${SITE_URL}/brands` },
    { name: brand.name, url: `${SITE_URL}/brands/${brand.slug}` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(breadcrumb) }} />

      <section className="bg-[#1A1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/brands"
            className="text-gray-400 hover:text-white text-sm inline-flex items-center gap-1 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Brands
          </Link>
          <div className="mt-4 flex items-center gap-6">
            <div className="w-20 h-20 bg-white/10 rounded-md flex items-center justify-center text-3xl font-bold text-white font-heading">
              {brand.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-4xl font-bold font-heading uppercase">{brand.name} Tires</h1>
              <p className="mt-2 text-lg text-gray-300">{brand.tagline}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 font-heading uppercase">About {brand.name}</h2>
              <p className="text-gray-500 leading-relaxed">{brand.description}</p>
              <p className="mt-4 text-sm text-gray-400">
                Available wholesale for tire dealers and retail for drivers in Brampton, Mississauga, Toronto, and the GTA.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 font-heading uppercase">Tire Categories</h2>
              <ul className="space-y-3">
                {brand.categories.map((cat) => (
                  <li key={cat} className="flex items-center gap-3 p-3 bg-[#F5F5F5] rounded-md border border-gray-200">
                    <svg className="w-5 h-5 text-[#FFC107] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <span className="text-sm font-medium text-[#1A1A1A]">{categoryLabels[cat] || cat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <CTAButton href="/contact" variant="accent">
              Request a Quote for {brand.name}
            </CTAButton>
            <CTAButton href="/shop-tires" variant="primary">
              Search {brand.name} Tires
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  )
}
