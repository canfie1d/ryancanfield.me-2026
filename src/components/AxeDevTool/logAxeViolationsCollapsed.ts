type AxeRelatedNode = {
  target: { toString(): string } | string;
  html: string;
};

type AxeCheck = {
  message?: string;
  relatedNodes?: AxeRelatedNode[];
};

type ViolationNode = {
  target: { toString(): string } | string;
  html: string;
  any: AxeCheck[];
  none: AxeCheck[];
};

type Violation = {
  id?: string;
  impact?: string | null;
  help: string;
  helpUrl: string;
  nodes: ViolationNode[];
};

export type AxeResultsLike = {
  violations: Violation[];
};

function targetSelector(target: ViolationNode["target"] | AxeRelatedNode["target"]) {
  return typeof target === "string" ? target : target.toString();
}

function appendCheckSections(node: ViolationNode, lines: string[]) {
  for (const key of ["any", "none"] as const) {
    if (node[key].length === 0) continue;
    lines.push(`  checks (${key}):`);
    for (const c of node[key]) {
      if (c.message) lines.push(`    • ${c.message}`);
      const rel = c.relatedNodes ?? [];
      if (rel.length > 0) {
        lines.push(`    related (${rel.length}):`);
        for (const r of rel) {
          lines.push(`      selector: ${targetSelector(r.target)}`);
          lines.push(`      html: ${r.html}`);
        }
      }
    }
  }
}

function formatViolationReport(result: Violation): string {
  const lines: string[] = [
    result.helpUrl,
    "",
    `${result.nodes.length} node(s):`,
  ];
  for (const node of result.nodes) {
    lines.push("");
    lines.push(`Selector: ${targetSelector(node.target)}`);
    lines.push(`HTML: ${node.html}`);
    appendCheckSections(node, lines);
  }
  return lines.join("\n");
}

/**
 * Logs axe violations as plain text only. Avoids console %o / live DOM refs — those
 * force Chrome DevTools to render huge expandable element trees even inside groupCollapsed.
 */
export function logAxeViolationsCollapsed(results: AxeResultsLike) {
  for (const result of results.violations) {
    const head = `${result.id ?? "rule"}${result.impact != null && result.impact !== "" ? ` (${result.impact})` : ""}`;
    console.groupCollapsed(`${head} — ${result.help}`);
    console.log("%s", formatViolationReport(result));
    console.groupEnd();
  }
}
