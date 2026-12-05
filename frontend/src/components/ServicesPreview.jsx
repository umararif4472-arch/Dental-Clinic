import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Reveal from "./Reveal";

export default function ServicesPreview() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get("/services/")
      .then((res) => setServices(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-sage py-24">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-3 text-coral-600 text-[0.72rem] font-semibold tracking-[0.32em] uppercase mb-4">
              <span className="inline-block w-10 h-px bg-coral-500/70" />
              Our Services
            </p>
            <h2 className="text-4xl md:text-[2.75rem] font-heading font-medium leading-[1.08] tracking-tight text-primary-700">
              Complete care,
              <br />
              under one roof
            </h2>
          </div>
          <Link
            to="/services"
            className="group text-primary-700 font-semibold text-sm tracking-wide hover:text-coral-600 transition-colors"
          >
            View all services
            <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>

        {loading && <p className="text-slate-500">Loading services...</p>}
        {error && (
          <p className="text-red-500">Could not load services. Please try again later.</p>
        )}
        {!loading && !error && services.length === 0 && (
          <p className="text-slate-500">No services available yet.</p>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="border-t border-primary-600/10">
            {services.slice(0, 6).map((service, i) => (
              <Reveal key={service.id} delay={i * 60}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-5 md:gap-8 py-6 border-b border-primary-600/10 px-2 -mx-2 transition-colors duration-300 hover:bg-ivory"
                >
                  <span className="font-heading italic text-coral-500 text-lg w-8">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="font-heading font-semibold text-2xl text-primary-700 group-hover:text-coral-600 transition-colors block leading-snug">
                      {service.name}
                    </span>
                    {service.short_description && (
                      <span className="text-sm text-slate-600 leading-relaxed block mt-1 max-w-xl">
                        {service.short_description}
                      </span>
                    )}
                  </span>
                  <span className="text-primary-700 text-xl transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-coral-600">
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
