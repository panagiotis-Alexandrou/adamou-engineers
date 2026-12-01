import { Link } from "react-router-dom";
import { Arrow } from "../components/BrandMark";
import { PageHero, Reveal } from "../components/Blocks";
import SeoHead from "../components/SeoHead";
import { useCmsContent } from "../hooks/useCmsContent";
import { asBool, sorted } from "../utils/content";

export default function CareersPage() {
  const { settings, careers } = useCmsContent();
  const openRoles = sorted(careers).filter((role) => asBool(role.is_open));

  return (
    <>
      <SeoHead title="Θέσεις" description={settings.careersIntro} />
      <PageHero eyebrow={settings.careersEyebrow} title={settings.careersTitle} lede={settings.careersIntro} />
      <section className="roles">
        <div className="wrap">
          {openRoles.length ? (
            openRoles.map((role, index) => (
              <Reveal key={role.id} as="article" className="role">
                <div>
                  <span>
                    {String(index + 1).padStart(2, "0")}
                    {role.location ? ` · ${role.location}` : ""}
                    {role.employment_type ? ` · ${role.employment_type}` : ""}
                  </span>
                  <h2>{role.title}</h2>
                </div>
                <div>
                  <p className="lede">{role.summary}</p>
                  <p>{role.description}</p>
                  <Link className="text-link" to={`/contact?interest=${encodeURIComponent(`Θέση: ${role.title}`)}`}>
                    Γράψτε για αυτή <Arrow />
                  </Link>
                </div>
              </Reveal>
            ))
          ) : (
            <p className="empty-note">Δεν υπάρχει ανοιχτή θέση αυτή τη στιγμή. Ένα γράμμα είναι ευπρόσδεκτο.</p>
          )}
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap cta-inner">
          <h2>Ελάτε με τη δουλειά που έχετε ήδη κάνει.</h2>
          <p>Πείτε τους χώρους, το μηχάνημα, και το κομμάτι για το οποίο θέλετε να είστε υπεύθυνοι.</p>
          <Link className="btn btn-fill" to="/contact?interest=Θέση εργασίας">
            Γράψτε στο γραφείο <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
