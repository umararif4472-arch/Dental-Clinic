import Reveal from "./Reveal";

const highlights = [
  { title: "Experienced Dental Care", desc: "Committed to quality treatment for every patient." },
  { title: "Modern Treatment Approach", desc: "Using contemporary techniques for better outcomes." },
  { title: "Patient-Focused Service", desc: "Your comfort and questions always come first." },
  { title: "Comfortable Environment", desc: "A clean, calm space designed to ease dental visits." },
];

export default function TrustHighlights() {
  return (
    <section className="bg-ivory py-24">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal className="mb-14 max-w-xl">
          <p className="flex items-center gap-3 text-coral-600 text-[0.72rem] font-semibold tracking-[0.32em] uppercase mb-4">
            <span className="inline-block w-10 h-px bg-coral-500/70" />
            Why SmileCare
          </p>
          <h2 className="text-4xl md:text-[2.75rem] font-heading font-medium leading-[1.08] tracking-tight text-primary-700">
            Care that puts you at ease
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-4">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div
                className={`px-7 py-2 ${
                  i > 0 ? "md:border-l md:border-primary-600/10" : "md:pl-0"
                }`}
              >
                <span className="font-heading italic text-coral-500 text-xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading font-semibold text-lg mt-4 mb-2 text-primary-700 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
