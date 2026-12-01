import SeoHead from "../components/SeoHead";
import { LogoSlot, PageIntro } from "../components/ui";
import { clientGroups } from "../data/site";

export default function ClientsPage() {
  return (
    <>
      <SeoHead title="Our Clients" description="Refrigeration and mechanical installation clients of Adamou Engineers." />
      <PageIntro
        kicker="Our Clients"
        title="Companies That Trust Us"
        lede="Η εμπιστοσύνη των πελατών μας αποτελεί τη βάση της πολυετούς παρουσίας μας στην κυπριακή αγορά."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {clientGroups.map((group) => (
            <div key={group.id}>
              <h2 className="group-title">{group.title}</h2>
              <div className="logo-grid">
                {group.clients.map((client) => (
                  <LogoSlot key={client.name} name={client.name} src={client.logo} tone={client.tone} />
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
