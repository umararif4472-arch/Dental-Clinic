import SEO from "../components/SEO";
import SmileArc from "../components/SmileArc";

export default function About() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-20">
      <SEO
        title="About Us"
        description="Learn about SmileCare Dental Clinic, our mission, and our patient-focused approach."
      />

      <div className="text-center mb-10">
        <span className="inline-block text-coral-600 font-medium text-sm tracking-wide uppercase mb-3">
          Who We Are
        </span>
        <h1 className="text-4xl md:text-5xl font-heading font-semibold mb-3">
          About SmileCare Dental Clinic
        </h1>
        <SmileArc className="w-28 h-3 mx-auto" />
      </div>

      <div className="rounded-2xl overflow-hidden shadow-sm mb-12">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000&q=80"
          alt="Clinic interior"
          className="w-full h-72 object-cover"
        />
      </div>

      <div className="space-y-8 text-slate-600 leading-relaxed">
        <p>
          [Placeholder] SmileCare Dental Clinic is committed to providing professional,
          compassionate dental care in a comfortable and welcoming environment. This
          content will be replaced with the client's real clinic introduction.
        </p>

        <div className="bg-sage rounded-2xl p-6">
          <h2 className="text-xl font-heading font-semibold text-primary-700 mb-2">
            Our Mission
          </h2>
          <p>
            [Placeholder] To help every patient achieve a healthy, confident smile
            through modern dental care and a patient-first approach.
          </p>
        </div>

        <div className="bg-sage rounded-2xl p-6">
          <h2 className="text-xl font-heading font-semibold text-primary-700 mb-2">
            Our Approach
          </h2>
          <p>
            [Placeholder] We combine modern techniques with a friendly, patient-focused
            experience — because dental visits should feel comfortable, not stressful.
          </p>
        </div>
      </div>
    </section>
  );
}