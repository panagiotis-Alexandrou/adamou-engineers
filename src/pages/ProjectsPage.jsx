import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { El, PageIntro, PhotoSlot } from "../components/ui";
import { useSiteContent } from "../hooks/useSiteContent";
import { projectFilters } from "../data/site";

export default function ProjectsPage() {
  const { projects } = useSiteContent();
  const [filter, setFilter] = useState("All");
  const shown = useMemo(
    () => (filter === "All" ? projects : projects.filter((item) => item.filter === filter)),
    [filter, projects]
  );

  return (
    <>
      <SeoHead title="Projects" description="Επιλεγμένα έργα επαγγελματικής ψύξης και μηχανολογικών εγκαταστάσεων." />
      <PageIntro
        kicker="Projects"
        title="Real Projects. Real Expertise."
        lede="Ανακαλύψτε επιλεγμένα έργα της Adamou Engineers στους τομείς της επαγγελματικής ψύξης και των μηχανολογικών εγκαταστάσεων."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="filters" role="toolbar" aria-label="Filter projects">
            {projectFilters.map((name) => (
              <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
                {name}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {shown.map((project) => (
              <Link key={project.slug} className="project-card" to={`/projects/${project.slug}`}>
                <PhotoSlot label={project.title} src={project.image} />
                <h3>{project.title}</h3>
                <p>{project.category}</p>
                <span className="text-link">View Project</span>
              </Link>
            ))}
          </div>
          {!shown.length ? <El>Δεν υπάρχει έργο σε αυτή την κατηγορία ακόμα.</El> : null}
        </div>
      </section>
    </>
  );
}
