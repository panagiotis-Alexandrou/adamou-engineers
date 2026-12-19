import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, PhotoSlot, TextLink } from "../components/ui";
import { media } from "../data/site";

export default function MechanicalPage() {
  return (
    <>
      <SeoHead />
      <PageIntro
        kicker="Μηχανολογικά"
        title="Μηχανολογικές εγκαταστάσεις στην Κύπρο"
        lede="Κλιματισμός και θέρμανση για κατοικίες και επαγγελματικούς χώρους στην Κύπρο, με έμφαση στην άνεση, στην κατανάλωση και στη μακροχρόνια λειτουργία."
      />
      <section className="section">
        <div className="wrap cards cards-2">
          <article className="card">
            <PhotoSlot compact label="Outdoor condensers" src={media.air} />
            <h3>Κλιματισμός</h3>
            <El>Άνεση σε κάθε εποχή.</El>
            <TextLink to="/mechanical/air-conditioning">Explore</TextLink>
          </article>
          <article className="card">
            <PhotoSlot compact label="Underfloor heating" src={media.heating} />
            <h3>Θέρμανση</h3>
            <El>Σύγχρονες και αποδοτικές λύσεις θέρμανσης.</El>
            <TextLink to="/mechanical/heating">Explore</TextLink>
          </article>
        </div>
      </section>
      <Cta title="A building that has to stay comfortable." text="Πείτε μας τον χώρο, την εποχή και το σύστημα που σκέφτεστε." />
    </>
  );
}
