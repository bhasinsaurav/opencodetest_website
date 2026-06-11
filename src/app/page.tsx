import Image from "next/image"
import Link from "next/link"
import TireConnectEmbed from "@/components/tire-connect-embed"
import CTAButton from "@/components/cta-button"
import { SITE_PHONE, SERVICE_AREAS } from "@/lib/constants"
import { getPremiumBrands, getValueBrands } from "@/data/brands"
import { rebates } from "@/data/rebates"

const premiumBrands = getPremiumBrands()
const valueBrands = getValueBrands()
const activeRebates = rebates.slice(0, 2)

export default function HomePage() {
  return (
    <>
      <section className="relative bg-[#1A1A1A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-20 lg:py-28">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading uppercase leading-tight">
                Wholesale Tires
                <br />
                <span className="text-[#FFC107]">Delivered to the GTA</span>
              </h1>
              <p className="mt-6 text-lg text-gray-300 max-w-xl leading-relaxed">
                Trusted tire distributor serving independent dealers across {SERVICE_AREAS.join(", ")}.
                Premium brands, competitive pricing, fast delivery.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <CTAButton href="/wholesale" variant="accent">
                  Join Our Dealer Network
                </CTAButton>
                <CTAButton href="/shop-tires" variant="outline">
                  Drivers → Find Tires
                </CTAButton>
              </div>
              <p className="mt-6 text-sm text-gray-400">
                Questions? Call{" "}
                <a href={`tel:${SITE_PHONE}`} className="text-[#FFC107] font-semibold hover:underline">
                  {SITE_PHONE}
                </a>
              </p>
            </div>
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square">
                <Image
                  src="/hero-tires.jpg"
                  alt="Stack of premium tires from top brands available at Roadwinn Tires in Brampton"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">
            Trusted Brands We Carry
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {[...premiumBrands, ...valueBrands].map((brand) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="text-lg font-bold font-heading uppercase text-gray-500 hover:text-[#1A1A1A] transition-colors"
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TireConnectEmbed
        title="Find Your Tires"
        subtitle="Search by vehicle, tire size, or brand."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#1A1A1A] mb-4 font-heading uppercase">Why Roadwinn Tires</h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
            {SERVICE_AREAS[0]}-based wholesale tire distributor trusted by dealers across the GTA.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Deep Inventory",
                desc: "Carrying both premium brands (Michelin, Goodyear, Hankook, Kumho) and value brands (Centara, Haida, Tourador) to meet every customer need.",
              },
              {
                title: "Fast GTA Delivery",
                desc: "Located in Brampton with quick delivery to Mississauga, Toronto, and across the Greater Toronto Area. Your orders arrive when you need them.",
              },
              {
                title: "Years in Business",
                desc: "Decades of experience serving the GTA tire market. We know what dealers and drivers need, and we deliver on our promises.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center p-8 bg-[#F5F5F5] rounded-md border border-gray-200">
                <h3 className="text-xl font-bold font-heading uppercase text-[#1A1A1A] mb-3">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeRebates.length > 0 && (
        <section className="py-16 bg-[#F5F5F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-[#1A1A1A] mb-2 font-heading uppercase">
              Current Rebates
            </h2>
            <p className="text-center text-gray-500 mb-10">Save on top brands with manufacturer rebates.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {activeRebates.map((rebate) => (
                <div key={rebate.id} className="bg-white rounded-md border border-gray-200 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] bg-[#FFC107]/10 px-2 py-1 rounded">
                      {rebate.brand}
                    </span>
                    <span className="text-2xl font-bold text-[#D32F2F] font-heading">{rebate.amount}</span>
                  </div>
                  <h3 className="font-semibold text-[#1A1A1A] mb-1">{rebate.title}</h3>
                  <p className="text-sm text-gray-500">{rebate.description}</p>
                  <p className="text-xs text-gray-400 mt-2">Expires: {rebate.expiry}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <CTAButton href="/rebates" variant="secondary">
                View All Rebates
              </CTAButton>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Google Reviews placeholder — insert Google Reviews widget here */}
          <div className="bg-[#F5F5F5] rounded-md border border-gray-200 p-12 mb-8">
            <p className="text-lg font-semibold text-[#1A1A1A] font-heading uppercase mb-2">What Our Customers Say</p>
            <p className="text-sm text-gray-400">[Google Reviews placeholder]</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#1A1A1A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-heading uppercase">Ready to Partner With Us?</h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
            Whether you&apos;re a dealer looking for wholesale pricing or a driver searching for the right tires, we&apos;re here to help.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href="/wholesale" variant="accent">
              Become a Dealer
            </CTAButton>
            <CTAButton href="/contact" variant="outline">
              Request a Quote
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  )
}
