import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { Cta, El, PhotoSlot } from "../components/ui";
import { useSiteContent } from "../hooks/useSiteContent";
import { coldSteps, coldTech, matchesFilter, media } from "../data/site";

const ThermalField = lazy(() => import("../components/ThermalScene"));

function RoomAside({ onStatus }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const watcher = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "240px" });
    watcher.observe(node);
    return () => watcher.disconnect();
  }, []);

  return (
    <aside className="room-aside" ref={ref} aria-label="Cold room model">
      <Suspense fallback={<div className="room-frame" />}>
        <ThermalField active={active} compact onStatus={onStatus} />
      </Suspense>
    </aside>
  );
}

export default function ColdRoomsPage() {
  const { projects } = useSiteContent();
  const rooms = projects.filter((item) => matchesFilter("cold", item.filter));
  const [build, setBuild] = useState({ step: 0, done: false });

  return (
    <>
      <SeoHead />
      <section className="section">
        <div className="wrap split">
          <PhotoSlot label="Cold room doors" src={media.cold} />
          <div className="stack">
            <p className="kicker">Μελέτη και κατασκευή</p>
            <h1>Ψυκτικοί θάλαμοι στην Κύπρο</h1>
            <El>Σχεδιάζουμε και κατασκευάζουμε ψυκτικούς θαλάμους συντήρησης και κατάψυξης στην Κύπρο, από τα πάνελ μέχρι την εκκίνηση.</El>
            <El>Από τα θερμομονωτικά πάνελ και τις ψυκτικές πόρτες μέχρι τον ψυκτικό εξοπλισμό, τους αυτοματισμούς και τα εσωτερικά ράφια, αναλαμβάνουμε κάθε στάδιο της κατασκευής.</El>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <h2>Συντήρηση και κατάψυξη</h2>
          <div className="cards cards-2" style={{ marginTop: "1.2rem" }}>
            <article className="card">
              <p className="kicker">Chilled Rooms</p>
              <h3>0°C to +8°C</h3>
              <El>Θάλαμοι συντήρησης</El>
              <El>Σταθερές συνθήκες θερμοκρασίας για τη διατήρηση της φρεσκάδας και της ποιότητας των προϊόντων, με ομοιόμορφη κυκλοφορία αέρα και ενεργειακά αποδοτική λειτουργία.</El>
              <El>Εφαρμογές: Φρούτα, λαχανικά, γαλακτοκομικά, νωπά κρέατα, αλιεύματα και ευπαθή τρόφιμα.</El>
            </article>
            <article className="card">
              <p className="kicker">Freezer Rooms</p>
              <h3>−18°C and below</h3>
              <El>Θάλαμοι κατάψυξης</El>
              <El>Εξειδικευμένος ψυκτικός εξοπλισμός, ενισχυμένη θερμομόνωση και αποτελεσματική απόψυξη για αξιόπιστη λειτουργία σε απαιτητικές συνθήκες χαμηλών θερμοκρασιών.</El>
              <El>Εφαρμογές: Κατεψυγμένα τρόφιμα, κρέατα, αλιεύματα, παγωτά και αρτοσκευάσματα.</El>
            </article>
          </div>
          <El className="muted" style={{ display: "block", marginTop: "0.9rem" }}>
            Οι θερμοκρασίες είναι ενδεικτικές και καθορίζονται ανάλογα με τις απαιτήσεις των προϊόντων.
          </El>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Από τα πάνελ μέχρι την εκκίνηση</h2>
          <El style={{ margin: "0.6rem 0 1.2rem" }}>Η σειρά με την οποία στήνεται ένας ψυκτικός θάλαμος.</El>
          <div className="cards cards-2" style={{ marginBottom: "1rem" }}>
            <PhotoSlot label="Cold room panels" src={media.build} />
            <PhotoSlot label="Cold room doors" src={media.cold} />
          </div>
          <div className="cold-build">
            <div className="steps">
              {coldSteps.map((step, index) => {
                const state = build.done || index < build.step ? " is-done" : index === build.step ? " is-now" : "";
                return (
                  <article key={step.n} className={`step${state}`}>
                    <span>{step.n}</span>
                    <strong>{step.title}</strong>
                    <El>{step.text}</El>
                  </article>
                );
              })}
            </div>
            <RoomAside onStatus={setBuild} />
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <h2>Τεχνολογία που κρατά την κατανάλωση χαμηλά</h2>
          <El style={{ margin: "0.7rem 0 1.2rem", maxWidth: "46rem" }}>
            Αξιοποιούμε προηγμένη τεχνολογία συμπιεστών Scroll και έξυπνα συστήματα ελέγχου, με στόχο τη μεγαλύτερη ενεργειακή απόδοση, τη μείωση του λειτουργικού κόστους και τη μακροχρόνια αξιοπιστία.
          </El>
          <div className="tech-grid">
            {coldTech.map((item) => (
              <article key={item.title} className={`tech${item.energy ? " energy" : ""}`}>
                <h3 className={item.energy ? "energy" : ""}>{item.title}</h3>
                <El>{item.text}</El>
              </article>
            ))}
          </div>
          <El className="muted" style={{ display: "block", marginTop: "1rem" }}>
            Η αποτελεσματική θερμομόνωση, η κατάλληλη διαστασιολόγηση και η επιλογή συμβατών ψυκτικών μέσων χαμηλότερου GWP, όπου είναι εφικτό, συμβάλλουν στη δημιουργία πιο αποδοτικών και περιβαλλοντικά υπεύθυνων εγκαταστάσεων.
          </El>
          <El className="muted" style={{ display: "block", marginTop: "0.4rem" }}>
            Τα τεχνολογικά χαρακτηριστικά διαφοροποιούνται ανάλογα με τον εξοπλισμό και την εφαρμογή.
          </El>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Έργα ψυκτικών θαλάμων</h2>
          <div className="project-grid" style={{ marginTop: "1.2rem" }}>
            {rooms.map((project) => (
              <Link key={project.slug} className="project-card" to={`/projects/${project.slug}`}>
                <PhotoSlot label={project.title} src={project.image} />
                <h3>{project.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Cta title="Planning Your Next Cold Room?" text="Μιλήστε μαζί μας για τις ανάγκες της επιχείρησής σας." />
    </>
  );
}
