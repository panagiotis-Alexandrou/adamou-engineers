import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, SystemRow } from "../components/ui";

const systems = [
  {
    title: "Συστήματα VRF",
    text: "Ανεξάρτητος έλεγχος θερμοκρασίας σε διαφορετικούς χώρους και προσαρμογή της ισχύος στις πραγματικές ανάγκες του κτιρίου.",
    src: "/media/condensers-wall.jpeg",
    label: "Εξωτερικές μονάδες",
  },
  {
    title: "Split και multi-split",
    text: "Ευέλικτες λύσεις κλιματισμού για έναν ή περισσότερους χώρους.",
    src: "/media/split-indoor.jpg",
    label: "Επιτοίχια μονάδα split",
  },
  {
    title: "Κλιματισμός με αεραγωγούς",
    text: "Κρυφός κλιματισμός μέσω αεραγωγών, με ομοιόμορφη κατανομή αέρα και διακριτική αισθητική.",
    src: "/media/ceiling-ducts.jpeg",
    label: "Αεραγωγοί οροφής",
  },
  {
    title: "Μονάδες οροφής",
    text: "Μονάδες οροφής για αποτελεσματική κατανομή του αέρα και εξοικονόμηση χώρου.",
    src: "/media/cassette-ceiling.jpg",
    label: "Μονάδα οροφής τύπου κασέτας",
  },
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
      <SeoHead />
      <PageIntro
        kicker="Κλιματισμός"
        title="Κλιματισμός στην Κύπρο"
        lede="Συστήματα VRF, split, αεραγωγών και μονάδων οροφής, σχεδιασμένα για τον χώρο και εγκατεστημένα στην Κύπρο."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Συστήματα κλιματισμού</h2>
          <div className="system-list" style={{ marginTop: "1.2rem" }}>
            {systems.map((item) => (
              <SystemRow key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>
      <section className="section band">
        <div className="wrap narrow">
          <h2>Άνεση και κατανάλωση</h2>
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
