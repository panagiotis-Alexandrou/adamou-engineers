import SeoHead from "../components/SeoHead";
import { PageIntro, PhotoSlot } from "../components/ui";
import { useSiteContent } from "../hooks/useSiteContent";

export default function ClientsPage() {
  const { galleries } = useSiteContent();

  return (
    <>
      <SeoHead title="Our Clients" description="Refrigeration and mechanical installation work by Adamou Engineers." />
      <PageIntro
        kicker="Our Clients"
        title="Companies That Trust Us"
        lede="Η εμπιστοσύνη των πελατών μας αποτελεί τη βάση της πολυετούς παρουσίας μας στην κυπριακή αγορά."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {galleries.map((group) => (
            <div key={group.id}>
              <h2 className="group-title">{group.title}</h2>
              <div className="project-grid">
                {group.shots.map((shot) => (
                  <PhotoSlot key={shot.src} label={shot.label} src={shot.src} caption />
                ))}
              </div>
              {group.note ? (
                <p className="client-note">
                  {group.note} <span lang="el">{group.noteEl}</span>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
