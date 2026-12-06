import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, PhotoSlot, TextLink } from "../components/ui";
import { media } from "../data/site";

export default function MechanicalPage() {
  return (
    <>
      <SeoHead title="Mechanical Installations" description="Μηχανολογικές εγκαταστάσεις για κατοικίες και επαγγελματικούς χώρους. Κλιματισμός και θέρμανση." />
      <PageIntro
        kicker="Mechanical Installations"
        title="Engineering Comfort. Creating Efficiency."
        lede="Προσφέρουμε ολοκληρωμένες μηχανολογικές εγκαταστάσεις για κατοικίες και επαγγελματικούς χώρους, συνδυάζοντας την κατασκευαστική εμπειρία με τη σύγχρονη τεχνολογία. Στόχος μας είναι η δημιουργία ενός άνετου και λειτουργικού περιβάλλοντος, με αποδοτική αξιοποίηση της ενέργειας και μακροχρόνια αξιοπιστία."
      />
      <section className="section">
        <div className="wrap cards cards-2">
          <article className="card">
            <PhotoSlot compact label="Outdoor condensers" src={media.air} />
            <h3>Air Conditioning</h3>
            <El>Άνεση σε κάθε εποχή.</El>
            <TextLink to="/mechanical/air-conditioning">Explore</TextLink>
          </article>
          <article className="card">
            <PhotoSlot compact label="Underfloor heating" src={media.heating} />
            <h3>Heating</h3>
            <El>Σύγχρονες και αποδοτικές λύσεις θέρμανσης.</El>
            <TextLink to="/mechanical/heating">Explore</TextLink>
          </article>
        </div>
      </section>
      <Cta title="A building that has to stay comfortable." text="Πείτε μας τον χώρο, την εποχή και το σύστημα που σκέφτεστε." />
    </>
  );
}
