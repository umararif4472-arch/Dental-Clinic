import { Link } from "react-router-dom";
import SmileArc from "./SmileArc";
import Reveal from "./Reveal";

const proof = [
  { title: "Experienced care", desc: "Committed to quality treatment" },
  { title: "Modern approach", desc: "Contemporary techniques, better outcomes" },
  { title: "Patient-first", desc: "Your comfort and questions come first" },
];

export default function Hero() {
  return (
    <section className="bg-primary-700 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 pt-16 pb-14 md:pt-24 md:pb-20 grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-3">
          <Reveal delay={0}>
            <p className="flex items-center gap-3 text-coral-400 text-[0.72rem] font-semibold tracking-[0.32em] uppercase mb-7">
              <span className="inline-block w-10 h-px bg-coral-400/70" />
              Modern Dental Care
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-ivory text-6xl md:text-7xl font-heading font-medium leading-[1.02] tracking-tight mb-4">
              Your <em className="italic font-semibold">Smile</em>
              <br />
              Deserves the
              <br />
              Best Care
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <SmileArc className="w-44 h-4 mb-7" />
          </Reveal>

          <Reveal delay={250}>
            <p className="text-primary-100/70 text-lg leading-relaxed mb-10 max-w-md">
              Professional, compassionate dental care for healthy and confident
              smiles — in a space designed to put you at ease.
            </p>
          </Reveal>

          <Reveal delay={350}>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/appointment"
                className="bg-coral-500 hover:bg-coral-600 text-white font-semibold px-8 py-4 rounded-full transition-colors duration-200"
              >
                Book an Appointment
              </Link>
              <Link
                to="/services"
                className="border border-ivory/30 hover:border-ivory text-ivory font-semibold px-8 py-4 rounded-full transition-colors duration-200"
              >
                Explore Our Services
              </Link>
            </div>
          </Reveal>

          <Reveal delay={450}>
            <dl className="grid grid-cols-3 gap-6 mt-14 pt-8 border-t border-white/10 max-w-lg">
              {proof.map((item) => (
                <div key={item.title}>
                  <dt className="font-heading font-semibold text-ivory text-[0.95rem] leading-snug">
                    {item.title}
                  </dt>
                  <dd className="text-primary-100/50 text-xs leading-relaxed mt-1">
                    {item.desc}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="md:col-span-2 relative">
          <div className="rounded-[2rem] overflow-hidden ring-1 ring-white/15 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80"
              alt="Modern dental clinic"
              className="w-full h-[380px] md:h-[460px] object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-6 bg-ivory rounded-2xl px-5 py-3.5 shadow-xl flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-coral-500 shrink-0" />
            <p className="text-sm leading-tight">
              <span className="font-semibold text-primary-700 block">Open Mon–Sat</span>
              <span className="text-slate-500 text-xs">9:00 AM – 5:00 PM</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
