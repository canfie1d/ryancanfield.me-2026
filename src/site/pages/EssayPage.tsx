import type { Essay } from "~/site/cms/client";
import { Prose } from "~/site/components/Prose";

export function EssayPage({ essay }: { essay: Essay }) {
  return (
    <article className="wrap section reading essay">
      <h1>{essay.title}</h1>
      {essay.dek && <p className="lede">{essay.dek}</p>}
      <Prose value={essay.body} />
    </article>
  );
}
