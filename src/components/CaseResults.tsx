const results = [
  { amount: "$47.5M", type: "Medical Malpractice", desc: "Landmark verdict for surgical negligence resulting in permanent disability." },
  { amount: "$32.8M", type: "Corporate Fraud", desc: "Settlement for shareholders in securities fraud class action." },
  { amount: "$28.1M", type: "Product Liability", desc: "Jury verdict against manufacturer for defective automotive components." },
  { amount: "$19.4M", type: "Employment Discrimination", desc: "Federal court award in systemic workplace discrimination case." },
  { amount: "$15.2M", type: "Real Estate Dispute", desc: "Recovery in commercial property breach of contract litigation." },
  { amount: "$12.7M", type: "Personal Injury", desc: "Settlement for catastrophic injuries from construction site negligence." },
];

export default function CaseResults() {
  return (
    <section id="results" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold-600 uppercase tracking-[0.25em] text-sm mb-3">
            Proven Track Record
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-navy-950 font-bold">
            Notable Case Results
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-6" />
          <p className="text-gray-500 mt-4 text-sm max-w-xl mx-auto">
            Past results do not guarantee future outcomes. Each case is unique.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((r) => (
            <div
              key={r.type}
              className="bg-white p-8 border-l-4 border-gold-500 shadow-sm hover:shadow-md transition-shadow"
            >
              <p className="text-3xl font-display text-navy-950 font-bold">
                {r.amount}
              </p>
              <p className="text-gold-600 uppercase tracking-wide text-sm font-semibold mt-2">
                {r.type}
              </p>
              <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
