import type { Metadata } from "next"
import { brands } from "@/data/brands"
import BrandCard from "@/components/brand-card"

export const metadata: Metadata = {
  title: "Tire Brands",
  description: "Explore top tire brands including Michelin, Bridgestone, Goodyear, Continental, and more at RoadWinn.",
}

export default function BrandsPage() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold">Tire Brands</h1>
          <p className="mt-3 text-lg text-white/80 max-w-2xl mx-auto">
            We carry tires from the world&apos;s leading manufacturers. Find the perfect brand for your driving needs.
          </p>
        </div>
      </section>

      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {brands.map((brand) => (
              <BrandCard key={brand.slug} brand={brand} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
