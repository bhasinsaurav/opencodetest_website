import type { Rebate } from "@/data/rebates"

interface RebateCardProps {
  rebate: Rebate
}

export default function RebateCard({ rebate }: RebateCardProps) {
  return (
    <div className="bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FFC107]/10 text-[#1A1A1A]">
            {rebate.brand}
          </span>
          <span className="text-2xl font-bold text-[#D32F2F] font-heading">{rebate.amount}</span>
        </div>
        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2 font-heading">{rebate.title}</h3>
        <p className="text-sm text-gray-500 mb-4">{rebate.description}</p>
        <p className="text-xs text-gray-400 mb-4">
          <strong className="text-gray-500">Expires:</strong> {rebate.expiry}
        </p>
        <details className="group">
          <summary className="text-sm font-semibold text-[#1A1A1A] cursor-pointer hover:text-[#FFC107] list-none flex items-center gap-1 transition-colors">
            View Details
            <svg className="w-4 h-4 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <p className="mt-3 text-sm text-gray-500 leading-relaxed">{rebate.details}</p>
          <a
            href={rebate.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center text-sm font-semibold text-[#1A1A1A] hover:text-[#FFC107] transition-colors"
          >
            Learn More
            <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </details>
      </div>
    </div>
  )
}
