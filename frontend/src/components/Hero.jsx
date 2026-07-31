import { Link } from "react-router-dom";
import SmileArc from "./SmileArc";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="bg-ivory overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 grid md:grid-cols-5 gap-12 items-start">
        <div className="md:col-span-3 md:pt-8">
          <Reveal delay={0}>
            <span className="inline-block text-coral-600 font-medium text-sm tracking-wide uppercase mb-4">
              Modern Dental Care
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-5xl md:text-6xl font-heading font-semibold leading-[1.1] mb-3">
              Your Smile
              <br />
              Deserves the Best Care
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <SmileArc className="w-40 h-4 mb-6" />
          </Reveal>

          <Reveal delay={250}>
            <p className="text-slate-600 text-lg mb-10 max-w-md">
              Professional, compassionate dental care for healthy and confident smiles —
              in a space designed to put you at ease.
            </p>
          </Reveal>

          <Reveal delay={350}>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/appointment"
                className="bg-coral-500 hover:bg-coral-600 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-sm shadow-coral-500/20"
              >
                Book an Appointment
              </Link>
              <Link
                to="/services"
                className="border border-primary-600/20 hover:border-primary-600 text-primary-700 font-semibold px-7 py-3.5 rounded-full transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                Explore Our Services
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="md:col-span-2 relative">
          <div className="absolute -inset-4 bg-primary-100/60 rounded-[2rem] rotate-3 -z-10" />
          <div className="rounded-[2rem] overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80"
              alt="Modern dental clinic"
              className="w-full h-[360px] md:h-[400px] object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}