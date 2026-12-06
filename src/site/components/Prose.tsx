import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import type { CodeBlock, Essay, Prose as ProseValue } from "~/site/cms/client";

const components: PortableTextComponents = {
  types: {
    codeBlock: ({ value }: { value: CodeBlock }) => (
      <pre className="code" data-language={value.language}>
        <code>{value.code}</code>
      </pre>
    ),
  },
};

export function Prose({ value }: { value: ProseValue | Essay["body"] }) {
  if (!value?.length) return null;
  return (
    <PortableText
      value={value as PortableTextBlock[]}
      components={components}
    />
  );
}

/** A titled part of a long page, skipped when empty. */
export function Part({ title, value }: { title: string; value: ProseValue }) {
  if (!value?.length) return null;
  return (
    <section className="part">
      <h2>{title}</h2>
      <Prose value={value} />
    </section>
  );
}
