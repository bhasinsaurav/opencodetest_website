import type { Metadata } from "next"
import { SITE_NAME, SITE_ADDRESS, SITE_PHONE, SITE_EMAIL, SERVICE_AREAS } from "@/lib/constants"

export const metadata: Metadata = {
  title: "About Roadwinn Tires | Brampton, ON",
  description:
    "Learn about Roadwinn Tires Inc., a wholesale tire distributor in Brampton, ON serving Mississauga, Toronto, and the GTA.",
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#1A1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold font-heading uppercase">About {SITE_NAME}</h1>
          <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">
            Wholesale tire distributor serving dealers across {SERVICE_AREAS.join(", ")}.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#1A1A1A] mb-6 font-heading uppercase">Our Story</h2>
              <div className="space-y-4 text-gray-500 leading-relaxed">
                <p>
                  Roadwinn Tires Inc. is a trusted wholesale tire distributor based in Brampton, Ontario, serving
                  independent tire dealers and auto shops across Mississauga, Toronto, and the Greater Toronto Area.
                </p>
                <p>
                  We carry a comprehensive inventory of premium brands including Michelin, Goodyear, Hankook, and Kumho,
                  as well as value brands Centara, Haida, and Tourador. Our goal is to provide dealers with the right
                  tires at the right prices, with fast GTA delivery.
                </p>
                <p>
                  Located at 2084 Steeles Ave E Unit-2 in Brampton, our warehouse stocks a deep selection of all-season,
                  winter, performance, and light truck tires to meet the needs of dealers and their customers.
                </p>
              </div>
            </div>
            <div className="bg-[#F5F5F5] rounded-md border border-gray-200 aspect-[4/3] flex items-center justify-center">
              {/* Warehouse/team photo placeholder */}
              <div className="text-center p-8">
                <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <p className="text-sm text-gray-400">[Warehouse / team photo placeholder]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-8 font-heading uppercase">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Inventory Depth", desc: "We stock the brands and sizes our dealers need, from premium Michelin to value-priced Centara." },
              { title: "GTA Service", desc: "Located in Brampton, we deliver fast to Mississauga, Toronto, and across the Greater Toronto Area." },
              { title: "Dealer-First", desc: "Our wholesale model puts dealers first with competitive pricing and dedicated account support." },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-md p-6 border border-gray-200 shadow-sm">
                <h3 className="text-lg font-bold font-heading uppercase text-[#1A1A1A] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 font-heading uppercase">Visit Our Warehouse</h2>
          <p className="text-gray-500">{SITE_ADDRESS.street}</p>
          <p className="text-gray-500">
            {SITE_ADDRESS.city}, {SITE_ADDRESS.state} {SITE_ADDRESS.zip}
          </p>
          <p className="mt-1">
            <a href={`tel:${SITE_PHONE}`} className="text-[#1A1A1A] font-semibold hover:text-[#FFC107] transition-colors">
              {SITE_PHONE}
            </a>
          </p>
          <p>
            <a href={`mailto:${SITE_EMAIL}`} className="text-[#1A1A1A] font-semibold hover:text-[#FFC107] transition-colors">
              {SITE_EMAIL}
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
