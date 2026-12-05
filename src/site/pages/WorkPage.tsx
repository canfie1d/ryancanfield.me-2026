import { Link } from "@tanstack/react-router";
import type { CaseStudyCard, ProjectCard } from "~/site/cms/client";

export function WorkPage({
  caseStudies,
  projects,
}: {
  caseStudies: CaseStudyCard[];
  projects: ProjectCard[];
}) {
  return (
    <div className="wrap section">
      <h1>Work</h1>
      <h2 className="kicker">Client work</h2>
      {caseStudies.length === 0 && (
        <p className="muted">Case studies are on their way.</p>
      )}
      <div className="cards">
        {caseStudies.map((study) => (
          <article
            className={study.featured ? "card big" : "card"}
            key={study.slug}
          >
            {study.tag && <p className="tag">{study.tag}</p>}
            <h3>
              <Link
                to="/work/$slug"
                params={{ slug: study.slug }}
                className="card-link"
              >
                {study.title}
              </Link>
            </h3>
            {study.cardSummary && <p>{study.cardSummary}</p>}
          </article>
        ))}
      </div>
      <h2 className="kicker section-gap">Personal projects</h2>
      <ul className="list">
        {projects.map((project) => (
          <li key={project.slug}>
            <h3>
              <Link to="/projects/$slug" params={{ slug: project.slug }}>
                {project.title}
              </Link>
            </h3>
            {project.cardSummary && <p>{project.cardSummary}</p>}
            {project.status && <span className="pill">{project.status}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
