import Link from "next/link"
import type { Brand } from "@/data/brands"

interface BrandCardProps {
  brand: Brand
}

export default function BrandCard({ brand }: BrandCardProps) {
  return (
    <Link
      href={`/brands/${brand.slug}`}
      className="group block bg-white rounded-md border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-[#FFC107]/50 transition-all duration-200"
    >
      <div className="flex items-center gap-4 mb-3">
        <div className="w-14 h-14 bg-[#F5F5F5] rounded-md flex items-center justify-center text-2xl font-bold text-[#1A1A1A] font-heading">
          {brand.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-[#1A1A1A] font-heading uppercase">{brand.name}</h3>
          <span className={`text-xs font-medium uppercase tracking-wider ${brand.tier === "premium" ? "text-[#FFC107]" : "text-gray-400"}`}>
            {brand.tier === "premium" ? "Premium" : "Value"}
          </span>
        </div>
      </div>
      <p className="text-sm text-gray-500 leading-relaxed">{brand.tagline}</p>
      <span className="mt-4 inline-flex items-center text-sm font-medium text-[#1A1A1A] group-hover:text-[#FFC107] transition-colors">
        Explore {brand.name}
        <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  )
}
