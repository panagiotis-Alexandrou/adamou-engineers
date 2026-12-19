import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, PhotoSlot } from "../components/ui";

const items = [
  ["Προληπτική συντήρηση", "Προληπτική συντήρηση."],
  ["Διάγνωση και επισκευές", "Διάγνωση και αποκατάσταση βλαβών."],
  ["Αναβάθμιση εξοπλισμού", "Αντικατάσταση και αναβάθμιση εξοπλισμού."],
  ["Ρύθμιση απόδοσης", "Βελτιστοποίηση λειτουργίας και απόδοσης."],
];

export default function ServicePage() {
  return (
    <>
      <SeoHead />
      <PageIntro
        kicker="24 ώρες"
        title="Service ψύξης 24 ώρες"
        lede="Τεχνική υποστήριξη ψυκτικών εγκαταστάσεων 24 ώρες την ημέρα, 7 ημέρες την εβδομάδα, σε όλη την Κύπρο. Η συνεργασία δεν τελειώνει με την παράδοση: συντήρηση, διάγνωση και αποκατάσταση βλαβών."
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
