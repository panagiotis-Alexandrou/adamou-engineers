import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, PhotoSlot } from "../components/ui";
import { media } from "../data/site";

export default function HeatingPage() {
  return (
    <>
      <SeoHead title="Heating" description="Αντλίες θερμότητας, ενδοδαπέδια θέρμανση και θερμαντικά σώματα." />
      <PageIntro
        kicker="Heating"
        title="A Smarter Way to Heat Your Space."
        lede="Προσφέρουμε σύγχρονα συστήματα θέρμανσης που συνδυάζουν τη θερμική άνεση με την ενεργειακή απόδοση, προσαρμοσμένα στις ανάγκες κάθε κτιρίου."
      />
      <section className="section">
        <div className="wrap" style={{ marginBottom: "1rem" }}>
          <div className="project-grid">
            <PhotoSlot label="Underfloor heating" src={media.heating} />
            <PhotoSlot label="Heat pumps" src={media.heatPumps} />
            <PhotoSlot label="Rooftop heat pumps" src="/media/heat-pumps-roof.jpeg" />
            <PhotoSlot label="Heat pump by the sea" src="/media/heat-pump-sea.jpeg" />
            <PhotoSlot label="Rooftop heat pump" src="/media/rooftop-heat-pump.jpeg" />
            <PhotoSlot label="Townhouses by the sea" src="/media/townhouses-sea.jpeg" />
          </div>
        </div>
        <div className="wrap stack" style={{ display: "grid", gap: "1rem" }}>
          <article className="card energy">
            <h2>Heat Pumps</h2>
            <El>Αντλίες θερμότητας</El>
            <El>
              Αξιοποιούν τη θερμική ενέργεια του περιβάλλοντος για την αποδοτική θέρμανση του κτιρίου, με δυνατότητα παραγωγής ζεστού νερού χρήσης.
            </El>
            <div className="list">
              {[
                ["High Energy Efficiency", "Υψηλή ενεργειακή απόδοση"],
                ["Lower Running Costs", "Δυνατότητα μείωσης λειτουργικού κόστους"],
                ["Lower Environmental Impact", "Μειωμένος περιβαλλοντικός αντίκτυπος"],
                ["Works with Other Systems", "Συνδυασμός με διαφορετικά συστήματα θέρμανσης"],
              ].map(([title, text]) => (
                <div key={title}>
                  <strong>{title}</strong>
                  <span lang="el">{text}</span>
                </div>
              ))}
            </div>
          </article>
          <article className="card">
            <h2>Underfloor Heating</h2>
            <El>Ενδοδαπέδια θέρμανση</El>
            <El>Ομοιόμορφη κατανομή της θερμότητας μέσω του δαπέδου, προσφέροντας υψηλή θερμική άνεση χωρίς ορατά θερμαντικά σώματα.</El>
            <div className="list">
              {[
                ["Even Heat Through the Room", "Ομοιόμορφη θέρμανση του χώρου"],
                ["Low Water Temperatures", "Λειτουργία σε χαμηλές θερμοκρασίες νερού"],
                ["Pairs with Heat Pumps", "Ιδανικός συνδυασμός με αντλίες θερμότητας"],
                ["Freedom in the Interior", "Ελευθερία στην εσωτερική διακόσμηση"],
              ].map(([title, text]) => (
                <div key={title}>
                  <strong>{title}</strong>
                  <span lang="el">{text}</span>
                </div>
              ))}
            </div>
          </article>
          <article className="card">
            <h2>Radiators</h2>
            <El>Θερμαντικά σώματα</El>
            <El>Αξιόπιστες λύσεις θέρμανσης για νέα και υφιστάμενα κτίρια, με κατάλληλη διαστασιολόγηση και σχεδιασμό του υδραυλικού δικτύου.</El>
          </article>
        </div>
      </section>
      <Cta title="Heat that fits the building." text="Νέο κτίριο ή υφιστάμενο δίκτυο. Πείτε μας τι υπάρχει ήδη." />
    </>
  );
}
