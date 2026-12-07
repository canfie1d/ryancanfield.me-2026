import { describe, expect, it } from "vitest";
import { findProblems, readableText } from "../../scripts/check-copy";

describe("check-copy", () => {
  it("finds dashes in visible text", () => {
    expect(
      findProblems(readableText("<p>Fast — and cheap</p>"), {}),
    ).toHaveLength(1);
    expect(findProblems(readableText("<p>2021 - 2026</p>"), {})).toEqual([]);
  });

  it("ignores web addresses", () => {
    const html =
      '<meta content="https://ryancanfield.me/work/pharma-sync"><p>Pharmaceutical work</p>';
    expect(findProblems(readableText(html), { banned: ["pharma"] })).toEqual(
      [],
    );
  });

  it("ignores scripts and styles", () => {
    expect(
      findProblems(readableText("<script>a — b</script><p>ok</p>"), {}),
    ).toEqual([]);
  });

  it("checks titles and descriptions", () => {
    const html =
      '<title>Acme work</title><meta name="description" content="Built for Acme">';
    expect(findProblems(readableText(html), { names: ["acme"] })).toHaveLength(
      1,
    );
  });

  it("matches whole words only", () => {
    expect(findProblems("a journaling app", { banned: ["journal"] })).toEqual(
      [],
    );
    expect(findProblems("a Journal app", { banned: ["journal"] })).toHaveLength(
      1,
    );
  });
});
