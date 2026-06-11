import type { Metadata } from "next"
import DealerForm from "@/components/dealer-form"
import { SITE_NAME, ORDERSPACE_URL, SITE_URL } from "@/lib/constants"
import { sanitizeJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/jsonLd"

const breadcrumb = breadcrumbJsonLd([
  { name: "Home", url: SITE_URL },
  { name: "Wholesale", url: `${SITE_URL}/wholesale` },
])

const faq = faqPageJsonLd([
  {
    question: "How do I become a Roadwinn Tires dealer?",
    answer:
      "Complete the application form on this page. Our team will review your submission and follow up within 1-2 business days.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We deliver to tire dealers across Brampton, Mississauga, Toronto, and the entire Greater Toronto Area.",
  },
  {
    question: "What brands are available wholesale?",
    answer:
      "We stock premium brands Michelin, Goodyear, Hankook, Kumho and value brands Centara, Haida, Tourador.",
  },
])

export const metadata: Metadata = {
  title: "Become a Tire Dealer | Wholesale Tires GTA | Roadwinn Tires",
  description:
    "Join Roadwinn Tires' dealer network. Wholesale tire pricing for independent shops in Brampton, Mississauga, Toronto, and the GTA.",
}

export default function WholesalePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(faq) }} />

      <section className="bg-[#1A1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold font-heading uppercase">Become a Dealer</h1>
          <p className="mt-3 text-lg text-gray-300 max-w-2xl mx-auto">
            Join {SITE_NAME}&apos;s wholesale network and access competitive pricing on premium and value tire brands.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4 font-heading uppercase">Dealer Program Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {[
                { title: "Wholesale Pricing", desc: "Competitive dealer pricing on 7 leading tire brands." },
                { title: "GTA Delivery", desc: "Fast delivery to Brampton, Mississauga, Toronto, and across the GTA." },
                { title: "Dedicated Support", desc: "Personal account support to help grow your business." },
              ].map((item) => (
                <div key={item.title} className="p-6 bg-[#F5F5F5] rounded-md border border-gray-200">
                  <h3 className="font-bold font-heading uppercase text-[#1A1A1A] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-center text-[#1A1A1A] mb-8 font-heading uppercase">How It Works</h2>
            <div className="space-y-6">
              {[
                { step: "1", title: "Apply", desc: "Fill out the dealer application form below with your business details." },
                { step: "2", title: "Get Approved", desc: "Our team reviews your application and sets up your wholesale account." },
                { step: "3", title: "Order & Deliver", desc: "Browse inventory, place orders, and get fast delivery across the GTA." },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#FFC107] text-[#1A1A1A] rounded-md flex items-center justify-center font-bold font-heading text-lg shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1A1A1A] font-heading uppercase">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-center text-[#1A1A1A] mb-8 font-heading uppercase">
              Dealer Application
            </h2>
            <DealerForm />
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Already a dealer?{" "}
              <a
                href={ORDERSPACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1A1A1A] hover:text-[#FFC107] transition-colors underline"
              >
                Log in to Orderspace
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
