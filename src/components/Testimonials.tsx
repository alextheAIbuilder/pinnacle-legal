const testimonials = [
  {
    quote:
      "Pinnacle Legal Group turned what seemed like an impossible situation into a decisive victory. Their preparation and courtroom presence were extraordinary.",
    name: "Robert K.",
    context: "Corporate Litigation Client",
    stars: 5,
  },
  {
    quote:
      "Victoria Chen fought relentlessly for our family. She was compassionate yet fierce — exactly what we needed during the most difficult time of our lives.",
    name: "Sarah M.",
    context: "Family Law Client",
    stars: 5,
  },
  {
    quote:
      "Marcus Williams' criminal defense strategy was brilliant. He dismantled every aspect of the prosecution's case. I owe him my freedom.",
    name: "David T.",
    context: "Criminal Defense Client",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold-500 uppercase tracking-[0.25em] text-sm mb-3">
            Client Voices
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-white font-bold">
            What Our Clients Say
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-6" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-navy-950 p-8 border border-gold-500/15 relative"
            >
              {/* Quote mark */}
              <span className="absolute top-4 right-6 text-6xl text-gold-500/10 font-display leading-none">
                &ldquo;
              </span>
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="text-gold-500 text-sm">★</span>
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed italic mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="text-white font-semibold">{t.name}</p>
                <p className="text-gold-600 text-sm">{t.context}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
