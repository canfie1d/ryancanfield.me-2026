import { PortableText, type PortableTextBlock } from "@portabletext/react";
import type { Prose as ProseValue } from "~/site/cms/client";

export function Prose({ value }: { value: ProseValue }) {
  if (!value?.length) return null;
  return <PortableText value={value as PortableTextBlock[]} />;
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
