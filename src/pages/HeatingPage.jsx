import SeoHead from "../components/SeoHead";
import { Cta, PageIntro, SystemRow } from "../components/ui";

const systems = [
  {
    title: "Αντλίες θερμότητας",
    text: "Αξιοποιούν τη θερμική ενέργεια του περιβάλλοντος για την αποδοτική θέρμανση του κτιρίου, με δυνατότητα παραγωγής ζεστού νερού χρήσης.",
    src: "/media/heat-pumps-wall.jpeg",
    label: "Αντλίες θερμότητας",
    points: [
      ["High Energy Efficiency", "Υψηλή ενεργειακή απόδοση"],
      ["Lower Running Costs", "Δυνατότητα μείωσης λειτουργικού κόστους"],
      ["Lower Environmental Impact", "Μειωμένος περιβαλλοντικός αντίκτυπος"],
      ["Works with Other Systems", "Συνδυασμός με διαφορετικά συστήματα θέρμανσης"],
    ],
  },
  {
    title: "Ενδοδαπέδια θέρμανση",
    text: "Ομοιόμορφη κατανομή της θερμότητας μέσω του δαπέδου, προσφέροντας υψηλή θερμική άνεση χωρίς ορατά θερμαντικά σώματα.",
    src: "/media/underfloor-heating.jpeg",
    label: "Ενδοδαπέδια θέρμανση",
    points: [
      ["Even Heat Through the Room", "Ομοιόμορφη θέρμανση του χώρου"],
      ["Low Water Temperatures", "Λειτουργία σε χαμηλές θερμοκρασίες νερού"],
      ["Pairs with Heat Pumps", "Ιδανικός συνδυασμός με αντλίες θερμότητας"],
      ["Freedom in the Interior", "Ελευθερία στην εσωτερική διακόσμηση"],
    ],
  },
  {
    title: "Θερμαντικά σώματα",
    text: "Αξιόπιστες λύσεις θέρμανσης για νέα και υφιστάμενα κτίρια, με κατάλληλη διαστασιολόγηση και σχεδιασμό του υδραυλικού δικτύου.",
    src: "/media/radiator-modern.jpg",
    label: "Θερμαντικό σώμα",
    points: [],
  },
];

export default function HeatingPage() {
  return (
    <>
      <SeoHead />
      <PageIntro
        kicker="Θέρμανση"
        title="Αντλίες θερμότητας και θέρμανση"
        lede="Αντλίες θερμότητας, ενδοδαπέδια θέρμανση και θερμαντικά σώματα για νέα και υφιστάμενα κτίρια στην Κύπρο."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap system-list">
          {systems.map((item) => (
            <SystemRow key={item.title} {...item} />
          ))}
        </div>
      </section>
      <Cta title="Heat that fits the building." text="Νέο κτίριο ή υφιστάμενο δίκτυο. Πείτε μας τι υπάρχει ήδη." />
    </>
  );
}
