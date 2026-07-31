import { Helmet } from "react-helmet-async";

export default function SEO({ title, description }) {
  const fullTitle = `${title} | SmileCare Dental Clinic`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
}