import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The page you are looking for does not exist or has been moved.",
}

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <span className="text-8xl font-bold text-neutral-200">404</span>
      <h1 className="text-3xl font-bold text-neutral-900 mt-4">Page Not Found</h1>
      <p className="mt-3 text-neutral-600 max-w-md">
        Sorry, the page you are looking for doesn&apos;t exist or has been moved. Let us help you find what you need.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold bg-primary text-white hover:bg-primary-dark transition-colors"
        >
          Go Home
        </Link>
        <Link
          href="/shop-tires"
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors"
        >
          Shop Tires
        </Link>
      </div>
    </div>
  )
}
