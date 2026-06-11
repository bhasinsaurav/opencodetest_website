import TireConnectEmbed from "@/components/tire-connect-embed"
import BrandCard from "@/components/brand-card"
import CTAButton from "@/components/cta-button"
import { SITE_NAME, SITE_PHONE } from "@/lib/constants"
import { getFeaturedBrands } from "@/data/brands"
import { rebates } from "@/data/rebates"
import { sanitizeJsonLd, websiteJsonLd, organizationJsonLd } from "@/lib/jsonLd"

const featuredBrands = getFeaturedBrands()
const activeRebates = rebates.slice(0, 3)

const services = [
  {
    title: "Expert Tire Installation",
    description: "Professional mounting, balancing, and alignment services by certified technicians.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Price Match Guarantee",
    description: "Found a better price? We'll match it. Our promise to give you the best deal on every tire.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Free Tire Care Guide",
    description: "Get expert tips on tire maintenance, rotation schedules, and when to replace your tires.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "Nationwide Shipping",
    description: "Fast, free shipping on all orders over $200. Get your tires delivered right to your door.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
]

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(websiteJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(organizationJsonLd()) }}
      />

      <section className="relative bg-gradient-to-br from-neutral-900 via-neutral-800 to-primary/90 text-white">
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-5" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Quality Tires at{" "}
              <span className="text-accent">Competitive Prices</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-neutral-300 max-w-2xl leading-relaxed">
              Browse top brands, compare prices, and find the perfect tires for your vehicle. Expert support every step of the way.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <CTAButton href="/shop-tires" variant="primary">
                Shop Tires Now
              </CTAButton>
              <CTAButton href="/brands" variant="outline">
                Browse Brands
              </CTAButton>
            </div>
            <p className="mt-6 text-sm text-neutral-400">
              Need help? Call us at <a href={`tel:${SITE_PHONE}`} className="text-white font-medium hover:underline">{SITE_PHONE}</a>
            </p>
          </div>
        </div>
      </section>

      <TireConnectEmbed title="Find Your Perfect Tires" subtitle="Search by vehicle, tire size, or brand to find the best tires for your needs." />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-900">Why Choose {SITE_NAME}?</h2>
            <p className="mt-4 text-neutral-600 max-w-2xl mx-auto">
              We make buying tires easy, affordable, and reliable.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.title} className="text-center p-6 rounded-xl bg-neutral-50 border border-neutral-100 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 mx-auto bg-primary/5 rounded-xl flex items-center justify-center text-primary mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{service.title}</h3>
                <p className="text-sm text-neutral-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900">Featured Brands</h2>
              <p className="mt-2 text-neutral-600">Shop from top tire manufacturers.</p>
            </div>
            <CTAButton href="/brands" variant="outline">
              View All Brands
            </CTAButton>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBrands.map((brand) => (
              <BrandCard key={brand.slug} brand={brand} />
            ))}
          </div>
        </div>
      </section>

      {activeRebates.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-neutral-900">Current Rebates & Deals</h2>
              <p className="mt-4 text-neutral-600 max-w-2xl mx-auto">
                Save on top-quality tires with our latest manufacturer rebates.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activeRebates.map((rebate) => (
                <div key={rebate.id} className="bg-white rounded-xl border border-neutral-200 p-6 shadow-sm">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent mb-3">
                    {rebate.brand}
                  </span>
                  <span className="block text-2xl font-bold text-secondary mb-2">{rebate.amount}</span>
                  <h3 className="font-semibold text-neutral-900 mb-2">{rebate.title}</h3>
                  <p className="text-sm text-neutral-600 mb-3">{rebate.description}</p>
                  <p className="text-xs text-neutral-500">Expires: {rebate.expiry}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <CTAButton href="/rebates" variant="secondary">
                View All Deals
              </CTAButton>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Have Questions? We&apos;re Here to Help</h2>
          <p className="mt-4 text-neutral-300 max-w-2xl mx-auto">
            Our team of tire experts is ready to assist you. Call, email, or visit us for personalized advice.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href="/contact" variant="primary">
              Contact Us
            </CTAButton>
            <CTAButton href="/about" variant="outline">
              Learn About Us
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  )
}
