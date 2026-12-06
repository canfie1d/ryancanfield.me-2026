import { Link } from "@tanstack/react-router";
import type { EssayCard } from "~/site/cms/client";
import { Band } from "~/site/components/design";

export function WritingPage({ essays }: { essays: EssayCard[] }) {
  return (
    <>
      <Band compact>
        <h1>Writing</h1>
      </Band>
      <div className="wrap essay-index">
        {essays.length === 0 && <p className="muted">Writing is on its way.</p>}
        {essays.map((essay) => (
          <article className="essay-row" key={essay.slug}>
            <h2>
              <Link
                to="/writing/$slug"
                params={{ slug: essay.slug }}
                className="card-link"
              >
                {essay.title}
              </Link>
            </h2>
            {essay.dek && <p>{essay.dek}</p>}
            <p className="essay-meta">
              {essay.text &&
                `${Math.max(1, Math.round(essay.text.split(/\s+/).length / 230))} minute read`}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
