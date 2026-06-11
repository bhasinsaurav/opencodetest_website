import Link from "next/link"

interface CTAButtonProps {
  href: string
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline" | "accent"
  className?: string
}

export default function CTAButton({ href, children, variant = "primary", className = "" }: CTAButtonProps) {
  const base =
    "inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 text-sm"

  const variants = {
    primary: "bg-[#1A1A1A] text-white hover:bg-gray-800 focus:ring-[#1A1A1A] shadow-sm hover:shadow",
    secondary: "bg-[#D32F2F] text-white hover:bg-[#b71c1c] focus:ring-[#D32F2F] shadow-sm hover:shadow",
    accent: "bg-[#FFC107] text-[#1A1A1A] hover:bg-[#e6a800] focus:ring-[#FFC107] shadow-sm hover:shadow",
    outline: "border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white focus:ring-[#1A1A1A]",
  }

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  )
}
