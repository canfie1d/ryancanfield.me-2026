/**
 * Loads portfolio copy into Sanity as unpublished drafts. Nothing is published.
 *
 *   pnpm exec tsx scripts/seed-portfolio-drafts.ts <content.json> --dataset <name>
 *
 * The content file lives outside this repo until Ryan publishes it.
 * Its shape: an array of Sanity documents, each with a stable `_id` and `_type`.
 * Every `_id` is written as `drafts.<id>`, so the live site never sees it.
 * Prose fields may be plain strings or arrays of strings; each string becomes a
 * paragraph, and a string starting with "- " becomes a bullet.
 */

import "dotenv/config";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { createClient } from "@sanity/client";

const PROSE_FIELDS = new Set([
  "summary",
  "problem",
  "constraints",
  "howItWorked",
  "result",
  "whatIdChange",
  "whatItIs",
  "why",
  "decisions",
  "body",
  "leadership",
  "about",
]);

type Span = { _type: "span"; _key: string; text: string; marks: string[] };
type Block = {
  _type: "block";
  _key: string;
  style: "normal";
  markDefs: never[];
  children: Span[];
  listItem?: "bullet";
  level?: number;
};

const key = () => randomUUID().slice(0, 12);

export function toBlocks(value: string | string[]): Block[] {
  const lines = Array.isArray(value) ? value : [value];
  return lines.map((line) => {
    const bullet = line.startsWith("- ");
    return {
      _type: "block",
      _key: key(),
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: key(),
          text: bullet ? line.slice(2) : line,
          marks: [],
        },
      ],
      ...(bullet ? { listItem: "bullet" as const, level: 1 } : {}),
    };
  });
}

type Doc = Record<string, unknown> & { _id: string; _type: string };

/** Prose fields become blocks; arrays of objects get keys. Essays keep a body already in blocks. */
export function prepare(doc: Doc): Doc {
  const out: Doc = {
    ...doc,
    _id: `drafts.${doc._id.replace(/^drafts\./, "")}`,
  };
  for (const [field, value] of Object.entries(doc)) {
    const isText =
      typeof value === "string" ||
      (Array.isArray(value) && value.every((v) => typeof v === "string"));
    if (PROSE_FIELDS.has(field) && isText && doc._type !== "essay") {
      out[field] = toBlocks(value as string | string[]);
    } else if (
      Array.isArray(value) &&
      value.every((v) => v && typeof v === "object")
    ) {
      out[field] = value.map((v) => ({ _key: key(), ...(v as object) }));
    }
  }
  if (typeof doc.slug === "string")
    out.slug = { _type: "slug", current: doc.slug };
  return out;
}

async function main() {
  const [file] = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
  const datasetFlag = process.argv.indexOf("--dataset");
  const dataset = datasetFlag > -1 ? process.argv[datasetFlag + 1] : undefined;
  if (!file || !dataset) {
    console.error(
      "Usage: seed-portfolio-drafts.ts <content.json> --dataset <name>",
    );
    process.exit(1);
  }
  const token = process.env.SANITY_API_TOKEN;
  if (!token) {
    console.error("Missing SANITY_API_TOKEN");
    process.exit(1);
  }
  const client = createClient({
    projectId: process.env.VITE_SANITY_PROJECT_ID ?? "8tzt6p0y",
    dataset,
    apiVersion: "2025-01-01",
    useCdn: false,
    token,
  });
  const docs = (JSON.parse(readFileSync(file, "utf8")) as Doc[]).map(prepare);
  const tx = client.transaction();
  for (const doc of docs) tx.createOrReplace(doc);
  await tx.commit();
  console.log(
    `Wrote ${docs.length} drafts to ${dataset}. Nothing was published.`,
  );
}

if (process.argv[1]?.endsWith("seed-portfolio-drafts.ts")) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
