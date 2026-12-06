import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, PhotoSlot } from "../components/ui";

const items = [
  ["Preventive Maintenance", "Προληπτική συντήρηση."],
  ["Diagnostics & Repairs", "Διάγνωση και αποκατάσταση βλαβών."],
  ["Equipment Upgrades", "Αντικατάσταση και αναβάθμιση εξοπλισμού."],
  ["System Optimization", "Βελτιστοποίηση λειτουργίας και απόδοσης."],
];

export default function ServicePage() {
  return (
    <>
      <SeoHead title="Service & Maintenance" description="Τεχνική υποστήριξη ψυκτικών εγκαταστάσεων 24 ώρες, 7 ημέρες την εβδομάδα." />
      <PageIntro
        kicker="24/7"
        title="Because Your Business Cannot Wait."
        lede="Συνεχής τεχνική υποστήριξη, 365 ημέρες τον χρόνο. Η συνεργασία μας δεν ολοκληρώνεται με την παράδοση της εγκατάστασης. Με πλήρως καταρτισμένο τεχνικό προσωπικό, παρέχουμε υπηρεσίες συντήρησης, διάγνωσης και αποκατάστασης βλαβών, καθώς και υποστήριξη ψυκτικών εγκαταστάσεων 24 ώρες το εικοσιτετράωρο, 7 ημέρες την εβδομάδα."
      />
      <section className="section">
        <div className="wrap" style={{ marginBottom: "1.2rem" }}>
          <PhotoSlot label="Cold room controller" src="/media/cold-room-controller.jpeg" />
        </div>
        <div className="wrap cards cards-4">
          {items.map(([title, text]) => (
            <article key={title} className="offer">
              <h3>{title}</h3>
              <El>{text}</El>
            </article>
          ))}
        </div>
      </section>
      <section className="section band">
        <div className="wrap narrow">
          <El>
            Η σωστή συντήρηση συμβάλλει στη διατήρηση της ενεργειακής απόδοσης, στην παράταση της διάρκειας ζωής του εξοπλισμού και στον περιορισμό των απρόβλεπτων εξόδων.
          </El>
        </div>
      </section>
      <Cta title="When the temperature moves, call." text="Πείτε μας την εγκατάσταση και τι άλλαξε." />
    </>
  );
}
