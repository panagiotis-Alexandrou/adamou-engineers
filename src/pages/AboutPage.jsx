import SeoHead from "../components/SeoHead";
import { Cta, El } from "../components/ui";
import { galleries, story, values } from "../data/site";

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
      <SeoHead />
      <section className="section">
        <div className="wrap">
          <p className="kicker">Η εταιρεία</p>
          <h1>Η Adamou Engineers στην Κύπρο</h1>
          <div className="proof">
            <article>
              <strong>35+</strong>
              <span>Χρόνια εμπειρίας</span>
              <El>Πάνω από 35 χρόνια στην κυπριακή αγορά. Η εμπειρία δεν είναι σύνθημα. Είναι θάλαμοι, δίκτυα και κτίρια που δουλεύουν ακόμα.</El>
            </article>
            <article>
              <strong>24/7</strong>
              <span>Τεχνική υποστήριξη</span>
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
              {story.map((paragraph) => (
                <El key={paragraph}>{paragraph}</El>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section band">
        <div className="wrap">
          <h2>Η αξία μιας εγκατάστασης δεν κρίνεται μόνο την ημέρα της παράδοσης.</h2>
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
