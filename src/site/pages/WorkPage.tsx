import { useEffect, useState } from "react";
import type { CaseStudyCard, ProjectCard } from "~/site/cms/client";
import { Band } from "~/site/components/design";
import { broll, responsive } from "~/site/content/broll";
import { CaseStudyTile, ProjectTile } from "~/site/components/WorkTiles";

const FILTERS = [
  { key: "all", label: "Everything" },
  { key: "client", label: "Client work" },
  { key: "personal", label: "Personal projects" },
] as const;

type Filter = (typeof FILTERS)[number]["key"];

export function WorkPage({
  caseStudies,
  projects,
}: {
  caseStudies: CaseStudyCard[];
  projects: ProjectCard[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  // Links like /work?show=client open with that filter on.
  useEffect(() => {
    const show = new URLSearchParams(location.search).get("show");
    if (show === "client" || show === "personal") setFilter(show);
  }, []);
  const showClient = filter !== "personal";
  const showPersonal = filter !== "client";

  return (
    <>
      <Band
        className="work-hero"
        aside={
          <div className="writing-photos" aria-hidden="true">
            <img
              className="wp-main"
              {...responsive(
                broll.workHero[0],
                "(max-width: 820px) 80vw, 24vw",
              )}
              alt=""
              width={1400}
              height={933}
              fetchPriority="high"
            />
            <img
              className="wp-inset"
              {...responsive(
                broll.workHero[1],
                "(max-width: 820px) 40vw, 12vw",
              )}
              alt=""
              width={1400}
              height={933}
            />
          </div>
        }
      >
        <h1>Work</h1>
        <p className="band-lede">
          An agentic development lifecycle, a sync between two systems with no
          API, and a platform rebuilt for about 20,000 daily users, plus four
          products I built myself.
        </p>
        <div className="filters" role="group" aria-label="Show">
          {FILTERS.map((item) => (
            <button
              key={item.key}
              type="button"
              className="filter"
              aria-pressed={filter === item.key}
              onClick={() => setFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </Band>

      <section className="wrap section" aria-label="All work">
        <div className="tiles tiles-single">
          {showClient &&
            caseStudies.map((study) => (
              <CaseStudyTile
                key={study.slug}
                slug={study.slug}
                title={study.title}
                summary={study.cardSummary}
                href={`/work/${study.slug}`}
                kind="Client work"
              />
            ))}
          {showPersonal &&
            projects.map((project) => (
              <ProjectTile
                wide
                key={project.slug}
                slug={project.slug}
                name={project.title}
                summary={project.cardSummary}
                status={project.status}
                href={`/projects/${project.slug}`}
                kind="Personal project"
              />
            ))}
        </div>
      </section>
    </>
  );
}
