import { createFileRoute } from "@tanstack/react-router";
import { getStore } from "@netlify/blobs";
import { ok, readGameWrite, reject } from "~/server/gameWrites";
import type { UserStateBlob } from "~/types/userState";

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const stringList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === "string").slice(0, 200) : [];

export const Route = createFileRoute("/api/save-user-state")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        try {
          const result = await readGameWrite(request);
          if ("error" in result) return result.error;
          const { username, inventory, gameProgress, placedItems, signetMessage, journeyAbandoned, contentDiscovery } =
            result.body;

          if (!isObject(inventory) || !isObject(gameProgress)) {
            return reject(400, "Missing required fields");
          }

          const discovery = isObject(contentDiscovery) ? contentDiscovery : {};
          const payload = {
            inventory,
            gameProgress,
            placedItems: isObject(placedItems) ? placedItems : {},
            signetMessage: typeof signetMessage === "string" ? signetMessage.slice(0, 2000) : "",
            journeyAbandoned: journeyAbandoned === true,
            contentDiscovery: {
              viewedCaseStudyIds: stringList(discovery.viewedCaseStudyIds),
              viewedArticleIds: stringList(discovery.viewedArticleIds),
            },
          } as UserStateBlob;

          await getStore({ name: "user-state" }).setJSON(username as string, payload);
          return ok("User state saved");
        } catch (err) {
          console.error(err);
          return reject(500, "Internal error");
        }
      },
    },
  },
});
