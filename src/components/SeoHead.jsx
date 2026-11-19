import { Helmet } from "react-helmet-async";

export default function SeoHead({ title, description }) {
  const full = title ? `${title} · G. Adamou Engineers` : "G. Adamou Engineers · Refrigeration";
  const text = description || "Commercial and industrial refrigeration, cold rooms, installation, and 24/7 service.";

  return (
    <Helmet>
      <title>{full}</title>
      <meta name="description" content={text} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={text} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
}
