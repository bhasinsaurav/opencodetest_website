import type { Metadata } from "next"
import TireConnectEmbed from "@/components/tire-connect-embed"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Shop Tires",
  description: "Search and shop for tires by vehicle, size, or brand. Find the perfect tires for your car, truck, or SUV.",
}

export default function ShopTiresPage() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold">Shop Tires</h1>
          <p className="mt-3 text-lg text-white/80 max-w-2xl mx-auto">
            Use the search tool below to find the perfect tires for your vehicle. Search by vehicle model, tire size, or brand.
          </p>
        </div>
      </section>

      <TireConnectEmbed />

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">How to Choose the Right Tires</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-neutral-50 rounded-xl border border-neutral-100">
              <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center text-primary font-bold text-lg mb-4">1</div>
              <h3 className="font-semibold text-neutral-900 mb-2">Search Your Vehicle</h3>
              <p className="text-sm text-neutral-600">Enter your vehicle&apos;s year, make, and model to see compatible tire options.</p>
            </div>
            <div className="p-6 bg-neutral-50 rounded-xl border border-neutral-100">
              <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center text-primary font-bold text-lg mb-4">2</div>
              <h3 className="font-semibold text-neutral-900 mb-2">Compare Options</h3>
              <p className="text-sm text-neutral-600">Browse different brands, models, and prices. Read reviews and compare features.</p>
            </div>
            <div className="p-6 bg-neutral-50 rounded-xl border border-neutral-100">
              <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center text-primary font-bold text-lg mb-4">3</div>
              <h3 className="font-semibold text-neutral-900 mb-2">Order & Install</h3>
              <p className="text-sm text-neutral-600">Order online and choose installation at our shop or ship to your home.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">Need Help Choosing?</h2>
          <p className="text-neutral-600 mb-6 max-w-xl mx-auto">
            Not sure which tires are right for you? Check out our tire guides or give us a call.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tire-guides"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold bg-primary text-white hover:bg-primary-dark transition-colors"
            >
              Read Tire Guides
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors"
            >
              Ask an Expert
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
