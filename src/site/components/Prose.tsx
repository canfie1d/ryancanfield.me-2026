import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";
import type { CodeBlock, Essay, Prose as ProseValue } from "~/site/cms/client";

const components: PortableTextComponents = {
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

export function Prose({ value }: { value: ProseValue | Essay["body"] }) {
  if (!value?.length) return null;
  return (
    <PortableText
      value={value as PortableTextBlock[]}
      components={components}
    />
  );
}
