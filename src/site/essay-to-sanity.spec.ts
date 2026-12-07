import { describe, expect, it } from "vitest";
import { inline, parseEssay } from "../../scripts/essay-to-sanity";

const text = (b: { children?: { text: string }[] }) =>
  b.children?.map((c) => c.text).join("");

describe("parseEssay", () => {
  it("takes the title, skips the editor note and keeps the body", () => {
    const { title, body } = parseEssay(
      "# A title\n\nNote to the editor.\n\n---\n\nFirst line\nsame paragraph.\n\n## Part\n\n- one\n1. two\n> quote\n\n```ts\nconst a = 1;\n```\n",
    );
    expect(title).toBe("A title");
    expect(body.map((b) => ("style" in b ? b.style : b._type))).toEqual([
      "normal",
      "h2",
      "normal",
      "normal",
      "blockquote",
      "codeBlock",
    ]);
    expect(text(body[0] as never)).toBe("First line same paragraph.");
    expect(body[5]).toMatchObject({ language: "ts", code: "const a = 1;" });
  });

  it("marks bold, code and links", () => {
    const { children, markDefs } = inline(
      "**[review] x** and `y` [z](https://a.b)",
    );
    expect(children.map((c) => [c.text, c.marks[0]])).toEqual([
      ["[review] x", "strong"],
      [" and ", undefined],
      ["y", "code"],
      [" ", undefined],
      ["z", markDefs[0]!._key],
    ]);
    expect(markDefs[0]!.href).toBe("https://a.b");
  });
});
