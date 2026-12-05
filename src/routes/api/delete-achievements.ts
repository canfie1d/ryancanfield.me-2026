import { createFileRoute } from "@tanstack/react-router";
import { getStore } from "@netlify/blobs";
import { ok, readGameWrite, reject } from "~/server/gameWrites";

async function handle({ request }: { request: Request }) {
  try {
    const result = await readGameWrite(request);
    if ("error" in result) return result.error;
    await getStore({ name: "achievements" }).delete(result.body.username as string);
    return ok("Deleted");
  } catch (err) {
    console.error(err);
    return reject(500, "Internal error");
  }
}

export const Route = createFileRoute("/api/delete-achievements")({
  server: { handlers: { POST: handle, DELETE: handle } },
});
