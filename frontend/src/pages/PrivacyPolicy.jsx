import SEO from "../components/SEO";

export default function PrivacyPolicy() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-20">
      <SEO
        title="Privacy Policy"
        description="How SmileCare Dental Clinic collects, uses, and protects your information."
      />

      <h1 className="text-4xl font-heading font-semibold mb-8 text-primary-700">Privacy Policy</h1>

      <div className="space-y-6 text-slate-600 leading-relaxed text-sm">
        <p>
          [Placeholder — to be finalized with client] This Privacy Policy explains how
          SmileCare Dental Clinic collects, uses, and protects the information you provide
          when using this website.
        </p>

        <div>
          <h2 className="text-lg font-heading font-semibold text-primary-700 mb-2">
            Information We Collect
          </h2>
          <p>
            When you book an appointment or contact us, we collect basic details such as
            your name, phone number, email address, and any message or notes you provide.
            We do not collect medical history, diagnoses, or treatment records through this
            website.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-heading font-semibold text-primary-700 mb-2">
            How We Use Your Information
          </h2>
          <p>
            Information submitted through the appointment or contact forms is used solely
            to schedule appointments, respond to inquiries, and communicate with you about
            your visit.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-heading font-semibold text-primary-700 mb-2">
            Data Retention & Security
          </h2>
          <p>
            We take reasonable measures to protect your information. Appointment and
            contact data is retained only as long as necessary for clinic operations.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-heading font-semibold text-primary-700 mb-2">
            Contact Us
          </h2>
          <p>
            If you have questions about this Privacy Policy, please contact us using the
            details on our Contact page.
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