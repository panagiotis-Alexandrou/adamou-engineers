import SeoHead from "../components/SeoHead";
import { Cta, El } from "../components/ui";
import { galleries, values } from "../data/site";

const mosaic = galleries.flatMap((group) => group.shots);

function ValueIcon({ name }) {
  const common = {
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  if (name === "handshake") {
    return (
      <svg className="value-icon" {...common}>
        <path d="M4 15h6l3 3 2-2 2 2 3-3h6" />
        <path d="M10 15v2.5L13.5 21h2" />
        <path d="M22 15v2.5L18.5 21h-2" />
        <path d="M13.5 18l2.5 2.5L18.5 18" />
      </svg>
    );
  }
  if (name === "leaf") {
    return (
      <svg className="value-icon" {...common}>
        <path d="M8 24c8-1 14-8 16-16-8 1-15 7-16 16z" />
        <path d="M12 20c2-3 5-6 9-8" />
      </svg>
    );
  }
  if (name === "wrench") {
    return (
      <svg className="value-icon" {...common}>
        <path d="M20.5 6.2a4.2 4.2 0 0 0-5.4 5.1L7 19.4a1.8 1.8 0 0 0 0 2.6l2 2a1.8 1.8 0 0 0 2.6 0l8.1-8.1a4.2 4.2 0 0 0 5.1-5.4l-3.4 1.5-2.4-2.4 1.5-3.4z" />
      </svg>
    );
  }
  return (
    <svg className="value-icon" {...common}>
      <circle cx="16" cy="16" r="10" />
      <path d="M11 16.5l3.2 3.2L21.5 12" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us"
        description="Οικογενειακή επιχείρηση με πάνω από 35 χρόνια στην επαγγελματική ψύξη και στις μηχανολογικές εγκαταστάσεις, με τεχνική υποστήριξη 24/7."
      />
      <section className="section">
        <div className="wrap">
          <p className="kicker">Our Story</p>
          <h1>A Family Business. A Lasting Commitment.</h1>
          <div className="proof">
            <article>
              <strong>35+</strong>
              <span>Years of Experience</span>
              <El>Πάνω από 35 χρόνια στην κυπριακή αγορά. Η εμπειρία δεν είναι σύνθημα. Είναι θάλαμοι, δίκτυα και κτίρια που δουλεύουν ακόμα.</El>
            </article>
            <article>
              <strong>24/7</strong>
              <span>Technical Support</span>
              <El>Τεχνική υποστήριξη όλο το εικοσιτετράωρο, 365 ημέρες τον χρόνο. Όταν κινηθεί η θερμοκρασία ή σταματήσει η θέρμανση, κάποιος σηκώνει το τηλέφωνο.</El>
            </article>
          </div>
          <div className="split about-split">
            <div className="work-mosaic" aria-label="Installations by Adamou Engineers">
              {mosaic.map((shot) => (
                <img key={shot.src} src={shot.src} alt={shot.label} />
              ))}
            </div>
            <div className="stack">
              <El>
                Η Adamou Engineers είναι οικογενειακή εταιρεία στην Κύπρο. Η δουλειά μοιράζεται ανάμεσα στην επαγγελματική ψύξη και στις μηχανολογικές εγκαταστάσεις: θάλαμοι, βιτρίνες, κλιματισμός, θέρμανση και τα δίκτυα που τα κρατούν.
              </El>
              <El>
                Δεν προσαρμόζουμε την επιχείρηση σε έναν έτοιμο κατάλογο. Μετράμε τον χώρο, το προϊόν και το ωράριο, και η εγκατάσταση ακολουθεί αυτά. Όποιος ορίζει τη δουλειά είναι στον χώρο την ημέρα της παράδοσης.
              </El>
              <El>
                Η κατάρτιση του προσωπικού και η τεχνολογία έχουν τον ίδιο σκοπό: λιγότερη κατανάλωση, λιγότερες στάσεις, και μια εγκατάσταση που αντέχει μετά την πρώτη σεζόν. Η σχέση με τον πελάτη δεν κλείνει με το τιμολόγιο.
              </El>
            </div>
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
                <ValueIcon name={item.icon} />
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
