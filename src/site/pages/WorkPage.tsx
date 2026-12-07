import { useEffect, useState } from "react";
import type { CaseStudyCard, ProjectCard } from "~/site/cms/client";
import { Band } from "~/site/components/design";
import { Diagram } from "~/site/components/Diagram";
import { projectMedia } from "~/site/content/projectMedia";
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
          <div className="work-hero-visual" aria-hidden="true">
            <div className="work-hero-diagram">
              <Diagram slug="asdlc" />
            </div>
            {projectMedia.panside?.screens[0] && (
              <img
                className="work-hero-phone"
                src={projectMedia.panside.screens[0].src}
                alt=""
              />
            )}
            {projectMedia.offset?.screens[0] && (
              <img
                className="work-hero-card"
                src={projectMedia.offset.screens[0].src}
                alt=""
              />
            )}
          </div>
        }
      >
        <h1>Work</h1>
        <p className="band-lede">
          {caseStudies.length} client case studies and {projects.length}{" "}
          products of my own.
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
