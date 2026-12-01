import { Link, Navigate, useParams } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { Cta, El, PhotoSlot } from "../components/ui";
import { projects } from "../data/site";

const phases = [
  ["Before", "top"],
  ["During", "center"],
  ["After", "bottom"],
];

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <Navigate to="/projects" replace />;

  return (
    <>
      <SeoHead title={project.title} description={project.summary} />
      <section className="section">
        <div className="wrap narrow stack">
          <p className="kicker">{project.category}</p>
          <h1>{project.title}</h1>
          <El className="lede">{project.summary}</El>
          <El>{project.body}</El>
          <p>
            <Link className="text-link" to="/projects">
              All projects
            </Link>
          </p>
        </div>
        <div className="wrap project-grid" style={{ marginTop: "1.6rem" }}>
          {phases.map(([phase, focus]) => (
            <PhotoSlot key={phase} label={`${project.title}, ${phase.toLowerCase()}`} src={project.image} focus={focus} />
          ))}
        </div>
      </section>
      <Cta title="A similar installation?" text="Πείτε μας τη χρήση και τον χώρο. Θα πούμε αν είναι δουλειά μας." />
    </>
  );
}
