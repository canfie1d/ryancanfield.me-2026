import type { CaseStudy } from "~/site/cms/client";
import {
  Band,
  BigStats,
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
        aside={
          study.stats?.length ? <BigStats stats={study.stats} /> : undefined
        }
      >
        {study.tag && <span className="badge">{study.tag}</span>}
        <h1 className="h1-long">{study.title}</h1>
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
      </Band>

      {study.problem?.length ? (
        <Statement id="problem-title" title="The problem">
          <Prose value={study.problem} />
        </Statement>
      ) : null}

      {hasDiagram(study.slug) && (
        <Showcase id="diagram-title" title="How it fits together">
          <Diagram slug={study.slug} />
        </Showcase>
      )}

      <SideHeadings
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
        <Statement id="change-title" title="What I’d change">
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
