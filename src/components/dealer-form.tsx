"use client"

import { useState } from "react"

export default function DealerForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const payload: Record<string, string> = {}
    data.forEach((value, key) => {
      payload[key] = value.toString()
    })
    console.log("Dealer application payload:", payload)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="p-8 bg-green-50 border border-green-200 rounded-md text-green-700 text-sm text-center">
        Thank you for your application! Our wholesale team will contact you within 1-2 business days.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-[#F5F5F5] p-8 rounded-md border border-gray-200">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="business-name" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Business name *</label>
          <input type="text" id="business-name" name="businessName" required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm" />
        </div>
        <div>
          <label htmlFor="business-type" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Business type *</label>
          <select id="business-type" name="businessType" required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm">
            <option value="">Select...</option>
            <option value="tire-shop">Independent Tire Shop</option>
            <option value="auto-repair">Auto Repair Shop</option>
            <option value="dealership">Car Dealership</option>
            <option value="fleet">Fleet Operator</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Contact name *</label>
          <input type="text" id="contact-name" name="contactName" required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm" />
        </div>
        <div>
          <label htmlFor="dealer-phone" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Phone *</label>
          <input type="tel" id="dealer-phone" name="phone" required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm" />
        </div>
      </div>
      <div>
        <label htmlFor="dealer-email" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Email *</label>
        <input type="email" id="dealer-email" name="email" required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm" />
      </div>
      <div>
        <label htmlFor="dealer-city" className="block text-sm font-semibold text-[#1A1A1A] mb-1">City *</label>
        <input type="text" id="dealer-city" name="city" required className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm" />
      </div>
      <div>
        <label htmlFor="dealer-message" className="block text-sm font-semibold text-[#1A1A1A] mb-1">Message</label>
        <textarea id="dealer-message" name="message" rows={3} className="w-full px-4 py-2.5 rounded-md border border-gray-300 bg-white text-[#1A1A1A] focus:ring-2 focus:ring-[#FFC107] focus:border-[#FFC107] outline-none transition-colors text-sm resize-y" />
      </div>
      <button type="submit" className="w-full bg-[#1A1A1A] text-white font-semibold px-6 py-3 rounded-md hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:ring-offset-2">
        Submit Application
      </button>
    </form>
  )
}
