import { Link } from "react-router-dom";
import { Arrow } from "../components/BrandMark";
import { CtaBand, PageHero, Reveal } from "../components/Blocks";
import SeoHead from "../components/SeoHead";
import { useCmsContent } from "../hooks/useCmsContent";
import { pad, sorted } from "../utils/content";

export default function ServicesPage() {
  const { settings, services } = useCmsContent();
  const list = sorted(services);

  return (
    <>
      <SeoHead title="Services" description={settings.servicesIntro} />
      <PageHero eyebrow={settings.servicesEyebrow} title={settings.servicesTitle} lede={settings.servicesIntro} />
      {list.length ? (
        <>
          <nav className="service-index wrap" aria-label="Services">
            {list.map((service, index) => (
              <a key={service.id} href={`#${service.id}`}>
                <span>{pad(index + 1)}</span>
                <strong>{service.name}</strong>
                <em>{service.category}</em>
              </a>
            ))}
          </nav>
          <div className="service-blocks">
            {list.map((service, index) => (
              <article key={service.id} id={service.id} className={`service-block accent-${service.accent || "cold"}`}>
                <div className="wrap service-block-grid">
                  <Reveal>
                    <span>
                      {pad(index + 1)} · {service.category}
                    </span>
                    <h2>{service.name}</h2>
                  </Reveal>
                  <Reveal delay={70}>
                    <p className="lede">{service.summary}</p>
                    <p>{service.description}</p>
                    <Link className="text-link" to={`/contact?interest=${encodeURIComponent(service.name)}`}>
                      Discuss this <Arrow />
                    </Link>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <p className="wrap empty-note">Services will appear here once they are added in the content desk.</p>
      )}
      <CtaBand
        title={settings.serviceTitle}
        text={settings.serviceText}
        label="Ask about service cover"
        secondary={
          <Link className="btn btn-ghost" to="/work">
            See the work <Arrow />
          </Link>
        }
      />
    </>
  );
}
