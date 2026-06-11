import type { Rebate } from "@/data/rebates"

interface RebateCardProps {
  rebate: Rebate
}

export default function RebateCard({ rebate }: RebateCardProps) {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent">
            {rebate.brand}
          </span>
          <span className="text-2xl font-bold text-secondary">{rebate.amount}</span>
        </div>
        <h3 className="text-lg font-semibold text-neutral-900 mb-2">{rebate.title}</h3>
        <p className="text-sm text-neutral-600 mb-4">{rebate.description}</p>
        <p className="text-xs text-neutral-500 mb-4">
          <strong>Expires:</strong> {rebate.expiry}
        </p>
        <details className="group">
          <summary className="text-sm font-medium text-primary cursor-pointer hover:text-primary-dark list-none flex items-center gap-1">
            View Details
            <svg className="w-4 h-4 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{rebate.details}</p>
        </details>
      </div>
    </div>
  )
}
