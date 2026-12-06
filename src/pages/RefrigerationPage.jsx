import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { Cta, El, PageIntro, PhotoSlot, TextLink } from "../components/ui";
import { industries, media } from "../data/site";

export default function RefrigerationPage() {
  return (
    <>
      <SeoHead title="Refrigeration" description="Σχεδιασμός και κατασκευή ψυκτικών εγκαταστάσεων για σταθερή θερμοκρασία και καθημερινή λειτουργία." />
      <PageIntro
        kicker="Refrigeration"
        title="Every Degree Matters."
        lede="Η επαγγελματική ψύξη αποτελεί βασικό τομέα εξειδίκευσης της Adamou Engineers. Σχεδιάζουμε και κατασκευάζουμε ψυκτικές εγκαταστάσεις με στόχο την προστασία των προϊόντων, τη σταθερότητα της θερμοκρασίας και την απρόσκοπτη λειτουργία της επιχείρησής σας, αξιοποιώντας ενεργειακά αποδοτικές τεχνολογίες."
      />
      <section className="section">
        <div className="wrap">
          <h2>Our Refrigeration Solutions</h2>
          <div className="cards cards-2" style={{ marginTop: "1.2rem" }}>
            <article className="card">
              <PhotoSlot compact label="Cold room doors" src={media.cold} />
              <h3>Cold Rooms</h3>
              <El>Θάλαμοι συντήρησης και κατάψυξης.</El>
              <TextLink to="/refrigeration/cold-rooms">Explore</TextLink>
            </article>
            <article className="card">
              <PhotoSlot compact label="Drinks display" src={media.commercial} />
              <h3>Commercial Refrigeration</h3>
              <El>Ολοκληρωμένες εγκαταστάσεις εμπορικής ψύξης.</El>
              <TextLink to="/refrigeration/commercial">Explore</TextLink>
            </article>
          </div>
          <div style={{ marginTop: "2.2rem" }}>
            <h2>Industries We Serve</h2>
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
