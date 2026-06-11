import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { brands } from "@/data/brands"
import TireConnectEmbed from "@/components/tire-connect-embed"
import CTAButton from "@/components/cta-button"
import { SITE_NAME } from "@/lib/constants"
import { sanitizeJsonLd } from "@/lib/jsonLd"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const brand = brands.find((b) => b.slug === slug)
  if (!brand) return {}
  return {
    title: `${brand.name} Tires`,
    description: brand.description,
  }
}

export default async function BrandDetailPage({ params }: Props) {
  const { slug } = await params
  const brand = brands.find((b) => b.slug === slug)

  if (!brand) {
    notFound()
  }

  const jsonLd = sanitizeJsonLd({
    "@context": "https://schema.org",
    "@type": "Brand",
    name: brand.name,
    description: brand.description,
    url: `https://${SITE_NAME.toLowerCase()}.com/brands/${brand.slug}`,
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/brands" className="text-white/70 hover:text-white text-sm mb-4 inline-flex items-center gap-1 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Brands
          </Link>
          <div className="mt-4 flex items-center gap-6">
            <div className="w-20 h-20 bg-white/10 rounded-xl flex items-center justify-center text-3xl font-bold text-white">
              {brand.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-4xl font-bold">{brand.name} Tires</h1>
              <p className="mt-2 text-lg text-white/80">{brand.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">About {brand.name}</h2>
            <p className="text-neutral-600 leading-relaxed">{brand.longDescription}</p>
            <div className="mt-8">
              <CTAButton href="/shop-tires" variant="primary">
                Shop {brand.name} Tires
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      <TireConnectEmbed title={`Search ${brand.name} Tires`} subtitle={`Find the perfect ${brand.name} tires for your vehicle.`} />
    </>
  )
}
