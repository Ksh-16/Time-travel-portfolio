import { useState } from "react";
import { projects, categories } from "../data/projects";
import { Link } from "react-router-dom";

export default function Projects() {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="page projects-page">
      <header className="page-intro">
        <p className="eyebrow">A working archive</p>
        <h1 className="page-title">Ideas, made<br /><em>tangible.</em></h1>
        <p className="page-lead">A selection of projects and problems I’ve had the chance to work on.</p>
      </header>

      <div className="filters" role="group" aria-label="Filter projects by category">
        {categories.map((c) => (
          <button
            key={c}
            className={`filter${active === c ? " active" : ""}`}
            aria-pressed={active === c}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="project-count mono">{String(shown.length).padStart(2, "0")} projects <span>·</span> {active}</p>
      <div className="project-list">
        {shown.map((project, index) => (
          <article className="project-row" key={project.id}>
            <Link to={`/projects/${project.id}`} className={`project-cover project-cover-small cover-${(index % 3) + 1}`} aria-label={`Read the ${project.title} case study`}>
              {project.image ? (
                <img src={project.image} alt={`${project.title} project`} />
              ) : (
                <>
                  <span className="cover-index">{String(project.year)} / {String(index + 1).padStart(2, "0")}</span>
                  <span className="cover-title">{project.title}</span>
                  <span className="cover-rule" />
                  <span className="cover-stack">{project.stack.slice(0, 3).join(" · ")}</span>
                </>
              )}
            </Link>
            <div className="project-row-copy">
              <p className="mono">{project.year} <span>·</span> {project.category}</p>
              <h2><Link to={`/projects/${project.id}`}>{project.title}</Link></h2>
              <p className="project-summary">{project.summary}</p>
              <div className="project-stack" aria-label="Technology stack">
                {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
              </div>
              <div className="project-links">
                <Link to={`/projects/${project.id}`} className="text-link">Case study <span aria-hidden="true">↗</span></Link>
                {project.links.live && <a className="text-link" href={project.links.live} target="_blank" rel="noreferrer">Live site <span aria-hidden="true">↗</span></a>}
                {project.links.github && <a className="text-link" href={project.links.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
