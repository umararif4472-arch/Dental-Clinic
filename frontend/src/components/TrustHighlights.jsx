import Reveal from "./Reveal";

const highlights = [
  { title: "Experienced Dental Care", desc: "Committed to quality treatment for every patient." },
  { title: "Modern Treatment Approach", desc: "Using contemporary techniques for better outcomes." },
  { title: "Patient-Focused Service", desc: "Your comfort and questions always come first." },
  { title: "Comfortable Environment", desc: "A clean, calm space designed to ease dental visits." },
];

export default function TrustHighlights() {
  return (
    <section className="bg-sage py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="bg-ivory rounded-2xl p-7 border border-primary-600/5 hover:border-coral-400/50 hover:-translate-y-1 transition-all duration-300">
                <span className="text-coral-500 font-heading text-2xl font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading font-semibold text-lg mt-3 mb-2 text-primary-700">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}