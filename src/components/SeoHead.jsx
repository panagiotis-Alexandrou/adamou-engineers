import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { contact } from "../data/site";
import { fullTitle, resolveMeta, siteOrigin } from "../data/seo";

export default function SeoHead({ title, description, noindex = false }) {
  const { pathname } = useLocation();
  const meta = resolveMeta(pathname);
  const heading = title || meta.title;
  const text = description || meta.description;
  const full = fullTitle(heading);
  const origin = siteOrigin(import.meta.env.VITE_SITE_URL);
  const url = origin ? `${origin}${meta.path === "/" ? "/" : meta.path}` : "";
  const hide = noindex || meta.noindex;

  return (
    <Helmet>
      <html lang="el" />
      <title>{full}</title>
      <meta name="description" content={text} />
      {url ? <link rel="canonical" href={url} /> : null}
      {url ? <meta property="og:url" content={url} /> : null}
      <meta property="og:title" content={full} />
      <meta property="og:description" content={text} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="el_CY" />
      {hide ? <meta name="robots" content="noindex" /> : null}
      {meta.path === "/" ? (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Adamou Engineers",
            description: text,
            areaServed: "Cyprus",
            url: url || undefined,
            telephone: contact.phone.replace(/[^\d+]/g, ""),
            email: contact.email,
            sameAs: [contact.facebook],
            address: {
              "@type": "PostalAddress",
              streetAddress: "Οδός Πάτμου 10",
              postalCode: "8021",
              addressLocality: "Paphos",
              addressCountry: "CY",
            },
          })}
        </script>
      ) : null}
    </Helmet>
  );
}
