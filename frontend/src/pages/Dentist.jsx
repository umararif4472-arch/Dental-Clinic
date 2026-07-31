import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import SEO from "../components/SEO";
import SmileArc from "../components/SmileArc";
import Reveal from "../components/Reveal";

export default function Dentist() {
  const [dentists, setDentists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get("/dentists/")
      .then((res) => setDentists(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="max-w-4xl mx-auto px-4 py-20">
      <SEO
        title="Our Dentist"
        description="Meet our qualified dental team dedicated to your oral health."
      />

      <Reveal className="text-center mb-14">
        <span className="inline-block text-coral-600 font-medium text-sm tracking-wide uppercase mb-3">
          Meet the Team
        </span>
        <h1 className="text-4xl md:text-5xl font-heading font-semibold mb-3">
          Meet Our Dentist
        </h1>
        <SmileArc className="w-28 h-3 mx-auto" />
      </Reveal>

      {loading && <p className="text-center text-slate-500">Loading...</p>}
      {error && (
        <p className="text-center text-red-500">Could not load dentist profile.</p>
      )}
      {!loading && !error && dentists.length === 0 && (
        <p className="text-center text-slate-500">
          Dentist profile will be added soon.
        </p>
      )}

      {dentists.map((d) => (
        <Reveal key={d.id}>
          <div className="bg-white border border-primary-600/5 rounded-2xl p-8 shadow-sm grid md:grid-cols-3 gap-8">
            <div className="rounded-xl overflow-hidden bg-sage h-56 md:h-full">
              {d.photo ? (
                <img src={d.photo} alt={d.full_name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                  Photo coming soon
                </div>
              )}
            </div>
            <div className="md:col-span-2">
              <h2 className="text-2xl font-heading font-semibold text-primary-700">{d.full_name}</h2>
              <p className="text-coral-600 font-medium mb-4">{d.title}</p>
              <p className="text-slate-600 mb-4">{d.biography}</p>
              {d.qualifications && (
                <p className="text-sm text-slate-500 mb-1">
                  <strong>Qualifications:</strong> {d.qualifications}
                </p>
              )}
              {d.experience_years && (
                <p className="text-sm text-slate-500 mb-4">
                  <strong>Experience:</strong> {d.experience_years} years
                </p>
              )}
              <Link
                to="/appointment"
                className="inline-block bg-coral-500 hover:bg-coral-600 text-white font-semibold px-6 py-2.5 rounded-full transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}