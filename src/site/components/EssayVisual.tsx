import type { EssayCard } from "~/site/cms/client";

/** About 230 words a minute. */
export const minutesFor = (text?: string) =>
  text
    ? Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 230))
    : undefined;

export function essayMeta(essay: EssayCard) {
  const minutes = minutesFor(essay.text);
  const sections = essay.headings?.length ?? 0;
  return [
    minutes && `${minutes} minute read`,
    sections > 0 && `${sections} sections`,
  ]
    .filter(Boolean)
    .join(" · ");
}

/** The essay's first code sample, shown as an editor window. */
function CodeWindow({ language, code }: { language?: string; code: string }) {
  const lines = code.split("\n").slice(0, 16).join("\n");
  return (
    <figure className="code-window" aria-hidden="true">
      <div className="code-window-bar">
        <i />
        <i />
        <i />
        {language && <span>{language}</span>}
      </div>
      <pre>
        <code>{lines}</code>
      </pre>
    </figure>
  );
}

/** The essay's sections, shown as a page. */
function ContentsSheet({
  title,
  headings,
}: {
  title: string;
  headings: string[];
}) {
  return (
    <figure className="contents-sheet" aria-hidden="true">
      <p className="sheet-title">{title}</p>
      <ul>
        {headings.map((heading) => (
          <li key={heading}>{heading}</li>
        ))}
      </ul>
    </figure>
  );
}

/**
 * A picture of the essay, taken from the essay itself: its first code sample,
 * or its list of sections when it has no code. Decorative, so hidden from
 * screen readers; the same words are on the page.
 */
export function EssayVisual({ essay }: { essay: EssayCard }) {
  if (essay.code?.code) {
    return <CodeWindow language={essay.code.language} code={essay.code.code} />;
  }
  if (essay.headings?.length) {
    return <ContentsSheet title={essay.title} headings={essay.headings} />;
  }
  return null;
}
