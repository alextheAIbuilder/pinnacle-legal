const attorneys = [
  {
    name: "Jonathan R. Caldwell",
    title: "Managing Partner",
    specialty: "Corporate Law & M&A",
    bio: "Harvard Law. 30+ years leading complex corporate transactions and high-stakes litigation across Fortune 500 companies.",
    initials: "JC",
  },
  {
    name: "Victoria S. Chen",
    title: "Senior Partner",
    specialty: "Civil Litigation",
    bio: "Yale Law. Recovered over $120M for clients in commercial disputes and class action lawsuits nationwide.",
    initials: "VC",
  },
  {
    name: "Marcus D. Williams",
    title: "Partner",
    specialty: "Criminal Defense",
    bio: "Georgetown Law. Former federal prosecutor with a 94% acquittal rate in criminal defense cases.",
    initials: "MW",
  },
  {
    name: "Elena M. Vasquez",
    title: "Partner",
    specialty: "Family Law & Estate Planning",
    bio: "Stanford Law. Recognized as a Top 40 Under 40 attorney with expertise in high-net-worth family matters.",
    initials: "EV",
  },
];

export default function Attorneys() {
  return (
    <section id="attorneys" className="py-24 bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold-500 uppercase tracking-[0.25em] text-sm mb-3">
            Our Team
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-white font-bold">
            Meet Our Attorneys
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-6" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {attorneys.map((a) => (
            <div
              key={a.name}
              className="group text-center"
            >
              {/* Avatar placeholder */}
              <div className="w-40 h-40 mx-auto mb-6 bg-navy-800 border-2 border-gold-500/30 group-hover:border-gold-500 transition-colors flex items-center justify-center rounded-sm">
                <span className="text-3xl font-display text-gold-500/60 group-hover:text-gold-400 transition-colors">
                  {a.initials}
                </span>
              </div>
              <h3 className="font-display text-xl text-white font-semibold">
                {a.name}
              </h3>
              <p className="text-gold-400 text-sm uppercase tracking-wide mt-1">
                {a.title}
              </p>
              <p className="text-gold-600 text-xs uppercase tracking-wide mt-0.5">
                {a.specialty}
              </p>
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                {a.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
