import type { CSSProperties } from "react";
import { Collage, Shot, themeVars } from "~/site/components/design";
import { Diagram, hasDiagram } from "~/site/components/Diagram";
import {
  caseThemes,
  defaultTheme,
  projectMedia,
} from "~/site/content/projectMedia";

/** A case study as a wide row: words on one side, its diagram on the other. */
export function CaseStudyRow({
  slug,
  tag,
  title,
  summary,
  href,
  flip,
  meta,
}: {
  slug: string;
  tag?: string;
  title: string;
  summary?: string;
  href?: string;
  flip?: boolean;
  meta?: string;
}) {
  return (
    <article className={`work-row${flip ? " flip" : ""}`}>
      <div className="work-row-text reveal">
        <h3>
          {href ? (
            <a className="card-link" href={href}>
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        {summary && <p>{summary}</p>}
        {(tag || meta) && (
          <p className="muted small">
            {[tag, meta].filter(Boolean).join(" · ")}
          </p>
        )}
        {href && (
          <span className="more" aria-hidden="true">
            Read the case study →
          </span>
        )}
      </div>
      {hasDiagram(slug) && (
        <div className="work-row-media rise-in">
          <Diagram slug={slug} />
        </div>
      )}
    </article>
  );
}

/** A personal project as a tile in its product's colors, with its screen peeking in. */
export function ProjectTile({
  slug,
  name,
  summary,
  status,
  href,
  wide,
  kind,
}: {
  slug: string;
  name: string;
  summary?: string;
  status?: string;
  href?: string;
  wide?: boolean;
  /** A label like "Personal project", shown with the status. */
  kind?: string;
}) {
  const media = projectMedia[slug];
  const theme = media?.theme ?? defaultTheme;
  const screen = media ? media.screens[media.use.tile] : undefined;
  return (
    <article
      className={`project-tile${wide ? " wide" : ""}`}
      data-slug={slug}
      style={themeVars(theme) as CSSProperties}
    >
      <div className="tile-text">
        {(kind || status) && (
          <div className="badges">
            {kind && <span className="badge">{kind}</span>}
            {status && <span className="badge">{status}</span>}
          </div>
        )}
        <h3>
          {href ? (
            <a className="card-link" href={href}>
              {name}
            </a>
          ) : (
            name
          )}
        </h3>
        {summary && <p>{summary}</p>}
      </div>
      {screen &&
        (wide ? (
          <div className="tile-collage">
            <Collage screens={[screen]} />
          </div>
        ) : (
          <div className="tile-shot">
            <Shot screen={screen} />
          </div>
        ))}
    </article>
  );
}

/** A case study as a tile, on the site surface with its diagram peeking in. */
export function CaseStudyTile({
  slug,
  title,
  summary,
  href,
  kind,
}: {
  slug: string;
  title: string;
  summary?: string;
  href: string;
  kind: string;
}) {
  return (
    <article
      className="project-tile wide case-tile themed"
      style={themeVars(caseThemes[slug] ?? defaultTheme) as CSSProperties}
    >
      <div className="tile-text">
        <span className="badge">{kind}</span>
        <h3>
          <a className="card-link" href={href}>
            {title}
          </a>
        </h3>
        {summary && <p>{summary}</p>}
      </div>
      {hasDiagram(slug) && (
        <div className="tile-collage case-tile-visual">
          <div className="case-tile-diagram">
            <Diagram slug={slug} />
          </div>
        </div>
      )}
    </article>
  );
}
