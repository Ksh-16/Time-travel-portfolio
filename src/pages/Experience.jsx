import { experience } from "../data/experience";

export default function Experience() {
  return (
    <div className="page experience-page">
      <header className="page-intro">
        <p className="eyebrow">Selected experience</p>
        <h1 className="page-title">Time spent<br /><em>learning by doing.</em></h1>
        <p className="page-lead">Simulations, community, and opportunities to work through real problems.</p>
      </header>
      <section className="experience-list" aria-label="Experience timeline">
        {experience.map((item, index) => (
          <article className="experience-entry" key={item.id}>
            <div className="experience-index mono">{String(index + 1).padStart(2, "0")}</div>
            <div className="experience-main">
              <p className="mono">{item.period}{item.mode && ` · ${item.mode}`}</p>
              <h2>{item.title}</h2>
              <p className="experience-place">{item.place}</p>
            </div>
            <ul>
              {item.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}
