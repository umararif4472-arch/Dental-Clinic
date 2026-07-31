import { useState } from "react";
import api from "../services/api";
import SEO from "../components/SEO";
import SmileArc from "../components/SmileArc";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await api.post("/contact/", form);
      setSuccess(true);
    } catch {
      setError("Something went wrong sending your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full border border-primary-600/15 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-coral-400 focus:border-coral-400 bg-white";

  return (
    <section className="max-w-2xl mx-auto px-4 py-20">
      <SEO
        title="Contact Us"
        description="Get in touch with SmileCare Dental Clinic for questions or appointments."
      />

      <div className="text-center mb-10">
        <span className="inline-block text-coral-600 font-medium text-sm tracking-wide uppercase mb-3">
          Get In Touch
        </span>
        <h1 className="text-4xl font-heading font-semibold mb-3">Contact Us</h1>
        <SmileArc className="w-28 h-3 mx-auto mb-4" />
        <p className="text-slate-600">
          Have a question? Send us a message and we'll get back to you.
        </p>
      </div>

      {success ? (
        <div className="bg-sage border border-primary-600/10 rounded-2xl p-10 text-center">
          <h2 className="text-xl font-heading font-semibold text-primary-700 mb-2">Message Sent</h2>
          <p className="text-slate-600">Thank you for reaching out. We'll respond soon.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-primary-600/5 rounded-2xl p-8 space-y-5 shadow-sm">
          {error && (
            <p className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg p-3">{error}</p>
          )}
          <div>
            <label className="block text-sm font-medium mb-1 text-primary-700">Name</label>
            <input type="text" name="name" required value={form.name} onChange={handleChange} className={inputClass} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-primary-700">Email</label>
              <input type="email" name="email" required value={form.email} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-primary-700">Phone (optional)</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} className={inputClass} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-primary-700">Subject</label>
            <input type="text" name="subject" required value={form.subject} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-primary-700">Message</label>
            <textarea name="message" rows="4" required value={form.message} onChange={handleChange} className={inputClass} />
          </div>
          <button type="submit" disabled={submitting}
            className="w-full bg-coral-500 hover:bg-coral-600 text-white font-semibold py-3.5 rounded-full transition disabled:opacity-50">
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      )}
    </section>
  );
}