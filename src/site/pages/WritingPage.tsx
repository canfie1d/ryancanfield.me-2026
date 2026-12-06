import { Link } from "@tanstack/react-router";
import type { EssayCard } from "~/site/cms/client";

export function WritingPage({ essays }: { essays: EssayCard[] }) {
  return (
    <div className="wrap section reading">
      <h1>Writing</h1>
      {essays.length === 0 && <p className="muted">Writing is on its way.</p>}
      <ul className="essay-list">
        {essays.map((essay) => (
          <li key={essay.slug}>
            <h2>
              <Link to="/writing/$slug" params={{ slug: essay.slug }}>
                {essay.title}
              </Link>
            </h2>
            {essay.dek && <p className="muted">{essay.dek}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
