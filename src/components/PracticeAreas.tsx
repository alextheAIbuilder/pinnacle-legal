const areas = [
  {
    icon: "🏢",
    title: "Corporate Law",
    description:
      "Mergers, acquisitions, compliance, and corporate governance for businesses of all sizes.",
  },
  {
    icon: "⚖️",
    title: "Civil Litigation",
    description:
      "Aggressive trial representation in commercial disputes, personal injury, and class actions.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Family Law",
    description:
      "Compassionate guidance through divorce, custody, adoption, and prenuptial agreements.",
  },
  {
    icon: "🏠",
    title: "Real Estate",
    description:
      "Residential and commercial transactions, zoning disputes, and property litigation.",
  },
  {
    icon: "🛡️",
    title: "Criminal Defense",
    description:
      "Vigorous defense of your rights in federal and state criminal proceedings.",
  },
  {
    icon: "📋",
    title: "Estate Planning",
    description:
      "Wills, trusts, probate, and asset protection strategies to secure your legacy.",
  },
];

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold-600 uppercase tracking-[0.25em] text-sm mb-3">
            What We Do
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-navy-950 font-bold">
            Practice Areas
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-6" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area) => (
            <div
              key={area.title}
              className="group p-8 border border-gray-200 hover:border-gold-500/50 hover:shadow-lg transition-all duration-300"
            >
              <span className="text-4xl mb-4 block">{area.icon}</span>
              <h3 className="font-display text-xl text-navy-950 font-semibold mb-3 group-hover:text-gold-600 transition-colors">
                {area.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
