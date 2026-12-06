import { Link } from "react-router-dom";
import HeroCarousel from "../components/HeroCarousel";
import SeoHead from "../components/SeoHead";
import { Cta, El, PhotoSlot, Reveal, TextLink } from "../components/ui";
import { useSiteContent } from "../hooks/useSiteContent";
import { media, reasons } from "../data/site";

export default function HomePage() {
  const { projects, galleries } = useSiteContent();
  const featured = projects.filter((item) => item.featured);
  const preview = [galleries[0]?.shots?.[0], galleries[0]?.shots?.[3], galleries[1]?.shots?.[3]].filter(Boolean);

  return (
    <>
      <SeoHead
        title="Refrigeration & Mechanical Installations"
        description="Adamou Engineers. Επαγγελματική ψύξη και μηχανολογικές εγκαταστάσεις στην Κύπρο, με 35 χρόνια εμπειρίας."
      />
      <HeroCarousel />

      <section className="section band">
        <Reveal>
        <div className="wrap split">
          <div className="stack">
            <p className="kicker">Welcome to Adamou Engineers</p>
            <h2>35 Years of Experience. Continuous Development.</h2>
            <El>35 χρόνια εμπειρίας. Συνεχής εξέλιξη.</El>
            <El>
              Η Adamou Engineers είναι μια οικογενειακή επιχείρηση με 35 χρόνια παρουσίας στην κυπριακή αγορά, με εξειδίκευση στην επαγγελματική ψύξη και στις μηχανολογικές εγκαταστάσεις.
            </El>
            <El>
              Συνδυάζοντας την κατασκευαστική τεχνογνωσία με τη σύγχρονη τεχνολογία, προσφέρουμε ολοκληρωμένες λύσεις με έμφαση στην ποιότητα, στην ενεργειακή απόδοση και στην αξιοπιστία.
            </El>
            <TextLink to="/about">Discover Our Company</TextLink>
          </div>
          <PhotoSlot label="Ceiling ducts" src={media.company} />
        </div>
        </Reveal>
      </section>

      <section className="section">
        <Reveal>
        <div className="wrap">
          <div className="section-head">
            <h2>Our Expertise</h2>
          </div>
          <div className="cards cards-2">
            <article className="card">
              <PhotoSlot compact label="Cold room" src={media.cold} />
              <h3>Refrigeration</h3>
              <El>Ολοκληρωμένες λύσεις επαγγελματικής ψύξης που προστατεύουν τα προϊόντα και υποστηρίζουν την καθημερινή λειτουργία της επιχείρησής σας.</El>
              <TextLink to="/refrigeration">Explore Refrigeration</TextLink>
            </article>
            <article className="card">
              <PhotoSlot compact label="Outdoor condensers" src={media.air} />
              <h3>Mechanical Installations</h3>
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
          <h2>Why Choose Us</h2>
          <div className="stats" style={{ marginTop: "1.2rem" }}>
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
              <h2>Featured Projects</h2>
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

      <section className="section band">
        <Reveal>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Trusted by Our Clients</h2>
              <El>Η εμπιστοσύνη των πελατών μας αποτελεί τη σημαντικότερη αναγνώριση της δουλειάς μας.</El>
            </div>
            <TextLink to="/clients">View Our Clients</TextLink>
          </div>
          <div className="project-grid">
            {preview.map((shot) => (
              <PhotoSlot key={shot.src} label={shot.label} src={shot.src} />
            ))}
          </div>
        </div>
        </Reveal>
      </section>

      <Cta title="Let's Discuss Your Next Project." text="Είτε σχεδιάζετε μια νέα εγκατάσταση είτε χρειάζεστε αναβάθμιση ή τεχνική υποστήριξη, είμαστε στη διάθεσή σας." />
    </>
  );
}
