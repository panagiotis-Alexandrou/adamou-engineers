import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, SystemRow } from "../components/ui";

const systems = [
  {
    title: "VRF Systems",
    text: "Ανεξάρτητος έλεγχος θερμοκρασίας σε διαφορετικούς χώρους και προσαρμογή της ισχύος στις πραγματικές ανάγκες του κτιρίου.",
    src: "/media/condensers-wall.jpeg",
    label: "Outdoor condensers",
  },
  {
    title: "Split & Multi-Split Systems",
    text: "Ευέλικτες λύσεις κλιματισμού για έναν ή περισσότερους χώρους.",
    src: "/media/split-indoor.jpg",
    label: "Wall-mounted split unit",
  },
  {
    title: "Ducted Systems",
    text: "Κρυφός κλιματισμός μέσω αεραγωγών, με ομοιόμορφη κατανομή αέρα και διακριτική αισθητική.",
    src: "/media/ceiling-ducts.jpeg",
    label: "Ceiling ducts",
  },
  {
    title: "Cassette Units",
    text: "Μονάδες οροφής για αποτελεσματική κατανομή του αέρα και εξοικονόμηση χώρου.",
    src: "/media/cassette-ceiling.jpg",
    label: "Ceiling cassette",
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
      <SeoHead title="Air Conditioning" description="Συστήματα κλιματισμού VRF, split, αεραγωγών και μονάδων οροφής." />
      <PageIntro
        kicker="Air Conditioning"
        title="Comfort in Every Season"
        lede="Σχεδιάζουμε και εγκαθιστούμε σύγχρονα συστήματα κλιματισμού, προσαρμοσμένα στις θερμικές απαιτήσεις και στην αρχιτεκτονική κάθε χώρου."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Our Air Conditioning Systems</h2>
          <div className="system-list" style={{ marginTop: "1.2rem" }}>
            {systems.map((item) => (
              <SystemRow key={item.title} {...item} />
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
