import { certifications } from "../data/certifications";

export default function Certifications() {
  return (
    <div className="page certifications-page">
      <header className="page-intro">
        <p className="eyebrow">Proof of practice</p>
        <h1 className="page-title">A record of<br /><em>showing up.</em></h1>
        <p className="page-lead">Courses, simulations, and events that have shaped what I’m learning.</p>
      </header>
      <section className="credential-list" aria-label="Certifications and credentials">
        {certifications.map((item, index) => (
          <article className="credential-entry" key={item.id}>
            <span className="credential-index mono">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="mono">{item.year}</p>
              <h2>{item.title}</h2>
            </div>
            <p className="credential-issuer">{item.issuer}</p>
            {item.verify ? (
              <a className="credential-link text-link" href={item.verify} target="_blank" rel="noreferrer">Verify <span aria-hidden="true">↗</span></a>
            ) : <span className="credential-link mono">No link available</span>}
          </article>
        ))}
      </section>
    </div>
  );
}
