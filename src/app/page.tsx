import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

const practiceAreas = [
  { title: "Corporate Law", desc: "Strategic counsel for mergers, acquisitions, compliance, and corporate governance.", icon: "🏛️" },
  { title: "Civil Litigation", desc: "Aggressive representation in commercial disputes, contract breaches, and tort claims.", icon: "⚖️" },
  { title: "Estate Planning", desc: "Comprehensive wills, trusts, and succession planning to protect your legacy.", icon: "📋" },
  { title: "Real Estate", desc: "Expert guidance in commercial and residential transactions, zoning, and land use.", icon: "🏢" },
  { title: "Employment Law", desc: "Protection of rights in workplace disputes, contracts, and regulatory compliance.", icon: "👔" },
  { title: "Intellectual Property", desc: "Safeguarding patents, trademarks, copyrights, and trade secrets.", icon: "💡" },
];

const team = [
  { name: "Victoria Chambers", role: "Managing Partner", specialty: "Corporate Law & M&A", years: "28 years" },
  { name: "Robert Sterling", role: "Senior Partner", specialty: "Civil Litigation", years: "22 years" },
  { name: "Maria Gonzalez", role: "Partner", specialty: "Estate Planning", years: "18 years" },
  { name: "James Park", role: "Associate", specialty: "Intellectual Property", years: "10 years" },
];

const testimonials = [
  { text: "Pinnacle Legal guided us through a complex merger with exceptional professionalism. Their attention to detail saved us millions.", author: "David Chen", title: "CEO, TechVenture Inc." },
  { text: "When facing a difficult litigation case, the team at Pinnacle was relentless in their pursuit of justice on my behalf.", author: "Sarah Mitchell", title: "Small Business Owner" },
  { text: "Their estate planning expertise gave our family peace of mind. Truly caring and thorough attorneys.", author: "Robert & Linda Hayes", title: "Estate Planning Clients" },
];

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      {/* About */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-700 mb-6">A Legacy of Legal Excellence</h2>
              <p className="text-gray-600 mb-4">For over 25 years, Pinnacle Legal Group has been at the forefront of providing exceptional legal services. Our team of accomplished attorneys combines deep expertise with a client-first approach.</p>
              <p className="text-gray-600 mb-6">We believe that every client deserves personalized attention and strategic counsel tailored to their unique circumstances. Our track record speaks to our commitment to achieving the best possible outcomes.</p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-navy-50 p-4 rounded-lg"><div className="text-2xl font-bold text-navy-700">500+</div><div className="text-gray-500 text-sm">Successful Cases</div></div>
                <div className="bg-navy-50 p-4 rounded-lg"><div className="text-2xl font-bold text-navy-700">150+</div><div className="text-gray-500 text-sm">Corporate Clients</div></div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-navy-600 to-navy-800 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-semibold mb-6">Our Values</h3>
              {["Integrity in every action", "Excellence in every case", "Dedication to every client", "Innovation in legal strategy"].map((v) => (
                <div key={v} className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 bg-gold-400 rounded-full flex-shrink-0" />
                  <span className="text-gray-200">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practice-areas" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-700 mb-4">Our Practice Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive legal solutions across a wide range of disciplines.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceAreas.map((a) => (
              <div key={a.title} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="text-3xl mb-4">{a.icon}</div>
                <h3 className="text-lg font-semibold text-navy-700 mb-2">{a.title}</h3>
                <p className="text-gray-600 text-sm">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-700 mb-4">Our Legal Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Experienced attorneys dedicated to delivering results.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((t) => (
              <div key={t.name} className="text-center group">
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-navy-500 to-navy-700 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="font-semibold text-navy-700">{t.name}</h3>
                <p className="text-gold-500 text-sm font-medium">{t.role}</p>
                <p className="text-gray-500 text-sm mt-1">{t.specialty}</p>
                <p className="text-gray-400 text-xs mt-1">{t.years}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Client Testimonials</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Hear from those we&apos;ve had the privilege to represent.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.author} className="bg-navy-700/50 backdrop-blur p-6 rounded-xl border border-navy-600">
                <div className="text-gold-400 text-2xl mb-4">&ldquo;</div>
                <p className="text-gray-300 mb-6 text-sm leading-relaxed">{t.text}</p>
                <div>
                  <div className="text-white font-semibold text-sm">{t.author}</div>
                  <div className="text-gray-500 text-xs">{t.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-700 mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-8">Schedule a confidential consultation with our legal team. We&apos;re here to help.</p>
              <div className="space-y-4">
                <div className="flex items-start gap-4"><span className="text-gold-500 text-xl">📍</span><div><div className="font-semibold text-navy-700">Office</div><div className="text-gray-600 text-sm">123 Legal Plaza, Suite 400, New York, NY 10001</div></div></div>
                <div className="flex items-start gap-4"><span className="text-gold-500 text-xl">📞</span><div><div className="font-semibold text-navy-700">Phone</div><div className="text-gray-600 text-sm">(212) 555-0190</div></div></div>
                <div className="flex items-start gap-4"><span className="text-gold-500 text-xl">✉️</span><div><div className="font-semibold text-navy-700">Email</div><div className="text-gray-600 text-sm">info@pinnaclelegal.com</div></div></div>
                <div className="flex items-start gap-4"><span className="text-gold-500 text-xl">🕐</span><div><div className="font-semibold text-navy-700">Hours</div><div className="text-gray-600 text-sm">Mon–Fri: 8:00 AM – 6:00 PM</div></div></div>
              </div>
            </div>
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500" />
                <input type="text" placeholder="Last Name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500" />
              <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500" />
              <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 text-gray-500">
                <option>Select Practice Area</option><option>Corporate Law</option><option>Civil Litigation</option><option>Estate Planning</option><option>Real Estate</option><option>Employment Law</option><option>Intellectual Property</option>
              </select>
              <textarea placeholder="Describe your legal matter..." rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500" />
              <button type="submit" className="w-full bg-gold-500 hover:bg-gold-600 text-white py-3.5 rounded-lg font-medium transition-colors">Request Consultation</button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
