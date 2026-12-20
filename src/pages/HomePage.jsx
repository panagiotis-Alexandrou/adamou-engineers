import { Link } from "react-router-dom";
import HeroCarousel from "../components/HeroCarousel";
import SeoHead from "../components/SeoHead";
import { Cta, El, PhotoSlot, Reveal, TextLink } from "../components/ui";
import { useSiteContent } from "../hooks/useSiteContent";
import { media, reasons, story } from "../data/site";

export default function HomePage() {
  const { projects } = useSiteContent();
  const featured = projects.filter((item) => item.featured);

  return (
    <>
      <SeoHead />
      <HeroCarousel />

      <section className="section band">
        <Reveal>
        <div className="wrap split">
          <div className="stack">
            <p className="kicker">Adamou Engineers</p>
            <h1>Ψύξη και μηχανολογικές εγκαταστάσεις στην Κύπρο</h1>
            <El>{story[0]}</El>
            <TextLink to="/about">Η εταιρεία</TextLink>
          </div>
          <PhotoSlot label="Αεραγωγοί οροφής" src={media.company} />
        </div>
        </Reveal>
      </section>

      <section className="section">
        <Reveal>
        <div className="wrap">
          <div className="section-head">
            <h2>Η δουλειά μας</h2>
          </div>
          <div className="cards cards-2">
            <article className="card">
              <PhotoSlot compact label="Cold room" src={media.cold} />
              <h3>Επαγγελματική ψύξη</h3>
              <El>Ολοκληρωμένες λύσεις επαγγελματικής ψύξης που προστατεύουν τα προϊόντα και υποστηρίζουν την καθημερινή λειτουργία της επιχείρησής σας.</El>
              <TextLink to="/refrigeration">Explore Refrigeration</TextLink>
            </article>
            <article className="card">
              <PhotoSlot compact label="Outdoor condensers" src={media.air} />
              <h3>Μηχανολογικές εγκαταστάσεις</h3>
              <El>Σύγχρονες μηχανολογικές εγκαταστάσεις για μεγαλύτερη άνεση, λειτουργικότητα και αποδοτική χρήση της ενέργειας.</El>
              <TextLink to="/mechanical">Explore Mechanical Installations</TextLink>
            </article>
          </div>
        </div>
        </Reveal>
      </section>

      <section className="section band">
        <Reveal>
        <div className="wrap">
          <h2>Γιατί Adamou Engineers</h2>
          <div className="stats" style={{ marginTop: "1.2rem" }}>
            <article className="stat">
              <strong>2000+</strong>
              <span className="stat-en">Finished projects</span>
              <El>Ολοκληρωμένα έργα</El>
            </article>
            {reasons.map((item) => {
              const body = (
                <>
                  <strong>{item.value}</strong>
                  <El>{item.label}</El>
                </>
              );
              return item.to ? (
                <Link key={item.value} className={`stat${item.energy ? " energy" : ""}`} to={item.to} style={{ textDecoration: "none" }}>
                  {body}
                </Link>
              ) : (
                <article key={item.value} className={`stat${item.energy ? " energy" : ""}`}>
                  {body}
                </article>
              );
            })}
          </div>
        </div>
        </Reveal>
      </section>

      <section className="section">
        <Reveal>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Επιλεγμένα έργα</h2>
              <El>Η ποιότητα της δουλειάς μας μέσα από τις εγκαταστάσεις μας.</El>
            </div>
            <TextLink to="/projects">View All Projects</TextLink>
          </div>
          <div className="project-grid">
            {featured.map((project) => (
              <Link key={project.slug} className="project-card" to={`/projects/${project.slug}`}>
                <PhotoSlot label={project.homeTitle || project.title} src={project.image} />
                <h3>{project.homeTitle || project.title}</h3>
              </Link>
            ))}
          </div>
        </div>
        </Reveal>
      </section>

      <Cta title="Let's Discuss Your Next Project." text="Είτε ετοιμάζετε μια νέα εγκατάσταση είτε χρειάζεστε αναβάθμιση ή τεχνική υποστήριξη, είμαστε στη διάθεσή σας." />
    </>
  );
}
