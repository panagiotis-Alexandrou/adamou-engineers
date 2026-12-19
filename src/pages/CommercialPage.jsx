import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, PhotoSlot } from "../components/ui";
import { useSiteContent } from "../hooks/useSiteContent";
import { matchesFilter, media } from "../data/site";

const offers = [
  ["Μελέτη και επιλογή", "Μελέτη και επιλογή κατάλληλου εξοπλισμού."],
  ["Εγκατάσταση", "Ολοκληρωμένες εγκαταστάσεις εμπορικής ψύξης."],
  ["Αναβαθμίσεις", "Εκσυγχρονισμός υφιστάμενων εγκαταστάσεων."],
  ["Υποστήριξη μετά την παράδοση", "Συντήρηση και συνεχής τεχνική υποστήριξη."],
];

export default function CommercialPage() {
  const { projects } = useSiteContent();
  const jobs = projects.filter((item) => matchesFilter("commercial", item.filter));

  return (
    <>
      <SeoHead />
      <PageIntro
        kicker="Εμπορική ψύξη"
        title="Εμπορική ψύξη για υπεραγορές"
        lede="Εγκαταστάσεις εμπορικής ψύξης στην Κύπρο για υπεραγορές, αρτοποιεία, ζαχαροπλαστεία και καταστήματα τροφίμων. Ψυγεία προβολής, βιτρίνες συντήρησης και καταψύκτες, με προσοχή στον χώρο και στην κατανάλωση."
      />
      <section className="section">
        <div className="wrap">
          <div className="project-grid">
            <PhotoSlot label="Drinks display" src={media.commercial} />
            <PhotoSlot label="Butcher display" src="/media/display-butcher.jpeg" />
            <PhotoSlot label="Cake display" src={media.bakery} />
          </div>
          <h2 style={{ marginTop: "1.4rem" }}>Τι αναλαμβάνουμε</h2>
          <div className="cards cards-4" style={{ marginTop: "1.2rem" }}>
            {offers.map(([title, text]) => (
              <article key={title} className="offer">
                <h3>{title}</h3>
                <El>{text}</El>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section band">
        <div className="wrap narrow">
          <h2 className="energy">Κατανάλωση που φαίνεται στον λογαριασμό</h2>
          <El style={{ marginTop: "0.7rem" }}>
            Η επιλογή σύγχρονου ψυκτικού εξοπλισμού και προηγμένων συστημάτων ελέγχου συμβάλλει στη μείωση της καθημερινής κατανάλωσης ενέργειας και του λειτουργικού κόστους.
          </El>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Ολοκληρωμένα έργα</h2>
          <div className="project-grid" style={{ marginTop: "1.2rem" }}>
            {jobs.map((project) => (
              <Link key={project.slug} className="project-card" to={`/projects/${project.slug}`}>
                <PhotoSlot label={project.title} src={project.image} />
                <h3>{project.title.replace(" Installation", " Project")}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Cta title="A line of cabinets, or a room behind them." text="Πείτε μας τον χώρο και τι πρέπει να μείνει στο εύρος." />
    </>
  );
}
