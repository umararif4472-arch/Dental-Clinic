import { useEffect, useState } from "react";
import api from "../services/api";
import SEO from "../components/SEO";
import SmileArc from "../components/SmileArc";
import Reveal from "../components/Reveal";

export default function FAQs() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    api
      .get("/faqs/")
      .then((res) => setFaqs(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="max-w-3xl mx-auto px-4 py-20">
      <SEO
        title="FAQs"
        description="Answers to common questions about our dental services and appointments."
      />

      <Reveal className="text-center mb-14">
        <span className="inline-block text-coral-600 font-medium text-sm tracking-wide uppercase mb-3">
          Got Questions?
        </span>
        <h1 className="text-4xl md:text-5xl font-heading font-semibold mb-3">
          Frequently Asked Questions
        </h1>
        <SmileArc className="w-28 h-3 mx-auto" />
      </Reveal>

      {loading && <p className="text-center text-slate-500">Loading...</p>}
      {error && <p className="text-center text-red-500">Could not load FAQs.</p>}
      {!loading && !error && faqs.length === 0 && (
        <p className="text-center text-slate-500">No FAQs available yet.</p>
      )}

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <Reveal key={faq.id} delay={i * 60}>
            <div className="bg-white border border-primary-600/5 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full text-left px-5 py-4 font-medium text-primary-700 flex justify-between items-center"
              >
                {faq.question}
                <span className={`text-coral-500 transition-transform duration-300 ${openId === faq.id ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              {openId === faq.id && (
                <div className="px-5 pb-4 text-slate-600 text-sm animate-fade-in-up">
                  {faq.answer}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}