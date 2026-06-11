import type { Metadata } from "next"
import { SITE_NAME, SITE_PHONE, SITE_EMAIL, SITE_ADDRESS } from "@/lib/constants"
import { sanitizeJsonLd } from "@/lib/jsonLd"

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_NAME} — your trusted source for quality tires, expert installation, and outstanding customer service.`,
}

export default function AboutPage() {
  const jsonLd = sanitizeJsonLd({
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    name: SITE_NAME,
    image: `https://${SITE_NAME.toLowerCase()}.com/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_ADDRESS.street,
      addressLocality: SITE_ADDRESS.city,
      addressRegion: SITE_ADDRESS.state,
      postalCode: SITE_ADDRESS.zip,
    },
    telephone: SITE_PHONE,
    email: SITE_EMAIL,
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold">About {SITE_NAME}</h1>
          <p className="mt-3 text-lg text-white/80 max-w-2xl mx-auto">
            Your trusted partner for quality tires and exceptional service.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed">
                <p>
                  Founded with a passion for automotive excellence, {SITE_NAME} has grown from a small local shop into a trusted
                  destination for tire buyers nationwide. We believe that finding the right tires shouldn&apos;t be complicated or
                  overpriced.
                </p>
                <p>
                  Our team brings decades of combined experience in the tire industry. We&apos;ve worked with every major brand,
                  installed tires on every type of vehicle, and understand what it takes to keep you safe on the road.
                </p>
                <p>
                  We partner with leading manufacturers to offer you the widest selection at the best prices. Whether you need
                  all-season touring tires for your family sedan or high-performance rubber for your sports car, we&apos;ve got
                  you covered.
                </p>
              </div>
            </div>
            <div className="bg-neutral-50 rounded-xl p-8 border border-neutral-200">
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Our Mission</h3>
              <p className="text-neutral-600 leading-relaxed mb-6">
                To make tire buying simple, transparent, and affordable. We&apos;re committed to helping every customer find the
                perfect tires for their needs, budget, and driving style.
              </p>
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Our Values</h3>
              <ul className="space-y-3">
                {[
                  "Integrity in every recommendation",
                  "Competitive pricing, always",
                  "Expert knowledge and guidance",
                  "Customer satisfaction guaranteed",
                ].map((value) => (
                  <li key={value} className="flex items-start gap-2 text-neutral-600">
                    <svg className="w-5 h-5 text-primary mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8">Why Shop With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Best Price Guarantee", description: "If you find a lower price on an identical tire, we'll match it." },
              { title: "Expert Support", description: "Our team is here to answer your questions and help you choose." },
              { title: "Fast & Free Shipping", description: "Free shipping on orders over $200. Most orders ship within 24 hours." },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 border border-neutral-200 shadow-sm">
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 mb-4">Visit Our Store</h2>
          <p className="text-neutral-600 mb-2">{SITE_ADDRESS.street}</p>
          <p className="text-neutral-600 mb-2">
            {SITE_ADDRESS.city}, {SITE_ADDRESS.state} {SITE_ADDRESS.zip}
          </p>
          <p className="text-neutral-600 mb-1">{SITE_PHONE}</p>
          <p className="text-neutral-600">{SITE_EMAIL}</p>
        </div>
      </section>
    </>
  )
}
