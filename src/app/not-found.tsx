import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "404 — Page Not Found | Roadwinn Tires",
  description: "The page you are looking for does not exist or has been moved.",
}

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <span className="text-8xl font-bold text-gray-200 font-heading">404</span>
      <h1 className="text-3xl font-bold text-[#1A1A1A] mt-4 font-heading uppercase">Page Not Found</h1>
      <p className="mt-3 text-gray-500 max-w-md">
        Sorry, the page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Link
          href="/"
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md font-semibold bg-[#1A1A1A] text-white hover:bg-gray-800 transition-colors text-sm"
        >
          Go Home
        </Link>
        <Link
          href="/shop-tires"
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md font-semibold border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors text-sm"
        >
          Shop Tires
        </Link>
      </div>
    </div>
  )
}
