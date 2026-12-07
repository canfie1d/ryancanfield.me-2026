import { Link } from "@tanstack/react-router";
import type { EssayCard } from "~/site/cms/client";
import { Band } from "~/site/components/design";
import { essayMeta } from "~/site/components/EssayVisual";
import { broll, responsive } from "~/site/content/broll";

/** An essay as a tile, like the personal project tiles, with its picture peeking in. */
function EssayTile({ essay }: { essay: EssayCard }) {
  return (
    <article className="project-tile essay-tile">
      <div className="tile-text">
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
        <p className="tile-meta">{essayMeta(essay)}</p>
      </div>
    </article>
  );
}

export function WritingPage({ essays }: { essays: EssayCard[] }) {
  return (
    <>
      <Band
        compact
        aside={
          <div className="writing-photos" aria-hidden="true">
            <img
              className="wp-main"
              {...responsive(broll.desk[0], "(max-width: 820px) 80vw, 24vw")}
              alt=""
              width={1400}
              height={933}
              fetchPriority="high"
            />
            <img
              className="wp-inset"
              {...responsive(broll.desk[1], "(max-width: 820px) 40vw, 12vw")}
              alt=""
              width={1400}
              height={933}
            />
          </div>
        }
      >
        <h1>Writing</h1>
        <p className="band-lede">
          {essays.length === 0
            ? "Writing is on its way."
            : "How I work with agents, how I lead, and what I've changed my mind about."}
        </p>
      </Band>

      {essays.length > 0 && (
        <section className="wrap section" aria-label="Essays">
          <div className="tiles">
            {essays.map((essay) => (
              <EssayTile key={essay.slug} essay={essay} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
