import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow, Plate } from "../components/BrandMark";
import { CtaBand, Marquee, Principles, Reveal, SectionHead, Stats } from "../components/Blocks";
import Carousel from "../components/Carousel";
import SeoHead from "../components/SeoHead";
const ThermalField = lazy(() => import("../components/ThermalScene"));
import { useCmsContent } from "../hooks/useCmsContent";
import { useScrollY } from "../hooks/useScrollY";
import { cssUrl, featured, galleryItems, pad, sorted, statItems } from "../utils/content";

export default function HomePage() {
  const { settings, services, projects, testimonials, brands } = useCmsContent();
  const y = useScrollY();
  const heroRef = useRef(null);
  const [heroOn, setHeroOn] = useState(true);
  const serviceCards = featured(services, 4);
  const slides = featured(projects);
  const quotes = sorted(testimonials);
  const photos = galleryItems(settings);

  useEffect(() => {
    const node = heroRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => setHeroOn(entry.isIntersecting), { threshold: 0.08 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <SeoHead title="Refrigeration" description={settings.heroIntro} />
      <section className="hero" ref={heroRef}>
        <div className="hero-canvas" aria-hidden="true">
          <Suspense fallback={null}>
            <ThermalField scroll={Math.min(y / 700, 1)} active={heroOn} />
          </Suspense>
        </div>
        <div className="wrap hero-copy">
          <p className="eyebrow">{settings.heroEyebrow}</p>
          <h1>
            {settings.heroTitle}
            <span>{settings.heroAccent}</span>
          </h1>
          <p className="lede">{settings.heroIntro}</p>
          <div className="hero-actions">
            <Link className="btn btn-fill" to="/contact">
              Request a visit <Arrow />
            </Link>
            <Link className="btn btn-ghost" to="/work">
              See the work <Arrow />
            </Link>
          </div>
          {settings.heroNote ? <p className="hero-note">{settings.heroNote}</p> : null}
        </div>
      </section>

      <Marquee items={sorted(brands)} label={settings.brandsTitle || "Sectors"} />
      <Stats items={statItems(settings)} />

      <section className="manifesto">
        <div className="wrap manifesto-grid">
          <Reveal>
            <p className="eyebrow">{settings.aboutEyebrow}</p>
            <h2>{settings.aboutTitle}</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="lede">{settings.aboutText}</p>
            <Link className="text-link" to="/about">
              About the practice <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      {serviceCards.length ? (
        <section className="home-services">
          <SectionHead
            index="02"
            eyebrow={settings.servicesEyebrow}
            title={settings.servicesTitle}
            lede={settings.servicesIntro}
            action={
              <Link className="text-link" to="/services">
                All services <Arrow />
              </Link>
            }
          />
          <div className="wrap service-stage">
            {serviceCards[0] ? (
              <Reveal className={`service-lead accent-${serviceCards[0].accent || "cold"}`}>
                <Link to={`/services#${serviceCards[0].id}`}>
                  <span>01</span>
                  <h3>{serviceCards[0].name}</h3>
                  <p>{serviceCards[0].summary}</p>
                  <em>
                    Open <Arrow />
                  </em>
                </Link>
              </Reveal>
            ) : null}
            <div className="service-stack">
              {serviceCards.slice(1).map((service, index) => (
                <Reveal key={service.id} delay={index * 60}>
                  <Link className={`service-row accent-${service.accent || "cold"}`} to={`/services#${service.id}`}>
                    <span>{pad(index + 2)}</span>
                    <strong>{service.name}</strong>
                    <p>{service.summary}</p>
                    <Arrow />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {slides.length ? (
        <section className="home-work">
          <SectionHead
            index="03"
            eyebrow={settings.workEyebrow}
            title="Work across the floor."
            lede={settings.workIntro}
            action={
              <Link className="text-link" to="/work">
                The full list <Arrow />
              </Link>
            }
          />
          <Carousel
            items={slides}
            label="Selected work"
            renderItem={(project, index) => {
              const image = cssUrl(project.image_url);
              const accent = index % 3 === 0 ? "cold" : index % 3 === 1 ? "mid" : "heat";
              return (
                <article className={`work-slide accent-${accent}`} id={`home-${project.id}`}>
                  {image ? <img src={image} alt="" /> : <Plate accent={accent} />}
                  <div className="work-slide-copy">
                    <span>
                      {pad(index + 1)} · {project.sector}
                    </span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <Link className="text-link" to={`/work#${project.id}`}>
                      Open the note <Arrow />
                    </Link>
                  </div>
                </article>
              );
            }}
          />
        </section>
      ) : null}

      <Principles settings={settings} />

      {quotes.length ? (
        <section className="home-quotes">
          <SectionHead index="04" eyebrow="Standards" title={settings.testimonialsTitle} lede={settings.testimonialsIntro} />
          <Carousel
            className="carousel-quotes"
            items={quotes}
            label="Standards"
            renderItem={(item) => (
              <blockquote>
                <p>{item.quote}</p>
                <footer>
                  <strong>{item.author}</strong>
                  <span>
                    {item.role}
                    {item.sector ? ` · ${item.sector}` : ""}
                  </span>
                </footer>
              </blockquote>
            )}
          />
        </section>
      ) : null}

      {photos.length ? (
        <Carousel
          className="carousel-photos"
          items={photos}
          label="Photographs"
          renderItem={(photo) => (
            <figure>
              <img src={photo.src} alt={photo.caption || "Installation photograph"} />
              {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
            </figure>
          )}
        />
      ) : null}

      <CtaBand
        title="Bring us the room."
        text="A cold room, a line of cabinets, or a plant that needs to use less. Tell us what has to stay in range."
        secondary={
          <Link className="btn btn-ghost" to="/services">
            Browse the services <Arrow />
          </Link>
        }
      />
    </>
  );
}
