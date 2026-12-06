import { Link } from "@tanstack/react-router";
import type { EssayCard } from "~/site/cms/client";
import { Band, Broll } from "~/site/components/design";
import { broll } from "~/site/content/broll";
import { EssayVisual, essayMeta } from "~/site/components/EssayVisual";

function EssayRow({ essay, flip }: { essay: EssayCard; flip?: boolean }) {
  return (
    <article className={`work-row essay-row${flip ? " flip" : ""}`}>
      <div className="work-row-text reveal">
        <h3>
          <Link
            to="/writing/$slug"
            params={{ slug: essay.slug }}
            className="card-link"
          >
            {essay.title}
          </Link>
        </h3>
        <p>{essay.dek ?? essay.excerpt}</p>
        <p className="muted small">{essayMeta(essay)}</p>
        <span className="more" aria-hidden="true">
          Read the essay →
        </span>
      </div>
      <div className="essay-row-media rise-in">
        <EssayVisual essay={essay} />
      </div>
    </article>
  );
}

export function WritingPage({ essays }: { essays: EssayCard[] }) {
  const [latest, ...rest] = essays;

  if (!latest) {
    return (
      <Band compact>
        <h1>Writing</h1>
        <p className="band-lede">Writing is on its way.</p>
      </Band>
    );
  }

  return (
    <>
      <Band aside={<EssayVisual essay={latest} />} className="writing-band">
        <h1>Writing</h1>
        <article className="featured-essay">
          <h2>
            <Link to="/writing/$slug" params={{ slug: latest.slug }}>
              {latest.title}
            </Link>
          </h2>
          <p className="band-lede">{latest.dek ?? latest.excerpt}</p>
          <p className="band-meta">{essayMeta(latest)}</p>
          <div className="actions">
            <Link
              className="btn"
              to="/writing/$slug"
              params={{ slug: latest.slug }}
            >
              Read the essay
            </Link>
          </div>
        </article>
      </Band>

      <div className="wrap broll-gap">
        <Broll images={[broll.speaking, broll.candid]} />
      </div>

      {rest.length > 0 && (
        <section
          className="wrap section tone tone-soft"
          aria-labelledby="more-title"
        >
          <h2 id="more-title" className="section-head">
            More essays
          </h2>
          <div className="work-rows">
            {rest.map((essay, i) => (
              <EssayRow key={essay.slug} essay={essay} flip={i % 2 === 0} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
