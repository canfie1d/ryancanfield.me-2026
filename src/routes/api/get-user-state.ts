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

export const Route = createFileRoute("/api/get-user-state")({
  server: {
    handlers: {
      GET: async ({ request }: { request: Request }) => {
        const url = new URL(request.url);
        const username = url.searchParams.get("user");

        if (!username) {
          return Response.json(
            { msg: "Missing user parameter" },
            { status: 400, headers }
          );
        }

        try {
          const userStateStore = getStore({ name: "user-state" });
          const state = await userStateStore
            .get(username, { type: "json" })
            .catch(() => null) as UserStateBlob | null;

          if (state) {
            return Response.json(state, { headers });
          }
          return Response.json(
            { msg: "No user state found" },
            { status: 404, headers }
          );
        } catch (err) {
          console.error("Error fetching user state:", err);
          return Response.json(
            { msg: "Internal error" },
            { status: 500, headers }
          );
        }
      },
    },
  },
});
