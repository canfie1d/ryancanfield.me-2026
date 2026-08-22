import { describe, expect, it } from "vitest";
import {
  GAME_ROUTE_FOR_PAGE,
  GAME_ROUTES,
  isGameRoute,
  pageForGameRoute,
} from "~/constants/gameRoutes";

describe("discoverable game routes", () => {
  it("maps every game page to a public route without progress state", () => {
    expect(GAME_ROUTE_FOR_PAGE).toEqual({
      about: "/the-scroll",
      work: "/the-guild",
      writing: "/the-codex",
      contact: "/the-signet",
    });
  });

  it.each(Object.entries(GAME_ROUTES))("recognizes %s as the %s game page", (route, page) => {
    expect(isGameRoute(route)).toBe(true);
    expect(pageForGameRoute(route)).toBe(page);
  });

  it("does not require inventory, socket, or achievement inputs", () => {
    expect(pageForGameRoute("/the-scroll")).toBe("about");
    expect(pageForGameRoute("/not-a-game-route")).toBeNull();
  });
});
