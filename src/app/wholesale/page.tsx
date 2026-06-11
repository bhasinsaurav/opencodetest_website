import type { Metadata } from "next"
import { SITE_NAME, SITE_PHONE } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Wholesale — Become a Dealer",
  description: `Partner with ${SITE_NAME} as a wholesale dealer. Access competitive pricing on top tire brands for your shop.`,
}

export default function WholesalePage() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold">Become a Dealer</h1>
          <p className="mt-3 text-lg text-white/80 max-w-2xl mx-auto">
            Join our wholesale network and access competitive pricing on the industry&apos;s top tire brands.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Why Partner With Us?</h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Competitive Wholesale Pricing",
                    description: "Access exclusive dealer pricing on all major tire brands including Michelin, Bridgestone, Goodyear, and more.",
                  },
                  {
                    title: "Reliable Inventory",
                    description: "Our extensive inventory means you get the tires your customers need, when you need them.",
                  },
                  {
                    title: "Easy Ordering",
                    description: "Simple online ordering system with quick turnaround times and real-time inventory tracking.",
                  },
                  {
                    title: "Dedicated Support",
                    description: "Get personalized support from our wholesale team to help grow your business.",
                  },
                ].map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-4">
                    <svg className="w-6 h-6 text-primary mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <h3 className="font-semibold text-neutral-900">{benefit.title}</h3>
                      <p className="text-sm text-neutral-600 mt-1">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Dealer Application</h2>
              <form
                action="#"
                method="POST"
                className="space-y-6 bg-neutral-50 p-8 rounded-xl border border-neutral-200"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="business-name" className="block text-sm font-medium text-neutral-700 mb-1">
                      Business name *
                    </label>
                    <input type="text" id="business-name" name="businessName" required className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="business-type" className="block text-sm font-medium text-neutral-700 mb-1">
                      Business type *
                    </label>
                    <select id="business-type" name="businessType" required className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors">
                      <option value="">Select...</option>
                      <option value="tire-shop">Tire Shop</option>
                      <option value="auto-repair">Auto Repair Shop</option>
                      <option value="dealership">Car Dealership</option>
                      <option value="fleet">Fleet Operator</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-700 mb-1">
                      Contact name *
                    </label>
                    <input type="text" id="contact-name" name="contactName" required className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="contact-title" className="block text-sm font-medium text-neutral-700 mb-1">
                      Title
                    </label>
                    <input type="text" id="contact-title" name="contactTitle" className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="dealer-email" className="block text-sm font-medium text-neutral-700 mb-1">
                      Email *
                    </label>
                    <input type="email" id="dealer-email" name="email" required className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="dealer-phone" className="block text-sm font-medium text-neutral-700 mb-1">
                      Phone *
                    </label>
                    <input type="tel" id="dealer-phone" name="phone" required className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" />
                  </div>
                </div>
                <div>
                  <label htmlFor="dealer-address" className="block text-sm font-medium text-neutral-700 mb-1">
                    Business address *
                  </label>
                  <input type="text" id="dealer-address" name="address" required className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" />
                </div>
                <div>
                  <label htmlFor="annual-volume" className="block text-sm font-medium text-neutral-700 mb-1">
                    Estimated annual tire volume
                  </label>
                  <select id="annual-volume" name="annualVolume" className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors">
                    <option value="">Select...</option>
                    <option value="under-100">Under 100 tires</option>
                    <option value="100-500">100 - 500 tires</option>
                    <option value="500-1000">500 - 1,000 tires</option>
                    <option value="1000-plus">1,000+ tires</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="dealer-message" className="block text-sm font-medium text-neutral-700 mb-1">
                    Additional information
                  </label>
                  <textarea id="dealer-message" name="message" rows={3} className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-neutral-900 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors resize-y" />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  Submit Application
                </button>
              </form>
              <p className="mt-4 text-xs text-neutral-500 text-center">
                Or call us directly at{" "}
                <a href={`tel:${SITE_PHONE}`} className="text-primary hover:underline">
                  {SITE_PHONE}
                </a>{" "}
                to speak with our wholesale team.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
