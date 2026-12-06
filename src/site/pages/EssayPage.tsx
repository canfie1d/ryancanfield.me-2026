import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import { useEffect, useState } from "react";
import type { CodeBlock, Essay } from "~/site/cms/client";
import { Band } from "~/site/components/design";
import { EssayVisual, minutesFor } from "~/site/components/EssayVisual";

type Body = NonNullable<Essay["body"]>;
type TextBlock = Exclude<Body[number], CodeBlock>;

const isText = (block: Body[number]): block is TextBlock =>
  block._type === "block";

const plain = (block: TextBlock) =>
  (block.children ?? []).map((span) => span.text ?? "").join("");

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Same count as the Writing page: prose only, about 230 words a minute. */
export const readingMinutes = (body: Body) =>
  minutesFor(body.filter(isText).map(plain).join(" ")) ?? 1;

const components: PortableTextComponents = {
  block: {
    h2: ({ children, value }) => (
      <h2 id={slugify(plain(value as TextBlock))}>{children}</h2>
    ),
  },
  types: {
    codeBlock: ({ value }: { value: CodeBlock }) => (
      <pre
        className="code"
        data-language={value.language}
        // Long lines scroll sideways, so keyboard users need to reach it.
        tabIndex={0}
      >
        <code>{value.code}</code>
      </pre>
    ),
  },
};

/** The essay's sections, pinned beside it. The one being read is marked. */
function Contents({ headings }: { headings: string[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    for (const heading of headings) {
      const el = document.getElementById(slugify(heading));
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [headings]);

  return (
    <nav className="contents" aria-label="In this essay">
      <p className="contents-title">In this essay</p>
      <ul>
        {headings.map((heading) => (
          <li
            key={heading}
            className={active === slugify(heading) ? "on" : undefined}
          >
            <a href={`#${slugify(heading)}`}>{heading}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function EssayPage({ essay }: { essay: Essay }) {
  const body = essay.body ?? [];
  const firstCode = body.find(
    (block): block is CodeBlock => block._type === "codeBlock",
  );
  const headings = body
    .filter(isText)
    .filter((block) => block.style === "h2")
    .map(plain);

  return (
    <article>
      <Band
        compact
        aside={
          firstCode ? (
            <EssayVisual
              essay={{ slug: essay.slug, title: essay.title, code: firstCode }}
            />
          ) : undefined
        }
      >
        <h1 className="h1-long">{essay.title}</h1>
        {essay.dek && <p className="band-lede">{essay.dek}</p>}
        <p className="band-meta">{readingMinutes(body)} minute read</p>
      </Band>
      <div className={`essay-layout wrap${headings.length > 2 ? "" : " solo"}`}>
        {headings.length > 2 && <Contents headings={headings} />}
        <div className="essay-body">
          <PortableText
            value={body as PortableTextBlock[]}
            components={components}
          />
        </div>
      </div>
    </article>
  );
}
