import { Link } from "react-router-dom";

const skills = [
  { name: "Languages", items: ["Java", "C++", "Python", "C"] },
  { name: "Frontend", items: ["React", "JavaScript", "HTML & CSS"] },
  { name: "Backend", items: ["Java", "Node.js", "Django"] },
  { name: "Data", items: ["Python", "Data Analytics", "PostgreSQL", "MySQL"] },
];

const story = [
  { num: "01", title: "Curiosity first", text: "I was the student who wanted to know how things worked. Science fairs gave that curiosity somewhere to go: I competed several times, reached the state level, and found my voice at a personality development camp." },
  { num: "02", title: "Learning by building", text: "Programming gave me a way to turn questions into working things. Hackathons, virtual job simulations, and projects across Django, React, and data have become my most useful classrooms." },
  { num: "03", title: "Making room for others", text: "At college, I joined the GDG community as a DSA lead, helping fellow students learn alongside me while continuing to find my own next challenge." },
  { num: "04", title: "What’s next", text: "I’m looking forward to contributing to open source and growing into a backend-focused software engineer with strong data skills." },
];

const education = [
  {
    name: "Guru Gobind Singh Indraprastha University",
    detail: "B.Tech in Computer Science & Engineering",
    note: "Bhagwan Parshuram Institute of Technology",
    period: "2025-2029",
    result: "CGPA 8.77",
  },
  {
    name: "MCLSBM",
    detail: "Primary and high school education",
    period: "2021-2025",
    result: "Class 12 · 84.4%  /  Class 10 · 94%",
  },
];

export default function About() {
  return (
    <div className="page about">
      <header className="page-intro about-intro">
        <p className="eyebrow">A little about me</p>
        <h1 className="page-title">Learning out loud,<br /><em>building as I go.</em></h1>
        <p className="page-lead">
          I’m Kanishka, a computer science student interested in software engineering
          and data analytics. I like taking an idea apart, understanding how it works,
          and putting it back together as something useful.
        </p>
      </header>

      <section className="about-profile">
        <figure className="profile-figure">
          <img src="/profile_img.jpeg" alt="Kanishka Sharma" width="340" height="375" />
          <figcaption className="mono">Kanishka Sharma · CSE ’29</figcaption>
        </figure>
        <div className="about-aside">
          <p className="eyebrow">Where I’m starting</p>
          <p className="about-aside-lead">B.Tech Computer Science &amp; Engineering</p>
          <p>Guru Gobind Singh Indraprastha University</p>
          <p className="mono">Bhagwan Parshuram Institute of Technology</p>
          <hr />
          <p className="eyebrow">Current interests</p>
          <p>Backend systems, data analytics, and the craft of building clear, useful products.</p>
          <Link to="/contact" className="text-link">Say hello <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="story-section">
        <div className="section-heading">
          <div><p className="eyebrow">The path so far</p><h2>Still becoming<span className="heading-period">.</span></h2></div>
          <span className="section-side-note mono">Not a straight line</span>
        </div>
        <div className="story-timeline">
          {story.map((item) => (
            <article className="story-entry" key={item.num}>
              <span className="story-number mono">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-skills">
        <div className="section-heading">
          <div><p className="eyebrow">Tools I’m learning with</p><h2>My toolkit<span className="heading-period">.</span></h2></div>
        </div>
        <div className="skill-list">
          {skills.map((group) => (
            <div className="skill-row" key={group.name}>
              <h3>{group.name}</h3>
              <p>{group.items.join("  /  ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="education-section">
        <div className="section-heading">
          <div><p className="eyebrow">The formal chapter</p><h2>Education<span className="heading-period">.</span></h2></div>
        </div>
        <div className="education-list">
          {education.map((item) => (
            <article className="education-entry" key={item.name}>
              <p className="mono">{item.period}</p>
              <div>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
                {item.note && <p className="education-note">{item.note}</p>}
              </div>
              <span className="education-result">{item.result}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}