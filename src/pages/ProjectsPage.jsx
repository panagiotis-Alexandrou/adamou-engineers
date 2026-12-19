import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { El, PageIntro, PhotoSlot } from "../components/ui";
import { useSiteContent } from "../hooks/useSiteContent";
import { matchesFilter, projectFilters } from "../data/site";

function shotsFor(project) {
  if (project.images?.length) return project.images;
  return project.image ? [{ src: project.image, label: project.title }] : [];
}

export default function ProjectsPage() {
  const { projects, galleries } = useSiteContent();
  const [filter, setFilter] = useState("all");
  const shown = useMemo(() => {
    const cards = [];
    const seen = new Set();
    const add = (shot, project) => {
      if (!shot?.src || seen.has(shot.src)) return;
      seen.add(shot.src);
      cards.push({ ...shot, label: shot.label || project.title, slug: project.slug, category: project.category, filter: project.filter });
    };
    projects.forEach((project) => shotsFor(project).forEach((shot) => add(shot, project)));
    galleries.forEach((group) => {
      const project = {
        slug: "buildings",
        title: group.title,
        category: group.title,
        filter: group.id === "refrigeration" ? "Ψυκτικοί θάλαμοι" : "Μηχανολογικές εγκαταστάσεις",
      };
      group.shots.forEach((shot) => add(shot, project));
    });
    return cards.filter((item) => matchesFilter(filter, item.filter));
  }, [filter, galleries, projects]);

  return (
    <>
      <SeoHead />
      <PageIntro
        kicker="Έργα"
        title="Έργα ψύξης και θέρμανσης"
        lede="Εγκαταστάσεις ψυκτικών θαλάμων, εμπορικής ψύξης, κλιματισμού και θέρμανσης στην Κύπρο, με λεζάντα σε κάθε φωτογραφία."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="filters" role="toolbar" aria-label="Filter projects">
            {projectFilters.map((name) => (
              <button key={name.id} type="button" aria-pressed={filter === name.id} onClick={() => setFilter(name.id)}>
                {name.label}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {shown.map((shot) => (
              <Link key={shot.src} className="project-card" to={`/projects/${shot.slug}`}>
                <PhotoSlot label={shot.label} src={shot.src} caption />
                <p>{shot.category}</p>
              </Link>
            ))}
          </div>
          {!shown.length ? <El>Δεν υπάρχει έργο σε αυτή την κατηγορία ακόμα.</El> : null}
        </div>
      </section>
    </>
  );
}
