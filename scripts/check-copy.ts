/**
 * Checks the built portfolio pages for copy that breaks Ryan's rules.
 *
 *   pnpm build && pnpm check-copy
 *
 * Always checked: em and en dashes and " -- " in visible text.
 * The banned words, wrong facts and client names live outside this public repo,
 * because listing the client names here would reveal them. They come from
 * the COPY_RULES environment variable (a GitHub secret in CI) or from
 * copy-rules.local.json, which is gitignored. Shape:
 *   { "banned": ["word", ...], "names": ["Client", ...] }
 * Every entry is matched as a whole word, ignoring case.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

type Rules = { banned?: string[]; names?: string[] };

const OUT = "dist/client";
const SKIP = /^(play|studio|api|assets|fonts|images|icons)$/;

export function visibleText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
}

/** Text a reader or a link preview sees: the page text plus title and description tags. */
export function readableText(html: string): string {
  const meta = [...html.matchAll(/<(?:title)>([^<]*)<|content="([^"]*)"/g)].map(
    (m) => m[1] ?? m[2],
  );
  // Web addresses are not prose: /work/pharma-sync is a fine address for a
  // page about pharmaceutical work.
  return `${visibleText(html)} ${meta.join(" ")}`.replace(
    /https?:\/\/\S+/g,
    " ",
  );
}

const escape = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function findProblems(text: string, rules: Rules): string[] {
  const problems: string[] = [];
  for (const [label, pattern] of [
    ["em dash", /—/],
    ["en dash", /–/],
    ['"--"', / -- /],
  ] as const) {
    const match = text.match(new RegExp(`.{0,30}${pattern.source}.{0,30}`));
    if (match) problems.push(`${label}: "${match[0].trim()}"`);
  }
  for (const [kind, words] of [
    ["banned word", rules.banned ?? []],
    ["client name", rules.names ?? []],
  ] as const) {
    for (const word of words) {
      const match = text.match(
        new RegExp(`.{0,30}\\b${escape(word)}\\b.{0,30}`, "i"),
      );
      if (match) problems.push(`${kind} "${word}": "${match[0].trim()}"`);
    }
  }
  return problems;
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory())
      return SKIP.test(name) ? [] : htmlFiles(path);
    return name.endsWith(".html") && !name.startsWith("__") ? [path] : [];
  });
}

function loadRules(): Rules | null {
  if (process.env.COPY_RULES)
    return JSON.parse(process.env.COPY_RULES) as Rules;
  if (existsSync("copy-rules.local.json"))
    return JSON.parse(readFileSync("copy-rules.local.json", "utf8")) as Rules;
  return null;
}

function main() {
  if (!existsSync(OUT)) {
    console.error(`No ${OUT}. Run pnpm build first.`);
    process.exit(1);
  }
  const rules = loadRules();
  if (!rules)
    console.warn(
      "No COPY_RULES or copy-rules.local.json: checking dashes only.",
    );
  const files = htmlFiles(OUT);
  let failed = 0;
  for (const file of files) {
    const problems = findProblems(
      readableText(readFileSync(file, "utf8")),
      rules ?? {},
    );
    for (const problem of problems) console.error(`${file}: ${problem}`);
    failed += problems.length;
  }
  console.log(
    `Checked ${files.length} pages. ${failed} problem${failed === 1 ? "" : "s"}.`,
  );
  if (failed) process.exit(1);
}

if (process.argv[1]?.endsWith("check-copy.ts")) main();
