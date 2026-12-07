import { evaluate, parse } from "groq-js";

// Missing unless scripts/snapshot-drafts.ts has run, so it is globbed, never imported.
const files = import.meta.glob<{ default: unknown[] }>("./snapshot.json");

/** Runs a GROQ query against the saved drafts, the same way the API would. */
export async function snapshotFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T> {
  const load = files["./snapshot.json"];
  if (!load) {
    throw new Error(
      "No snapshot. Run scripts/snapshot-drafts.ts before a staging build.",
    );
  }
  const dataset = (await load()).default;
  const result = await evaluate(parse(query, { params }), { dataset, params });
  return (await result.get()) as T;
}
