import { useEffect, useState } from "react";
import api from "../services/api";
import SEO from "../components/SEO";
import SmileArc from "../components/SmileArc";

const STATUS_INFO = {
  pending: {
    label: "Pending",
    note: "Waiting for the doctor to confirm.",
    classes: "bg-amber-100 text-amber-800",
  },
  confirmed: {
    label: "Confirmed",
    note: "Your appointment is confirmed. See you at the clinic!",
    classes: "bg-emerald-100 text-emerald-800",
  },
  completed: {
    label: "Completed",
    note: "This appointment has been completed.",
    classes: "bg-blue-100 text-blue-800",
  },
  cancelled: {
    label: "Cancelled",
    note: "This appointment was cancelled. Please book a new slot.",
    classes: "bg-red-100 text-red-700",
  },
  no_show: {
    label: "No-show",
    note: "This appointment was marked as a no-show.",
    classes: "bg-slate-200 text-slate-700",
  },
};

function TrackAppointment({ initialRef = "", initialPhone = "", auto = false }) {
  const [ref, setRef] = useState(initialRef);
  const [phone, setPhone] = useState(initialPhone);
  const [result, setResult] = useState(null);
  const [trackError, setTrackError] = useState("");
  const [checking, setChecking] = useState(false);

  const check = async (refValue, phoneValue) => {
    setChecking(true);
    setTrackError("");
    setResult(null);
    try {
      const res = await api.post("/appointments/track/", {
        reference_number: refValue,
        patient_phone: phoneValue,
      });
      if (!res.data || !res.data.reference_number) {
        throw new Error("unexpected response");
      }
      setResult(res.data);
    } catch {
      setTrackError("No appointment found for that token and phone number.");
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    if (auto && initialRef && initialPhone) {
      check(initialRef, initialPhone);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, initialRef, initialPhone]);

  const inputClass =
    "w-full border border-primary-600/15 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-coral-400 focus:border-coral-400 bg-white";
  const info = result ? STATUS_INFO[result.status] || STATUS_INFO.pending : null;

  return (
    <div className="bg-white border border-primary-600/10 rounded-2xl p-6 text-left shadow-sm">
      <h2 className="font-heading font-semibold text-lg text-primary-700 mb-1">
        Track your appointment
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Enter your token and the phone number you booked with.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          check(ref, phone);
        }}
        className="grid sm:grid-cols-[1fr_1fr_auto] gap-3"
      >
        <input
          type="text"
          required
          placeholder="Token (e.g. APT-3E19F80E)"
          value={ref}
          onChange={(e) => setRef(e.target.value)}
          className={inputClass}
        />
        <input
          type="tel"
          required
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={inputClass}
        />
        <button
          type="submit"
          disabled={checking}
          className="border border-primary-700 text-primary-700 font-semibold px-6 py-2.5 rounded-full hover:bg-primary-700 hover:text-white transition disabled:opacity-50"
        >
          {checking ? "Checking..." : "Check status"}
        </button>
      </form>

      {trackError && <p className="text-sm text-red-600 mt-3">{trackError}</p>}

      {result && info && (
        <div className="mt-4 bg-sage rounded-xl p-4 text-sm space-y-1.5">
          <p className="flex items-center gap-2 flex-wrap">
            <strong>Token:</strong> {result.reference_number}
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${info.classes}`}>
              {info.label}
            </span>
          </p>
          <p><strong>Service:</strong> {result.service_name || "—"}</p>
          <p>
            <strong>Slot:</strong> {result.slot_date} — {result.slot_time}
          </p>
          <p className="text-slate-600">{info.note}</p>
        </div>
      )}
    </div>
  );
}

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
        <SEO title="Appointment Booked" description="Your appointment token has been generated." />
        <div className="bg-sage border border-primary-600/10 rounded-2xl p-10">
          <SmileArc className="w-24 h-3 mx-auto mb-5" />
          <h1 className="text-2xl font-heading font-semibold mb-3 text-primary-700">
            Appointment Request Submitted
          </h1>
          <p className="text-slate-600 mb-6">
            Thank you, {success.patient_name}. Your token is below — it is
            currently <strong>pending confirmation</strong>. If the doctor is
            free at your slot, he will confirm it.
          </p>
          <div className="bg-white rounded-xl p-5 mb-6">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-1">
              Your Token
            </p>
            <p className="font-heading font-bold text-3xl text-primary-700 tracking-wide">
              {success.reference_number}
            </p>
          </div>
          {success.whatsapp_link && (
            <>
              <a
                href={success.whatsapp_link}
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-[#25D366] hover:bg-[#1eb856] text-white font-semibold px-8 py-3.5 rounded-full transition"
              >
                Get your token on WhatsApp
              </a>
              <p className="text-xs text-slate-500 mt-3 max-w-md mx-auto">
                One tap sends your token to the clinic on WhatsApp — the doctor
                gets your booking there and confirms it if he is free.
              </p>
            </>
          )}
        </div>
        <div className="mt-6">
          <TrackAppointment
            initialRef={success.reference_number}
            initialPhone={success.patient_phone}
            auto
          />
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

      {!loading && (
        <div className="mt-8">
          <TrackAppointment />
        </div>
      )}
    </section>
  );
}