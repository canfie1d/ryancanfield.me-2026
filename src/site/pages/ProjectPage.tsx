import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project, Prose as ProseValue } from "~/site/cms/client";
import { Prose } from "~/site/components/Prose";
import {
  defaultTheme,
  projectMedia,
  type Screen,
  type Theme,
} from "~/site/content/projectMedia";

const themeVars = (theme: Theme) =>
  ({
    "--p-bg": theme.bg,
    "--p-ink": theme.ink,
    "--p-accent": theme.accent,
    "--p-soft": theme.soft,
    "--p-on-accent": theme.onAccent ?? "#fff",
    "--p-accent-text": theme.accentText ?? theme.accent,
  }) as CSSProperties;

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** "A, B and C." becomes ["A", "B", "C"]. */
const stackItems = (stack: string) =>
  stack.replace(/\.$/, "").split(/,\s*/).filter(Boolean);

/** Each block of a list as its own paragraph, for the numbered cards. */
const asParagraphs = (value: ProseValue) =>
  (value ?? []).map((block) => ({
    ...block,
    listItem: undefined,
    level: undefined,
  }));

function Shot({ screen, eager }: { screen: Screen; eager?: boolean }) {
  return (
    <img
      className={`screen${screen.phone ? " phone" : ""}${screen.window ? " window" : ""}`}
      src={screen.src}
      alt={screen.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

/** Screens scroll past while the captions stay put; the one in view is marked. */
function InsideTheApp({ screens }: { screens: Screen[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const el of refs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [screens]);

  return (
    <section className="inside wrap" aria-labelledby="inside-title">
      <div className="inside-captions">
        <h2 id="inside-title">Inside the app</h2>
        <ol>
          {screens.map((screen, i) => (
            <li key={screen.src} className={i === active ? "on" : undefined}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              {screen.caption}
            </li>
          ))}
        </ol>
      </div>
      <div className="inside-screens">
        {screens.map((screen, i) => (
          <figure
            key={screen.src}
            className="stage"
            data-index={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
          >
            <Shot screen={screen} />
            <figcaption>{screen.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function ProjectPage({
  project,
  next,
}: {
  project: Project;
  next?: { slug: string; title: string; cardSummary?: string };
}) {
  const media = projectMedia[project.slug];
  const theme = media?.theme ?? defaultTheme;
  const screens = media?.screens ?? [];
  const link = project.link ?? media?.site;
  const nextMedia = next && projectMedia[next.slug];

  return (
    <article className="project" style={themeVars(theme)}>
      <header className={`project-hero${screens.length ? "" : " text-only"}`}>
        <div className="wrap project-hero-grid">
          <div className="project-hero-text">
            {project.status && <span className="badge">{project.status}</span>}
            <h1>{project.title}</h1>
            <div className="project-lede">
              <Prose value={project.whatItIs} />
            </div>
            {link && (
              <div className="actions">
                <a className="btn project-btn" href={link}>
                  Visit {host(link)}
                </a>
              </div>
            )}
          </div>
          {screens.length > 0 && (
            <div className={`collage n${Math.min(screens.length, 3)}`}>
              {screens.slice(0, 3).map((screen, i) => (
                <div key={screen.src} className={`collage-item c${i}`}>
                  <Shot screen={screen} eager={i === 0} />
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      {project.why?.length ? (
        <section className="why wrap" aria-labelledby="why-title">
          <h2 id="why-title">Why I built it</h2>
          <div className="why-text reveal">
            <Prose value={project.why} />
          </div>
        </section>
      ) : null}

      {screens.length > 1 && <InsideTheApp screens={screens} />}

      {project.decisions?.length ? (
        <section className="decisions wrap" aria-labelledby="decisions-title">
          <h2 id="decisions-title">Decisions</h2>
          <ol className="decision-grid">
            {asParagraphs(project.decisions).map((block, i) => (
              <li key={block._key} className="decision reveal">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <Prose value={[block]} />
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {project.stack && (
        <section className="stack wrap" aria-labelledby="stack-title">
          <h2 id="stack-title">Built with</h2>
          <ul>
            {stackItems(project.stack).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {next && (
        <nav
          className="next-project"
          aria-label="Next project"
          style={themeVars(nextMedia?.theme ?? defaultTheme)}
        >
          <Link
            to="/projects/$slug"
            params={{ slug: next.slug }}
            className="wrap next-grid"
          >
            <span>
              <span className="next-label">Next project</span>
              <span className="next-title">{next.title}</span>
              {next.cardSummary && (
                <span className="next-summary">{next.cardSummary}</span>
              )}
            </span>
            {nextMedia?.screens[0] && (
              <img
                className="next-shot"
                src={nextMedia.screens[0].src}
                alt=""
                loading="lazy"
              />
            )}
          </Link>
        </nav>
      )}
    </article>
  );
}
