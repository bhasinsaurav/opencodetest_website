import Link from "next/link"
import type { TireGuide } from "@/data/tireGuides"

interface GuideCardProps {
  guide: TireGuide
}

export default function GuideCard({ guide }: GuideCardProps) {
  return (
    <Link
      href={`/tire-guides/${guide.slug}`}
      className="block bg-white rounded-md border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-[#FFC107]/50 transition-all duration-200"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] bg-[#F5F5F5] px-2 py-1 rounded">
          {guide.category}
        </span>
        <span className="text-xs text-gray-400">{guide.readTime} read</span>
      </div>
      <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2 font-heading">{guide.title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{guide.excerpt}</p>
      <span className="mt-4 inline-flex items-center text-sm font-semibold text-[#1A1A1A] group-hover:text-[#FFC107] transition-colors">
        Read Guide
        <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  )
}
