import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const p = projects.find((x) => x.id === id);

  if (!p) {
    return (
      <div className="page project-detail">
        <p className="eyebrow">Not in this archive</p>
        <h1 className="page-title">Project not found.</h1>
        <p className="page-lead">There isn’t a project with that address.</p>
        <Link to="/projects" className="text-link">← Back to projects</Link>
      </div>
    );
  }

  return (
    <div className="page project-detail">
      <Link to="/projects" className="text-link back-link">← All projects</Link>
      <header className="detail-intro">
        <p className="eyebrow">{p.year} <span>·</span> {p.category}</p>
        <h1 className="page-title">{p.title}<span className="heading-period">.</span></h1>
        <p className="page-lead">{p.summary}</p>
      </header>

      {p.image ? (
        <figure className="detail-image"><img src={p.image} alt={`${p.title} project`} /></figure>
      ) : (
        <div className="detail-cover">
          <span className="mono">PROJECT FILE / {p.year}</span>
          <span>{p.title}</span>
          <span className="mono">{p.stack.slice(0, 4).join(" · ")}</span>
        </div>
      )}

      <div className="detail-layout">
        <aside className="detail-facts">
          {p.role && <div><p className="eyebrow">My role</p><p>{p.role}</p></div>}
          <div>
            <p className="eyebrow">Built with</p>
            <div className="project-stack">{p.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
          </div>
          <div className="project-links">
            {p.links.live && <a className="text-link" href={p.links.live} target="_blank" rel="noreferrer">Visit live site <span aria-hidden="true">↗</span></a>}
            {p.links.github && <a className="text-link" href={p.links.github} target="_blank" rel="noreferrer">View source <span aria-hidden="true">↗</span></a>}
          </div>
        </aside>
        <div className="detail-story">
          {p.problem && <section><p className="eyebrow">The problem</p><p className="detail-problem">{p.problem}</p></section>}
          {p.highlights && <section><p className="eyebrow">What I worked on</p><ul>{p.highlights.map((highlight) => <li key={highlight}>{highlight.replace(/^\d+\.\s*/, "")}</li>)}</ul></section>}
        </div>
      </div>
    </div>
  );
}