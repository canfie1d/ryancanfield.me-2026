import { createFileRoute } from "@tanstack/react-router";
import { getStore } from "@netlify/blobs";
import type { UserStateBlob } from "~/types/userState";

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "Origin, X-Requested-With, Content-Type, Accept",
  "Content-Type": "application/json",
  "Access-Control-Allow-Methods": "*",
};

export const Route = createFileRoute("/api/save-user-state")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        try {
          const body = (await request.json()) as { username: string } & UserStateBlob;
          const {
            username,
            inventory,
            gameProgress,
            placedItems,
            signetMessage,
            journeyAbandoned,
            contentDiscovery,
          } = body;

          if (!username || !inventory || !gameProgress) {
            return Response.json(
              { msg: "Missing required fields" },
              { status: 400, headers }
            );
          }

          const payload: UserStateBlob = {
            inventory,
            gameProgress,
            placedItems: placedItems ?? {},
            signetMessage: signetMessage ?? "",
            journeyAbandoned: journeyAbandoned ?? false,
            contentDiscovery: contentDiscovery ?? {
              viewedCaseStudyIds: [],
              viewedArticleIds: [],
            },
          };

          const userStateStore = getStore({ name: "user-state" });
          await userStateStore.setJSON(username, payload);

          return Response.json({ msg: "User state saved" }, { headers });
        } catch (err) {
          console.error(err);
          return Response.json(
            { msg: "Internal error" },
            { status: 500, headers }
          );
        }
      },
    },
  },
});
