import Link from "next/link"
import type { TireGuide } from "@/data/tireGuides"

interface GuideCardProps {
  guide: TireGuide
}

export default function GuideCard({ guide }: GuideCardProps) {
  return (
    <Link
      href={`/tire-guides/${guide.slug}`}
      className="block bg-white rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-200"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-medium text-primary bg-primary/5 px-2 py-1 rounded-full">
          {guide.category}
        </span>
        <span className="text-xs text-neutral-400">{guide.readTime} read</span>
      </div>
      <h3 className="text-lg font-semibold text-neutral-900 mb-2 group-hover:text-primary transition-colors">
        {guide.title}
      </h3>
      <p className="text-sm text-neutral-600 leading-relaxed">{guide.excerpt}</p>
      <span className="mt-4 inline-flex items-center text-sm font-medium text-primary">
        Read Guide
        <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  )
}
