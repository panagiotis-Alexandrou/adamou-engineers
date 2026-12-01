import SeoHead from "../components/SeoHead";
import { Cta, El, PhotoSlot } from "../components/ui";
import { media, values } from "../data/site";

export default function AboutPage() {
  return (
    <>
      <SeoHead title="About Us" description="Οικογενειακή επιχείρηση με 35 χρόνια παρουσίας στην επαγγελματική ψύξη και στις μηχανολογικές εγκαταστάσεις." />
      <section className="section">
        <div className="wrap split">
          <PhotoSlot label="The company at work" src={media.company} />
          <div className="stack">
            <p className="kicker">Our Story</p>
            <h1>A Family Business. A Lasting Commitment.</h1>
            <El>Εδώ και 35 χρόνια, η Adamou Engineers δραστηριοποιείται στον χώρο της επαγγελματικής ψύξης και των μηχανολογικών εγκαταστάσεων.</El>
            <El>Ως οικογενειακή επιχείρηση, στηρίζουμε την πορεία μας στην προσωπική ευθύνη, στην ποιότητα των κατασκευών και στις μακροχρόνιες σχέσεις εμπιστοσύνης.</El>
            <El>Επενδύουμε στη συνεχή κατάρτιση του προσωπικού μας και στην αξιοποίηση σύγχρονων τεχνολογιών, προσφέροντας ολοκληρωμένες εγκαταστάσεις και υπεύθυνη τεχνική υποστήριξη.</El>
          </div>
        </div>
      </section>
      <section className="section band">
        <div className="wrap">
          <h2>The Value of an Installation Is Not Judged Only on Handover Day.</h2>
          <El className="lede" style={{ margin: "0.8rem 0 0.4rem" }}>
            Η αξία μιας εγκατάστασης δεν κρίνεται μόνο την ημέρα της παράδοσης.
          </El>
          <El style={{ margin: "0 0 1.4rem" }}>
            Κρίνεται από την καθημερινή της απόδοση, την κατανάλωση ενέργειας, την αξιοπιστία της και την υποστήριξη που τη συνοδεύει.
          </El>
          <div className="cards cards-4">
            {values.map((item) => (
              <article key={item.title} className={`card${item.energy ? " energy" : ""}`}>
                <h3>{item.title}</h3>
                <El>{item.text}</El>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Cta title="The next installation starts with a conversation." text="Πείτε μας τον χώρο, τη χρήση και το αποτέλεσμα που πρέπει να κρατήσει." />
    </>
  );
}
