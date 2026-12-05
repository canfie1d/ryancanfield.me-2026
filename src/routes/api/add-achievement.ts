import { createFileRoute } from "@tanstack/react-router";
import { getStore } from "@netlify/blobs";
import { ok, readGameWrite, reject } from "~/server/gameWrites";
import type { AchievementType } from "~/stores/achievements";

export const Route = createFileRoute("/api/add-achievement")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        try {
          const result = await readGameWrite(request);
          if ("error" in result) return result.error;
          const username = result.body.username as string;
          const achievement = result.body.achievement as AchievementType | undefined;

          if (!achievement || typeof achievement.id !== "string") {
            return reject(400, "Missing achievement");
          }

          const store = getStore({ name: "achievements" });
          const existing = await store.get(username, { type: "json" }).catch(() => null);
          const currentList: AchievementType[] = Array.isArray(existing) ? existing : [];

          if (currentList.some((a) => a.id === achievement.id)) return ok("Already exists");
          if (currentList.length >= 100) return reject(400, "Too many achievements");

          const saved: AchievementType = {
            ...achievement,
            collectedDate: new Date().toISOString(),
          };
          await store.setJSON(username, [...currentList, saved]);
          return ok("Achievement added");
        } catch (err) {
          console.error(err);
          return reject(500, "Internal error");
        }
      },
    },
  },
});
