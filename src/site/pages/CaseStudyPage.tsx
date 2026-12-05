import type { CaseStudy } from "~/site/cms/client";
import { Part, Prose } from "~/site/components/Prose";

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const facts = [
    ["Role", study.role],
    ["When", study.when],
    ["Team", study.team],
    ["Stack", study.stack],
  ].filter(([, value]) => value);
  return (
    <article className="wrap section reading">
      {study.tag && <p className="tag">{study.tag}</p>}
      <h1>{study.title}</h1>
      <div className="lede-prose">
        <Prose value={study.summary} />
      </div>
      {facts.length > 0 && (
        <dl className="facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {study.stats && study.stats.length > 0 && (
        <div className="proof">
          {study.stats.map((stat) => (
            <p className="stat" key={stat._key}>
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </p>
          ))}
        </div>
      )}
      <Part title="The problem" value={study.problem} />
      <Part title="Constraints" value={study.constraints} />
      <Part title="How it worked" value={study.howItWorked} />
      {study.decisions && study.decisions.length > 0 && (
        <section className="part">
          <h2>Decisions and what they cost</h2>
          {study.decisions.map((item) => (
            <div key={item._key}>
              <h3>{item.decision}</h3>
              {item.cost && <p>{item.cost}</p>}
            </div>
          ))}
        </section>
      )}
      <Part title="Result" value={study.result} />
      <Part title="What I'd change" value={study.whatIdChange} />
    </article>
  );
}
