import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

/** Notes left for Ryan in the drafts, like "[check]", "[gap]" or "[review: ...]". */
export const FLAG = /\[(?:check|gap|review)\b[^\]]*\]/gi;

/** Finds every flag in the page text. */
export function findFlags(root: Node): Range[] {
  const ranges: Range[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    for (const match of node.textContent?.matchAll(FLAG) ?? []) {
      const range = document.createRange();
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      ranges.push(range);
    }
  }
  return ranges;
}

/**
 * Staging only. Highlights the flags without changing the page's HTML, and steps
 * through them.
 */
export function StagingBar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [ranges, setRanges] = useState<Range[]>([]);
  const [at, setAt] = useState(-1);

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;
    // The new page can render after the path changes, so scan again on every change.
    const scan = () => {
      const found = findFlags(main);
      setRanges(found);
      setAt(-1);
      if ("highlights" in CSS)
        CSS.highlights.set("flag", new Highlight(...found));
    };
    scan();
    const observer = new MutationObserver(scan);
    observer.observe(main, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    return () => observer.disconnect();
  }, [path]);

  const next = () => {
    if (!ranges.length) return;
    const i = (at + 1) % ranges.length;
    setAt(i);
    ranges[i]!.startContainer.parentElement?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <aside className="staging-bar" aria-label="Staging">
      <p>
        <strong>Staging.</strong> Unpublished drafts.{" "}
        {ranges.length === 0
          ? "Nothing flagged on this page."
          : `${ranges.length} flagged ${ranges.length === 1 ? "item" : "items"} on this page.`}
      </p>
      {ranges.length > 0 && (
        <button type="button" className="btn ghost" onClick={next}>
          {at < 0 ? "Show first" : `Next (${at + 1} of ${ranges.length})`}
        </button>
      )}
    </aside>
  );
}
