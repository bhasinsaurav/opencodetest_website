interface TireConnectEmbedProps {
  title?: string
  subtitle?: string
}

export default function TireConnectEmbed({ title, subtitle }: TireConnectEmbedProps) {
  return (
    <section className="bg-neutral-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && <h2 className="text-3xl font-bold text-center text-neutral-900 mb-2">{title}</h2>}
        {subtitle && <p className="text-center text-neutral-600 mb-8 max-w-2xl mx-auto">{subtitle}</p>}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-neutral-200">
          <div className="p-4 bg-neutral-50 border-b border-neutral-200 flex items-center gap-2">
            <svg className="w-5 h-5 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-sm text-neutral-500 font-medium">Search Tires</span>
          </div>
          <div className="aspect-[4/3] sm:aspect-[16/9] w-full">
            <iframe
              src="https://www.tireconnect.com/embed/search"
              className="w-full h-full"
              title="Tire Search Tool"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
