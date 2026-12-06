import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, PhotoSlot } from "../components/ui";
import { useSiteContent } from "../hooks/useSiteContent";
import { media } from "../data/site";

const offers = [
  ["Design & Selection", "Μελέτη και επιλογή κατάλληλου εξοπλισμού."],
  ["Installation", "Ολοκληρωμένες εγκαταστάσεις εμπορικής ψύξης."],
  ["Renovations & Upgrades", "Εκσυγχρονισμός υφιστάμενων εγκαταστάσεων."],
  ["After-Sales Support", "Συντήρηση και συνεχής τεχνική υποστήριξη."],
];

export default function CommercialPage() {
  const { projects } = useSiteContent();
  const jobs = projects.filter((item) => item.filter === "Commercial Refrigeration");

  return (
    <>
      <SeoHead title="Commercial Refrigeration" description="Εγκαταστάσεις εμπορικής ψύξης για υπεραγορές, αρτοποιεία, ζαχαροπλαστεία και λιανική τροφίμων." />
      <PageIntro
        kicker="Commercial Refrigeration"
        title="Preserving Quality. Supporting Your Business."
        lede="Προσφέρουμε ολοκληρωμένες εγκαταστάσεις εμπορικής ψύξης για υπεραγορές, σούπερ μάρκετ, αρτοποιεία, ζαχαροπλαστεία και επιχειρήσεις λιανικής πώλησης τροφίμων. Αναλαμβάνουμε την εγκατάσταση ψυγείων προβολής, βιτρινών συντήρησης και καταψυκτών, συνδυάζοντας την προστασία των προϊόντων με την αισθητική του χώρου και την ενεργειακή αποδοτικότητα."
      />
      <section className="section">
        <div className="wrap">
          <div className="project-grid">
            <PhotoSlot label="Drinks display" src={media.commercial} />
            <PhotoSlot label="Butcher display" src="/media/display-butcher.jpeg" />
            <PhotoSlot label="Cake display" src={media.bakery} />
          </div>
          <h2 style={{ marginTop: "1.4rem" }}>What We Offer</h2>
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
          <h2 className="energy">Efficiency That Makes a Difference</h2>
          <El style={{ marginTop: "0.7rem" }}>
            Η επιλογή σύγχρονου ψυκτικού εξοπλισμού και προηγμένων συστημάτων ελέγχου συμβάλλει στη μείωση της καθημερινής κατανάλωσης ενέργειας και του λειτουργικού κόστους.
          </El>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Completed Projects</h2>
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
