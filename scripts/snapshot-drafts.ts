/**
 * Saves the portfolio content, drafts included, for a staging build.
 *
 *   pnpm exec tsx scripts/snapshot-drafts.ts
 *
 * Drafts need a login. With SANITY_PREVIEW_TOKEN set (a Viewer token), the script
 * uses it. Otherwise it runs the Sanity CLI, which uses your `sanity login`.
 *
 * Writes src/site/cms/snapshot.json, which is gitignored. A build with
 * VITE_CMS_SNAPSHOT=drafts reads that file instead of the published API, so the
 * token never reaches the browser.
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { createClient } from "@sanity/client";

const TYPES = [
  "clientCaseStudy",
  "personalProject",
  "role",
  "profile",
  "essay",
  "recommendation",
];
const QUERY = `*[_type in ${JSON.stringify(TYPES)}]`;
const OUT = "src/site/cms/snapshot.json";

type Doc = { _id: string; _type: string; [field: string]: unknown };

async function fetchRaw(): Promise<Doc[]> {
  const token = process.env.SANITY_PREVIEW_TOKEN;
  if (token) {
    return createClient({
      projectId: "8tzt6p0y",
      dataset: "production",
      apiVersion: "2025-01-01",
      useCdn: false,
      token,
      perspective: "raw",
    }).fetch<Doc[]>(QUERY);
  }
  const out = execFileSync(
    "../node_modules/.bin/sanity",
    [
      "documents",
      "query",
      QUERY,
      "--dataset",
      "production",
      "--api-version",
      "2025-01-01",
    ],
    { cwd: "sanity", encoding: "utf8", maxBuffer: 50 * 1024 * 1024 },
  );
  return JSON.parse(out) as Doc[];
}

/** A draft replaces its published version, under the published id. */
export function overlayDrafts(docs: Doc[]): Doc[] {
  const byId = new Map<string, Doc>();
  for (const doc of docs) {
    const isDraft = doc._id.startsWith("drafts.");
    const id = doc._id.replace(/^drafts\./, "");
    if (isDraft || !byId.has(id)) byId.set(id, { ...doc, _id: id });
  }
  return [...byId.values()].sort((a, b) => a._id.localeCompare(b._id));
}

const docs = overlayDrafts(await fetchRaw());
writeFileSync(OUT, JSON.stringify(docs));
console.log(`Saved ${docs.length} documents to ${OUT}`);
