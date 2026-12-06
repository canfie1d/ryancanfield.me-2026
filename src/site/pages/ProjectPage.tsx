import { Link } from "@tanstack/react-router";
import type { Project, Prose as ProseValue } from "~/site/cms/client";
import { Prose } from "~/site/components/Prose";
import { projectMedia, type Screen } from "~/site/content/projectMedia";

function Shot({ screen, eager }: { screen: Screen; eager?: boolean }) {
  return (
    <figure className={screen.tall ? "shot tall" : "shot"}>
      <img
        src={screen.src}
        alt={screen.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </figure>
  );
}

function Feature({
  title,
  value,
  screen,
  flip,
}: {
  title: string;
  value: ProseValue;
  screen?: Screen;
  flip?: boolean;
}) {
  if (!value?.length) return null;
  return (
    <section
      className={`feature wrap${flip ? " flip" : ""}${screen ? "" : " solo"}`}
    >
      <div className="feature-text reveal">
        <h2>{title}</h2>
        <Prose value={value} />
      </div>
      {screen && (
        <div className="feature-media rise-in">
          <Shot screen={screen} />
        </div>
      )}
    </section>
  );
}

export function ProjectPage({
  project,
  next,
}: {
  project: Project;
  next?: { slug: string; title: string };
}) {
  const media = projectMedia[project.slug];
  const [hero, ...rest] = media?.screens ?? [];
  const link = project.link ?? media?.site;
  const extra = rest.slice(2);

  return (
    <article className="project">
      <header className="project-hero wrap">
        <div>
          {project.status && <span className="pill">{project.status}</span>}
          <h1>{project.title}</h1>
          <div className="lede-prose">
            <Prose value={project.whatItIs} />
          </div>
          {link && (
            <div className="actions">
              <a className="btn" href={link}>
                Visit {project.title}
              </a>
            </div>
          )}
        </div>
        {hero && (
          <div className="project-hero-media">
            <Shot screen={hero} eager />
          </div>
        )}
      </header>

      <Feature title="Why I built it" value={project.why} screen={rest[0]} />
      <Feature
        title="Decisions"
        value={project.decisions}
        screen={rest[1]}
        flip
      />

      {extra.length > 0 && (
        <div className="shot-row wrap">
          {extra.map((screen) => (
            <div className="rise-in" key={screen.src}>
              <Shot screen={screen} />
            </div>
          ))}
        </div>
      )}

      {project.stack && (
        <dl className="facts wrap">
          <div>
            <dt>Stack</dt>
            <dd>{project.stack}</dd>
          </div>
        </dl>
      )}

      {next && (
        <nav className="next-project wrap" aria-label="Next project">
          <span className="muted">Next project</span>
          <Link to="/projects/$slug" params={{ slug: next.slug }}>
            {next.title}
          </Link>
        </nav>
      )}
    </article>
  );
}
