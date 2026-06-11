import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { tireGuides } from "@/data/tireGuides"
import { SITE_NAME } from "@/lib/constants"
import { sanitizeJsonLd } from "@/lib/jsonLd"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return tireGuides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = tireGuides.find((g) => g.slug === slug)
  if (!guide) return {}
  return {
    title: guide.title,
    description: guide.excerpt,
  }
}

export default async function TireGuidePage({ params }: Props) {
  const { slug } = await params
  const guide = tireGuides.find((g) => g.slug === slug)

  if (!guide) {
    notFound()
  }

  const jsonLd = sanitizeJsonLd({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    author: { "@type": "Organization", name: SITE_NAME },
    datePublished: guide.published,
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/tire-guides" className="text-white/70 hover:text-white text-sm inline-flex items-center gap-1 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Guides
          </Link>
          <div className="mt-4">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-medium text-white bg-white/20 px-3 py-1 rounded-full">{guide.category}</span>
              <span className="text-sm text-white/70">{guide.readTime} read</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold">{guide.title}</h1>
          </div>
        </div>
      </section>

      <article className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-neutral max-w-none">
            {guide.content.split("\n").map((line, i) => {
              if (line.startsWith("## ")) {
                return (
                  <h2 key={i} className="text-2xl font-bold text-neutral-900 mt-10 mb-4">
                    {line.replace("## ", "")}
                  </h2>
                )
              }
              if (line.startsWith("### ")) {
                return (
                  <h3 key={i} className="text-xl font-semibold text-neutral-900 mt-8 mb-3">
                    {line.replace("### ", "")}
                  </h3>
                )
              }
              if (line.startsWith("- **")) {
                const match = line.match(/- \*\*(.+?)\*\*(.*)/)
                if (match) {
                  return (
                    <li key={i} className="text-neutral-600 leading-relaxed mb-1 ml-4 list-disc">
                      <strong>{match[1]}</strong>{match[2]}
                    </li>
                  )
                }
              }
              if (line.startsWith("- ")) {
                return (
                  <li key={i} className="text-neutral-600 leading-relaxed mb-1 ml-4 list-disc">
                    {line.replace("- ", "")}
                  </li>
                )
              }
              const boldMatch = line.match(/\*\*(.+?)\*\*/)
              if (boldMatch && line.trim()) {
                const parts = line.split(/(\*\*[^*]+\*\*)/)
                return (
                  <p key={i} className="text-neutral-600 leading-relaxed mb-4">
                    {parts.map((part, j) =>
                      part.startsWith("**") && part.endsWith("**") ? (
                        <strong key={j}>{part.slice(2, -2)}</strong>
                      ) : (
                        part
                      )
                    )}
                  </p>
                )
              }
              if (!line.trim()) return <div key={i} className="h-4" />
              return (
                <p key={i} className="text-neutral-600 leading-relaxed mb-4">
                  {line}
                </p>
              )
            })}
          </div>
        </div>
      </article>

      <section className="py-12 bg-neutral-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">Shop for Tires</h2>
          <p className="text-neutral-600 mb-6">
            Ready to find your perfect tires? Use our tire search tool to compare prices and brands.
          </p>
          <Link
            href="/shop-tires"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold bg-primary text-white hover:bg-primary-dark transition-colors"
          >
            Shop Tires Now
          </Link>
        </div>
      </section>
    </>
  )
}
