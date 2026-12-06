import type { Project } from "~/site/cms/client";
import {
  Band,
  Broll,
  Collage,
  LeadCards,
  listItems,
  NextBand,
  Pinned,
  proseToCards,
  Stage,
  Statement,
  Tags,
  themeVars,
} from "~/site/components/design";
import { Prose } from "~/site/components/Prose";
import { broll } from "~/site/content/broll";
import { defaultTheme, projectMedia } from "~/site/content/projectMedia";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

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
    <article style={themeVars(theme)}>
      <Band
        theme={theme}
        aside={screens.length ? <Collage screens={screens} eager /> : undefined}
      >
        {project.status && <span className="badge">{project.status}</span>}
        <h1>{project.title}</h1>
        <div className="band-lede">
          <Prose value={project.whatItIs} />
        </div>
        {link && (
          <div className="actions">
            <a className="btn accent-btn" href={link}>
              Visit {host(link)}
            </a>
          </div>
        )}
      </Band>

      {project.why?.length ? (
        <Statement
          id="why-title"
          title="Why I built it"
          tone="soft"
          aside={
            project.slug === "pause-reset" ? (
              <Broll images={[broll.sunset]} variant="side" />
            ) : undefined
          }
        >
          <Prose value={project.why} />
        </Statement>
      ) : null}

      {screens.length > 1 && (
        <Pinned
          id="inside-title"
          title="Inside the app"
          items={screens.map((screen) => ({
            key: screen.src,
            label: screen.caption,
            content: <Stage screen={screen} />,
          }))}
        />
      )}

      <LeadCards
        id="decisions-title"
        title="Decisions"
        items={proseToCards(project.decisions)}
      />

      {project.stack && (
        <Tags
          id="stack-title"
          title="Built with"
          items={listItems(project.stack)}
        />
      )}

      {next && (
        <NextBand
          label="Next project"
          title={next.title}
          summary={next.cardSummary}
          theme={nextMedia?.theme ?? defaultTheme}
          image={nextMedia?.screens[0]?.src}
          link={{ to: "/projects/$slug", params: { slug: next.slug } }}
        />
      )}
    </article>
  );
}
