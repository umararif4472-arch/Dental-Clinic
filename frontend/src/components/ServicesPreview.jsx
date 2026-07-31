import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import SmileArc from "./SmileArc";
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
    <section className="bg-ivory py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-heading font-semibold mb-3">Our Services</h2>
          <SmileArc className="w-28 h-3 mx-auto mb-4" />
          <p className="text-slate-600">Comprehensive dental care under one roof.</p>
        </Reveal>

        {loading && <p className="text-center text-slate-500">Loading services...</p>}
        {error && (
          <p className="text-center text-red-500">
            Could not load services. Please try again later.
          </p>
        )}
        {!loading && !error && services.length === 0 && (
          <p className="text-center text-slate-500">No services available yet.</p>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service, i) => (
              <Reveal key={service.id} delay={i * 80}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group block bg-white rounded-2xl p-7 border border-primary-600/5 hover:border-coral-400 hover:-translate-y-1 transition-all duration-300 text-left"
                >
                  <span className="font-heading font-semibold text-lg text-primary-700 group-hover:text-coral-600 transition-colors">
                    {service.name}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/services"
            className="text-primary-700 font-semibold hover:text-coral-600 transition"
          >
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}