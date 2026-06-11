import type { Metadata } from "next"
import TireConnectEmbed from "@/components/tire-connect-embed"
import CTAButton from "@/components/cta-button"
import { SITE_URL } from "@/lib/constants"
import { sanitizeJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/jsonLd"

const breadcrumb = breadcrumbJsonLd([
  { name: "Home", url: SITE_URL },
  { name: "Shop Tires", url: `${SITE_URL}/shop-tires` },
])

const faq = faqPageJsonLd([
  {
    question: "How do I find the right tire size for my vehicle?",
    answer:
      "Check the driver's side door jamb sticker, your owner's manual, or the sidewall of your current tires. The size looks like P225/65R17. If you're unsure, give us a call at (647) 642-1455.",
  },
  {
    question: "Do you offer tire installation in Brampton?",
    answer:
      "As a wholesale distributor, we serve tire dealers across Brampton, Mississauga, Toronto, and the GTA. Contact us to find a dealer near you.",
  },
  {
    question: "What brands of tires do you carry?",
    answer:
      "We carry premium brands Michelin, Goodyear, Hankook, and Kumho, as well as value brands Centara, Haida, and Tourador.",
  },
  {
    question: "Do you offer wholesale pricing for tire shops?",
    answer:
      "Yes. We are a wholesale-first tire distributor serving independent tire shops and dealers across the GTA. Visit our Wholesale page to apply for a dealer account.",
  },
])

export const metadata: Metadata = {
  title: "Shop Tires | Brampton, ON",
  description:
    "Search and shop for tires by vehicle or size at Roadwinn Tires. Serving Brampton, Mississauga, Toronto, and the GTA.",
}

export default function ShopTiresPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(faq) }} />

      <section className="bg-[#1A1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold font-heading uppercase">Shop Tires</h1>
          <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">
            Find the right tires for your vehicle. Search by vehicle model, tire size, or brand below.
          </p>
        </div>
      </section>

      <TireConnectEmbed />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#1A1A1A] mb-10 font-heading uppercase">
            How to Read Your Tire Size
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-gray-500 leading-relaxed">
                Tire size markings like <strong className="text-[#1A1A1A]">P225/65R17</strong> tell you everything you need to
                know. Here&apos;s the quick breakdown:
              </p>
              <ul className="space-y-3 text-sm text-gray-500">
                {[
                  { label: "P", desc: "Passenger vehicle type (LT = Light Truck)" },
                  { label: "225", desc: "Section width in millimeters" },
                  { label: "65", desc: "Sidewall height as % of width" },
                  { label: "R", desc: "Radial construction" },
                  { label: "17", desc: "Wheel diameter in inches" },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="font-bold text-[#1A1A1A] font-heading text-lg leading-none mt-0.5">{item.label}</span>
                    <span>{item.desc}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-400">
                Not sure? Check the sticker on your driver&apos;s door jamb or your owner&apos;s manual.
              </p>
            </div>
            <div className="bg-[#F5F5F5] rounded-md border border-gray-200 aspect-[4/3] flex items-center justify-center">
              {/* Sidewall/door-jamb illustration placeholder */}
              <div className="text-center p-8">
                <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm text-gray-400">[Tire sidewall / door jamb illustration]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 font-heading uppercase">
            Need Commercial Tires?
          </h2>
          <p className="text-gray-500 mb-6 max-w-xl mx-auto">
            We supply light truck and commercial tires for fleets and dealers across the GTA.
          </p>
          <CTAButton href="/contact" variant="primary">
            Request a Quote
          </CTAButton>
        </div>
      </section>
    </>
  )
}
