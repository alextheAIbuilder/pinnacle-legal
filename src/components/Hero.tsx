export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-navy-800 via-navy-700 to-navy-900">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c4952a' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          <div className="inline-block bg-gold-500/20 border border-gold-500/40 rounded-full px-4 py-1 mb-6">
            <span className="text-gold-400 text-sm font-medium">Trusted Since 1998</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Legal Excellence.<br />
            <span className="text-gold-400">Unwavering Commitment.</span>
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl">
            From complex corporate matters to personal legal needs, Pinnacle Legal Group provides the strategic counsel and dedicated representation you deserve.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-3.5 rounded font-medium transition-colors text-lg">Schedule a Consultation</a>
            <a href="#practice-areas" className="border border-white/30 hover:border-gold-400 text-white hover:text-gold-400 px-8 py-3.5 rounded font-medium transition-colors text-lg">Our Practice Areas</a>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-8 max-w-lg">
            <div><div className="text-3xl font-bold text-gold-400">500+</div><div className="text-gray-400 text-sm">Cases Won</div></div>
            <div><div className="text-3xl font-bold text-gold-400">25+</div><div className="text-gray-400 text-sm">Years Exp.</div></div>
            <div><div className="text-3xl font-bold text-gold-400">98%</div><div className="text-gray-400 text-sm">Client Sat.</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
