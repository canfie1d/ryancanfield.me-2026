import type { CSSProperties } from "react";
import { Shot, themeVars } from "~/site/components/design";
import { Diagram, hasDiagram } from "~/site/components/Diagram";
import type { WorkType } from "~/site/content/home";
import { projectMedia, themeFor } from "~/site/content/projectMedia";

type Item = { slug: string; name: string; href?: string };

/**
 * A kind of work as a card: a picture from its first project, what the work
 * is, and links to each project behind it.
 */
function TypeCard({ type, items }: { type: WorkType; items: Item[] }) {
  const first = type.slugs[0]!;
  const media = projectMedia[first];
  const theme = themeFor(first);
  const style = theme ? (themeVars(theme) as CSSProperties) : undefined;
  return (
    <article className={`type-card${theme ? " product" : ""}`} style={style}>
      <div className="type-visual" aria-hidden="true">
        {hasDiagram(first) ? (
          <div className="type-diagram">
            <Diagram slug={first} />
          </div>
        ) : (
          media?.use.card !== undefined &&
          media.screens[media.use.card] && (
            <Shot screen={media.screens[media.use.card]!} />
          )
        )}
      </div>
      <div className="type-text">
        <h3>{type.title}</h3>
        <p>{type.body}</p>
        <ul className="type-links">
          {type.slugs.map((slug) => {
            const item = items.find((i) => i.slug === slug);
            if (!item) return null;
            return (
              <li key={slug}>
                {item.href ? (
                  <a href={item.href}>{item.name} →</a>
                ) : (
                  <span>{item.name}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}

export function WorkTypes({
  id,
  title,
  intro,
  types,
  items,
  allHref,
  allLabel,
}: {
  id: string;
  title: string;
  intro?: string;
  types: readonly WorkType[];
  items: Item[];
  allHref: string;
  allLabel: string;
}) {
  return (
    <section id={id} className="wrap section" aria-labelledby={`${id}-title`}>
      <div className="type-head">
        <h2 id={`${id}-title`} className="section-head">
          {title}
        </h2>
        {intro && <p className="lede">{intro}</p>}
      </div>
      <div className="type-grid">
        {types.map((type) => (
          <TypeCard key={type.title} type={type} items={items} />
        ))}
      </div>
      <p className="type-all">
        <a className="btn ghost" href={allHref}>
          {allLabel}
        </a>
      </p>
    </section>
  );
}
