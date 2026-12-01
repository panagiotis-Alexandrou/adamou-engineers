import { Helmet } from "react-helmet-async";

export default function SeoHead({ title, description }) {
  const full = title ? `${title} · Adamou Engineers` : "Adamou Engineers · Refrigeration & Mechanical Installations";
  const text = description || "Επαγγελματική ψύξη και μηχανολογικές εγκαταστάσεις. 35 χρόνια εμπειρίας στην Κύπρο.";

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
