import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, PhotoSlot } from "../components/ui";
import { media } from "../data/site";

const systems = [
  ["VRF Systems", "Ανεξάρτητος έλεγχος θερμοκρασίας σε διαφορετικούς χώρους και προσαρμογή της ισχύος στις πραγματικές ανάγκες του κτιρίου."],
  ["Split & Multi-Split Systems", "Ευέλικτες λύσεις κλιματισμού για έναν ή περισσότερους χώρους."],
  ["Ducted Systems", "Κρυφός κλιματισμός μέσω αεραγωγών, με ομοιόμορφη κατανομή αέρα και διακριτική αισθητική."],
  ["Cassette Units", "Μονάδες οροφής για αποτελεσματική κατανομή του αέρα και εξοικονόμηση χώρου."],
];

const points = [
  ["Energy Efficiency", "Ενεργειακή αποδοτικότητα"],
  ["Precise Temperature Control", "Ακριβής έλεγχος θερμοκρασίας"],
  ["Quiet Operation", "Αθόρυβη λειτουργία"],
  ["Flexibility and Independence", "Ευελιξία και αυτονομία"],
];

export default function AirPage() {
  return (
    <>
      <SeoHead title="Air Conditioning" description="Συστήματα κλιματισμού VRF, split, αεραγωγών και μονάδων οροφής." />
      <PageIntro
        kicker="Air Conditioning"
        title="Comfort in Every Season"
        lede="Σχεδιάζουμε και εγκαθιστούμε σύγχρονα συστήματα κλιματισμού, προσαρμοσμένα στις θερμικές απαιτήσεις και στην αρχιτεκτονική κάθε χώρου."
      />
      <section className="section">
        <div className="wrap">
          <div className="project-grid">
            <PhotoSlot label="Outdoor condensers" src={media.air} />
            <PhotoSlot label="Ceiling ducts" src={media.ducts} />
            <PhotoSlot label="Rooftop units" src="/media/rooftop-units.jpeg" />
          </div>
          <h2 style={{ marginTop: "1.4rem" }}>Our Air Conditioning Systems</h2>
          <div className="cards cards-2" style={{ marginTop: "1.2rem" }}>
            {systems.map(([title, text]) => (
              <article key={title} className="card">
                <h3>{title}</h3>
                <El>{text}</El>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section band">
        <div className="wrap narrow">
          <h2>Designed for Better Comfort</h2>
          <div className="list">
            {points.map(([title, text]) => (
              <div key={title}>
                <strong>{title}</strong>
                <span lang="el">{text}</span>
              </div>
            ))}
          </div>
          <El className="energy" style={{ display: "block", marginTop: "1rem" }}>
            Η σωστή διαστασιολόγηση και η αξιοποίηση τεχνολογίας Inverter συμβάλλουν στον περιορισμό της περιττής ενεργειακής κατανάλωσης.
          </El>
        </div>
      </section>
      <Cta title="Tell us about the rooms." text="Ένας χώρος ή ένα ολόκληρο κτίριο. Θα πούμε ποιο σύστημα ταιριάζει." />
    </>
  );
}
