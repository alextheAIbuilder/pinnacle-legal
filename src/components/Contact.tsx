"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold-600 uppercase tracking-[0.25em] text-sm mb-3">
            Get in Touch
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-navy-950 font-bold">
            Free Consultation
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-6" />
        </div>
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-navy-800 font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm text-navy-800 font-medium mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                    placeholder="(555) 000-0000"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-navy-800 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-navy-800 font-medium mb-2">
                  Practice Area
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors bg-white">
                  <option value="">Select a practice area</option>
                  <option>Corporate Law</option>
                  <option>Civil Litigation</option>
                  <option>Family Law</option>
                  <option>Real Estate</option>
                  <option>Criminal Defense</option>
                  <option>Estate Planning</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-navy-800 font-medium mb-2">
                  Describe Your Case
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors resize-none"
                  placeholder="Brief description of your legal matter..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-navy-950 text-white font-semibold uppercase tracking-wide hover:bg-navy-800 transition-colors"
              >
                Request Consultation
              </button>
              <p className="text-xs text-gray-500 text-center">
                All consultations are confidential. We respond within 24 hours.
              </p>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div>
              <h3 className="font-display text-2xl text-navy-950 font-semibold mb-6">
                Our Office
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: "📍",
                    label: "Address",
                    value: "1200 Grand Avenue, Suite 800\nNew York, NY 10001",
                  },
                  { icon: "📞", label: "Phone", value: "(212) 555-0190" },
                  { icon: "✉️", label: "Email", value: "info@pinnaclelegal.com" },
                  {
                    icon: "🕐",
                    label: "Hours",
                    value: "Monday – Friday: 8:00 AM – 6:00 PM\nSaturday: By Appointment",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <p className="text-sm text-gold-600 uppercase tracking-wide font-medium">
                        {item.label}
                      </p>
                      <p className="text-navy-800 whitespace-pre-line">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="w-full h-64 bg-gray-100 border border-gray-200 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <p className="text-4xl mb-2">🗺️</p>
                <p className="text-sm">Map Integration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
