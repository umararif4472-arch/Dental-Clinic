import SEO from "../components/SEO";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import SmileArc from "../components/SmileArc";

export default function Services() {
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
    <section className="max-w-6xl mx-auto px-4 py-20">
      <SEO
        title="Our Services"
        description="Explore our full range of dental treatments and services."
      />

      <div className="text-center mb-14">
        <span className="inline-block text-coral-600 font-medium text-sm tracking-wide uppercase mb-3">
          What We Offer
        </span>
        <h1 className="text-4xl md:text-5xl font-heading font-semibold mb-3">
          Our Dental Services
        </h1>
        <SmileArc className="w-28 h-3 mx-auto mb-4" />
        <p className="text-slate-600">
          Comprehensive, professional treatments tailored to your needs.
        </p>
      </div>

      {loading && <p className="text-center text-slate-500">Loading services...</p>}
      {error && (
        <p className="text-center text-red-500">
          Something went wrong loading services. Please try again later.
        </p>
      )}
      {!loading && !error && services.length === 0 && (
        <p className="text-center text-slate-500">No services available yet.</p>
      )}

      {!loading && !error && services.length > 0 && (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-primary-600/5 p-7 hover:border-coral-400 hover:-translate-y-1 transition-all duration-200"
            >
              <h3 className="font-heading font-semibold text-lg mb-2 text-primary-700">
                {service.name}
              </h3>
              <p className="text-sm text-slate-600 mb-5">
                {service.short_description}
              </p>
              <Link
                to="/appointment"
                className="text-coral-600 font-semibold text-sm hover:text-coral-700 transition"
              >
                Book Appointment →
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}