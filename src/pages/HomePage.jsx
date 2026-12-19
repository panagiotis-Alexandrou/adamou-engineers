import { Link } from "react-router-dom";
import HeroCarousel from "../components/HeroCarousel";
import SeoHead from "../components/SeoHead";
import { Cta, El, PhotoSlot, Reveal, TextLink } from "../components/ui";
import { useSiteContent } from "../hooks/useSiteContent";
import { media, reasons } from "../data/site";

export default function HomePage() {
  const { projects, settings } = useSiteContent();
  const featured = projects.filter((item) => item.featured);
  const counts = [
    { value: settings.clientsValue, en: "Clients", label: "Πελάτες" },
    { value: settings.projectsValue, en: "Finished projects", label: "Ολοκληρωμένα έργα" },
  ];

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
            {counts.map((item) => (
              <article key={item.en} className="stat">
                <strong>{item.value || "—"}</strong>
                <span className="stat-en">{item.en}</span>
                <El>{item.label}</El>
              </article>
            ))}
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

      <Cta title="Let's Discuss Your Next Project." text="Είτε σχεδιάζετε μια νέα εγκατάσταση είτε χρειάζεστε αναβάθμιση ή τεχνική υποστήριξη, είμαστε στη διάθεσή σας." />
    </>
  );
}
