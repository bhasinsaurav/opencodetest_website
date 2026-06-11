import type { Metadata } from "next"
import { rebates } from "@/data/rebates"
import RebateCard from "@/components/rebate-card"

export const metadata: Metadata = {
  title: "Rebates & Deals",
  description: "Save money with current tire rebates and special offers from top tire manufacturers.",
}

export default function RebatesPage() {
  return (
    <>
      <section className="bg-gradient-to-r from-secondary to-secondary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold">Rebates & Deals</h1>
          <p className="mt-3 text-lg text-white/80 max-w-2xl mx-auto">
            Take advantage of current manufacturer rebates and save on your next set of tires.
          </p>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {rebates.length === 0 ? (
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">No Current Rebates</h2>
              <p className="text-neutral-600">Check back soon for new rebates and special offers.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rebates.map((rebate) => (
                <RebateCard key={rebate.id} rebate={rebate} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">How Rebates Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6">
              <div className="w-12 h-12 bg-secondary/5 rounded-lg flex items-center justify-center text-secondary font-bold text-lg mx-auto mb-4">1</div>
              <h3 className="font-semibold text-neutral-900 mb-2">Purchase Eligible Tires</h3>
              <p className="text-sm text-neutral-600">Buy qualifying tires from our shop. Check rebate details for specific models.</p>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 bg-secondary/5 rounded-lg flex items-center justify-center text-secondary font-bold text-lg mx-auto mb-4">2</div>
              <h3 className="font-semibold text-neutral-900 mb-2">Submit Your Rebate</h3>
              <p className="text-sm text-neutral-600">Complete the online rebate form or mail in your proof of purchase.</p>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 bg-secondary/5 rounded-lg flex items-center justify-center text-secondary font-bold text-lg mx-auto mb-4">3</div>
              <h3 className="font-semibold text-neutral-900 mb-2">Receive Your Savings</h3>
              <p className="text-sm text-neutral-600">Get your prepaid card or rebate check within 6-8 weeks of submission.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
