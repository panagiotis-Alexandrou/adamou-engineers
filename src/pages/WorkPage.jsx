import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow, Plate } from "../components/BrandMark";
import { CtaBand, Marquee, PageHero, Reveal, SectionHead } from "../components/Blocks";
import Carousel from "../components/Carousel";
import SeoHead from "../components/SeoHead";
import { useCmsContent } from "../hooks/useCmsContent";
import { cssUrl, featured, galleryItems, pad, sorted } from "../utils/content";

function SpecSheet({ project }) {
  const rows = [
    ["Θερμοκρασία", project.temperature],
    ["Διαστάσεις", project.dimensions],
    ["Μόνωση", project.insulation],
    ["Μηχάνημα", project.equipment],
  ].filter(([, value]) => String(value || "").trim());
  if (!rows.length) return null;
  return (
    <dl className="spec-sheet">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function WorkPage() {
  const { settings, projects, brands, testimonials } = useCmsContent();
  const list = sorted(projects);
  const sectors = useMemo(() => ["Όλα", ...new Set(list.map((item) => item.sector).filter(Boolean))], [list]);
  const [sector, setSector] = useState("Όλα");
  const shown = sector === "Όλα" ? list : list.filter((item) => item.sector === sector);
  const slides = featured(projects);
  const quotes = sorted(testimonials);
  const photos = galleryItems(settings);

  return (
    <>
      <SeoHead title="Έργα" description={settings.workIntro} />
      <PageHero eyebrow={settings.workEyebrow} title={settings.workTitle} lede={settings.workIntro} />

      {list.length ? (
        <section className="work-grid-section">
          <div className="wrap">
            <div className="filters" role="toolbar" aria-label="Φίλτρο τομέα">
              {sectors.map((item) => (
                <button key={item} type="button" aria-pressed={sector === item} onClick={() => setSector(item)}>
                  {item}
                </button>
              ))}
            </div>
            <div className="work-grid">
              {shown.map((project, index) => {
                const image = cssUrl(project.image_url);
                const accent = index % 3 === 0 ? "cold" : index % 3 === 1 ? "mid" : "heat";
                return (
                  <Reveal key={project.id} as="article" id={project.id} className="work-card">
                    {image ? <img src={image} alt="" /> : <Plate accent={accent} />}
                    <div>
                      <span>
                        {project.sector}
                        {project.year ? ` · ${project.year}` : ""}
                      </span>
                      <h2>{project.title}</h2>
                      <p>{project.summary}</p>
                      <SpecSheet project={project} />
                      {project.description ? (
                        <details>
                          <summary>Η δουλειά</summary>
                          <p>{project.description}</p>
                        </details>
                      ) : null}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        <p className="wrap empty-note">Τα έργα θα εμφανιστούν εδώ μόλις προστεθούν στο γραφείο ύλης.</p>
      )}

      {slides.length ? (
        <>
          <SectionHead index="02" eyebrow="Επιλογή" title="Ανά τομέα." />
          <Carousel
            items={slides}
            label="Επιλεγμένα έργα"
            renderItem={(project, index) => {
              const image = cssUrl(project.image_url);
              const accent = index % 3 === 0 ? "cold" : index % 3 === 1 ? "mid" : "heat";
              return (
                <article className={`work-slide accent-${accent}`}>
                  {image ? <img src={image} alt="" /> : <Plate accent={accent} />}
                  <div className="work-slide-copy">
                    <span>
                      {pad(index + 1)} · {project.sector}
                    </span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </div>
                </article>
              );
            }}
          />
        </>
      ) : null}

      <section className="brand-block">
        <SectionHead eyebrow="Τομείς" title={settings.brandsTitle} lede={settings.brandsIntro} />
        <Marquee items={sorted(brands)} label={settings.brandsTitle || "Τομείς"} />
      </section>

      {quotes.length ? (
        <section>
          <SectionHead eyebrow="Κριτήρια" title={settings.testimonialsTitle} lede={settings.testimonialsIntro} />
          <Carousel
            className="carousel-quotes"
            items={quotes}
            label="Κριτήρια"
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
          label="Φωτογραφίες"
          renderItem={(photo) => (
            <figure>
              <img src={photo.src} alt={photo.caption || "Φωτογραφία εγκατάστασης"} />
              {photo.caption ? <figcaption>{photo.caption}</figcaption> : null}
            </figure>
          )}
        />
      ) : null}

      <CtaBand
        title="Παρόμοιος χώρος;"
        text="Πείτε μας τον τομέα και τι πρέπει να κρατήσει. Θα πούμε καθαρά αν είναι δουλειά μας."
        secondary={
          <Link className="btn btn-ghost" to="/services">
            Υπηρεσίες <Arrow />
          </Link>
        }
      />
    </>
  );
}
