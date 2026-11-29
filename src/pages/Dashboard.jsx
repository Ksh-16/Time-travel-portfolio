import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { certifications } from "../data/certifications";
import { experience } from "../data/experience";
import GitHubActivity from "../components/GitHubActivity";

const HeroBackground = lazy(() => import("../components/HeroBackground"));

function ProjectCover({ project, index }) {
  return (
    <div className={`project-cover cover-${index + 1}`} aria-hidden="true">
      {project.image ? (
        <img src={project.image} alt="" />
      ) : (
        <>
          <span className="cover-index">FIELD NOTE / {String(index + 1).padStart(2, "0")}</span>
          <span className="cover-title">{project.title}</span>
          <span className="cover-rule" />
          <span className="cover-stack">{project.stack.slice(0, 3).join(" · ")}</span>
        </>
      )}
    </div>
  );
}

export default function Dashboard() {
  const featured = projects.slice(0, 3);
  const stats = [
    { value: projects.length, label: "Projects" },
    { value: experience.length, label: "Experiences" },
    { value: certifications.length, label: "Credentials" },
  ];

  return (
    <div className="page dashboard">
      <section className="hero hero-stage">
        <Suspense fallback={null}>
          <HeroBackground variant="orbit" />
        </Suspense>
        <div className="hero-content">
          <p className="eyebrow"><span className="pulse-dot" /> Kanishka Sharma <span className="eyebrow-divider">/</span> Developer in progress</p>
          <h1>I build for the<br /><em>curious</em> and the useful.</h1>
          <p className="hero-copy">
            Computer science student exploring software engineering, thoughtful interfaces,
            and the systems that make them work.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="btn">Explore selected work <span aria-hidden="true">↗</span></Link>
            <a href="/Kanishka-Resume.pdf" className="text-link" download>Resume <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-meta">
            <span className="mono">Based in India</span>
            <span className="mono">CSE · 2025—2029</span>
          </div>
        </div>
        <p className="hero-side-note mono">A work in progress,<br />by design.</p>
      </section>

      <section className="stats-strip" aria-label="Portfolio overview">
        {stats.map((stat) => (
          <div className="stat-item" key={stat.label}>
            <span className="stat-value">{String(stat.value).padStart(2, "0")}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
        <p className="stats-note">Learning by making things that solve real problems.</p>
      </section>

      <section className="home-work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A few things I’ve made</p>
            <h2>Selected work<span className="heading-period">.</span></h2>
          </div>
          <Link to="/projects" className="text-link">All projects <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="featured-projects">
          {featured.map((project, index) => (
            <article className={`featured-project${index === 0 ? " featured-project-lead" : ""}`} key={project.id}>
              <Link to={`/projects/${project.id}`} className="project-cover-link" aria-label={`Read the ${project.title} case study`}>
                <ProjectCover project={project} index={index} />
              </Link>
              <div className="featured-project-copy">
                <p className="mono">{project.year} <span>·</span> {project.category}</p>
                <h3><Link to={`/projects/${project.id}`}>{project.title}</Link></h3>
                <p>{project.summary}</p>
                <Link to={`/projects/${project.id}`} className="text-link">Read case study <span aria-hidden="true">↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-about">
        <p className="eyebrow">A little context</p>
        <div className="home-about-copy">
          <h2>Still learning.<br /><em>Always building.</em></h2>
          <div>
            <p>
              I’m a CSE student who learns best by taking an idea from first sketch
              to something people can use. My interests currently sit between backend
              engineering, data, and the details that make a product feel right.
            </p>
            <Link to="/about" className="text-link">More about me <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <GitHubActivity />

      <section className="home-contact">
        <p className="eyebrow">Have something in mind?</p>
        <h2>Good work starts<br />with a conversation.</h2>
        <Link to="/contact" className="btn">Get in touch <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}
