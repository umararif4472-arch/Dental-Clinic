import { useEffect, useState } from "react";
import api from "../services/api";
import SEO from "../components/SEO";
import SmileArc from "../components/SmileArc";

export default function Appointment() {
  const [services, setServices] = useState([]);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    patient_name: "",
    patient_phone: "",
    patient_email: "",
    service: "",
    slot: "",
    notes: "",
  });

  useEffect(() => {
    Promise.all([api.get("/services/"), api.get("/appointments/availability/")])
      .then(([servicesRes, slotsRes]) => {
        setServices(servicesRes.data);
        setSlots(slotsRes.data);
      })
      .catch(() => setError("Could not load booking data. Please refresh the page."))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await api.post("/appointments/", form);
      setSuccess(res.data);
    } catch (err) {
      const data = err.response?.data;
      if (data?.slot) {
        setError("This slot was just booked by someone else. Please choose another.");
      } else {
        setError("Something went wrong submitting your request. Please check your details and try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full border border-primary-600/15 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-coral-400 focus:border-coral-400 bg-white";

  if (success) {
    return (
      <section className="max-w-2xl mx-auto px-4 py-24 text-center">
        <SEO title="Appointment Confirmed" description="Your appointment request has been received." />
        <div className="bg-sage border border-primary-600/10 rounded-2xl p-10">
          <SmileArc className="w-24 h-3 mx-auto mb-5" />
          <h1 className="text-2xl font-heading font-semibold mb-3 text-primary-700">
            Appointment Request Submitted
          </h1>
          <p className="text-slate-600 mb-6">
            Thank you, {success.patient_name}. Your appointment request has been received
            and is currently <strong>pending confirmation</strong> from our clinic.
          </p>
          <div className="text-left bg-white rounded-xl p-5 space-y-2 text-sm">
            <p><strong>Reference Number:</strong> {success.reference_number}</p>
            <p><strong>Status:</strong> {success.status}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-2xl mx-auto px-4 py-20">
      <SEO
        title="Book an Appointment"
        description="Schedule your dental appointment online in a few simple steps."
      />

      <div className="text-center mb-10">
        <span className="inline-block text-coral-600 font-medium text-sm tracking-wide uppercase mb-3">
          Schedule Your Visit
        </span>
        <h1 className="text-4xl font-heading font-semibold mb-3">Book an Appointment</h1>
        <SmileArc className="w-28 h-3 mx-auto mb-4" />
        <p className="text-slate-600">
          Fill in your details below and we'll confirm your appointment shortly.
        </p>
      </div>

      {loading && <p className="text-center text-slate-500">Loading booking form...</p>}

      {!loading && (
        <form onSubmit={handleSubmit} className="bg-white border border-primary-600/5 rounded-2xl p-8 space-y-5 shadow-sm">
          {error && (
            <p className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg p-3">
              {error}
            </p>
          )}

          <div>
            <label className="block text-sm font-medium mb-1 text-primary-700">Full Name</label>
            <input
              type="text"
              name="patient_name"
              required
              value={form.patient_name}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-primary-700">Phone Number</label>
              <input
                type="tel"
                name="patient_phone"
                required
                value={form.patient_phone}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-primary-700">Email</label>
              <input
                type="email"
                name="patient_email"
                required
                value={form.patient_email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-primary-700">Service</label>
            <select
              name="service"
              required
              value={form.service}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select a service</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-primary-700">Available Slot</label>
            <select
              name="slot"
              required
              value={form.slot}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select a date & time</option>
              {slots.map((s) => (
                <option key={s.id} value={s.id}>{s.date} — {s.time}</option>
              ))}
            </select>
            {slots.length === 0 && (
              <p className="text-xs text-slate-500 mt-1">
                No slots available right now. Please check back soon.
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-primary-700">Notes (optional)</label>
            <textarea
              name="notes"
              rows="3"
              value={form.notes}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-coral-500 hover:bg-coral-600 text-white font-semibold py-3.5 rounded-full transition disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Request Appointment"}
          </button>
        </form>
      )}
    </section>
  );
}