import type { Project } from "~/site/cms/client";
import { Part, Prose } from "~/site/components/Prose";

export function ProjectPage({ project }: { project: Project }) {
  return (
    <article className="wrap section reading">
      {project.status && <span className="pill">{project.status}</span>}
      <h1>{project.title}</h1>
      <div className="lede-prose">
        <Prose value={project.whatItIs} />
      </div>
      <Part title="Why" value={project.why} />
      <Part title="Decisions" value={project.decisions} />
      {project.stack && (
        <p className="muted">
          <strong>Stack.</strong> {project.stack}
        </p>
      )}
      {project.link && (
        <p>
          <a className="btn" href={project.link}>
            Visit {project.title}
          </a>
        </p>
      )}
    </article>
  );
}
