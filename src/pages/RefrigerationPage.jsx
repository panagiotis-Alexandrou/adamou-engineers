import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, PhotoSlot, TextLink } from "../components/ui";
import { industries, media } from "../data/site";

export default function RefrigerationPage() {
  return (
    <>
      <SeoHead />
      <PageIntro
        kicker="Ψύξη"
        title="Επαγγελματική ψύξη στην Κύπρο"
        lede="Ψυκτικοί θάλαμοι και εμπορική ψύξη για υπεραγορές, αρτοποιεία και ξενοδοχεία. Η μελέτη, η εγκατάσταση και το service γίνονται στην Κύπρο, με στόχο σταθερή θερμοκρασία και καθημερινή λειτουργία."
      />
      <section className="section">
        <div className="wrap">
          <h2>Λύσεις ψύξης</h2>
          <div className="cards cards-2" style={{ marginTop: "1.2rem" }}>
            <article className="card">
              <PhotoSlot compact label="Cold room doors" src={media.cold} />
              <h3>Ψυκτικοί θάλαμοι</h3>
              <El>Θάλαμοι συντήρησης και κατάψυξης.</El>
              <TextLink to="/refrigeration/cold-rooms">Explore</TextLink>
            </article>
            <article className="card">
              <PhotoSlot compact label="Drinks display" src={media.commercial} />
              <h3>Εμπορική ψύξη</h3>
              <El>Ολοκληρωμένες εγκαταστάσεις εμπορικής ψύξης.</El>
              <TextLink to="/refrigeration/commercial">Explore</TextLink>
            </article>
          </div>
          <div style={{ marginTop: "2.2rem" }}>
            <h2>Χώροι που εξυπηρετούμε</h2>
            <div className="industries">
              {industries.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
          <p style={{ marginTop: "1.6rem" }}>
            <Link className="text-link" to="/service">
              Service & Maintenance
            </Link>
          </p>
        </div>
      </section>
      <Cta title="Tell us what has to stay in range." text="Θάλαμος, εμπορική ψύξη ή υποστήριξη υπάρχουσας εγκατάστασης." />
    </>
  );
}
