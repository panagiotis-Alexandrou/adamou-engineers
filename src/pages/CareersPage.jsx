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
      <SeoHead title="Careers" description={settings.careersIntro} />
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
                  <Link className="text-link" to={`/contact?interest=${encodeURIComponent(`Career: ${role.title}`)}`}>
                    Write about this <Arrow />
                  </Link>
                </div>
              </Reveal>
            ))
          ) : (
            <p className="empty-note">No open role is listed right now. A letter is still welcome.</p>
          )}
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap cta-inner">
          <h2>Come with the work you have already done.</h2>
          <p>Name the rooms, the plant, and the part you want to be responsible for.</p>
          <Link className="btn btn-fill" to="/contact?interest=Career">
            Write to the practice <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
