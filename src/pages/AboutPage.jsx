import { Link } from "react-router-dom";
import { Arrow } from "../components/BrandMark";
import { CtaBand, PageHero, Principles, Reveal } from "../components/Blocks";
import SeoHead from "../components/SeoHead";
import { useCmsContent } from "../hooks/useCmsContent";
import { sorted } from "../utils/content";

export default function AboutPage() {
  const { settings, chapters } = useCmsContent();
  const story = sorted(chapters);

  return (
    <>
      <SeoHead title="About" description={settings.aboutText} />
      <PageHero eyebrow={settings.aboutEyebrow} title={settings.aboutTitle} lede={settings.aboutText} />
      <section className="about-story">
        <div className="wrap about-grid">
          <Reveal>
            <p>{settings.aboutStory}</p>
            <Link className="text-link" to="/work">
              See the kind of work <Arrow />
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <figure className="letterhead">
              <img src="/logo.png" alt="G. Adamou Engineers" />
            </figure>
          </Reveal>
        </div>
      </section>
      {story.length ? (
        <section className="timeline-section">
          <div className="wrap">
            <p className="eyebrow">How the company holds itself</p>
            <div className="timeline">
              {story.map((chapter, index) => (
                <Reveal key={chapter.id} as="article" delay={index * 50}>
                  <span>{chapter.kicker}</span>
                  <h2>{chapter.title}</h2>
                  <p>{chapter.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <Principles settings={settings} />
      <CtaBand
        title="The next room is a conversation."
        text="Tell us the goods, the hours, and what cannot be allowed to drift."
        secondary={
          <Link className="btn btn-ghost" to="/services">
            Services <Arrow />
          </Link>
        }
      />
    </>
  );
}
