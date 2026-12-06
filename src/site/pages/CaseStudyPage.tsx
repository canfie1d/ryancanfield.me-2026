import type { CaseStudy } from "~/site/cms/client";
import {
  Band,
  LeadCards,
  listItems,
  NextBand,
  Statement,
  Showcase,
  SideHeadings,
  Tags,
} from "~/site/components/design";
import { Diagram, hasDiagram } from "~/site/components/Diagram";
import { Prose } from "~/site/components/Prose";

export function CaseStudyPage({
  study,
  next,
}: {
  study: CaseStudy;
  next?: { slug: string; title: string; cardSummary?: string };
}) {
  const facts = [
    ["Role", study.role],
    ["When", study.when],
    ["Team", study.team],
  ].filter(([, value]) => value);

  const sections = [
    { key: "constraints", label: "Constraints", value: study.constraints },
    { key: "how", label: "How it worked", value: study.howItWorked },
    { key: "result", label: "Result", value: study.result },
  ].filter((section) => section.value?.length);

  return (
    <article>
      <Band
        className="case-hero"
        below={
          study.stats?.length ? (
            <ul className="band-stats" aria-label="Results">
              {study.stats.map((stat) => (
                <li key={stat._key}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>
          ) : undefined
        }
      >
        {study.tag && <span className="badge">{study.tag}</span>}
        <h1>{study.title}</h1>
        <div className="case-hero-body">
          <div className="band-lede">
            <Prose value={study.summary} />
          </div>
          {facts.length > 0 && (
            <dl className="band-facts">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Band>

      {study.problem?.length ? (
        <Statement id="problem-title" title="The problem" tone="soft">
          <Prose value={study.problem} />
        </Statement>
      ) : null}

      {hasDiagram(study.slug) && (
        <Showcase id="diagram-title" title="How it fits together">
          <Diagram slug={study.slug} />
        </Showcase>
      )}

      <SideHeadings
        tone="soft"
        sections={sections.map((section) => ({
          key: section.key,
          title: section.label,
          content: <Prose value={section.value} />,
        }))}
      />

      <LeadCards
        id="decisions-title"
        title="Decisions and what they cost"
        items={(study.decisions ?? []).map((item) => ({
          key: item._key,
          lead: item.decision,
          body: item.cost ? <p>{item.cost}</p> : undefined,
        }))}
      />

      {study.stack && (
        <Tags id="stack-title" title="Stack" items={listItems(study.stack)} />
      )}

      {study.whatIdChange?.length ? (
        <Statement id="change-title" title="What I’d change" tone="soft">
          <Prose value={study.whatIdChange} />
        </Statement>
      ) : null}

      {next && (
        <NextBand
          label="Next case study"
          title={next.title}
          summary={next.cardSummary}
          link={{ to: "/work/$slug", params: { slug: next.slug } }}
        />
      )}
    </article>
  );
}
