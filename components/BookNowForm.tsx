'use client'

import { useState } from 'react'

export default function BookNowForm() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredVisitDate: '',
    preferredVisitTime: '',
    plotType: '',
    budgetPerKatha: '',
    preferredPlotSize: '',
    siteVisitWhen: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const res = await fetch('/api/book-now', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error || data.details || `Request failed (${res.status})`)
        return
      }
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <section id="book-now" className="section-padding bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-primary-100">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-3xl text-white">
                ✓
              </div>
              <h3 className="heading-tertiary text-gray-800 mb-3">Request received</h3>
              <p className="text-gray-600 mb-6">
                We’ll get back to you shortly to confirm your booking.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-secondary"
              >
                Submit another request
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="book-now" className="section-padding bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="heading-secondary mb-4">
              <span className="text-gradient">Book Now</span>
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
              Reserve your plot or schedule a site visit. We’ll confirm within 24 hours.
            </p>
          </div>

          <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 via-transparent to-accent-600/5 pointer-events-none" />
            <div className="relative p-6 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-red-800 text-sm">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="preferredVisitDate" className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred visit date
                    </label>
                    <input
                      id="preferredVisitDate"
                      name="preferredVisitDate"
                      type="date"
                      value={formData.preferredVisitDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="preferredVisitTime" className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred visit time
                    </label>
                    <input
                      id="preferredVisitTime"
                      name="preferredVisitTime"
                      type="time"
                      value={formData.preferredVisitTime}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="plotType" className="block text-sm font-semibold text-gray-700 mb-2">
                    Interest <span className="text-gray-500 font-normal">(optional)</span>
                  </label>
                  <select
                      id="plotType"
                      name="plotType"
                      value={formData.plotType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%236b7280%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22M19%209l-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.5rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
                  >
                    <option value="">Select</option>
                    <option value="visit">Site visit only</option>
                    <option value="standard">Standard plot</option>
                    <option value="premium">Premium plot</option>
                    <option value="custom">Custom / bulk enquiry</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="budgetPerKatha" className="block text-sm font-semibold text-gray-700 mb-2">
                      Your budget per katha <span className="text-gray-500 font-normal">(optional)</span>
                    </label>
                    <select
                      id="budgetPerKatha"
                      name="budgetPerKatha"
                      value={formData.budgetPerKatha}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%236b7280%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22M19%209l-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.5rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
                    >
                      <option value="">Select</option>
                      <option value="8">8 lakh</option>
                      <option value="4">4 lakh</option>
                      <option value="2.5">2.5 lakh</option>
                      <option value="1.5">1.5 lakh</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="preferredPlotSize" className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred plot size <span className="text-gray-500 font-normal">(optional)</span>
                    </label>
                    <select
                      id="preferredPlotSize"
                      name="preferredPlotSize"
                      value={formData.preferredPlotSize}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%236b7280%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22M19%209l-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.5rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
                    >
                      <option value="">Select</option>
                      <option value="2">2 katha</option>
                      <option value="3">3 katha</option>
                      <option value="5">5 katha</option>
                      <option value="10+">10 katha or more</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="siteVisitWhen" className="block text-sm font-semibold text-gray-700 mb-2">
                      When you want to site visit <span className="text-gray-500 font-normal">(optional)</span>
                    </label>
                    <select
                      id="siteVisitWhen"
                      name="siteVisitWhen"
                      value={formData.siteVisitWhen}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%236b7280%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22M19%209l-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.5rem] bg-[right_0.5rem_center] bg-no-repeat pr-10"
                    >
                      <option value="">Select</option>
                      <option value="immediately">Immediately</option>
                      <option value="week">Within a week</option>
                      <option value="month">Within a month</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message (optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Special requests, questions, or preferred time slot..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full md:w-auto min-w-[200px] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Submitting…' : 'Submit booking request'}
                </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
