import SEO from "../components/SEO";

export default function Terms() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-20">
      <SEO
        title="Terms & Disclaimer"
        description="Terms of use and medical disclaimer for SmileCare Dental Clinic's website."
      />

      <h1 className="text-4xl font-heading font-semibold mb-8 text-primary-700">Terms & Disclaimer</h1>

      <div className="space-y-6 text-slate-600 leading-relaxed text-sm">
        <p>
          [Placeholder — to be finalized with client] Please read the following terms
          carefully before using this website or requesting an appointment.
        </p>

        <div>
          <h2 className="text-lg font-heading font-semibold text-primary-700 mb-2">
            General Information Only
          </h2>
          <p>
            Content on this website is for general informational purposes only and does
            not constitute professional dental advice, diagnosis, or treatment.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-heading font-semibold text-primary-700 mb-2">
            Appointment Requests
          </h2>
          <p>
            Submitting an appointment request through this website does not guarantee an
            appointment. All requests are subject to confirmation by clinic staff.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-heading font-semibold text-primary-700 mb-2">
            Not a Substitute for Professional Care
          </h2>
          <p>
            This website is not a substitute for an in-person dental evaluation. If you
            are experiencing a dental emergency, please contact the clinic directly by
            phone or seek immediate medical attention.
          </p>
        </div>

        <p className="text-xs text-slate-400 pt-4 border-t border-primary-600/10">
          This is placeholder content and must be reviewed and finalized according to
          applicable local law before the site goes live.
        </p>
      </div>
    </section>
  );
}