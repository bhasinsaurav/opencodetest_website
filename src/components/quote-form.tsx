"use client"

import { useState } from "react"

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const payload: Record<string, string> = {}
    data.forEach((value, key) => {
      payload[key] = value.toString()
    })
    console.log("Quote request payload:", payload)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="p-8 bg-green-50 border border-green-200 rounded-md text-green-700 text-sm text-center">
        Thank you! We&apos;ll review your request and get back to you within 24 hours.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-[#F5F5F5] p-8 rounded-md border border-gray-200">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-name" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Name *</label>
          <input type="text" id="quote-name" name="name" required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm" />
        </div>
        <div>
          <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Phone *</label>
          <input type="tel" id="quote-phone" name="phone" required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm" />
        </div>
      </div>
      <div>
        <label htmlFor="quote-email" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Email *</label>
        <input type="email" id="quote-email" name="email" required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-vehicle" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Tire size or vehicle</label>
          <input type="text" id="quote-vehicle" name="vehicle" placeholder="e.g. P225/65R17 or 2020 Honda Civic" className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm" />
        </div>
        <div>
          <label htmlFor="quote-quantity" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Quantity</label>
          <input type="number" id="quote-quantity" name="quantity" min="1" placeholder="e.g. 4" className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm" />
        </div>
      </div>
      <div>
        <label htmlFor="quote-message" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Message *</label>
        <textarea id="quote-message" name="message" rows={4} required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm resize-y" />
      </div>
      <button type="submit" className="w-full bg-[#1A1A1A] text-white font-semibold px-6 py-3 rounded-md hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:ring-offset-2">
        Submit Quote Request
      </button>
    </form>
  )
}
