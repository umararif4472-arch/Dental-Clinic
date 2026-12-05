import Hero from "../components/Hero";
import TrustHighlights from "../components/TrustHighlights";
import TeethChart from "../components/TeethChart";
import ServicesPreview from "../components/ServicesPreview";
import SEO from "../components/SEO";

export default function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="Professional, compassionate dental care for healthy and confident smiles. Book your appointment today."
      />
      <Hero />
      <TrustHighlights />
      <TeethChart />
      <ServicesPreview />
    </>
  );
}