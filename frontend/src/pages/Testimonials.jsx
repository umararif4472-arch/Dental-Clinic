import { useEffect, useState } from "react";
import api from "../services/api";
import SEO from "../components/SEO";
import SmileArc from "../components/SmileArc";
import Reveal from "../components/Reveal";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get("/testimonials/")
      .then((res) => setTestimonials(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="max-w-5xl mx-auto px-4 py-20">
      <SEO
        title="Testimonials"
        description="Read what our patients say about their experience at SmileCare Dental Clinic."
      />

      <Reveal className="text-center mb-14">
        <span className="inline-block text-coral-600 font-medium text-sm tracking-wide uppercase mb-3">
          Patient Stories
        </span>
        <h1 className="text-4xl md:text-5xl font-heading font-semibold mb-3">
          Patient Testimonials
        </h1>
        <SmileArc className="w-28 h-3 mx-auto" />
      </Reveal>

      {loading && <p className="text-center text-slate-500">Loading...</p>}
      {error && <p className="text-center text-red-500">Could not load testimonials.</p>}
      {!loading && !error && testimonials.length === 0 && (
        <p className="text-center text-slate-500">No testimonials available yet.</p>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <Reveal key={t.id} delay={i * 100}>
            <div className="bg-white border border-primary-600/5 rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-coral-500 mb-3 text-lg">{"★".repeat(t.rating)}</div>
              <p className="text-slate-600 mb-4 italic">"{t.text}"</p>
              <p className="text-sm font-semibold text-primary-700">— {t.patient_display_name}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}