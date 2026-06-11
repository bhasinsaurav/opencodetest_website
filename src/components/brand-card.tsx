import Link from "next/link"
import type { Brand } from "@/data/brands"

interface BrandCardProps {
  brand: Brand
}

export default function BrandCard({ brand }: BrandCardProps) {
  return (
    <Link
      href={`/brands/${brand.slug}`}
      className="group block bg-white rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-200"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 bg-neutral-100 rounded-lg flex items-center justify-center text-2xl font-bold text-primary group-hover:bg-primary/5 transition-colors">
          {brand.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-primary transition-colors">
            {brand.name}
          </h3>
        </div>
      </div>
      <p className="text-sm text-neutral-600 leading-relaxed">{brand.description}</p>
      <span className="mt-4 inline-flex items-center text-sm font-medium text-primary group-hover:gap-2 transition-all">
        Explore {brand.name} Tires
        <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  )
}
