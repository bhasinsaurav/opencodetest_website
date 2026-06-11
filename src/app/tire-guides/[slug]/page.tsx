import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { tireGuides, getGuideBySlug } from "@/data/tireGuides"
import { SITE_NAME, SITE_URL } from "@/lib/constants"
import { sanitizeJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return tireGuides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide) return {}
  return {
    title: `${guide.title} | Roadwinn Tires Brampton`,
    description: guide.excerpt,
  }
}

export default async function TireGuidePage({ params }: Props) {
  const { slug } = await params
  const guide = getGuideBySlug(slug)

  if (!guide) {
    notFound()
  }

  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Tire Guides", url: `${SITE_URL}/tire-guides` },
    { name: guide.title, url: `${SITE_URL}/tire-guides/${guide.slug}` },
  ])

  const articleJsonLd = sanitizeJsonLd({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    author: { "@type": "Organization", name: SITE_NAME },
    datePublished: guide.published,
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sanitizeJsonLd(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJsonLd }} />

      <section className="bg-[#1A1A1A] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/tire-guides"
            className="text-gray-400 hover:text-white text-sm inline-flex items-center gap-1 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Guides
          </Link>
          <div className="mt-4">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-white bg-white/20 px-3 py-1 rounded">
                {guide.category}
              </span>
              <span className="text-sm text-gray-400">{guide.readTime} read</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold font-heading uppercase">{guide.title}</h1>
          </div>
        </div>
      </section>

      <article className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose max-w-none">
            {guide.content.split("\n").map((line, i) => {
              if (line.startsWith("## ")) {
                return (
                  <h2 key={i} className="text-2xl font-bold text-[#1A1A1A] mt-10 mb-4 font-heading uppercase">
                    {line.replace("## ", "")}
                  </h2>
                )
              }
              if (line.startsWith("### ")) {
                return (
                  <h3 key={i} className="text-xl font-bold text-[#1A1A1A] mt-8 mb-3 font-heading uppercase">
                    {line.replace("### ", "")}
                  </h3>
                )
              }
              if (line.startsWith("- **")) {
                const match = line.match(/- \*\*(.+?)\*\*(.*)/)
                if (match) {
                  return (
                    <li key={i} className="text-gray-500 leading-relaxed mb-1 ml-4 list-disc text-sm">
                      <strong className="text-[#1A1A1A]">{match[1]}</strong>
                      {match[2]}
                    </li>
                  )
                }
              }
              if (line.startsWith("- ")) {
                return (
                  <li key={i} className="text-gray-500 leading-relaxed mb-1 ml-4 list-disc text-sm">
                    {line.replace("- ", "")}
                  </li>
                )
              }
              const boldMatch = line.match(/\*\*(.+?)\*\*/)
              if (boldMatch && line.trim()) {
                const parts = line.split(/(\*\*[^*]+\*\*)/)
                return (
                  <p key={i} className="text-gray-500 leading-relaxed mb-4">
                    {parts.map((part, j) =>
                      part.startsWith("**") && part.endsWith("**") ? (
                        <strong key={j} className="text-[#1A1A1A]">
                          {part.slice(2, -2)}
                        </strong>
                      ) : (
                        part
                      )
                    )}
                  </p>
                )
              }
              if (!line.trim()) return <div key={i} className="h-4" />
              return (
                <p key={i} className="text-gray-500 leading-relaxed mb-4">
                  {line}
                </p>
              )
            })}
          </div>
        </div>
      </article>

      <section className="py-12 bg-[#F5F5F5]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 font-heading uppercase">
            Need Tires in the GTA?
          </h2>
          <p className="text-gray-500 mb-6">
            Contact Roadwinn Tires in Brampton for wholesale pricing or to find the right tires for your vehicle.
          </p>
          <Link
            href="/shop-tires"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md font-semibold bg-[#1A1A1A] text-white hover:bg-gray-800 transition-colors text-sm"
          >
            Shop Tires Now
          </Link>
        </div>
      </section>
    </>
  )
}
